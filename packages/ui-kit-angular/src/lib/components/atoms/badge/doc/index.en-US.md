---
category: Components
subtitle: Badge
type: Atoms
title: Badge
order: 8
description: A short, read-only status label in seven colour variants, with an optional leading dot.
---

`jui-badge` labels the state of something next to it: "Live", "Draft", "Overdue". The text
is projected, the colour comes from `variant`, and `showDot` adds a dot in the same colour
as the text. A badge is not interactive.

```html
<jui-badge variant="success" [showDot]="true">Live</jui-badge>
<jui-badge variant="neutral">Draft</jui-badge>
```

## Without Angular

Load `css/components.css` and write the classes yourself. The dot is an empty element
before the text.

```html
<span class="jui-badge jui-badge--success"><span class="jui-badge__dot"></span>Live</span>
<span class="jui-badge jui-badge--neutral">Draft</span>
```

## When To Use

- A status or category that the user reads and does not change.
- `success`, `warning`, `danger` and `info` for states with that meaning; these colours do
  not move with the palette.
- `brand` (the default), `hero` and `neutral` for categories and counters. `hero` is the
  loudest: keep it to one per view.
- If the label can be clicked to filter or toggle, use [`button[juiChip]`](/components/chip/).

## Accessibility

- The badge is plain text. Write the state in words, since colour alone does not carry it.
- The dot is decorative.
- It is not a live region: a screen reader does not announce a change of text or variant.
  Announce the change elsewhere, for example with a [toast](/components/toast/).

## API

### `<jui-badge>`

<!-- api: JuiBadgeComponent -->

### Types

<!-- covers: JuiBadgeVariant -->

`JuiBadgeVariant` is the union of the seven variant names.

### Content

One unnamed slot, rendered after the dot.

### Styling hooks

<!-- styling-hooks: badge -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-brand-subtle`, `--jui-c-brand-border`, `--jui-c-brand-text` | `brand` fill, border and text |
| `--jui-c-border-med`, `--jui-c-text-muted` | `neutral` border and text |
| `--jui-g-hero`, `--jui-c-text-on-hero` | `hero` fill and text |
| `--jui-c-success`, `--jui-c-success-bg`, `--jui-c-success-text` | `success` border, fill and text |
| `--jui-c-warning`, `--jui-c-warning-bg`, `--jui-c-warning-text` | `warning` border, fill and text |
| `--jui-c-danger`, `--jui-c-danger-bg`, `--jui-c-danger-text` | `danger` border, fill and text |
| `--jui-c-info`, `--jui-c-info-bg`, `--jui-c-info-text` | `info` border, fill and text |
| `--jui-r-pill` | corner radius |
| `--jui-s-xs` | font size |
