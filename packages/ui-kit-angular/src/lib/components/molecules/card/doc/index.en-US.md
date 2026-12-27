---
category: Components
subtitle: Card
type: Molecules
title: Card
order: 0
description: A themed surface container with seven variants, from flat default to glass and gradient hero.
---

`jui-card` is the kit's surface primitive. It renders nothing but a styled host
with a single projected slot: no header, no footer, no padding opinions beyond
the variant. Everything structural is your markup.

Cards hold different kinds of content, so there is no fixed header, body and
footer skeleton. Compose your own, or use `jui-list-card`,
`jui-stat-card` or `jui-avatar-card`, which add structure on top of the same
tokens.

## When To Use

- Any grouped block of content that needs elevation or a tinted background.
- `variant="glass"` over a gradient or image background; it uses `backdrop-filter`.
- `variant="hero"` for the one promoted block on a screen (gradient background).
- `variant="ghost"` when you want the card's padding and grid position but no
  visible surface. It keeps rows aligned without drawing a box.

## Variants

| Variant | What changes |
| ------- | ------------ |
| `default` | `--jui-c-card` background, `--jui-c-border`, `--jui-shadow-sm` |
| `sm` | Same surface, tighter padding (`--jui-sp-3` / `--jui-sp-4`) |
| `glass` | `--jui-c-card-glass` with `backdrop-filter: var(--jui-glass-blur)` and a `--jui-c-border-med` border |
| `tinted` | Palette tint fill with a `--jui-c-brand-border` outline |
| `hero` | Full `--jui-g-hero` gradient, no border, `--jui-c-text-on-hero` text |
| `ghost` | Transparent: spacing only, no surface |
| `primary` | Palette tint fill with a `--jui-c-brand-border` outline and a palette-tinted shadow |

## Composition

Cards nest. A `default` card containing `sm` cards is the standard list pattern,
and `tinted` reads as a callout inside a `default` card.

Cards do not manage elevation, though: a `default` card inside another
`default` card gives two identical surfaces with a doubled border. Use `sm` for
list rows, `tinted` for callouts, or `ghost` when the inner block needs no
surface at all.

## API

### `<jui-card>`

<!-- api: JuiCardComponent -->

### Types

<!-- covers: JuiCardVariant -->

`JuiCardVariant` is the union of the seven variant names.

### Content

One unnamed slot, projected verbatim.

### Styling hooks

<!-- styling-hooks: card -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-card` | `default` / `sm` background |
| `--jui-c-card-glass`, `--jui-glass-blur` | `glass` background and backdrop filter |
| `--jui-c-brand-border` | `tinted` and `primary` outline |
| `--jui-c-primary` | `primary` shadow |
| `--jui-g-hero`, `--jui-c-text-on-hero`, `--jui-glow-hero-themed` | `hero` |
| `--jui-c-border`, `--jui-c-border-med` | card border |
| `--jui-r-lg` | corner radius |
| `--jui-sp-3` … `--jui-sp-5` | padding per variant |
| `--jui-shadow-sm` | elevation |

The palette tint of `tinted` and `primary` is a private token; it is not a styling hook.
