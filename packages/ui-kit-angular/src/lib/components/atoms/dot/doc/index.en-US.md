---
category: Components
subtitle: Dot
type: Atoms
title: Dot
order: 9
description: A 6px status indicator in one of five semantic colours.
---

`jui-dot` is a small round marker that sits next to a word. It has one input.

```html
<jui-dot status="success" aria-hidden="true" /> Online
```

## Without Angular

Load `css/components.css`.

```html
<span class="jui-dot jui-dot--success" aria-hidden="true"></span> Online
```

## When To Use

- Marking the state of a row or a name where a [badge](/components/badge/) would take too
  much room.
- Inside a chip, pass `dotStatus` to [`button[juiChip]`](/components/chip/) and it renders
  the dot for you.
- Put text next to it. Colour alone does not tell every user the state.

## Accessibility

The host has `role="status"` and an `aria-label` equal to the `status` value, so a screen
reader may announce the English word `success` or `danger`. The label cannot be changed.

When the text next to the dot already says the state, hide the dot with
`aria-hidden="true"` on the element, as in the examples on this page.

## API

### `<jui-dot>`

<!-- api: JuiDotComponent -->

### Types

<!-- covers: JuiDotStatus -->

`JuiDotStatus` is the union of the five status names.

### Styling hooks

<!-- styling-hooks: dot -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-success`, `--jui-c-warning`, `--jui-c-danger`, `--jui-c-info` | the four semantic statuses |
| `--jui-c-brand` | `brand` |
