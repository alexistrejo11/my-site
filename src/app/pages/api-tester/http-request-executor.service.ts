import { Injectable } from '@angular/core';
import { Auth, HttpBody, HttpExecutionResult, HttpRequest } from './api-tester.model';

export const SANDBOX_API_ORIGIN = 'http://localhost:8787';
export const REQUEST_TIMEOUT_MS = 30_000;

export interface ExecuteOptions {
  timeoutMs?: number;
}

interface ProxyResponse {
  status: number;
  statusText: string;
  ok: boolean;
  headers: Array<{ key: string; value: string }>;
  body: string;
  contentType: string;
}

@Injectable({ providedIn: 'root' })
export class HttpRequestExecutor {
  async execute(request: HttpRequest, options?: ExecuteOptions): Promise<HttpExecutionResult> {
    const url = this.buildUrl(request);
    const headers = this.buildHeaders(request, url);
    const body = this.buildBody(request, headers);
    const startedAt = performance.now();
    const timeoutMs = options?.timeoutMs ?? REQUEST_TIMEOUT_MS;

    const result = this.needsProxy(url)
      ? await this.executeViaProxy(request.method, url, headers, body, timeoutMs)
      : await this.executeDirect(request.method, url, headers, body, timeoutMs);

    return {
      ...result,
      protocol: 'HTTP',
      requestUrl: url.toString(),
      durationMs: Math.round((performance.now() - startedAt) * 100) / 100,
      sizeBytes: new TextEncoder().encode(result.body).byteLength,
    };
  }

  private needsProxy(url: URL): boolean {
    const origin = globalThis.location?.origin;
    if (!origin || origin === 'null') {
      return url.protocol === 'http:' || url.protocol === 'https:';
    }
    return url.origin !== origin;
  }

  private async executeDirect(
    method: string,
    url: URL,
    headers: Headers,
    body: BodyInit | undefined,
    timeoutMs: number,
  ): Promise<Omit<HttpExecutionResult, 'protocol' | 'requestUrl' | 'durationMs' | 'sizeBytes'>> {
    const response = await fetchWithTimeout(url, { method, headers, body }, timeoutMs);
    const responseBody = await response.text();
    return {
      status: response.status,
      statusText: response.statusText,
      ok: response.ok,
      headers: Array.from(response.headers.entries()).map(([key, value]) => ({ key, value })),
      body: responseBody,
      contentType: response.headers.get('content-type') ?? '',
    };
  }

  private async executeViaProxy(
    method: string,
    url: URL,
    headers: Headers,
    body: BodyInit | undefined,
    timeoutMs: number,
  ): Promise<Omit<HttpExecutionResult, 'protocol' | 'requestUrl' | 'durationMs' | 'sizeBytes'>> {
    const headerMap: Record<string, string> = {};
    headers.forEach((value, key) => {
      headerMap[key] = value;
    });

    let response: Response;
    try {
      response = await fetchWithTimeout(
        `${SANDBOX_API_ORIGIN}/_proxy`,
        {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            method,
            url: url.toString(),
            headers: headerMap,
            body: typeof body === 'string' ? body : '',
          }),
        },
        timeoutMs,
      );
    } catch (error) {
      if (isTimeoutError(error, timeoutMs)) {
        throw error;
      }
      throw new Error(proxyUnavailableMessage());
    }

    const payload = (await response.json().catch(() => null)) as
      | (Partial<ProxyResponse> & { error?: string })
      | null;

    if (!response.ok) {
      throw new Error(payload?.error || proxyUnavailableMessage());
    }
    if (!payload || typeof payload.status !== 'number') {
      throw new Error('The request proxy returned an invalid response.');
    }

    return {
      status: payload.status,
      statusText: payload.statusText ?? '',
      ok: payload.ok ?? (payload.status >= 200 && payload.status < 300),
      headers: Array.isArray(payload.headers) ? payload.headers : [],
      body: payload.body ?? '',
      contentType: payload.contentType ?? '',
    };
  }

  private buildUrl(request: HttpRequest): URL {
    const baseUrl = globalThis.location?.origin ?? 'http://localhost';
    const url = new URL(request.url, baseUrl);

    for (const parameter of request.queryParams) {
      if (parameter.enabled && parameter.key) {
        url.searchParams.set(parameter.key, parameter.value);
      }
    }

    return url;
  }

  private buildHeaders(request: HttpRequest, url: URL): Headers {
    const headers = new Headers();

    for (const header of request.headers) {
      if (header.enabled && header.key) {
        headers.set(header.key, header.value);
      }
    }

    if (request.auth && request.auth.type !== 'NONE') {
      this.applyAuth(request.auth, headers, url);
    }

    return headers;
  }

  private buildBody(request: HttpRequest, headers: Headers): BodyInit | undefined {
    if (
      request.method === 'GET' ||
      request.method === 'HEAD' ||
      !request.body ||
      request.body.type === 'NONE'
    ) {
      return undefined;
    }

    if (!headers.has('content-type')) {
      const contentType = bodyContentType(request.body);
      if (contentType) {
        headers.set('content-type', contentType);
      }
    }

    return request.body.content;
  }

  private applyAuth(auth: Auth, headers: Headers, url: URL): void {
    const config = auth.config;

    switch (auth.type) {
      case 'BEARER':
      case 'OAUTH2': {
        const token = config['token'] ?? config['accessToken'] ?? config['value'];
        if (token) {
          headers.set('authorization', `Bearer ${token}`);
        }
        break;
      }
      case 'BASIC': {
        const username = config['username'] ?? '';
        const password = config['password'] ?? '';
        headers.set('authorization', `Basic ${btoa(`${username}:${password}`)}`);
        break;
      }
      case 'API_KEY': {
        const key = config['key'] ?? config['name'] ?? 'X-API-Key';
        const value = config['value'] ?? '';
        if (config['in'] === 'query') {
          url.searchParams.set(key, value);
        } else {
          headers.set(key, value);
        }
        break;
      }
      case 'CUSTOM':
      case 'NONE':
        break;
    }
  }
}

async function fetchWithTimeout(
  input: RequestInfo | URL,
  init: RequestInit,
  timeoutMs: number,
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = globalThis.setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error(timeoutMessage(timeoutMs));
    }
    throw error;
  } finally {
    globalThis.clearTimeout(timeoutId);
  }
}

function isTimeoutError(error: unknown, timeoutMs: number): boolean {
  return error instanceof Error && error.message === timeoutMessage(timeoutMs);
}

function timeoutMessage(timeoutMs: number): string {
  return `Request timed out after ${timeoutMs / 1000} seconds.`;
}

function proxyUnavailableMessage(): string {
  return [
    `Could not reach the request proxy at ${SANDBOX_API_ORIGIN}.`,
    'The browser blocks cross-origin responses (CORS); Postman does not.',
    'Start sandbox-api with: cd sandbox-api && go run ./cmd/server',
  ].join(' ');
}

function bodyContentType(body: HttpBody): string | null {
  switch (body.type) {
    case 'JSON':
      return 'application/json';
    case 'XML':
      return 'application/xml';
    case 'TEXT':
      return 'text/plain';
    case 'URL_ENCODED':
      return 'application/x-www-form-urlencoded';
    case 'FORM_DATA':
    case 'BINARY':
    case 'NONE':
      return null;
  }
}
