---
category: Components
subtitle: Checkbox
type: Atoms
title: Checkbox
order: 4
description: A native checkbox with a themed box and a label, bound through Angular forms.
---

`jui-checkbox` is a `<label>` around a native `<input type="checkbox">`. The whole row is
the hit area. It is a `ControlValueAccessor` for a boolean: bind it with `[(ngModel)]`,
`[formControl]` or `formControlName`.

```html
<jui-checkbox label="Send me a weekly summary" [(ngModel)]="weekly" />
<jui-checkbox [formControl]="terms">I accept the <a href="/terms">terms</a></jui-checkbox>
```

## Without Angular

Load `css/components.css`. The input is visually hidden and the box next to it mirrors its
state.

```html
<label class="jui-checkbox">
  <input type="checkbox" class="jui-checkbox__input" name="weekly" />
  <span class="jui-checkbox__box" aria-hidden="true">&check;</span>
  <span class="jui-checkbox__label">Send me a weekly summary</span>
</label>
```

## When To Use

- Choosing any number of options from a list.
- A single yes or no that takes effect when the form is submitted.
- For a setting that applies at once, use [`jui-toggle`](/components/toggle/).
- There is no indeterminate state.

## Forms

- The value is a boolean. `null` and `undefined` written by the form leave the box
  unchecked.
- `Validators.requiredTrue` requires the box to be ticked.
- `touched` is set on every change and when the box loses focus.
- There is no `checked` and no `disabled` input. Set both through the form:
  `[ngModel]`, `[disabled]` on an `ngModel`, or `control.disable()`.
- `toggle()` on a component reference flips the value the same way a click does.

## Accessibility

- It is a native checkbox: <kbd>Tab</kbd> reaches it and <kbd>Space</kbd> toggles it.
- The name is the text inside the `<label>`: `label` plus projected content. When there is
  no visible text, set `ariaLabel`.
- Interactive content inside the label, such as a link, keeps its own click and does not
  toggle the box.

## API

### `<jui-checkbox>`

<!-- api: JuiCheckboxComponent -->

### Content

One unnamed slot inside the `<label>`, after `label`. Wrap projected text in an element with the
`jui-checkbox__label` class to give it the label's type.

### Styling hooks

<!-- styling-hooks: checkbox -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-border-med` | unchecked border |
| `--jui-g-hero`, `--jui-c-text-on-hero` | checked fill and check mark |
| `--jui-c-primary` | focus ring |
| `--jui-c-text-primary` | label colour |
| `--jui-r-xs` | box corners |
| `--jui-sp-2`, `--jui-sp-3` | row padding and gap |
| `--jui-s-sm` | label font size |
| `--jui-dur-std`, `--jui-ease-std` | state transition |
