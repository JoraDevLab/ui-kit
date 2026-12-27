import { TestBed } from '@angular/core/testing';
import { JuiIconResolver } from './icon-resolver.service';
import { juiSvg, juiSprite, juiImage, juiMask } from './icon.types';

describe('JuiIconResolver', () => {
  let resolver: JuiIconResolver;

  beforeEach(() => {
    resolver = TestBed.inject(JuiIconResolver);
  });

  it('never turns a bare string into markup, even if it looks like HTML', () => {
    const malicious = '<img src=x onerror="alert(1)">';
    expect(resolver.resolve(malicious)).toEqual({ kind: 'text', text: malicious });
  });

  it('renders juiSvg() output as markup, the only path that reaches innerHTML', () => {
    const resolved = resolver.resolve(juiSvg('<svg><path/></svg>'));
    expect(resolved.kind).toBe('svg');
  });

  it('passes mask/sprite/image values through as data, not markup', () => {
    expect(resolver.resolve(juiMask('icon.svg'))).toEqual({ kind: 'mask', url: 'url("icon.svg")' });
    expect(resolver.resolve(juiSprite('#star'))).toEqual({ kind: 'sprite', href: '#star' });
    expect(resolver.resolve(juiImage('a.png'))).toEqual({ kind: 'image', url: 'a.png' });
  });

  it('caches resolution per value so repeated resolves reuse the sanitized result', () => {
    const value = juiSvg('<svg><path/></svg>');
    const first = resolver.resolve(value);
    const second = resolver.resolve(value);
    expect(second).toBe(first);
  });
});
