---
category: Components
subtitle: Expandable
type: Molecules
title: Expandable
order: 12
description: A collapsible section with a button trigger and an animated height.
---

`jui-expandable` hides secondary content behind a button.

```html
<jui-expandable label="Advanced settings">
  <jui-toggle label="Verbose log" [(ngModel)]="verbose" />
</jui-expandable>
```

The section keeps its own open state. `defaultOpen` sets it, including during server
rendering, and the user's clicks override it. If `defaultOpen` changes later, the section
follows the new value.

For a trigger with more than plain text, pass a template:

```html
<jui-expandable [labelTemplate]="title">
  <p>Twelve tasks are overdue.</p>
</jui-expandable>
<ng-template #title>Overdue <jui-badge variant="danger">12</jui-badge></ng-template>
```

To read or drive the state, take a reference: `isOpen()` is a signal and `toggle()` flips
it.

## Content in a collapsed section

The content is always rendered; collapsing only gives it zero height. Buttons, links and
fields inside a closed section can still be reached with <kbd>Tab</kbd> and are still read
by screen readers. When the content holds anything focusable, mark it `inert` while the
section is closed:

```html
<jui-expandable #advanced label="Advanced settings">
  <div [attr.inert]="advanced.isOpen() ? null : ''">
    <jui-toggle label="Verbose log" [(ngModel)]="verbose" />
  </div>
</jui-expandable>
```

## Without Angular

Use `<details>` with the same classes. It needs no script, opens without the height
animation and keeps closed content out of the tab order by itself.

```html
<details class="jui-expandable">
  <summary class="jui-expandable__trigger">
    <span class="jui-expandable__label">Advanced settings</span>
    <span class="jui-expandable__chevron" aria-hidden="true">›</span>
  </summary>
  <div class="jui-expandable__content">…</div>
</details>
```

## When To Use

- Optional detail that most users can skip.
- Content that everyone needs belongs on the page, outside a section.
- There is no accordion mode. To keep one section open at a time, drive the sections from
  the parent.

## Accessibility

- The trigger is a button with `aria-expanded` and `aria-controls`.
- The body is a region named by the trigger.
- The chevron is decorative.
- Do not put buttons or links in the trigger template: it already is a button.

## API

### `<jui-expandable>`

<!-- api: JuiExpandableComponent -->

### Content

One unnamed slot, the body of the section.

### Styling hooks

<!-- styling-hooks: expandable -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-surface-elevated`, `--jui-c-surface-hover`, `--jui-c-border` | trigger fill, hover and border |
| `--jui-c-text-primary`, `--jui-c-text-secondary` | label; chevron |
| `--jui-s-base`, `--jui-s-sm` | label and chevron size |
| `--jui-r-md` | trigger corners |
| `--jui-sp-1`, `--jui-sp-3`, `--jui-sp-4` | padding |
| `--jui-dur-std`, `--jui-dur-fast`, `--jui-ease-std` | height, chevron and hover transitions |
