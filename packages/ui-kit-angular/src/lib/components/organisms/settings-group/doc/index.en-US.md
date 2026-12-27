---
category: Components
subtitle: Settings group
type: Organisms
title: Settings Group
order: 2
description: A card of settings rows (buttons, switches and destructive actions) built from data.
---

`jui-settings-group` renders one block of a settings screen from an array: each row has an
icon, a label, an optional detail line, and either a chevron or a switch.

```html
<jui-settings-group
  title="Account"
  [items]="items()"
  (itemClicked)="open($event)"
  (toggleChange)="save($event)"
/>
```

## Row types

| `type` | Renders | Event |
| ------ | ------- | ----- |
| `default` (or unset) | a button with a chevron | `(itemClicked)` with the item |
| `toggle` | a row with a [switch](/components/toggle/) | `(toggleChange)` with `itemId`, `label` and `value` |
| `danger` | a button in the danger colour | `(itemClicked)` |

## Keeping switches in step

A switch shows `toggleValue`, and the parent owns it. After `(toggleChange)`, put the new
value into a new `items` array:

```ts
save(change: JuiSettingsToggleChange) {
  this.items.update((list) =>
    list.map((i) => (i.itemId === change.itemId ? { ...i, toggleValue: change.value } : i)),
  );
}
```

If saving fails, set `items` back to the value you want to show. The switch has already
moved, so first accept the new value and then revert it; assigning the unchanged old value
leaves the switch where the user put it.

Rows are tracked by `itemId`, or by `label` when there is no id. Each must be unique in the
group.

## Without Angular

Load `css/components.css`.

```html
<div class="jui-settings-group">
  <div class="jui-settings-group__title">Account</div>
  <button type="button" class="jui-settings-group__item">
    <span class="jui-settings-group__icon" style="background: var(--jui-c-brand-subtle)" aria-hidden="true">👤</span>
    <span class="jui-settings-group__body">
      <span class="jui-settings-group__label">Profile</span>
      <span class="jui-settings-group__detail">Name and photo</span>
    </span>
    <span class="jui-settings-group__chevron" aria-hidden="true">&rsaquo;</span>
  </button>
</div>
```

For a switch row, use a `div` with `jui-settings-group__item--toggle` that holds a
[`.jui-toggle`](/components/toggle/); for a destructive row add
`jui-settings-group__item--danger`.

## When To Use

- Settings and account screens made of uniform rows.
- For rows with other controls, add them through the `custom-items` slot or build a
  [card](/components/card/).

## Accessibility

- Clickable rows are native buttons, named by their label and detail. The icon is
  decorative.
- A switch row's switch is named by `label` alone; the detail line is not part of the name.
- The group title is styled text, not a heading. Add your own heading if the page needs it
  in its outline.
- A destructive row differs by colour. Name what gets deleted in the label, and confirm
  with a [confirmation modal](/components/modal/).

## API

### `<jui-settings-group>`

<!-- api: JuiSettingsGroupComponent -->

### `JuiSettingsItem`

<!-- api: JuiSettingsItem -->

### `JuiSettingsToggleChange`

<!-- api: JuiSettingsToggleChange -->

### Content

| Slot | Description |
| ---- | ----------- |
| `[custom-items]` | Extra rows after the generated ones. Give them the `jui-settings-group__item` class. |

### Styling hooks

<!-- styling-hooks: settings-group -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-card`, `--jui-c-border`, `--jui-shadow-sm` | group surface and dividers |
| `--jui-c-brand-subtle` | row hover |
| `--jui-c-brand` | focus outline |
| `--jui-c-text-primary`, `--jui-c-text-muted` | label; title, detail and chevron |
| `--jui-c-danger-text` | destructive row |
| `--jui-f-mono` | group title |
| `--jui-s-lg`, `--jui-s-sm`, `--jui-s-xs` | chevron, label, detail |
| `--jui-r-lg`, `--jui-r-sm` | group and icon plate corners |
| `--jui-sp-1`, `--jui-sp-3`, `--jui-sp-4`, `--jui-sp-5` | padding and margins |
| `--jui-dur-fast`, `--jui-ease-std` | hover transition |
