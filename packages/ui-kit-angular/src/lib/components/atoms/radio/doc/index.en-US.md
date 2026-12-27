---
category: Components
subtitle: Radio
type: Atoms
title: Radio
order: 6
description: Native radio buttons and the group that names and lays them out, with the checked state owned by the parent.
---

`jui-radio` is a `<label>` around a native `<input type="radio">`. `jui-radio-group` stacks
radios in a column, gives them a shared native `name` and marks itself as a `radiogroup`.

The parent owns the selection: each radio takes `[active]` and reports a pick through
`(selected)`.

```html
<jui-radio-group aria-label="Export format">
  @for (format of formats; track format) {
    <jui-radio
      [value]="format"
      [label]="format"
      [active]="selected() === format"
      (selected)="selected.set($event)"
    />
  }
</jui-radio-group>
```

If the parent ignores `(selected)`, the previous radio stays checked. That lets you ask for
confirmation before the value changes.

`jui-radio` is not a `ControlValueAccessor`: `ngModel` and `formControl` do not bind to it.

## Without Angular

Load `css/components.css`. Radios with the same `name` form one native group.

```html
<div class="jui-radio-group" role="radiogroup" aria-label="Export format">
  <label class="jui-radio">
    <input type="radio" class="jui-radio__input" name="format" value="csv" checked />
    <span class="jui-radio__dot" aria-hidden="true"></span>
    <span class="jui-radio__label">CSV</span>
  </label>
  <label class="jui-radio">
    <input type="radio" class="jui-radio__input" name="format" value="json" />
    <span class="jui-radio__dot" aria-hidden="true"></span>
    <span class="jui-radio__label">JSON</span>
  </label>
</div>
```

## When To Use

- One choice out of two to five options that should all stay visible.
- When each option needs a description or an icon, use
  [`jui-radio-card`](/components/radio-card/).
- For longer lists, use [`jui-select`](/components/select/).

## Accessibility

- Native radios: <kbd>Tab</kbd> enters the group at the checked radio, the arrow keys move
  between radios and pick them.
- The group has no visible heading of its own. Name it with `aria-label`, or point
  `aria-labelledby` at your heading.
- An arrow key picks the next radio, so `(selected)` fires while the user moves through the
  list. Do not start an expensive or irreversible action from it.

## API

### `<jui-radio-group>`

<!-- api: JuiRadioGroupComponent -->

### `<jui-radio>`

<!-- api: JuiRadioComponent -->

A radio outside a group needs its own `name` to join other radios.

### Content

`jui-radio` has one unnamed slot inside the `<label>`, after `label`. `jui-radio-group`
projects its radios.

### Styling hooks

<!-- styling-hooks: radio, radio-group -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-border-med` | unchecked ring |
| `--jui-c-brand`, `--jui-g-hero` | checked ring and dot |
| `--jui-c-brand-subtle` | row hover |
| `--jui-c-primary` | focus ring |
| `--jui-c-text-primary` | label colour |
| `--jui-r-md` | row corners |
| `--jui-sp-2`, `--jui-sp-3` | group gap, row padding and gap |
| `--jui-s-sm` | label font size |
| `--jui-dur-std`, `--jui-dur-fast`, `--jui-ease-std` | dot and hover transitions |
