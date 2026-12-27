---
category: Components
subtitle: Sync indicator
type: Molecules
title: Sync Indicator
order: 9
description: A small pill that tells whether local changes have reached the server.
---

`jui-sync-indicator` is a coloured dot and a label for the state of data synchronisation,
typically in a top bar.

```html
<jui-sync-indicator state="synced" label="Saved" />
<jui-sync-indicator state="error" label="Sync failed" />
```

## States

| `state` | Dot |
| ------- | --- |
| `synced` (default) | green, soft pulse |
| `local` | amber: changes exist only on this device |
| `syncing` | spinning ring |
| `error` | red, blinking, on a tinted pill |

The component shows the state you give it. It does not watch the network.

## Without Angular

Load `css/components.css`.

```html
<span class="jui-sync-indicator jui-sync-indicator--syncing">
  <span class="jui-sync-indicator__icon" aria-hidden="true"></span>
  <span class="jui-sync-indicator__label">Saving</span>
</span>
```

## When To Use

- Screens that keep working without a connection, where the user needs to know whether their work is saved.
- For a one-off result of an action, use a [toast](/components/toast/).

## Accessibility

- Always set `label`. The dot has no text, so without a label only its colour carries the
  state.
- It is not a live region. To announce changes, wrap it in an element with `role="status"`
  that stays in the page.
- The indicator is not a control. If the user can retry, add a button next to it.

## API

### `<jui-sync-indicator>`

<!-- api: JuiSyncIndicatorComponent -->

### Types

<!-- covers: JuiSyncState -->

`JuiSyncState` is `'synced' | 'local' | 'syncing' | 'error'`.

### Styling hooks

<!-- styling-hooks: sync-indicator -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-success`, `--jui-c-success-text` | `synced` dot and label |
| `--jui-c-warning`, `--jui-c-warning-text` | `local` |
| `--jui-c-info`, `--jui-c-info-text` | `syncing` |
| `--jui-c-danger`, `--jui-c-danger-text`, `--jui-c-danger-bg` | `error` dot, label and pill |
| `--jui-c-text-muted` | base text colour |
| `--jui-s-xs`, `--jui-r-pill` | label size and pill shape |
| `--jui-dur-std`, `--jui-ease-std` | state transition |
