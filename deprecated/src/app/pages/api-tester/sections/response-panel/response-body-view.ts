export type BodyView = 'JSON' | 'XML' | 'HTML' | 'RAW';

export const BODY_VIEWS: readonly BodyView[] = ['JSON', 'XML', 'HTML', 'RAW'];

const VOID_HTML_TAGS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
]);

export function detectBodyView(contentType: string, body: string): BodyView {
  const type = mediaType(contentType);

  if (isJsonMediaType(type)) {
    return 'JSON';
  }
  if (isHtmlMediaType(type)) {
    return 'HTML';
  }
  if (isXmlMediaType(type)) {
    return 'XML';
  }
  if (looksLikeJson(body)) {
    return 'JSON';
  }

  return 'RAW';
}

export function formatBody(body: string, view: BodyView): string {
  switch (view) {
    case 'JSON':
      return prettyJson(body) ?? body;
    case 'XML':
    case 'HTML':
      return prettyMarkup(body);
    case 'RAW':
      return body;
  }
}

export function languageForView(view: BodyView): 'json' | 'xml' | 'html' | 'plaintext' {
  switch (view) {
    case 'JSON':
      return 'json';
    case 'XML':
      return 'xml';
    case 'HTML':
      return 'html';
    case 'RAW':
      return 'plaintext';
  }
}

function mediaType(contentType: string): string {
  return contentType.split(';')[0]?.trim().toLowerCase() ?? '';
}

function isJsonMediaType(type: string): boolean {
  return (
    type === 'application/json' ||
    type === 'text/json' ||
    type === 'application/graphql-response+json' ||
    type.endsWith('+json')
  );
}

function isHtmlMediaType(type: string): boolean {
  return type === 'text/html' || type === 'application/xhtml+xml';
}

function isXmlMediaType(type: string): boolean {
  return type === 'application/xml' || type === 'text/xml' || type.endsWith('+xml');
}

function looksLikeJson(body: string): boolean {
  const trimmed = body.trim();
  if (!trimmed.startsWith('{') && !trimmed.startsWith('[')) {
    return false;
  }

  try {
    JSON.parse(trimmed);
    return true;
  } catch {
    return false;
  }
}

function prettyJson(body: string): string | null {
  try {
    return JSON.stringify(JSON.parse(body), null, 2);
  } catch {
    return null;
  }
}

export function prettyMarkup(source: string): string {
  const normalized = source.replaceAll('\r\n', '\n').trim();
  if (!normalized) {
    return source;
  }

  const tokens = normalized
    .replace(/>\s+</g, '><')
    .split(/(<[^>]+>)/)
    .filter((token) => token.length > 0);

  const pad = '  ';
  let indent = 0;
  const lines: string[] = [];

  for (const token of tokens) {
    if (!token.startsWith('<')) {
      if (token.trim()) {
        lines.push(`${pad.repeat(indent)}${token.trim()}`);
      }
      continue;
    }

    const closing = /^<\//.test(token);
    if (closing) {
      indent = Math.max(indent - 1, 0);
    }

    lines.push(`${pad.repeat(indent)}${token}`);

    if (!closing && !isSelfClosingTag(token)) {
      indent += 1;
    }
  }

  return lines.join('\n');
}

function isSelfClosingTag(token: string): boolean {
  if (/^<\?/.test(token) || /^<!/.test(token) || /\/>$/.test(token)) {
    return true;
  }

  const name = token.match(/^<\/?([^\s>/]+)/)?.[1]?.toLowerCase() ?? '';
  return VOID_HTML_TAGS.has(name);
}
