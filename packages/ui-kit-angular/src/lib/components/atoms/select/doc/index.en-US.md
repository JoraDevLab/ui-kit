---
category: Components
subtitle: Select
type: Atoms
title: Select
order: 2
description: A labelled native select for Angular forms, with a placeholder option and theme-aware styling.
---

`jui-select` wraps a native `<select>`. The browser draws the option list, so it works with
the keyboard, screen readers and the platform picker on phones; the kit styles only the
closed field. It is a `ControlValueAccessor`: bind it with `[(ngModel)]`, `[formControl]` or
`formControlName`, and read the value from the form.

```html
<jui-select label="Layout" [options]="layouts" [(ngModel)]="layout" />
```

```ts
layouts: JuiSelectOption[] = [
  { value: 'board', label: 'Board' },
  { value: 'list', label: 'List' },
];
```

Values are strings. Map them to your own types in the form or the component that owns it.

## Without Angular

The same classes style a plain `<select>`; load `css/components.css`. The placeholder is a
disabled option with an empty value, selected until the user picks something.

```html
<div class="jui-select">
  <label class="jui-select__label" for="layout">Layout</label>
  <select class="jui-select__field" id="layout" name="layout">
    <option value="" disabled selected>Choose a layout</option>
    <option value="board">Board</option>
    <option value="list">List</option>
  </select>
</div>
```

## When To Use

- Picking one value from a short, fixed list: five to fifteen options.
- For two to four options that should all stay visible, use `jui-radio-group` or
  `jui-radio-card-group`.
- For an on/off choice, use `jui-toggle` or `jui-checkbox`.
- There is no search, multiple selection or custom option markup: the list is the browser's.

## Forms

- The value is `''` until an option is picked; the placeholder option shows meanwhile. Its text is
  `placeholder`, or the `selectPlaceholder` label from [`provideJuiLabels`](/guides/localization/).
  `Validators.required` treats `''` as empty.
- `touched` is set when the field loses focus.
- Disable the field through the form: `control.disable()`, or `[disabled]` on an
  `ngModel`. The component has no `disabled` input of its own.

## Accessibility

- It is a native `<select>`, so the keyboard is the browser's: arrow keys change the
  value, typing a letter jumps to a matching option, and the platform's shortcut opens the
  list.
- `label` renders a `<label for>` tied to the field. Without a visible label, name the field
  with `ariaLabel`, or set `selectId` and point your own `<label for>` at it.
- The placeholder option is disabled, so it is announced but cannot be picked.
- Bound to a form, the field gets `aria-invalid="true"` once its control is invalid and
  touched or changed. The message is yours to render; tie it to the field with
  `ariaDescribedby`:

```html
<jui-select label="Priority" [options]="priorities" [formControl]="priority" ariaDescribedby="priority-error" />
@if (priority.invalid && priority.touched) {
  <p id="priority-error">Pick a priority.</p>
}
```

## API

### `<jui-select>`

<!-- api: JuiSelectComponent -->

### `JuiSelectOption`

<!-- api: JuiSelectOption -->

### Styling hooks

<!-- styling-hooks: select -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-border-med` | field border |
| `--jui-c-brand` | border on focus |
| `--jui-c-primary` | focus ring |
| `--jui-c-text-primary`, `--jui-c-text-secondary` | value and label colour |
| `--jui-f-body`, `--jui-s-sm`, `--jui-s-xs` | value and label type |
| `--jui-r-md` | corner radius |
| `--jui-shadow-sm` | elevation |
| `--jui-sp-1`, `--jui-sp-3` | label gap and field padding |
| `--jui-dur-std`, `--jui-ease-std` | focus transition |

The field background follows the mode through a private token; it is not a styling hook.
