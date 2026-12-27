---
category: Components
subtitle: Toast
type: Molecules
title: Toast
order: 10
description: A short notification in four types, announced by screen readers; placement and timing belong to the app.
---

`jui-toast` displays one notification: an icon, a title, a description and room for extra
content.

```html
<jui-toast type="success" title="Saved" description="Your changes are on the server." />
```

The component has no timer, no close button and no position. An app keeps a list of
messages, renders them in a container of its own and removes them when their time is up.

## Without Angular

The optional `@joradev/ui-kit-core/jui.js` builds the same markup, stacks it at the bottom
of the page and removes it after four seconds by default:

```js
import { showToast } from '@joradev/ui-kit-core/jui.js';

showToast({ type: 'success', title: 'Saved', description: 'Your changes are on the server.' });
```

`duration: 0` keeps the toast until you call `dismiss()` on the returned object. Angular
apps do not need this file.

## When To Use

- Confirming that something happened, without interrupting the user.
- For a decision, use [`jui-confirmation-modal`](/components/modal/).
- For a state that persists, show it in place, for example with a
  [sync indicator](/components/sync-indicator/).

## Accessibility

- `error` and `warning` toasts have `role="alert"` and are announced at once. `success` and
  `info` have `role="status"` and wait for a pause.
- Some screen readers skip a polite region that enters the page together with its text.
  Check `success` and `info` messages with the readers you support.
- Give users time to read. Keep toasts with actions on screen until dismissed, and offer
  the same action somewhere permanent.
- The icon is hidden from assistive technology, so let the title say what kind of message
  it is when that matters.

## API

### `<jui-toast>`

<!-- api: JuiToastComponent -->

The icon is the [icon role](/guides/icons/) with the same name as `type`.

### Types

<!-- covers: JuiToastType -->

`JuiToastType` is `'success' | 'warning' | 'error' | 'info'`. Each value is also an icon role.

### Content

One unnamed slot under the description, for a button or a link.

### Styling hooks

<!-- styling-hooks: toast -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-success`, `--jui-c-success-bg` | `success` edge and fill |
| `--jui-c-warning`, `--jui-c-warning-bg` | `warning` edge and fill |
| `--jui-c-danger`, `--jui-c-danger-bg` | `error` edge and fill |
| `--jui-c-info`, `--jui-c-info-bg` | `info` edge and fill |
| `--jui-c-text-secondary` | description |
| `--jui-s-md`, `--jui-s-sm`, `--jui-s-xs` | icon, title and description size |
| `--jui-r-md`, `--jui-shadow-md`, `--jui-glass-blur-sm` | corners, elevation, backdrop blur |
| `--jui-sp-2` … `--jui-sp-5` | padding, gaps and the position of the script's stack |
