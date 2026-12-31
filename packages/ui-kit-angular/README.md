# @joradev/ui-kit-angular

[![npm version](https://img.shields.io/npm/v/@joradev/ui-kit-angular/next)](https://www.npmjs.com/package/@joradev/ui-kit-angular)
[![MIT license](https://img.shields.io/npm/l/@joradev/ui-kit-angular)](https://github.com/JoraDevLab/ui-kit/blob/main/LICENSE)

Angular 20 components for the jui design system: standalone, `OnPush`, signal-based
(`input()`, `output()`), themeable through CSS custom properties.

The styles are not in this package. They come from
[`@joradev/ui-kit-core`](https://www.npmjs.com/package/@joradev/ui-kit-core), which you load once,
globally. Components render the global `.jui-*` classes and ship no styles of their own.

Documentation: <https://ui-kit.jora.dev>

- Form controls implement `ControlValueAccessor` and wrap native elements, so role, focus and
  keyboard come from the native input.
- A11y baseline: ARIA, focus management, keyboard navigation, focus-visible styles.
- SSR-safe: `window`, `localStorage` and `document` are behind `isPlatformBrowser`.
- No icon dependency: bring your own set or keep the emoji defaults.

## Installation

Install both packages. They are released as a pair: `@joradev/ui-kit-angular` requires
**exactly the same version** of `@joradev/ui-kit-core` as a peer dependency, and npm reports a
conflict if the versions differ.

```bash
npm install @joradev/ui-kit-angular@next @joradev/ui-kit-core@next @angular/cdk @angular/forms
```

The current versions are prereleases, published under the npm dist-tag `next`: install them
with `@next`. Without a tag npm installs `latest`, which prereleases do not update.

| Peer dependency | Version |
|---|---|
| `@angular/core`, `@angular/common`, `@angular/forms`, `@angular/platform-browser` | `^20.0.0` |
| `@angular/cdk` | `^20.0.0` |
| `@joradev/ui-kit-core` | the same version as this package |

## Global styles

Add the kit's styles to the global stylesheet (`styles.scss` from `angular.json`):

```scss
@use '@joradev/ui-kit-core/styles';             // tokens, palettes, modes, layer order
@use '@joradev/ui-kit-core/styles/base';        // optional: reset, body defaults, helpers
@use '@joradev/ui-kit-core/styles/ambient';     // optional, on top of base
@use '@joradev/ui-kit-core/styles/components';  // .jui-* classes the components render
```

Without Sass, add `node_modules/@joradev/ui-kit-core/css/all.css` to `styles` in `angular.json`.
Themes, cascade layers, tokens, fonts and the Ionic bridge are described in the
[`@joradev/ui-kit-core` README](https://www.npmjs.com/package/@joradev/ui-kit-core).

## Usage

```ts
import { Component } from '@angular/core';
import { JuiCardComponent, JuiButtonComponent } from '@joradev/ui-kit-angular';

@Component({
  selector: 'app-start-card',
  imports: [JuiCardComponent, JuiButtonComponent],
  template: `
    <jui-card>
      <button juiButton variant="hero" size="lg" (click)="start()">Start project</button>
    </jui-card>
  `,
})
export class StartCardComponent {
  start() { /* … */ }
}
```

Buttons and chips are native elements: `<button juiButton>`, `<a juiButton>`,
`<button juiChip>`.

## Theme

`JuiThemeService` sets the theme attributes on `<html>` and saves the choice in `localStorage`.
With nothing saved it keeps the `data-mode` already on `<html>` (from the theme snippet of
`@joradev/ui-kit-core`, or your own), otherwise it follows `prefers-color-scheme`.

```ts
import { Component, inject } from '@angular/core';
import { JuiThemeService } from '@joradev/ui-kit-angular';

@Component({ selector: 'app-root', template: '…' })
export class AppComponent {
  private readonly theme = inject(JuiThemeService);

  useOcean(): void {
    this.theme.setPalette('ocean');
    this.theme.toggleMode();
  }
}
```

`inject()` works only in an injection context, such as a field or the constructor of a
component or service. The service reads the saved theme and writes it to `<html>` when it is
first injected, so inject it once in the root component: then the saved theme applies at
startup, not when the first screen that uses the service opens.

`JuiTextScaleService` switches `data-text-scale` (`s`, `m`, `l`, `xl`, default `m`). It is
separate from `JuiThemeService` on purpose: text size is an accessibility setting, not part of
the theme.

```ts
import { Component, inject } from '@angular/core';
import { JuiTextScaleService } from '@joradev/ui-kit-angular';

@Component({ selector: 'app-text-size', template: '…' })
export class TextSizeComponent {
  private readonly textScale = inject(JuiTextScaleService);

  larger(): void {
    this.textScale.setScale('l');
  }
}
```

It also applies the saved size when it is first injected: inject it in the root component too.

### Storage keys

Both services save to `localStorage` under keys with the prefix `JUI_STORAGE_PREFIX`
(default `jui-`):

| Slot | Default key | Written by |
|---|---|---|
| `mode` | `jui-mode` | `JuiThemeService` |
| `palette` | `jui-palette` | `JuiThemeService` |
| `variant` | `jui-variant` | `JuiThemeService` |
| `contrast` | `jui-contrast` | `JuiThemeService` |
| `text-scale` | `jui-text-scale` | `JuiTextScaleService` |

Change the prefix to keep existing keys, or to run two apps on one origin. Use the same prefix
in the theme snippet (`data-jui-storage-prefix`).

```ts
import { JUI_STORAGE_PREFIX } from '@joradev/ui-kit-angular';

bootstrapApplication(AppComponent, {
  providers: [{ provide: JUI_STORAGE_PREFIX, useValue: 'my-app-' }],
});
```

Code outside Angular's injector (e2e fixtures, scripts) can build the keys with
`juiStorageKey(JUI_DEFAULT_STORAGE_PREFIX, 'mode')`, which returns `'jui-mode'`.

## Icons

Components ask for icons by role: `success`, `warning`, `error`, `info`, `back`, `edit`,
`delete`, `light`, `dark`. The defaults are emoji. Replace any of them with
`provideJuiIcons`; a value is text, or one built by `juiMask(src)`, `juiSvg(source)`,
`juiSprite(href)` or `juiImage(url)`. Strings are always rendered as text, never as markup.

```ts
import { juiMask, provideJuiIcons } from '@joradev/ui-kit-angular';

providers: [
  provideJuiIcons({
    back: juiMask('/assets/icons/arrow-back.svg'),
    delete: juiMask('/assets/icons/trash.svg'),
  }),
];
```

## License

[MIT](https://github.com/JoraDevLab/ui-kit/blob/main/LICENSE)
