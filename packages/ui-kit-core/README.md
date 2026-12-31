# @joradev/ui-kit-core

[![npm version](https://img.shields.io/npm/v/@joradev/ui-kit-core/next)](https://www.npmjs.com/package/@joradev/ui-kit-core)
[![MIT license](https://img.shields.io/npm/l/@joradev/ui-kit-core)](https://github.com/JoraDevLab/ui-kit/blob/main/LICENSE)

Framework-free part of the jui design system: design tokens, themes and the `.jui-*` component
classes, as SCSS sources and as compiled CSS. Also included: a small optional `jui.js` for
behaviour outside a framework, and an inline theme snippet.

Documentation: <https://ui-kit.jora.dev>

Angular components built on these classes are in
[`@joradev/ui-kit-angular`](https://www.npmjs.com/package/@joradev/ui-kit-angular). This package
does not depend on it.

## Installation

```bash
npm install @joradev/ui-kit-core@next
```

The current versions are prereleases, published under the npm dist-tag `next`: install them
with `@next`. Without a tag npm installs `latest`, which prereleases do not update.

No dependencies. To compile the SCSS yourself you need Sass **1.71.0 or newer** (an optional peer
dependency). Plain CSS needs no Sass.

## What is in the package

| Path | What |
|---|---|
| `@joradev/ui-kit-core/styles` | SCSS: tokens and the cascade-layer order. No element styles, except one rule that turns transitions off during a theme switch |
| `@joradev/ui-kit-core/styles/*` | SCSS partials: `base`, `ambient`, `components`, `prose`, `all`, `tokens/ionic-bridge`, … |
| `@joradev/ui-kit-core/css/*.css` | The same, compiled and vendor-prefixed: `tokens`, `base`, `ambient`, `components`, `prose`, `ionic-bridge`, `all`. Each also as `*.min.css`; all with source maps |
| `@joradev/ui-kit-core/jui.js` | Optional behaviour for the markup: modals, toasts, theme switch (ESM, with types) |
| `@joradev/ui-kit-core/jui.min.js` | The same, minified with a source map, for pages without a bundler |
| `@joradev/ui-kit-core/snippets/theme-init.js` | Inline `<head>` script that applies the saved theme before the first paint |
| `@joradev/ui-kit-core/tokens.json` | List of the public `--jui-*` tokens |

## With Sass

Bundlers that understand `exports` (Vite, the Angular CLI, webpack 5) resolve the paths as they
are:

```scss
@use '@joradev/ui-kit-core/styles';             // tokens, palettes, modes, layer order
@use '@joradev/ui-kit-core/styles/base';        // optional: reset, body defaults, helpers
@use '@joradev/ui-kit-core/styles/ambient';     // optional, on top of base: page overlay
@use '@joradev/ui-kit-core/styles/components';  // .jui-* component classes
@use '@joradev/ui-kit-core/styles/prose';       // optional: .jui-prose for rendered markdown
```

`@use '@joradev/ui-kit-core/styles/all'` is the short form for tokens + components. The SCSS partials
are public, and their public mixins and variables follow semver.

The SCSS already carries the vendor prefixes the [supported browsers](#browser-support) need
(`-webkit-backdrop-filter`, `-webkit-background-clip`, `-webkit-mask`, `-webkit-user-select`), so it
renders correctly without autoprefixer (Vite, Astro, the `sass` command line). If your build runs
autoprefixer (the Angular CLI does), it does not duplicate them.

The `sass` command line does not read `node_modules` on its own. Use its Node package importer
and the `pkg:` scheme:

```bash
npx sass --pkg-importer=node styles.scss styles.css
```

```scss
@use 'pkg:@joradev/ui-kit-core/styles';
@use 'pkg:@joradev/ui-kit-core/styles/components';
```

### Ionic

The bridge maps the tokens onto Ionic's custom properties and text scale. It is not part of
`styles`, so other hosts never get `ion-*` selectors:

```scss
@use '@joradev/ui-kit-core/styles/tokens/ionic-bridge';
```

Put Ionic's global CSS in a layer below the kit's layers, or its unlayered `button` and heading
rules beat the kit's layered ones. Declare the order in the first stylesheet the app loads:

```css
@layer ionic, jui.tokens, jui.base, jui.components, jui.prose, jui.theme-switch;
```

```scss
@import "@ionic/angular/css/core.css" layer(ionic);
@import "@ionic/angular/css/normalize.css" layer(ionic);
```

## Without Sass

Load the compiled files: `all.css` (tokens + components), or the layers one by one. `tokens.css`
goes first: it opens with the `@layer` order statement. Every file is vendor-prefixed for the
[supported browsers](#browser-support) and also comes minified (`all.min.css`, …); both versions
have source maps that lead back to `styles/`. With a bundler, import the readable `.css` and let
the bundler minify it; the `.min.css` files are for pages that link the CSS directly.

```js
import '@joradev/ui-kit-core/css/all.css';
```

```html
<link rel="stylesheet" href="/node_modules/@joradev/ui-kit-core/css/tokens.css">
<link rel="stylesheet" href="/node_modules/@joradev/ui-kit-core/css/base.css">        <!-- optional -->
<link rel="stylesheet" href="/node_modules/@joradev/ui-kit-core/css/ambient.css">     <!-- optional -->
<link rel="stylesheet" href="/node_modules/@joradev/ui-kit-core/css/components.css">
<link rel="stylesheet" href="/node_modules/@joradev/ui-kit-core/css/prose.css">       <!-- optional -->
```

### From a CDN

Without npm at all, take the minified files from jsDelivr or unpkg. Pin the version (replace
`<version>` with a released one): an unversioned URL follows every release, breaking ones included.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@joradev/ui-kit-core@<version>/css/all.min.css">
<script type="module" src="https://cdn.jsdelivr.net/npm/@joradev/ui-kit-core@<version>/js/jui.min.js"></script>
```

`https://cdn.jsdelivr.net/npm/@joradev/ui-kit-core@<version>` without a path also serves
`css/all.min.css` (the `jsdelivr` / `unpkg` fields of `package.json`).

## Browser support

Chrome and Edge 111+, Firefox 121+, Safari and iOS Safari 16.2+, as listed in the `browserslist`
field of this package's `package.json`. The floor is set by `color-mix()`, for Firefox by `:has()`. The compiled CSS and
`jui.min.js` are built for exactly these targets.

## Cascade layers

Everything sits in `jui.*` layers: `jui.tokens`, `jui.base`, `jui.components`, `jui.prose`,
`jui.theme-switch`. Any
unlayered rule of yours wins over the kit. If your own CSS uses layers, declare yours around the
kit's, for example `@layer starlight, jui;`.

## Tokens

Public tokens are named `--jui-*` and follow semver. The full list is in
`@joradev/ui-kit-core/tokens.json`. Tokens named `--_jui-*` are private: no compatibility promise, do
not read or set them outside the kit. For transparency, mix a public solid colour instead of an
RGB triplet:

```css
border-color: color-mix(in srgb, var(--jui-c-hero) 30%, transparent);
```

```js
import tokens from '@joradev/ui-kit-core/tokens.json' with { type: 'json' };
```

Motion: durations `--jui-dur-fast|std|slow|slower`, easings `--jui-ease-std|smooth|spring`, and
`--jui-t-fast|std|smooth|spring` as duration + easing pairs. Under `prefers-reduced-motion: reduce`
the durations drop to `0.01ms`, so state changes apply at once, and the decorative loops (skeleton
shimmer, pulses) stop.

```css
transition: border-color var(--jui-dur-std) var(--jui-ease-std);
```

## Themes

The theme is a set of attributes on `<html>`. Without any attributes you get dark mode (light
when the OS prefers light), the `forest` palette, the `standard` variant and text scale `m`. An
explicit `data-mode` always wins over the OS setting.

```html
<html data-mode="dark" data-palette="forest" data-variant="standard" data-text-scale="m">
```

| Attribute | Values |
|---|---|
| `data-mode` | `dark`, `light`; when absent, follows `prefers-color-scheme` |
| `data-palette` | `forest`, `ocean`, `violet`, `ember` |
| `data-variant` | `standard`, `accented` |
| `data-contrast` | `high`, `normal` (same as absent) |
| `data-text-scale` | `s`, `m`, `l`, `xl` |

### Theme snippet

To apply a saved theme before the first paint, put the text of `snippets/theme-init.js` into an
inline `<script>` in `<head>`. It is a classic script, not an ES module: **do not import it** and
do not load it with `defer` or `type="module"`: that runs too late and the page flashes.

```html
<script data-jui-storage-prefix="jui-" data-jui-default-mode="auto">
  /* contents of @joradev/ui-kit-core/snippets/theme-init.js */
</script>
```

- `data-jui-storage-prefix`: prefix of the `localStorage` keys (`jui-mode`, `jui-palette`, …),
  default `jui-`. Use the same prefix as `JUI_STORAGE_PREFIX` in Angular or
  `data-jui-storage-prefix` for `jui.js`.
- `data-jui-default-mode`: `dark`, `light` or `auto` (default: no `data-mode`, the OS decides).
- `data-jui-default-palette`: palette until the visitor picks one, default `forest`.
- `data-jui-default-variant`: `standard` (default) or `accented`, likewise.

Bundlers can inline it as text, for example Vite and Astro with `?raw`:

```js
import themeInit from '@joradev/ui-kit-core/snippets/theme-init.js?raw';
```

## Fonts

The kit names its fonts but does not load them: Outfit (display), Space Grotesk (body) and
JetBrains Mono (mono). Load them yourself, or the system fallbacks in the token stacks take over.

## jui.js

Optional, for markup outside Angular. Importing it installs one delegated click listener:

- `data-jui-open="<dialog id>"` opens a `<dialog class="jui-modal">`; `data-jui-close` and a
  backdrop click close it;
- `data-jui-theme` + `value` on theme-controls buttons set the theme and save it under
  `<data-jui-storage-prefix><axis>` (default `jui-`), firing `jui:themechange`.

With a bundler (Vite, Astro, webpack), import it from the package:

```js
import { showToast } from '@joradev/ui-kit-core/jui.js';
showToast({ type: 'success', title: 'Saved', description: 'Your changes are stored.' });
```

A browser does not resolve the package name by itself. Without a bundler, import the ES module
from jsDelivr, pinned to a released version (replace `<version>`). The CDN serves the files as
they are in the package, so the path is `js/jui.min.js`, not the `exports` name:

```html
<script type="module">
  import { showToast } from 'https://cdn.jsdelivr.net/npm/@joradev/ui-kit-core@<version>/js/jui.min.js';
  showToast({ type: 'success', title: 'Saved', description: 'Your changes are stored.' });
</script>
```

Exports: `openModal`, `closeModal`, `createToast`, `showToast`, `currentTheme`, `setTheme`,
`syncThemeControls`, `suspendTransitions`. Angular apps do not need it.

A theme switch is not animated: `setTheme` (and `JuiThemeService` in Angular) sets
`data-jui-theme-switching` on `<html>` for two frames, and `tokens.css` turns the kit's own
transitions off while it is there. A switcher of your own calls `suspendTransitions()` right
before it changes the attributes. Your unlayered styles keep their transitions; to stop them too:

```css
:root[data-jui-theme-switching],
:root[data-jui-theme-switching] *,
:root[data-jui-theme-switching] *::before,
:root[data-jui-theme-switching] *::after {
  transition: none !important;
}
```

## License

[MIT](https://github.com/JoraDevLab/ui-kit/blob/main/LICENSE)
