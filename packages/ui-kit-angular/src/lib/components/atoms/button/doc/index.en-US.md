---
category: Components
subtitle: Button
type: Atoms
title: Button
order: 0
description: A native button or link with seven visual variants and six sizes, styled by design tokens.
---

The kit's action trigger is a native element: `<button juiButton>` for actions,
`<a juiButton href>` (or `routerLink`) for navigation. The component only adds the
`.jui-btn` classes (`jui-btn jui-btn--<variant> jui-btn--<size>`) to the host. The
browser keeps handling <kbd>Enter</kbd> and <kbd>Space</kbd>, the `disabled` attribute
and forms.

```html
<button juiButton (click)="save()">Save</button>
<button juiButton type="submit">Create</button>
<a juiButton variant="ghost" routerLink="/projects">All projects</a>
```

`type` defaults to `button`, so a `juiButton` inside a `<form>` does not submit it
unless you set `type="submit"`.

The same markup works without Angular; load `css/components.css` for the styles.
Kit components ship no styles of their own: an Angular app loads them once with
`@use '@joradev/ui-kit-core/styles/components'`.

## When To Use

- Any user-initiated action: submit, confirm, navigate, destroy.
- Use `variant="hero"` for the single primary action on a screen, `support` or
  `secondary` for the rest, `ghost` for low-emphasis or toolbar actions.
- Use `variant="danger"` for destructive actions and pair it with a confirmation.
- Use `variant="icon"` together with `size="icon"` for square icon-only buttons;
  always give them an `aria-label`.
- Use `size="touch"` on mobile: it guarantees a 44&nbsp;px hit target without
  changing the label size.

## Accessibility

- `<button juiButton>` is a real button: the browser turns <kbd>Enter</kbd> and
  <kbd>Space</kbd> into one click. The component adds no key handlers of its own.
- `disabled` on `<button>` is the native attribute: no focus, no click.
- `disabled` on `<a>` sets `aria-disabled="true"` and `tabindex="-1"`, removes a
  static `href` and swallows clicks (also `routerLink` navigation). <kbd>Space</kbd>
  activates a link like a button; <kbd>Enter</kbd> is native.
- Keyboard focus is shown with a `:focus-visible` outline.
- Icon-only buttons carry no accessible name of their own, so supply one.

## API

### `button[juiButton]`, `a[juiButton]`

<!-- api: JuiButtonComponent -->

### Types and helpers

<!-- covers: JuiButtonVariant, JuiButtonSize, JuiButtonType, juiButtonClasses -->

| Export | What it is |
| ------ | ---------- |
| `JuiButtonVariant`, `JuiButtonSize`, `JuiButtonType` | the unions behind `variant`, `size` and `type` |
| `juiButtonClasses(variant, size)` | the `.jui-btn` class string for a variant and size, for markup the components do not render |

### Content

The default slot is projected verbatim. Put text, a `jui-icon`, or both.

### Styling hooks

The button reads only theme tokens, so it recolours with the `data-mode`,
`data-palette` and `data-variant` attributes without any per-instance overrides:

<!-- styling-hooks: button -->
| Token | Used for |
| ----- | -------- |
| `--jui-g-hero`, `--jui-glow-hero-themed` | `hero` background and glow |
| `--jui-g-support`, `--jui-c-support` | `support` background and shadow |
| `--jui-g-danger`, `--jui-c-danger` | `danger` background and shadow |
| `--jui-g-success`, `--jui-c-success` | `success` background and shadow |
| `--jui-c-brand-subtle`, `--jui-c-brand-border`, `--jui-c-brand-hover` | `secondary`, `ghost` hover, `icon` |
| `--jui-c-text-on-hero`, `--jui-c-text-primary`, `--jui-c-text-secondary` | label colour per variant |
| `--jui-c-primary` | focus outline |
| `--jui-r-sm`, `--jui-r-md`, `--jui-r-lg`, `--jui-r-pill` | corner radius per size |
| `--jui-s-xs`, `--jui-s-sm`, `--jui-s-md` | label font size per size |
| `--jui-sp-2` … `--jui-sp-6`, `--jui-f-body` | gap, padding and font family |
| `--jui-dur-std`, `--jui-ease-std` | hover/active transition |
