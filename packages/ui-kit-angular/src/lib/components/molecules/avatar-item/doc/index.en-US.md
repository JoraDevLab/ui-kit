---
category: Components
subtitle: Avatar item
type: Molecules
title: Avatar Item
order: 3
description: A compact person or team row with an initials avatar, a meta line, tags and an optional rank.
---

`jui-avatar-item` is a single row: a coloured circle with initials, a name, a meta line, up
to three tags and, on the trailing edge, a rank.

```html
<jui-avatar-item initials="AM" name="Alice Martin" meta="Design" [rank]="1" [tags]="['lead']" />
```

## Without Angular

Load `css/components.css`.

```html
<div class="jui-avatar-item">
  <div class="jui-avatar-item__avatar" style="background: var(--jui-g-hero)" aria-hidden="true">AM</div>
  <div class="jui-avatar-item__info">
    <div class="jui-avatar-item__name">Alice Martin</div>
    <div class="jui-avatar-item__meta">Design</div>
    <div class="jui-avatar-item__tags"><span class="jui-avatar-item__tag">lead</span></div>
  </div>
  <div class="jui-avatar-item__rank">1</div>
</div>
```

## When To Use

- Dense lists of people or teams: search results, a leaderboard, members of a group.
- When the entry has actions (edit, remove, select), use
  [`jui-avatar-card`](/components/avatar-card/).

## Accessibility

- The row reacts to clicks only: it has no role and no tab stop. If you use `(clicked)`,
  add `role="button"`, `tabindex="0"` and handlers for <kbd>Enter</kbd> and
  <kbd>Space</kbd> on the element.
- The initials and the rank are read as text. Give the rank its meaning in `meta` or in a
  heading above the list.

## API

### `<jui-avatar-item>`

<!-- api: JuiAvatarItemComponent -->

`avatarGradient` accepts any CSS background value.

### Content

One unnamed slot, appended at the end of the row, after the rank.

### Styling hooks

<!-- styling-hooks: avatar-item -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-card`, `--jui-c-border` | background and border |
| `--jui-c-brand-border`, `--jui-c-brand-subtle`, `--jui-c-brand-text` | hover, tags and rank |
| `--jui-c-text-on-hero`, `--jui-c-text-muted` | initials; meta line |
| `--jui-f-display` | initials font |
| `--jui-r-sm`, `--jui-r-md`, `--jui-r-pill` | corners |
| `--jui-shadow-sm`, `--jui-shadow-md` | elevation, idle and hover |
| `--jui-sp-3`, `--jui-sp-4` | padding and gap |
| `--jui-s-sm`, `--jui-s-xs` | name, meta and tag size |
| `--jui-dur-std`, `--jui-ease-std` | hover transition |
