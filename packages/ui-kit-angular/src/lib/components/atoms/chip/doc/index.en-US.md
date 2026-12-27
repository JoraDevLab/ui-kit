---
category: Components
subtitle: Chip
type: Atoms
title: Chip
order: 1
description: A compact, toggleable tag used for filters and status pills, with an optional status dot.
---

`<button juiChip>` is a compact, pill-shaped toggle used for filtering, tagging and
status. It is a native button: the component adds the `.jui-chip` class, toggles
`.jui-chip--active` and `aria-pressed` from `[active]`, and emits `(toggled)` on
click. It holds **no selection state of its own**. The parent owns the state.

Chips usually come in groups, and the selection rule (single or multiple, "at least
one", "clear all") belongs to the feature that shows them. With no selection state
inside, one component serves single-select filters and multi-select tags, and needs no
mode input. The chip is always a toggle button: for a read-only status label use
[`jui-badge`](/components/badge/).

`(toggled)` carries no payload: the chip does not know its own identity. In a
list, close over the item in the template: `(toggled)="selected.set(f)"`.

## When To Use

- Filter bars where each option can be turned on and off.
- Status pills: pass `dotStatus` to prefix the label with a coloured `jui-dot`.
- Compact multi-select where checkboxes would be too heavy.

Wrap chips in `jui-chip-group` for the standard chip-row layout.

## Hover on touch

Hover styles are wrapped in the kit's `pointer.hover` mixin, so they only apply
under `@media (hover: hover)`. Without that, a tapped chip keeps its
`--jui-c-brand-subtle` tint after `active` is cleared and reads as a stray
selection.

## Accessibility

`<button juiChip>` is a real button with `type="button"` and `aria-pressed`
mirroring `[active]`; the browser handles <kbd>Enter</kbd> and <kbd>Space</kbd>.
If a chip is the primary control on a screen, consider `<button juiButton size="pill">`
instead.

The markup works without Angular with `css/components.css`.

## API

### `button[juiChip]`

<!-- api: JuiChipComponent -->

### `<jui-chip-group>`

<!-- api: JuiChipGroupComponent -->

The host carries `.jui-chip-group` and `role="group"`; outside Angular write
`<div class="jui-chip-group" role="group">` around the chips.

### Types

<!-- covers: JuiChipGroupMode -->

`JuiChipGroupMode` is `'single' | 'multi'`. `JuiDotStatus`, the type of `dotStatus`, belongs to
[`jui-dot`](/components/dot/).

### Styling hooks

<!-- styling-hooks: chip, chip-group -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-card`, `--jui-c-border-med` | idle chip background and border |
| `--jui-g-hero`, `--jui-c-hero` | active chip background and glow |
| `--jui-c-brand-subtle`, `--jui-c-brand-border` | hover state |
| `--jui-c-text-secondary` / `--jui-c-text-on-hero` | label colour idle / active |
| `--jui-c-brand` | focus outline |
| `--jui-r-pill` | pill radius |
| `--jui-s-xs` | label font size |
| `--jui-sp-2`, `--jui-sp-3` | dot gap and horizontal padding |
| `--jui-dur-std`, `--jui-ease-std` | state transition |
