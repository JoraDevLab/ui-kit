---
category: Components
subtitle: Avatar card
type: Molecules
title: Avatar Card
order: 4
description: A person or team entry with a list view and a card view, in editable, removable and selectable modes.
---

`jui-avatar-card` shows one entry of a list of people or groups. It has two views, a row and a card, and
three modes that decide what the user can do with it.

```html
<jui-avatar-card
  name="Alice Martin"
  initials="AM"
  [tags]="['design']"
  mode="selectable"
  [checked]="picked().has('am')"
  (toggle)="flip('am')"
/>
```

## Modes

| `mode` | Controls | Events |
| ------ | -------- | ------ |
| `editable` (default) | Row view: an edit button. Card view: edit and delete buttons. | `(edit)`, `(delete)` |
| `removable` | A remove button. | `(remove)` |
| `selectable` | The whole entry is a checkbox. | `(toggle)` |

The row view has no delete button. If users must delete from a list, offer it elsewhere,
for example on the edit screen, or force `layout="card"`.

`checked` is owned by the parent: the card shows what you bind and `(toggle)` asks you to
change it.

## Layout

Both views are always rendered and CSS shows one of them. With `layout="auto"` the row is
shown under 1024&nbsp;px and the card from 1024&nbsp;px up. `list` and `card` force one.

## Avatar content

| `avatarContent` | The circle shows |
| --------------- | ---------------- |
| `initials` (default) | the `initials` text |
| `media` | the `avatarMedia` template, stretched over the circle |
| `initials-badge` | the initials with the `avatarBadge` template in the corner |

```html
<jui-avatar-card name="Alice Martin" avatarContent="media">
  <ng-template #avatarMedia><img src="/photos/alice.jpg" alt="" /></ng-template>
</jui-avatar-card>
```

The templates are rendered in both views, so keep them free of `id` attributes.

## Without Angular

Load `css/components.css`. Write both views and the modifier classes for the mode; add
`jui-avatar-card--list` or `jui-avatar-card--card` to force a view.

```html
<div class="jui-avatar-card jui-avatar-card--removable">
  <div class="jui-avatar-card__list">
    <div class="jui-avatar-card__avatar" style="background: var(--jui-g-hero)" aria-hidden="true">AM</div>
    <div class="jui-avatar-card__info"><div class="jui-avatar-card__name">Alice Martin</div></div>
    <button type="button" class="jui-avatar-card__action jui-avatar-card__remove" aria-label="Remove Alice Martin">
      <span aria-hidden="true">X</span>
    </button>
  </div>
  <div class="jui-avatar-card__card">
    <div class="jui-avatar-card__card-top">
      <div class="jui-avatar-card__avatar jui-avatar-card__avatar--lg" style="background: var(--jui-g-hero)" aria-hidden="true">AM</div>
      <button type="button" class="jui-avatar-card__icon-btn jui-avatar-card__remove" aria-label="Remove Alice Martin">
        <span aria-hidden="true">X</span>
      </button>
    </div>
    <div class="jui-avatar-card__card-name">Alice Martin</div>
  </div>
</div>
```

## When To Use

- Managing a list of members: add, edit, remove or pick people and teams.
- For a read-only row, [`jui-avatar-item`](/components/avatar-item/) is lighter.

## Accessibility

- A `selectable` entry is a checkbox named by `name`, with `aria-checked`. <kbd>Tab</kbd>
  reaches it and <kbd>Space</kbd> toggles it.
- While `disabled`, a selectable entry is dimmed, has `aria-disabled="true"` and no tab
  stop. In the other modes `disabled` changes nothing: the card looks the same and its
  buttons stay active. Leave the card out or ignore the events.
- Because the selectable entry is named by `name`, the tags inside it are not announced.
- The buttons are named "Edit", "Delete" and "Remove", without the entry's name. Change them
  with `editLabel`, `deleteLabel` and `removeLabel`, or with [`provideJuiLabels`](/guides/localization/). Give a list of cards a heading so the context is clear.
- The icons of the edit and delete buttons come from the `edit` and `delete`
  [icon roles](/guides/icons/).

## API

### `<jui-avatar-card>`

<!-- api: JuiAvatarCardComponent -->

### Types

<!-- covers: JuiAvatarCardMode, JuiAvatarCardLayout, JuiAvatarContent -->

`JuiAvatarCardMode`, `JuiAvatarCardLayout` and `JuiAvatarContent` are the unions behind `mode`, `layout` and `avatarContent`.

### Content

| Slot | Description |
| ---- | ----------- |
| `<ng-template #avatarMedia>` | Fills the avatar when `avatarContent` is `media`. |
| `<ng-template #avatarBadge>` | Corner badge when `avatarContent` is `initials-badge`. |

### Styling hooks

<!-- styling-hooks: avatar-card -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-card`, `--jui-c-border` | background and border |
| `--jui-c-brand`, `--jui-c-brand-border`, `--jui-c-brand-subtle`, `--jui-c-brand-text` | focus, hover, checked state and tags |
| `--jui-c-danger`, `--jui-c-danger-bg`, `--jui-c-danger-text` | delete and remove buttons |
| `--jui-c-text-primary`, `--jui-c-text-muted`, `--jui-c-text-on-hero` | name; secondary text; initials |
| `--jui-f-display`, `--jui-f-mono` | initials; short name |
| `--jui-r-xs`, `--jui-r-sm`, `--jui-r-md`, `--jui-r-lg`, `--jui-r-pill` | corners |
| `--jui-shadow-sm`, `--jui-shadow-md` | elevation, idle and hover |
| `--jui-sp-1` … `--jui-sp-4` | padding and gaps |
| `--jui-s-xs`, `--jui-s-sm`, `--jui-s-base` | text sizes |
| `--jui-dur-fast`, `--jui-dur-std`, `--jui-ease-std` | transitions |
