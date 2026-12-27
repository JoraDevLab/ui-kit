---
category: Components
subtitle: Topbar
type: Layout
title: Topbar
order: 1
description: A sticky page header with a title, a subtitle, a leading slot and a row of actions.
---

`jui-topbar` is the header of a page. It sticks to the top of the scrolling container,
shows the title and subtitle, and takes your controls on both sides.

```html
<jui-topbar title="Projects" subtitle="12 active">
  <jui-desktop-back-button leading title="Home" (clicked)="goHome()" />
  <button actions juiButton size="sm">New project</button>
</jui-topbar>
```

## Without Angular

Load `css/components.css`.

```html
<header class="jui-topbar">
  <div class="jui-topbar__left">
    <div class="jui-topbar__text">
      <h1 class="jui-topbar__title">Projects</h1>
      <div class="jui-topbar__subtitle">12 active</div>
    </div>
  </div>
  <div class="jui-topbar__actions">
    <button type="button" class="jui-btn jui-btn--hero jui-btn--sm">New project</button>
  </div>
</header>
```

## When To Use

- One per page, above the content, in the column next to the
  [sidebar](/components/sidebar/).
- The bar is at least 60&nbsp;px tall and grows with larger text.
- A long title is cut with an ellipsis. The actions keep their width, so keep them few on
  narrow screens.

## Accessibility

- The title is styled text, not a heading, and the host is not a landmark. Wrap the bar in
  `<header>`, and make sure the page has a heading: put a visually hidden `<h1>` in the
  content if there is no other.
- The title is drawn as gradient text. Check that it stays readable in every palette you
  ship, and in forced-colours mode.

## API

### `<jui-topbar>`

<!-- api: JuiTopbarComponent -->

### Content

| Slot | Description |
| ---- | ----------- |
| `[leading]` | Before the title: a back button, a menu button, a logo. |
| `[actions]` | The trailing row. |
| default | Added to the trailing row, after `[actions]`. |

### Styling hooks

<!-- styling-hooks: topbar -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-surface`, `--jui-c-border`, `--jui-shadow-sm` | bar surface, bottom edge and shadow |
| `--jui-g-hero` | title gradient |
| `--jui-c-text-muted` | subtitle |
| `--jui-f-display`, `--jui-s-2xl`, `--jui-s-xs` | title and subtitle type |
| `--jui-sp-2`, `--jui-sp-3`, `--jui-sp-8` | gaps and side padding |
