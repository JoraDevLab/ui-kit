---
category: Components
subtitle: Stat card
type: Molecules
title: Stat Card
order: 2
description: A metric tile with a label, a large value, an optional icon and the change since the last period.
---

`jui-stat-card` shows one number with its label. Format the value yourself and pass it
as a string.

```html
<jui-stat-card label="Open tasks" value="24" delta="+4" deltaDirection="up" sub="this week" />
```

## Variants

| Variant | Look |
| ------- | ---- |
| `default` | card surface with a border |
| `hero` | filled with the hero gradient; for the one figure that matters most |
| `tinted` | soft palette tint |

`gradientText` fills the value with the hero gradient on a `default` or `tinted` card.

## Without Angular

Load `css/components.css`.

```html
<div class="jui-stat-card">
  <div class="jui-stat-card__label">Open tasks</div>
  <div class="jui-stat-card__value">24</div>
  <div class="jui-stat-card__sub">
    <span class="jui-stat-card__delta jui-stat-card__delta--up">+4</span>
    this week
  </div>
</div>
```

## When To Use

- A row or grid of headline figures at the top of a page.
- For progress towards a total, use [`jui-progress`](/components/progress/).
- For a row the user can open, use [`jui-list-card`](/components/list-card/).

## Accessibility

- The card is plain text, read in the order label, value, delta, caption.
- `deltaDirection` only colours the delta. Include the sign or a word in `delta`, so the
  direction does not depend on colour.
- `up` is green and `down` is red. When a falling number is good news, such as an error
  rate, set the direction that gives the right colour. The sign in `delta` shows which way
  the number moved.
- Check the contrast of small text on the `hero` variant in every palette you ship.

## API

### `<jui-stat-card>`

<!-- api: JuiStatCardComponent -->

### Types

<!-- covers: JuiStatCardVariant -->

`JuiStatCardVariant` is `'default' | 'hero' | 'tinted'`.

### Styling hooks

<!-- styling-hooks: stat-card -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-card`, `--jui-c-border`, `--jui-shadow-sm` | default surface |
| `--jui-g-hero`, `--jui-glow-hero-themed`, `--jui-c-text-on-hero` | `hero` variant; gradient value |
| `--jui-c-brand-border` | `tinted` border |
| `--jui-c-brand-subtle`, `--jui-c-brand-glyph` | icon plate and line icons |
| `--jui-c-text-primary`, `--jui-c-text-muted` | value; label and caption |
| `--jui-c-success-text`, `--jui-c-danger-text` | rising and falling delta |
| `--jui-f-display`, `--jui-s-3xl`, `--jui-s-xs` | value, label and caption type |
| `--jui-r-lg`, `--jui-r-sm` | card and icon plate corners |
| `--jui-sp-2` … `--jui-sp-5` | padding and spacing |
