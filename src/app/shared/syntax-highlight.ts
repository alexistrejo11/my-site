import { getSingletonHighlighter, type Highlighter } from 'shiki';

export const SHIKI_LANGS = [
  'bash',
  'java',
  'yaml',
  'typescript',
  'javascript',
  'sql',
  'json',
  'html',
  'shell',
  'xml',
  'dockerfile',
  'plaintext',
] as const;

export type ShikiLang = (typeof SHIKI_LANGS)[number];

const SHIKI_THEME = 'catppuccin-macchiato';

/**
 * Module-level singleton. Populated by APP_INITIALIZER before any component renders.
 * Using a module-level reference keeps markdown rendering and code snippets synchronous.
 */
let highlighter: Highlighter | null = null;

export async function initShiki(): Promise<void> {
  highlighter = await getSingletonHighlighter({
    themes: [SHIKI_THEME],
    langs: [...SHIKI_LANGS],
  });
}

export function resolveShikiLang(lang?: string): ShikiLang {
  const normalized = lang?.toLowerCase() ?? '';
  return (SHIKI_LANGS as readonly string[]).includes(normalized)
    ? (normalized as ShikiLang)
    : 'plaintext';
}

export function highlightCode(text: string, lang?: string): string {
  const resolvedLang = resolveShikiLang(lang);
  if (!highlighter) {
    return fallbackCodeHtml(text);
  }

  try {
    return highlighter.codeToHtml(text, { lang: resolvedLang, theme: SHIKI_THEME });
  } catch {
    return fallbackCodeHtml(text);
  }
}

function fallbackCodeHtml(text: string): string {
  return `<pre><code>${escapeHtml(text)}</code></pre>`;
}

function escapeHtml(text: string): string {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}
