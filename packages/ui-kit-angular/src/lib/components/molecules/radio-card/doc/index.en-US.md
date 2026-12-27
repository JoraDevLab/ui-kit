---
category: Components
subtitle: Radio card
type: Molecules
title: Radio Card
order: 5
description: A card-sized radio button with an icon, a title and a description, laid out in a grid by its group.
---

`jui-radio-card` is a `<label>` around a native `<input type="radio">`, drawn as a card.
`jui-radio-card-group` places the cards in a grid, gives them a shared native `name` and
marks itself as a `radiogroup`.

The parent owns the selection: each card takes `[selected]` and reports a pick through
`(selectedChange)`.

```html
<jui-radio-card-group aria-label="Plan">
  @for (plan of plans; track plan.id) {
    <jui-radio-card
      [value]="plan.id"
      [title]="plan.name"
      [description]="plan.summary"
      [selected]="chosen() === plan.id"
      (selectedChange)="chosen.set($event)"
    />
  }
</jui-radio-card-group>
```

`selected` is a boolean and `selectedChange` emits the card's `value`, a string, so the
two-way form `[(selected)]` does not work. Bind both sides as above. The component is not a
`ControlValueAccessor`.

## Without Angular

Load `css/components.css`. For a column count other than two, set
`grid-template-columns` on the group.

```html
<div class="jui-radio-card-group" role="radiogroup" aria-label="Plan">
  <label class="jui-radio-card">
    <input type="radio" class="jui-radio-card__input" name="plan" value="free" checked />
    <span class="jui-radio-card__check" aria-hidden="true">✓</span>
    <span class="jui-radio-card__title">Free</span>
    <span class="jui-radio-card__desc">One project</span>
  </label>
</div>
```

## When To Use

- Two to four options that need a sentence of explanation each.
- For short labels without descriptions, use [`jui-radio-group`](/components/radio/).
- The grid keeps its column count at every width. On narrow screens set `columns` to 1.

## Accessibility

- Native radios: <kbd>Tab</kbd> enters the group at the selected card, the arrow keys move
  between cards and pick them.
- Name the group with `aria-label` or `aria-labelledby`.
- A card's name is all of its text: title, description and projected content.
- There is no `disabled` input. Leave unavailable options out, or explain in the
  description why they cannot be picked and ignore the event.

## API

### `<jui-radio-card-group>`

<!-- api: JuiRadioCardGroupComponent -->

### `<jui-radio-card>`

<!-- api: JuiRadioCardComponent -->

### Content

`jui-radio-card` has one unnamed slot inside the `<label>`, after the description.

### Styling hooks

<!-- styling-hooks: radio-card, radio-card-group -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-card`, `--jui-c-border`, `--jui-c-border-med` | surface, border and empty check |
| `--jui-c-brand`, `--jui-c-brand-border`, `--jui-c-brand-subtle` | selected and hovered card, focus outline |
| `--jui-c-brand-glyph` | line icon of the selected card |
| `--jui-g-hero`, `--jui-c-text-on-hero` | selected stripe and check |
| `--jui-c-text-muted` | description |
| `--jui-f-display`, `--jui-s-md`, `--jui-s-xs` | title and description type |
| `--jui-r-lg`, `--jui-shadow-md` | corners; selected elevation |
| `--jui-sp-1` … `--jui-sp-5` | padding and gaps |
| `--jui-dur-std`, `--jui-ease-std` | state transition |
