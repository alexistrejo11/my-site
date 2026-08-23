import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { HttpRequestExecutor } from './http-request-executor.service';
import { HttpRequest } from './api-tester.model';

describe('HttpRequestExecutor', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('builds and performs an HTTP request', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('{"created":true}', {
        status: 201,
        statusText: 'Created',
        headers: { 'content-type': 'application/json', 'x-request-id': 'req-1' },
      }),
    );
    const executor = TestBed.inject(HttpRequestExecutor);
    const request: HttpRequest = {
      type: 'HTTP',
      method: 'POST',
      url: '/api/users',
      queryParams: [{ id: 'active', key: 'active', value: 'true', enabled: true }],
      headers: [{ id: 'accept', key: 'Accept', value: 'application/json', enabled: true }],
      auth: { type: 'BEARER', config: { token: 'secret-token' } },
      body: { type: 'JSON', content: '{"name":"Alexis"}' },
    };

    const result = await executor.execute(request);
    const [url, init] = fetchMock.mock.calls[0];
    const sentHeaders = init?.headers as Headers;

    expect((url as URL).pathname).toBe('/api/users');
    expect((url as URL).searchParams.get('active')).toBe('true');
    expect(init?.method).toBe('POST');
    expect(init?.body).toBe('{"name":"Alexis"}');
    expect(sentHeaders.get('authorization')).toBe('Bearer secret-token');
    expect(sentHeaders.get('content-type')).toBe('application/json');
    expect(result.status).toBe(201);
    expect(result.body).toBe('{"created":true}');
    expect(result.headers).toContainEqual({ key: 'x-request-id', value: 'req-1' });
  });

  it('does not send a body for GET requests', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(null, { status: 204 }));
    const executor = TestBed.inject(HttpRequestExecutor);

    await executor.execute({
      type: 'HTTP',
      method: 'GET',
      url: '/health',
      queryParams: [],
      headers: [],
      body: { type: 'JSON', content: '{"ignored":true}' },
    });

    expect(fetchMock.mock.calls[0][1]?.body).toBeUndefined();
  });

  it('sends cross-origin requests through the sandbox proxy', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          status: 200,
          statusText: 'OK',
          ok: true,
          headers: [{ key: 'content-type', value: 'text/html' }],
          body: '<html>ok</html>',
          contentType: 'text/html',
        }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      ),
    );
    const executor = TestBed.inject(HttpRequestExecutor);

    const result = await executor.execute({
      type: 'HTTP',
      method: 'GET',
      url: 'https://example.com/health',
      queryParams: [],
      headers: [{ id: 'accept', key: 'Accept', value: 'text/html', enabled: true }],
      body: { type: 'JSON', content: '{"ignored":true}' },
    });

    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toBe('http://localhost:8787/_proxy');
    expect(init?.method).toBe('POST');
    const payload = JSON.parse(String(init?.body));
    expect(payload.method).toBe('GET');
    expect(payload.url).toContain('https://example.com/health');
    expect(payload.body).toBe('');
    expect(result.status).toBe(200);
    expect(result.body).toBe('<html>ok</html>');
    expect(result.contentType).toBe('text/html');
  });

  it('cancels hung requests after the timeout', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(
      (_url, init) =>
        new Promise((_, reject) => {
          init?.signal?.addEventListener('abort', () => {
            reject(new DOMException('The operation was aborted.', 'AbortError'));
          });
        }),
    );
    const executor = TestBed.inject(HttpRequestExecutor);

    await expect(
      executor.execute(
        {
          type: 'HTTP',
          method: 'GET',
          url: '/slow',
          queryParams: [],
          headers: [],
        },
        { timeoutMs: 20 },
      ),
    ).rejects.toThrow('Request timed out after 0.02 seconds.');
  });
});
