---
category: Components
subtitle: Icon
slug: icon
type: Atoms
title: Icon
order: 11
description: Renders an icon by role from the provided set, or any glyph the application passes in.
---

`jui-icon` draws one icon. Give it a `name` to use a role from the icon set, or a `value`
to draw something specific.

```html
<jui-icon name="delete" />
<jui-icon [value]="project.icon" [label]="project.name" />
```

A role is a meaning the kit's own components ask for, such as "delete" or "back". What each
role looks like is set once with `provideJuiIcons`; without it the roles are emoji. The
[Icons guide](/guides/icons/) covers the set, the value kinds and their security rules.

## `name` or `value`

| Input | Use for | Notes |
| ----- | ------- | ----- |
| `name` | one of the roles in `JuiIconName` | Wins when both are set. An unknown role renders nothing and logs a warning in development. |
| `value` | glyphs that come from data or from one screen | A string is text; `juiMask`, `juiSvg`, `juiSprite` and `juiImage` build the other kinds. |

## Size and colour

The box is `1em` square, so the icon follows the font size around it. Set
`--jui-icon-size` to size it on its own; a text glyph may widen the box so an emoji does not
overlap its neighbour. Mask and SVG icons are painted with `currentColor`. Emoji and images
keep their own colours.

## Without Angular

Load `css/components.css` and write the glyph yourself. A mask icon takes its source from
`--jui-icon-src`.

```html
<span class="jui-icon" aria-hidden="true">
  <span class="jui-icon__glyph jui-icon__glyph--text">★</span>
</span>

<span class="jui-icon" role="img" aria-label="Archive">
  <span class="jui-icon__glyph jui-icon__glyph--mask" style="--jui-icon-src: url('/icons/archive.svg')"></span>
</span>
```

## Accessibility

- Without `label` the icon is decorative: the host has `aria-hidden="true"`.
- With `label` the host becomes an image with that name.
- On an icon-only button, put the name on the button with `aria-label` and leave the icon
  decorative.

## API

### `<jui-icon>`

<!-- api: JuiIconComponent -->

### Styling hooks

<!-- styling-hooks: icon -->
| Token | Used for |
| ----- | -------- |
| `--jui-icon-size` | width and height of the box, `1em` when unset |
| `--jui-icon-src` | mask source; the component sets it from the icon value |
