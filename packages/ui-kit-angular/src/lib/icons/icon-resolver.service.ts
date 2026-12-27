import { Injectable, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { JuiIconValue } from './icon.types';

/** What the template actually renders, once the value has been classified. */
export type ResolvedIcon =
  | { kind: 'mask'; url: string }
  | { kind: 'svg'; html: SafeHtml }
  | { kind: 'sprite'; href: string }
  | { kind: 'image'; url: string }
  | { kind: 'text'; text: string };

/**
 * Classifies icon values and caches them. Only `juiSvg()` values reach
 * `bypassSecurityTrustHtml`; plain strings are always text.
 */
@Injectable({ providedIn: 'root' })
export class JuiIconResolver {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly cache = new Map<string, ResolvedIcon>();

  resolve(value: JuiIconValue): ResolvedIcon {
    if (typeof value === 'string') {
      return { kind: 'text', text: value };
    }

    const key = `${value.kind}:${
      value.kind === 'mask' || value.kind === 'image' ? value.url : value.kind === 'svg' ? value.source : value.href
    }`;
    const cached = this.cache.get(key);
    if (cached) return cached;

    const resolved: ResolvedIcon =
      value.kind === 'mask'
        ? { kind: 'mask', url: value.url }
        : value.kind === 'image'
          ? { kind: 'image', url: value.url }
          : value.kind === 'sprite'
            ? { kind: 'sprite', href: value.href }
            : { kind: 'svg', html: this.sanitizer.bypassSecurityTrustHtml(decorate(value.source)) };

    this.cache.set(key, resolved);
    return resolved;
  }
}

/** Marks an injected `<svg>` decorative; without `focusable="false"` some engines make it a tab stop. */
function decorate(source: string): string {
  return source.replace(/<svg\b([^>]*)>/i, (match, attrs: string) => {
    let out = attrs;
    if (!/\bfocusable=/i.test(out)) out += ' focusable="false"';
    if (!/\baria-hidden=/i.test(out)) out += ' aria-hidden="true"';
    return `<svg${out}>`;
  });
}
