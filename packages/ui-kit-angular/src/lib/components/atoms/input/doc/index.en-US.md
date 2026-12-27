---
category: Components
subtitle: Input
type: Atoms
title: Input
order: 3
description: A labelled single-line field for Angular forms, with a leading icon and an error state.
---

`jui-input` wraps a native `<input>` with a label and an optional leading icon. It is a
`ControlValueAccessor`: bind it with `[(ngModel)]`, `[formControl]` or `formControlName`,
and read the value from the form.

```html
<jui-input label="Project name" placeholder="Website redesign" [(ngModel)]="name" />
<jui-input label="Email" type="email" icon="@" [formControl]="email" />
```

`type` accepts `text`, `number`, `email`, `password` and `search`.

## Clearable

`[clearable]="true"` adds a clear button (×) at the end of the field while it has a value.
The button and <kbd>Escape</kbd> empty the field, write `''` to the form and emit `cleared`;
the focus stays in the field, so the on-screen keyboard stays open. <kbd>Escape</kbd> on an
empty field leaves it (blur) and lets the key through, so an enclosing dialog can close.
The button is named by `clearLabel` (default: the `clear` label, `Clear`): name it after the field, for example
`Clear search`. With `type="search"` the field also gets `enterkeyhint="search"`, and the
browser's own search clear button is hidden.

```html
<jui-input
  type="search"
  ariaLabel="Search projects"
  clearLabel="Clear search"
  [clearable]="true"
  [(ngModel)]="query"
  (cleared)="onCleared()"
/>
```

## Without Angular

The same classes style a plain `<input>`; load `css/components.css`. Mark an invalid field
with `aria-invalid="true"`: the error style hangs off that attribute, there is no error
class.

```html
<div class="jui-input">
  <label class="jui-input__label" for="email">Email</label>
  <div class="jui-input__row">
    <span class="jui-input__icon" aria-hidden="true">@</span>
    <input class="jui-input__field" id="email" type="email" aria-invalid="true" />
  </div>
</div>
```

A clearable field adds `jui-input__row--clearable` on the row and a `jui-input__clear`
button after the field; `hidden` hides it. The CSS only styles the button: showing it while
the field has a value, emptying the field and keeping the focus are your own script
(`jui.js` has no input behaviour).

```html
<div class="jui-input">
  <div class="jui-input__row jui-input__row--clearable">
    <input class="jui-input__field" type="search" aria-label="Search projects" />
    <button class="jui-input__clear" type="button" aria-label="Clear search" hidden>×</button>
  </div>
</div>
```

## When To Use

- A short free-text value: a name, an address, a search term.
- For a whole number in a known range, [`jui-spinbox`](/components/spinbox/) is easier to
  operate on touch.
- For a choice from a fixed list, use [`jui-select`](/components/select/) or
  [`jui-radio-group`](/components/radio/).
- There is no multi-line variant.

## Forms

- The value is always a string, `type="number"` included. Convert it in the form or in the
  component that owns it.
- `null` and `undefined` written by the form show as an empty field.
- `touched` is set when the field loses focus.
- Disable the field through the form: `control.disable()`, or `[disabled]` on an
  `ngModel`. The component has no `disabled` input of its own.
- Native attributes such as `name`, `autocomplete`, `required` and `maxlength` are not
  forwarded to the inner `<input>`. Validate with form validators.

## Accessibility

- `label` renders a `<label for>` tied to the field. Without a visible label, name the field
  with `ariaLabel`, or set `inputId` and point your own `<label for>` at it. A placeholder is
  not a name.
- `ariaDescribedby` takes the ids of a hint or an error message.
- The field gets `aria-invalid="true"` when `error` is true, or when the bound control is
  invalid and the user has touched or changed it. The message is yours to render:

```html
<jui-input label="Email" type="email" [formControl]="email" ariaDescribedby="email-error" />
@if (email.invalid && email.touched) {
  <p id="email-error">Enter an email address.</p>
}
```

- The icon is decorative and hidden from assistive technology.

## API

### `<jui-input>`

<!-- api: JuiInputComponent -->

### Styling hooks

<!-- styling-hooks: input -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-border-med` | field border |
| `--jui-c-brand` | border on focus; clear button focus ring |
| `--jui-c-brand-subtle`, `--jui-c-brand-hover` | clear button disc; on hover |
| `--jui-c-primary` | focus ring |
| `--jui-c-danger`, `--jui-c-danger-bg` | invalid border, ring and fill |
| `--jui-c-text-primary`, `--jui-c-text-secondary`, `--jui-c-text-muted` | value and hovered clear glyph; label; placeholder, icon and clear glyph |
| `--jui-f-body`, `--jui-s-sm`, `--jui-s-xs` | value and label type |
| `--jui-r-md` | corner radius |
| `--jui-shadow-sm` | elevation |
| `--jui-sp-1`, `--jui-sp-3` | label gap and field padding |
| `--jui-dur-std`, `--jui-dur-fast`, `--jui-ease-std` | focus transition; clear button hover |

The field background follows the mode through a private token; it is not a styling hook.
