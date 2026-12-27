---
category: Components
subtitle: Bottom sheet
type: Organisms
title: Bottom Sheet
order: 1
description: A modal panel that slides up from the bottom edge, with a focus trap and a footer slot.
---

`jui-bottom-sheet` is a dialog anchored to the bottom of the viewport, the mobile
counterpart of [`jui-modal`](/components/modal/). It is driven by `[open]` and renders
nothing while closed.

```html
<jui-bottom-sheet [open]="open()" title="Sort by" (closed)="open.set(false)">
  <jui-radio-group aria-label="Sort by">…</jui-radio-group>
  <div footer><button juiButton (click)="apply()">Apply</button></div>
</jui-bottom-sheet>
```

It is an Angular-only component; the focus trap comes from `@angular/cdk`.

## Behaviour

| Trigger | Result |
| ------- | ------ |
| Backdrop click | emits `(closed)` |
| Close button | emits `(closed)`; the button exists only when `title` is set. Its name is `closeLabel` or the `close` label |
| <kbd>Escape</kbd> | emits `(closed)`, only while open |

The sheet never closes itself: set `open` to `false` in the handler, or refuse.

The handle at the top is decoration. There is no swipe gesture.

A sheet without a `title` has no close button, so give it a visible way out in the content
or the footer. Touch users cannot press <kbd>Escape</kbd>, and a tall sheet leaves little
backdrop to tap.

## Layout

- `height` caps the sheet at 50, 75 or 90 percent of the viewport height; shorter content
  makes a shorter sheet. The body scrolls, the header and footer stay put.
- The footer is styled only when something is projected into it.
- `--jui-bottom-sheet-offset` raises the sheet above something fixed at the bottom, such as a tab
  bar: `--jui-bottom-sheet-offset: 56px`.
- The sheet layers below `jui-modal`.

> **Caution.** The <kbd>Escape</kbd> listener is on `document`. Open sheets and modals all
> receive the same keypress, so keep one open at a time.

## When To Use

- Short tasks and pickers on a phone: filters, sorting, a list of actions.
- On wide screens, or to confirm an action, use a [modal](/components/modal/).

## Accessibility

- The panel has `role="dialog"` and `aria-modal="true"`.
- It is named by `title`, or by `ariaLabel` when there is no title. Set one of them.
- Focus moves into the sheet when it opens, is trapped there, and returns to the element
  that had it when the sheet closes.

## API

### `<jui-bottom-sheet>`

<!-- api: JuiBottomSheetComponent -->

### Types

<!-- covers: JuiBottomSheetHeight -->

`JuiBottomSheetHeight` is `'50' | '75' | '90'`: strings, not numbers.

### Content

| Slot | Description |
| ---- | ----------- |
| default | The body. Scrolls when it outgrows the sheet. |
| `[footer]` | A row pinned under the body. |

### Styling hooks

<!-- styling-hooks: bottom-sheet -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-surface` | sheet and footer background |
| `--jui-c-overlay` | backdrop |
| `--jui-c-border`, `--jui-c-border-med` | dividers; handle |
| `--jui-c-text-muted`, `--jui-c-text-primary` | close button |
| `--jui-c-brand-subtle`, `--jui-c-brand-hover` | close button background |
| `--jui-f-display`, `--jui-s-lg` | title |
| `--jui-r-xl`, `--jui-r-pill` | sheet corners; handle |
| `--jui-sp-3`, `--jui-sp-4`, `--jui-sp-5` | padding |
| `--jui-dur-fast`, `--jui-dur-std`, `--jui-dur-slow`, `--jui-ease-std`, `--jui-ease-smooth` | button, backdrop and slide motion |
| `--jui-bottom-sheet-offset` | bottom edge of the sheet (default `0`); set it to the height of a fixed bar |
