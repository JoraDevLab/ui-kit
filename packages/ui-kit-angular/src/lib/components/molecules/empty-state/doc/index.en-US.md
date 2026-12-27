---
category: Components
subtitle: Empty state
type: Molecules
title: Empty State
order: 11
description: A centred placeholder with an icon, a title, an explanation and room for an action.
---

`jui-empty-state` fills the place of a list or a panel that has nothing to show, and says
what to do about it.

```html
<jui-empty-state icon="📭" title="No messages" description="New messages appear here.">
  <button juiButton (click)="compose()">Write a message</button>
</jui-empty-state>
```

Each of the three inputs is optional and renders only when set.

## Without Angular

Load `css/components.css`.

```html
<div class="jui-empty-state">
  <div class="jui-empty-state__icon" aria-hidden="true">📭</div>
  <div class="jui-empty-state__title">No messages</div>
  <div class="jui-empty-state__description">New messages appear here.</div>
</div>
```

## When To Use

- A first run with no data yet: invite the user to create the first item.
- A search or filter with no results: say how to widen it.
- While data is still loading, show a [skeleton](/components/skeleton/) instead.

## Accessibility

- The title is styled text, not a heading. If the page outline needs one, put your own
  heading in the content slot and leave `title` empty.
- The icon is decorative.
- Results that disappear after a search are not announced by this component. Keep a status
  message on the page for that.

## API

### `<jui-empty-state>`

<!-- api: JuiEmptyStateComponent -->

### Content

One unnamed slot under the description, centred.

### Styling hooks

<!-- styling-hooks: empty-state -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-text-primary`, `--jui-c-text-muted` | title; description |
| `--jui-f-display`, `--jui-s-lg`, `--jui-s-sm` | title and description type |
| `--jui-sp-2`, `--jui-sp-4`, `--jui-sp-5`, `--jui-sp-8` | padding and spacing |
