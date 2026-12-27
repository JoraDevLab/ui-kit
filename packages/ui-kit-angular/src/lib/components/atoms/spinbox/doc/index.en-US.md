---
category: Components
subtitle: Spinbox
type: Atoms
title: Spinbox
order: 7
description: A whole-number field with large decrement and increment buttons, bound through Angular forms.
---

`jui-spinbox` is a number field between a `-` and a `+` button. It is a
`ControlValueAccessor` for a number.

```html
<jui-spinbox ariaLabel="Seats" [min]="1" [max]="50" [(ngModel)]="seats" />
<jui-spinbox size="lg" ariaLabel="Estimate" [formControl]="estimate" />
```

It is an Angular-only component: the buttons need its logic.

## When To Use

- A small whole number that changes in steps: seats, guests, minutes, an estimate.
- `size="lg"` for touch screens where the buttons are the main control.
- For large or arbitrary numbers, and for decimals, use
  [`jui-input`](/components/input/) with `type="number"`.

## Value rules

| Action | Result |
| ------ | ------ |
| A button press | Adds or subtracts `step`. Ignored when the result would leave `min`…`max`; the button is disabled only once the value reaches the bound. |
| Typing a number | Rounded to a whole number and clamped to `min`…`max`, applied on change or blur. |
| Clearing the field | The previous value comes back. |
| A value written by the form | Shown as is, without clamping. `null` shows as `0`. |

With `min="0"`, `max="10"` and `step="4"`, the `+` button goes from 0 to 8 and then does
nothing. Pick bounds that the step can reach.

## Forms

- Bind it with `[(ngModel)]`, `[formControl]` or `formControlName`.
- `touched` is set when the number field loses focus. Button presses do not set it.
- Disable it through the form. There is no `disabled` input.
- The component shows no invalid state of its own.

## Accessibility

- The field is a native number input: the arrow keys change the value.
- Name it with `ariaLabel`, or set `inputId` and point your own `<label for>` at it.
- The buttons are named "Decrement" and "Increment". Change them with `decrementLabel` and
  `incrementLabel`, or for the whole app with [`provideJuiLabels`](/guides/localization/).

## API

### `<jui-spinbox>`

<!-- api: JuiSpinboxComponent -->

### Styling hooks

<!-- styling-hooks: spinbox -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-card`, `--jui-c-border-med`, `--jui-c-border` | background, outer border and dividers |
| `--jui-c-brand-subtle`, `--jui-c-brand-border`, `--jui-c-brand-hover` | button idle, hover and active; focused field |
| `--jui-c-text-primary`, `--jui-c-brand-text` | value and focused value |
| `--jui-f-display` | value font |
| `--jui-s-base`, `--jui-s-lg`, `--jui-s-xl`, `--jui-s-2xl`, `--jui-s-3xl` | type per size |
| `--jui-r-md` | corner radius |
| `--jui-sp-1`, `--jui-sp-2` | field padding |
| `--jui-dur-fast`, `--jui-ease-std` | button transition |
