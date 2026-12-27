---
category: Components
subtitle: Theme controls
type: Layout
title: Theme Controls
order: 3
description: A toolbar that switches mode, palette, variant and contrast, with translatable labels.
---

`jui-theme-controls` is a ready-made bar for the four [theming](/guides/theming/) axes. It
shows the values you pass and emits what the user picks. It changes nothing by itself.

Connect it to [`JuiThemeService`](/guides/theme-service/) to theme the whole app:

```ts
@Component({
  selector: 'app-theme-bar',
  imports: [JuiThemeControlsComponent],
  template: `
    <jui-theme-controls
      [mode]="theme.mode()"
      [palette]="theme.palette()"
      [variant]="theme.variant()"
      [contrast]="theme.contrast()"
      (modeChange)="theme.setMode($event)"
      (paletteChange)="theme.setPalette($event)"
      (variantChange)="theme.setVariant($event)"
      (contrastChange)="theme.setContrast($event)"
    />
  `,
})
export class ThemeBarComponent {
  protected readonly theme = inject(JuiThemeService);
}
```

Bind all four values. The input defaults (`dark`, `forest`, `standard`, `normal`) do not
read the theme of the page.

## Labels and palettes

`labels` takes any subset of `JuiThemeControlsLabels`; missing keys stay English. `palettes`
replaces the list of swatches, to offer fewer of them or to rename them. A swatch takes its
colour from the palette named by its `value`.

The text on the trailing edge reads `mode / palette / variant` by default. Pass your own
string in `stateLabel`, or `''` to remove it.

## Without Angular

The same markup works with `@joradev/ui-kit-core/jui.js`, which handles buttons carrying
`data-jui-theme` and a `value`; see
[Theming](/guides/theming/#without-angular).

## When To Use

- Settings screens, demos and design reviews.
- If your product offers only light and dark, a single [toggle](/components/toggle/) is
  enough.

## Accessibility

- Each axis is a group named by its label.
- Every button has `aria-pressed`.
- Swatches are named by the palette label followed by `paletteSuffix`, for example
  "Ocean palette", and show the label as a tooltip.

## API

### `<jui-theme-controls>`

<!-- api: JuiThemeControlsComponent -->

### `JuiPaletteOption`

<!-- api: JuiPaletteOption -->

### `JuiThemeControlsLabels`

<!-- api: JuiThemeControlsLabels -->

### Defaults

<!-- covers: JUI_DEFAULT_PALETTES, JUI_DEFAULT_THEME_CONTROLS_LABELS -->

| Constant | Value |
| -------- | ----- |
| `JUI_DEFAULT_PALETTES` | Violet, Ocean, Forest and Ember |
| `JUI_DEFAULT_THEME_CONTROLS_LABELS` | the English labels |

### Styling hooks

<!-- styling-hooks: theme-controls -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-card`, `--jui-c-border` | bar and group dividers |
| `--jui-c-brand-subtle`, `--jui-c-brand-border` | mode switch background |
| `--jui-g-hero`, `--jui-c-text-on-hero`, `--jui-c-primary` | pressed button and its shadow |
| `--jui-c-text-muted`, `--jui-c-text-primary` | captions; ring of the picked swatch |
| `--jui-f-body`, `--jui-f-mono`, `--jui-s-xs` | button and caption type |
| `--jui-r-pill` | button shape |
| `--jui-sp-2`, `--jui-sp-3`, `--jui-sp-5` | spacing |
| `--jui-dur-std`, `--jui-ease-std` | state transition |
