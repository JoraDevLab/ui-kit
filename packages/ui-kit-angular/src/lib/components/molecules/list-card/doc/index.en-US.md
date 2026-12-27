---
category: Components
subtitle: List card
type: Molecules
title: List Card
order: 1
description: A list row with an icon plate, a name, up to two badges, a meta line and an optional progress bar.
---

`jui-list-card` is a ready-made row for a list of things the user can open: projects,
documents, events. Everything is passed as inputs; it composes
[`jui-icon`](/components/icon/), [`jui-badge`](/components/badge/) and
[`jui-progress`](/components/progress/) and ends with a chevron.

```html
<jui-list-card
  icon="📁"
  name="Website redesign"
  meta="12 tasks · due Friday"
  badgeText="Active"
  badgeVariant="success"
  [progressValue]="40"
  progressDetail="5 of 12"
  (clicked)="open(project)"
/>
```

## Without Angular

Load `css/components.css`. The accent stripe on the leading edge is set by the Angular
`accentColor` input and has no public hook outside Angular.

```html
<a class="jui-list-card" href="/projects/42" style="color: inherit; text-decoration: none">
  <div class="jui-list-card__icon" aria-hidden="true">📁</div>
  <div class="jui-list-card__body">
    <div class="jui-list-card__top">
      <span class="jui-list-card__name">Website redesign</span>
      <span class="jui-list-card__badges">
        <span class="jui-badge jui-badge--success">Active</span>
      </span>
    </div>
    <div class="jui-list-card__meta">12 tasks · due Friday</div>
  </div>
  <div class="jui-list-card__arrow" aria-hidden="true">›</div>
</a>
```

## When To Use

- A vertical list of records where each row opens a detail view.
- For a block with your own layout, use [`jui-card`](/components/card/).
- For people and teams, use [`jui-avatar-item`](/components/avatar-item/) or
  [`jui-avatar-card`](/components/avatar-card/).

## Badges and progress

- A badge renders only when its text is set. The secondary badge comes first, then the main
  one.
- To put an icon inside the main badge, project a template named `badgeIcon`:

```html
<jui-list-card name="Release 2.0" badgeText="Starred">
  <ng-template #badgeIcon><jui-icon value="★" /></ng-template>
</jui-list-card>
```

- The progress bar renders when `progressValue` is not `null`. Give it a `progressLabel`,
  which also names the bar for screen readers.

## Accessibility

The card reacts to clicks only: it has no role, no tab stop and no key handling. Make it
reachable from the keyboard when you use `(clicked)`:

```html
<jui-list-card
  role="button"
  tabindex="0"
  name="Website redesign"
  (clicked)="open()"
  (keydown.enter)="open()"
  (keydown.space)="$event.preventDefault(); open()"
/>
```

When the row navigates to a URL, wrap it in an `<a href>` instead, so that it behaves like
a link. Give the link `color: inherit` and `text-decoration: none`.

## API

### `<jui-list-card>`

<!-- api: JuiListCardComponent -->

### Content

| Slot | Description |
| ---- | ----------- |
| `<ng-template #badgeIcon>` | Rendered inside the main badge, before its text. |

### Styling hooks

<!-- styling-hooks: list-card -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-card`, `--jui-c-border` | background and border |
| `--jui-c-brand-border`, `--jui-c-brand-subtle` | hover border; default icon plate |
| `--jui-g-hero` | default accent stripe |
| `--jui-c-text-primary`, `--jui-c-text-muted` | name; meta line |
| `--jui-c-brand-text` | chevron on hover |
| `--jui-r-xs`, `--jui-r-sm`, `--jui-r-md`, `--jui-r-lg` | corners |
| `--jui-shadow-sm`, `--jui-shadow-md` | elevation, idle and hover |
| `--jui-sp-1` … `--jui-sp-4` | padding and gaps |
| `--jui-s-sm`, `--jui-s-xs` | name and meta size |
| `--jui-dur-std`, `--jui-dur-fast`, `--jui-ease-std` | transitions |
