---
category: Components
subtitle: Toggle
type: Atoms
title: Toggle
order: 5
description: An on/off switch with a label and a description, built on a native checkbox with role="switch".
---

`jui-toggle` is a switch: a `<label>` around a native `<input type="checkbox" role="switch">`
with an optional label and a second line of description. A click anywhere on the row flips
it. It is a `ControlValueAccessor` for a boolean.

```html
<jui-toggle label="Auto-save" description="Save changes as you type" [(ngModel)]="autoSave" />
<jui-toggle ariaLabel="Auto-save" [formControl]="autoSaveControl" />
```

## Without Angular

Load `css/components.css`.

```html
<label class="jui-toggle">
  <input type="checkbox" role="switch" class="jui-toggle__input" name="autosave" />
  <span class="jui-toggle__track" aria-hidden="true"><span class="jui-toggle__thumb"></span></span>
  <span class="jui-toggle__text">
    <span class="jui-toggle__label">Auto-save</span>
    <span class="jui-toggle__desc">Save changes as you type</span>
  </span>
</label>
```

## When To Use

- A setting that takes effect as soon as it is flipped.
- For a choice that waits for a submit button, or for several options in one list, use
  [`jui-checkbox`](/components/checkbox/).
- For a settings screen made of rows, [`jui-settings-group`](/components/settings-group/)
  renders the switches for you.

## Forms

- The value is a boolean. Bind it with `[(ngModel)]`, `[formControl]` or `formControlName`.
  There is no `checked` input and no change output: listen to `(ngModelChange)` or
  `valueChanges`.
- Disable it with the `disabled` input or through the form. Either one is enough.
- `touched` is set on every change and when the switch loses focus.
- `toggle()` on a component reference flips the value; it does nothing while disabled.

## Accessibility

- Screen readers announce a switch that is on or off. <kbd>Space</kbd> flips it.
- The name comes from the text inside the `<label>`, so `description` is read as part of it.
  Keep the description short.
- Without a visible `label`, set `ariaLabel`. When both are set, `ariaLabel` wins, so keep
  the visible words in it.

## API

### `<jui-toggle>`

<!-- api: JuiToggleComponent -->

### Styling hooks

<!-- styling-hooks: toggle -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-border-med` | track when off |
| `--jui-g-hero` | track when on |
| `--jui-c-text-on-hero`, `--jui-shadow-sm` | thumb colour and shadow |
| `--jui-c-primary` | focus ring |
| `--jui-c-text-primary`, `--jui-c-text-muted` | label and description |
| `--jui-s-sm`, `--jui-s-xs` | label and description size |
| `--jui-sp-3` | gap between track and text |
| `--jui-r-pill` | track shape |
| `--jui-dur-std`, `--jui-ease-std`, `--jui-dur-slow`, `--jui-ease-smooth` | track and thumb motion |
