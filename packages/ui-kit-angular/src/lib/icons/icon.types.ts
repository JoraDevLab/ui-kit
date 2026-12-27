/** Icon roles of the kit's own components. Closed: glyphs from data go through `value`. */
export type JuiIconName = 'success' | 'warning' | 'error' | 'info' | 'back' | 'edit' | 'delete' | 'light' | 'dark';

/** An icon. A plain `string` is always text, never markup; markup only via {@link juiSvg} / {@link juiSprite}. */
export type JuiIconValue =
  | string
  | { kind: 'mask'; url: string }
  | { kind: 'svg'; source: string }
  | { kind: 'sprite'; href: string }
  | { kind: 'image'; url: string };

/** A complete set: every role the kit can ask for is present. */
export type JuiIconSet = Record<JuiIconName, JuiIconValue>;

/** A partial set, as passed to `provideJuiIcons`. */
export type JuiIconSetOverride = Partial<JuiIconSet>;

/**
 * A monochrome icon painted with `currentColor` via CSS mask.
 * `src` may be a data URI, an absolute/relative URL, or raw SVG source.
 */
export const juiMask = (src: string): JuiIconValue => ({ kind: 'mask', url: toMaskUrl(src) });

/**
 * A multi-colour icon injected as markup. The source is trusted verbatim, so
 * pass only sources the application controls, never user or backend content.
 */
export const juiSvg = (source: string): JuiIconValue => ({ kind: 'svg', source });

/** A reference into an SVG sprite, e.g. `juiSprite('#icon-star')`. */
export const juiSprite = (href: string): JuiIconValue => ({ kind: 'sprite', href });

/**
 * A full-colour raster or vector asset referenced by URL, rendered as `<img>`.
 * For brand marks and other artwork a CSS mask would flatten to `currentColor`.
 */
export const juiImage = (url: string): JuiIconValue => ({ kind: 'image', url });

/** Wraps icon sources (data URIs, raw SVG, URLs) into mask icons: `provideJuiIcons(juiIconSet({ … }))`. */
export function juiIconSet<T extends Record<string, string>>(raw: T): { [K in keyof T]: JuiIconValue } {
  const out = {} as { [K in keyof T]: JuiIconValue };
  for (const key of Object.keys(raw) as (keyof T)[]) {
    out[key] = juiMask(raw[key]);
  }
  return out;
}

/**
 * Builds a `mask` value: raw SVG becomes a data URI, a URL is used as-is. Never decoded:
 * Ionicons ships unencoded `;utf8,<svg>`, where a `%` would throw.
 */
function toMaskUrl(src: string): string {
  const trimmed = src.trim();
  const source = trimmed.startsWith('<svg') ? `data:image/svg+xml,${encodeURIComponent(trimmed)}` : trimmed;
  return `url("${source.replace(/"/g, "'")}")`;
}
