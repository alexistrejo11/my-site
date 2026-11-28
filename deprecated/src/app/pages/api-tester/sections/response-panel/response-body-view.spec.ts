import { detectBodyView, formatBody, languageForView, prettyMarkup } from './response-body-view';

describe('response-body-view', () => {
  describe('detectBodyView', () => {
    it('selects JSON from json content types', () => {
      expect(detectBodyView('application/json; charset=utf-8', '')).toBe('JSON');
      expect(detectBodyView('application/ld+json', '')).toBe('JSON');
    });

    it('selects HTML before XML for xhtml', () => {
      expect(detectBodyView('text/html', '')).toBe('HTML');
      expect(detectBodyView('application/xhtml+xml', '')).toBe('HTML');
    });

    it('selects XML from xml content types', () => {
      expect(detectBodyView('application/xml', '')).toBe('XML');
      expect(detectBodyView('application/atom+xml', '')).toBe('XML');
    });

    it('sniffs JSON when the content type is generic', () => {
      expect(detectBodyView('text/plain', '{"ok":true}')).toBe('JSON');
    });

    it('falls back to RAW', () => {
      expect(detectBodyView('text/plain', 'hello')).toBe('RAW');
      expect(detectBodyView('', '')).toBe('RAW');
    });
  });

  describe('formatBody', () => {
    it('pretty-prints JSON', () => {
      expect(formatBody('{"user":{"id":1}}', 'JSON')).toContain('"user": {');
    });

    it('returns the original body when JSON is invalid', () => {
      expect(formatBody('{', 'JSON')).toBe('{');
    });

    it('returns the original body for RAW', () => {
      expect(formatBody('{"compact":true}', 'RAW')).toBe('{"compact":true}');
    });
  });

  describe('languageForView', () => {
    it('maps each view to a highlighter language', () => {
      expect(languageForView('JSON')).toBe('json');
      expect(languageForView('XML')).toBe('xml');
      expect(languageForView('HTML')).toBe('html');
      expect(languageForView('RAW')).toBe('plaintext');
    });
  });

  describe('prettyMarkup', () => {
    it('indents nested XML', () => {
      expect(prettyMarkup('<root><item id="1">a</item></root>')).toBe(
        ['<root>', '  <item id="1">', '    a', '  </item>', '</root>'].join('\n'),
      );
    });

    it('does not indent void HTML tags', () => {
      expect(prettyMarkup('<div><br><img src="x.png"></div>')).toBe(
        ['<div>', '  <br>', '  <img src="x.png">', '</div>'].join('\n'),
      );
    });
  });
});
