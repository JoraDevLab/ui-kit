---
category: Components
subtitle: Back button
type: Layout
title: Back Button
order: 2
description: A text button with a back icon for returning to the parent page on desktop layouts.
---

`jui-desktop-back-button` is a link-like button: the `back` icon followed by a title. It
only reports the click; you navigate.

```html
<jui-desktop-back-button title="All projects" (clicked)="router.navigateByUrl('/projects')" />
```

## Without Angular

Load `css/components.css`.

```html
<button type="button" class="jui-back-btn">
  <span class="jui-icon" aria-hidden="true"><span class="jui-icon__glyph jui-icon__glyph--text">←</span></span>
  All projects
</button>
```

## When To Use

- At the top of a detail page, or in the `leading` slot of a
  [topbar](/components/topbar/).
- Despite the name, the component does not hide itself on small screens. Render it only
  where your layout wants it, for example when a phone layout has its own back control.
- When the target is a real URL and users may want to open it in a new tab, use
  `<a juiButton variant="ghost" routerLink="…">` instead.

## Accessibility

- It is a native button, so <kbd>Enter</kbd> and <kbd>Space</kbd> work.
- Its name is `title`. The icon is decorative, so a button without a title has no name:
  always set one.
- Put the destination in the title ("All projects"). "Back" does not say where it leads.

## API

### `<jui-desktop-back-button>`

<!-- api: JuiDesktopBackButtonComponent -->

The icon is the `back` [icon role](/guides/icons/).

### Styling hooks

<!-- styling-hooks: desktop-back-button -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-brand-text` | text and icon |
| `--jui-s-sm` | font size |
| `--jui-sp-2` | gap between icon and text |
| `--jui-dur-fast`, `--jui-ease-std` | hover transition |
