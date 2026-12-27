import { juiMask } from './icon.types';

describe('juiMask (toMaskUrl)', () => {
  it('percent-encodes raw <svg> source into a data URI', () => {
    const src = '<svg><path/></svg>';
    expect(juiMask(src)).toEqual({
      kind: 'mask',
      url: `url("data:image/svg+xml,${encodeURIComponent(src)}")`,
    });
  });

  it('does not attempt to decode an ionicons-style ";utf8,<svg...>" data URI', () => {
    // A stray `%` in the path data would throw in decodeURIComponent, so this
    // source must be used as-is, never decoded.
    const src = 'data:image/svg+xml;utf8,<svg><path d="M1 1%"/></svg>';
    expect(() => juiMask(src)).not.toThrow();
    expect(juiMask(src)).toEqual({ kind: 'mask', url: `url("${src.replace(/"/g, "'")}")` });
  });

  it('passes through http(s), protocol-relative, and relative sources as-is', () => {
    for (const src of ['https://example.com/a.svg', '//cdn.example.com/a.svg', './a.svg', '../a.svg', '/a.svg']) {
      expect(juiMask(src)).toEqual({ kind: 'mask', url: `url("${src}")` });
    }
  });

  it('escapes double quotes inside the source to keep the CSS url() valid', () => {
    const src = 'data:image/svg+xml,<svg data-x="y"/>';
    const result = juiMask(src) as { kind: 'mask'; url: string };
    expect(result.url).not.toContain('"y"');
    expect(result.url.startsWith('url("')).toBe(true);
    expect(result.url.endsWith('")')).toBe(true);
  });
});
