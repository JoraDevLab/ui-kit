---
category: Components
subtitle: Tag filter
type: Molecules
title: Tag Filter
order: 6
description: A filter button that opens a searchable tag list, as a dropdown on wide screens and a bottom sheet on narrow ones.
---

`jui-tag-filter` lets the user narrow a list by tags. A button opens a search field and a
list of checkboxes. Every tick takes effect at once; there is no apply step.

```html
<jui-tag-filter [tags]="allTags" [selected]="selected()" (selectionChange)="selected.set($event)" />
```

The parent owns the selection and does the filtering.

It is an Angular-only component.

## Behaviour

| Viewport | The list opens as | Closes on |
| -------- | ----------------- | --------- |
| 1024&nbsp;px and wider | a dropdown under the button | the button, a click outside, <kbd>Escape</kbd> |
| narrower | a [bottom sheet](/components/bottom-sheet/) | its close button, the backdrop, <kbd>Escape</kbd> |

- The viewport is measured when the component starts and again after a resize.
- Search matches any part of a tag, ignoring case. Closing the list clears the search.
- The button reads "Filter by tags", or "Tags (2)" with a counter once something is picked.
  "Clear all" appears then and emits an empty array.
- The texts are English by default. Translate them with [`provideJuiLabels`](/guides/localization/)
  (`tagFilter…` keys).
- The dropdown is positioned inside the component, so an ancestor with `overflow: hidden`
  clips it.
- During server rendering only the button is rendered.

## When To Use

- Filtering by many tags where several can be active.
- For up to about six options that should stay visible, use a row of
  [chips](/components/chip/).
- For one value from a list, use [`jui-select`](/components/select/).

## Accessibility

- The button has `aria-expanded`.
- The search field is named "Search tags" and each checkbox is named by its tag.
- <kbd>Escape</kbd> pressed inside the dropdown or on the button closes it and returns focus
  to the button.
- The dropdown does not move focus into itself or trap it: <kbd>Tab</kbd> walks into the
  list after the button. The bottom sheet traps focus.

## API

### `<jui-tag-filter>`

<!-- api: JuiTagFilterComponent -->

### Styling hooks

<!-- styling-hooks: tag-filter -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-card`, `--jui-c-border`, `--jui-shadow-md` | button and dropdown surface |
| `--jui-c-brand`, `--jui-c-brand-border`, `--jui-c-brand-subtle`, `--jui-c-brand-text` | open and hovered button, counter, row hover |
| `--jui-c-text-primary`, `--jui-c-text-secondary`, `--jui-c-text-muted`, `--jui-c-text-on-hero` | tag names; button text; empty message; counter text |
| `--jui-r-xs`, `--jui-r-sm`, `--jui-r-md`, `--jui-r-pill` | corners |
| `--jui-sp-1` … `--jui-sp-4` | padding and gaps |
| `--jui-s-sm`, `--jui-s-xs` | text sizes |
| `--jui-dur-fast`, `--jui-ease-std` | transitions |

The list also uses `jui-input`, `jui-checkbox` and, on narrow screens,
`jui-bottom-sheet`; their pages list their own tokens.
