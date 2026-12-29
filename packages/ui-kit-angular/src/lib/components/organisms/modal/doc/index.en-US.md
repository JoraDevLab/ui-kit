---
category: Components
subtitle: Modal
type: Organisms
title: Modal
order: 0
description: A focus-trapping dialog driven by one boolean input, and the ready-made confirmation dialog built on it.
---

`jui-modal` is a declarative dialog: bind `[open]` to a signal and the dialog renders in
place. Nothing is in the DOM while it is shut.

It uses `cdkTrapFocus` with `cdkTrapFocusAutoCapture`, so focus moves into the dialog on
open and returns to the trigger on close.

## Confirmation dialog

`jui-confirmation-modal` is a `jui-modal` with a fixed body: a sentence and two buttons.
Use it when the user only has to agree or back out.

```html
<jui-confirmation-modal
  [open]="asking()"
  title="Delete the project?"
  description="This cannot be undone."
  confirmLabel="Delete"
  (confirmed)="remove()"
  (closed)="asking.set(false)"
/>
```

| User action | Event |
| ----------- | ----- |
| Confirm button | `(confirmed)` |
| Cancel button (`cancelLabel`), close button, backdrop, <kbd>Escape</kbd> | `(closed)` |

Neither event closes the dialog: set `open` to `false` in both handlers. A confirm
handler that only starts the work leaves the dialog open, so close it there too or when the
work finishes.

The defaults suit leaving a screen with unsaved work: the confirm button is `danger` and
reads "Confirm", the cancel button reads "Cancel". The dialog is always size `md`.

## Without Angular

Outside Angular the same `.jui-modal__*` classes sit on a native `<dialog class="jui-modal">`; load
`css/components.css` for the styles. The optional `@joradev/ui-kit-core/jui.js` opens it with
`showModal()` from a `data-jui-open="<dialog id>"` trigger and closes it from any
`data-jui-close` element inside (its `value` becomes `returnValue`) or a backdrop click.
<kbd>Escape</kbd>, the inert page behind and the return of focus are the browser's own.

```html
<button type="button" class="jui-btn jui-btn--hero" data-jui-open="leave">Leave</button>

<dialog class="jui-modal jui-modal--md" id="leave" aria-labelledby="leave-title">
  <div class="jui-modal__header">
    <div class="jui-modal__title" id="leave-title">Leave without saving?</div>
    <button type="button" class="jui-modal__close" aria-label="Close" data-jui-close>
      <span aria-hidden="true">X</span>
    </button>
  </div>
  <div class="jui-modal__body">
    <p class="jui-confirmation-modal__text">Your changes will be lost.</p>
    <form method="dialog" class="jui-confirmation-modal__actions">
      <button type="submit" class="jui-btn jui-btn--ghost" value="cancel">Cancel</button>
      <button type="submit" class="jui-btn jui-btn--danger" value="confirm">Leave</button>
    </form>
  </div>
</dialog>

<script type="module">
  import '@joradev/ui-kit-core/jui.js';
  document.getElementById('leave').addEventListener('close', (e) => {
    if (e.target.returnValue === 'confirm') { /* leave */ }
  });
</script>
```

The Angular component keeps its own markup (a fixed panel inside `.jui-modal-backdrop`
with a CDK focus trap), so Ionic overlays and app toasts still draw above it.

## When To Use

- Confirming a destructive or irreversible action.
- A short form that would be disruptive as a full page.
- Anything that must block interaction with the page behind it.

Prefer [`jui-bottom-sheet`](/components/bottom-sheet/) on mobile-first surfaces, and
[`jui-confirmation-modal`](#confirmation-dialog) when all you need is "are you sure?".

## Behaviour

| Trigger | Result |
| ------- | ------ |
| Backdrop click | emits `(closed)`; clicks inside the dialog do not reach the backdrop |
| Close button | emits `(closed)` |
| <kbd>Escape</kbd> | emits `(closed)`, only while `open` is `true` |

The component **never closes itself**. `(closed)` is a request and the parent
decides, so it can ask about unsaved changes before closing.

> **Caution.** The <kbd>Escape</kbd> listener is on `document`, so if several
> modals are open at once they all emit `(closed)` on the same keypress. Keep one
> modal open at a time.

## Layout

The backdrop is `position: fixed` and covers the whole viewport. Under
768&nbsp;px it stops above the space the host reserves with `--jui-tab-bar-height` (a mobile tab bar;
`0px` by default), and the dialog's maximum height shrinks to match.

The `[footer]` row is always in the DOM, but it only gets padding and a top
border when something is projected into it.

The close button renders a literal `X` glyph with `aria-label="Close"` (`closeLabel`, or the `close`
label from [`provideJuiLabels`](/guides/localization/)). It does
not go through the icon provider, so `provideJuiIcons` does not affect it.

## Accessibility

- `role="dialog"`, `aria-modal="true"` on the panel.
- `aria-labelledby` is wired to the title when `title` is set, and
  `aria-describedby` to the description when `description` is set. If you pass
  neither, supply your own labelling on a child element.
- Focus is trapped and auto-captured; the page behind is not aria-hidden, so
  screen-reader users on some combinations can still reach background content.

## API

### `<jui-modal>`

<!-- api: JuiModalComponent -->

<!-- covers: JuiModalSize -->

`JuiModalSize` is the union behind `size`: `'sm' | 'md' | 'lg' | 'full'`.

### `<jui-confirmation-modal>`

<!-- api: JuiConfirmationModalComponent -->

The `description` of the confirmation dialog is a paragraph in the body. Unlike the
`description` of `jui-modal`, it is not wired to `aria-describedby`.

### Content

| Slot | Description |
| ---- | ----------- |
| default | Dialog body. Scrolls when it outgrows the dialog. |
| `[footer]` | Projected into the footer row; put your action buttons here. |

### Styling hooks

<!-- styling-hooks: modal -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-surface` | dialog background |
| `--jui-c-overlay`, `--jui-glass-blur` | backdrop fill and blur |
| `--jui-c-border-med`, `--jui-c-border` | dialog border, footer divider |
| `--jui-r-xl` | dialog corner radius |
| `--jui-shadow-lg` | dialog elevation |
| `--jui-g-hero` | accent stripe along the top edge |
| `--jui-f-display`, `--jui-s-xl`, `--jui-s-sm` | title and description type |
| `--jui-c-text-secondary`, `--jui-c-text-muted` | description and close-button colour |
| `--jui-c-text-primary` | close-button colour on hover |
| `--jui-c-brand-subtle`, `--jui-c-brand-hover` | close-button background |
| `--jui-sp-2` … `--jui-sp-8` | gutters, padding and max-height calculation |
| `--jui-tab-bar-height` | consumed under 768&nbsp;px so the dialog clears a mobile tab bar; `0px` by default, include any safe-area inset |
| `--jui-dur-fast`, `--jui-ease-std` | close-button transition |
