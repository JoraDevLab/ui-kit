---
category: Components
subtitle: Combobox
type: Molecules
title: Combobox
order: 15
description: A select with a search field, for long lists, with optional markup (a flag, an avatar) before each option.
---

`jui-combobox` is a select the user can type into: the text filters the options, the arrow
keys or the pointer pick one. Use it where a `jui-select` list is too long to scan, such as
countries, people or time zones. It is a `ControlValueAccessor`: bind it with `[(ngModel)]`,
`[formControl]` or `formControlName`, and read the value from the form.

```html
<jui-combobox label="Country" [options]="countries" [(ngModel)]="country" />
```

```ts
countries: JuiComboboxOption[] = [
  { value: 'IRL', label: 'Ireland', keywords: ['Republic of Ireland', 'Eire'] },
  { value: 'NLD', label: 'Netherlands', keywords: ['Holland'] },
];
```

The list opens under the field, in the flow of the page: it pushes the content below it down
instead of floating over it, so a scrolling container such as a modal body never clips it,
and no overlay layer is needed.

## When To Use

- Picking one value from a long list, roughly twenty options or more, where the user knows
  the name they want.
- For a short, fixed list, use `jui-select`: the platform picker is quicker on phones.
- There is no multiple selection and no free text: the value is always one of the options,
  or `''`.

## Search

- Typing filters the options, ignoring case and accents: `cote` finds `Côte d'Ivoire`.
- Results are ranked: the label starts with the text, then a word of the label does, then the
  label contains it, then a `keyword` starts a word with it. Within a rank, the order of
  `options` is kept.
- `keywords` are searched but never shown: former names, abbreviations, codes. A keyword
  matches from the start of one of its words only, so a hidden match never looks random.
- The same filter is exported as `juiFilterComboboxOptions(options, query)`, with the text
  normalisation it uses, `juiNormalizeComboboxText(text)`, for a page that filters elsewhere
  the same way.

<!-- covers: juiFilterComboboxOptions, juiNormalizeComboboxText -->

## Markup before an option

Put an `ng-template` named `#optionPrefix` inside the component. It is drawn before the label
of every option and before the picked value in the closed field; its context is the option.
The kit does not style its content: size it in your component.

```html
<jui-combobox label="Country" [options]="countries" [(ngModel)]="country">
  <ng-template #optionPrefix let-option>
    <span class="country-code" aria-hidden="true">{{ option.value }}</span>
  </ng-template>
</jui-combobox>
```

### `JuiComboboxOptionContext`

<!-- api: JuiComboboxOptionContext -->

## Forms

- The value is `''` until an option is picked; the placeholder shows meanwhile.
  `Validators.required` treats `''` as empty.
- An option with the value `''` (such as "None") clears the field: picking it sets `''`, and
  the closed field shows the placeholder again.
- `touched` is set when the field loses focus.
- Disable the field through the form: `control.disable()`, or `[disabled]` on an `ngModel`.

## Keyboard and pointer

- A click, <kbd>↓</kbd> or <kbd>↑</kbd> opens the list, with the picked option highlighted
  and centred. Typing opens it too.
- <kbd>↓</kbd> <kbd>↑</kbd> move the highlight, <kbd>Page Down</kbd> <kbd>Page Up</kbd> by ten;
  <kbd>Enter</kbd> picks the highlighted option.
- <kbd>Escape</kbd> closes the list without a change. It stops there: a modal or sheet that
  closes on <kbd>Escape</kbd> stays open. With the list closed, <kbd>Escape</kbd> passes on.
- <kbd>Tab</kbd>, a click outside or a tap outside close the list without a change.
- The focus never leaves the input: pressing an option does not blur it, so the field works
  inside a focus trap.

## Accessibility

- The input has `role="combobox"`, `aria-expanded`, `aria-controls` and
  `aria-activedescendant` pointing at the highlighted option; the list is a `listbox` named
  after the label, and the picked option has `aria-selected="true"`.
- `label` renders a `<label for>` tied to the input. Without a visible label, name the field
  with `ariaLabel`, or set `comboboxId` and point your own `<label for>` at it.
- When nothing matches, `emptyText` is shown with `role="status"`, so it is announced.
- Bound to a form, the input gets `aria-invalid="true"` once its control is invalid and touched
  or changed. Tie your message to it with `ariaDescribedby`.

## API

### `<jui-combobox>`

<!-- api: JuiComboboxComponent -->

### `JuiComboboxOption`

<!-- api: JuiComboboxOption -->

### Styling hooks

<!-- styling-hooks: combobox -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-border-med` | field and list border |
| `--jui-c-brand` | border on focus, check mark |
| `--jui-c-primary` | focus ring, highlighted option |
| `--jui-c-danger`, `--jui-c-danger-bg` | invalid field |
| `--jui-c-text-primary`, `--jui-c-text-secondary`, `--jui-c-text-muted` | value, label, placeholder and chevron colour |
| `--jui-f-body`, `--jui-s-sm`, `--jui-s-xs` | value, option and label type |
| `--jui-r-md`, `--jui-r-sm` | corner radius of the field and list, of an option |
| `--jui-shadow-sm`, `--jui-shadow-md` | elevation of the field, of the list |
| `--jui-sp-1`, `--jui-sp-2`, `--jui-sp-3` | gaps and padding |
| `--jui-dur-std`, `--jui-ease-std` | focus and chevron transition |

The field and list background follow the mode through the same private token as `jui-select`;
it is not a styling hook.
