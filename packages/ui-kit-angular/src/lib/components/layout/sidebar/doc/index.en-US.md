---
category: Components
subtitle: Sidebar
type: Layout
title: Sidebar
order: 0
description: The app's navigation column, with brand header, grouped links, an active-link rule, router hand-off and a collapsed icon rail.
---

`jui-sidebar` is the navigation column of a desktop layout: a brand header, groups of
links and an optional footer row. You pass the links as data and the current path as
`activeHref`; the component works out which link is active and marks it with
`aria-current="page"`.

```html
<jui-sidebar brandName="Acme" brandIcon="A" [sections]="sections" [activeHref]="path()" />
```

The sidebar is 220&nbsp;px wide and as tall as its container (`height: 100%`), so put it in a
flex row or a grid cell that has a height.

## Without Angular

The markup the component renders is the contract; load `css/components.css`. Mark the
active link with `jui-sidebar__link--active` and `aria-current="page"` yourself.

```html
<aside class="jui-sidebar">
  <div class="jui-sidebar__brand">
    <div class="jui-sidebar__brand-row">
      <div class="jui-sidebar__brand-icon">A</div>
      <div class="jui-sidebar__brand-name">Acme</div>
    </div>
  </div>
  <nav class="jui-sidebar__nav" aria-label="Main">
    <div class="jui-sidebar__section" id="nav-work">Work</div>
    <div class="jui-sidebar__links" role="group" aria-labelledby="nav-work">
      <a class="jui-sidebar__link jui-sidebar__link--active" href="/projects" aria-current="page">
        <span class="jui-sidebar__link-label">Projects</span>
      </a>
      <span class="jui-sidebar__link jui-sidebar__link--static">
        <span class="jui-sidebar__link-label">Reports</span>
      </span>
    </div>
  </nav>
</aside>
```

Add `jui-sidebar--collapsed` to the root for the icon rail; keep the labels in the markup,
the class hides them from sight only.

## When To Use

- Primary navigation of a desktop or tablet layout with more than four or five
  destinations.
- On phones, hide it and use a tab bar or a bottom sheet: the sidebar has no off-canvas
  mode of its own.
- For in-page navigation (sections of one page), use a table of contents instead.

## Navigation

Links are plain `<a href>`, so without a router a click loads the page. With a router, set
`interceptNavigation` and navigate in `(navigate)`; feed the router's URL back into
`activeHref`:

```html
<jui-sidebar
  [sections]="sections"
  [activeHref]="url()"
  [interceptNavigation]="true"
  (navigate)="router.navigateByUrl($event.href!)"
/>
```

Only a plain left click (or <kbd>Enter</kbd>) is intercepted. <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>
or <kbd>Shift</kbd> with a click and the middle button still open a new tab or window, since
the `href` is real.

`activeHref` matches by prefix: `/projects` is active on `/projects/42`. `/` matches
only exactly, so the home link does not light up everywhere. To override the rule
for one link, set its `active` field.

An item without `href` renders as text, not a link: it is not focusable and does not
react to the pointer. Use it for a destination that is not available yet.

## Accessibility

- Links are native `<a>` elements: <kbd>Tab</kbd> reaches each one, <kbd>Enter</kbd>
  follows it. The active link carries `aria-current="page"`.
- Each section's links form a group named by the section title (`role="group"` with
  `aria-labelledby`), so a screen reader announces "Work, group" on entering it.
- The `<nav>` is a navigation landmark. If the page has more than one, give this one a name
  with `navLabel`, such as "Main".
- **Collapsed rail:** the labels are hidden from sight only, so each link keeps its name;
  the icons are decorative. A `title` shows the label on hover.

## API

### `<jui-sidebar>`

<!-- api: JuiSidebarComponent -->

### `JuiNavSection`

<!-- api: JuiNavSection -->

### `JuiNavLink`

<!-- api: JuiNavLink -->

### Content

| Slot | Description |
| ---- | ----------- |
| default | Rendered inside the `<nav>`, after the sections. |
| `[footer]` | The bottom row, under a divider: a user menu, a collapse toggle. |

### Styling hooks

<!-- styling-hooks: sidebar -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-surface`, `--jui-c-border` | background, right border and dividers |
| `--jui-g-hero`, `--jui-glow-hero-themed`, `--jui-c-text-on-hero` | brand plate and the gradient brand name |
| `--jui-f-display`, `--jui-f-mono` | brand name; version and section titles |
| `--jui-c-text-primary`, `--jui-c-text-muted` | link text; version and section titles |
| `--jui-c-brand-text`, `--jui-c-brand-subtle` | hovered and active link |
| `--jui-s-sm`, `--jui-s-lg` | link label; icon size in the rail |
| `--jui-r-sm`, `--jui-r-xs` | brand plate and link corners |
| `--jui-sp-1` … `--jui-sp-5` | padding and gaps |
| `--jui-dur-fast`, `--jui-ease-std` | link hover transition |
