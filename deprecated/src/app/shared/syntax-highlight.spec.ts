import { highlightCode, resolveShikiLang } from './syntax-highlight';

describe('syntax-highlight', () => {
  it('resolves known languages case-insensitively', () => {
    expect(resolveShikiLang('JSON')).toBe('json');
    expect(resolveShikiLang('HTML')).toBe('html');
    expect(resolveShikiLang('TypeScript')).toBe('typescript');
  });

  it('falls back to plaintext for unknown languages', () => {
    expect(resolveShikiLang('graphql')).toBe('plaintext');
  });

  it('escapes HTML when the highlighter is not initialized', () => {
    const html = highlightCode('<script>alert(1)</script>', 'json');
    expect(html).toContain('&lt;script&gt;');
    expect(html).not.toContain('<script>');
  });
});
