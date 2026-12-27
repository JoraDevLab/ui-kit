---
category: Components
subtitle: Progress
type: Molecules
title: Progress
order: 7
description: A thin progress bar with an optional label and detail text, in five colours.
---

`jui-progress` shows how much of a task is done, as a percentage.

```html
<jui-progress label="Upload" detail="7 of 12 files" [value]="58" />
<jui-progress ariaLabel="Storage used" variant="warning" [value]="82" />
```

## Values

`value` is a percentage from 0 to 100. The component does not clamp it: a larger number
overfills the bar visually and is announced as is, and a negative one is not a valid width.
Clamp in your code:

```ts
readonly percent = computed(() => Math.min(100, Math.max(0, (this.done() / this.total()) * 100)));
```

## Without Angular

Load `css/components.css` and keep `aria-valuenow` in step with the width.

```html
<div class="jui-progress">
  <div class="jui-progress__header"><span>Upload</span><span>7 of 12 files</span></div>
  <div class="jui-progress__track" role="progressbar" aria-label="Upload"
       aria-valuenow="58" aria-valuemin="0" aria-valuemax="100">
    <div class="jui-progress__fill jui-progress__fill--hero" style="width: 58%"></div>
  </div>
</div>
```

## When To Use

- A task or a quota with a known share done.
- For content of unknown duration, use [`jui-skeleton`](/components/skeleton/). The bar has
  no indeterminate mode.
- For numbered stages, use [`jui-stepper`](/components/stepper/).

## Accessibility

- The track is a `progressbar` with `aria-valuenow`, from 0 to 100.
- Its name is `ariaLabel`, or else `label`. Set one of them.
- `detail` is visible text next to the bar and is not part of the name.
- The bar is not a live region. Announce completion separately if it matters.

## API

### `<jui-progress>`

<!-- api: JuiProgressComponent -->

### Types

<!-- covers: JuiProgressVariant -->

`JuiProgressVariant` is the union of the five fill names.

### Styling hooks

<!-- styling-hooks: progress -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-border-med` | track |
| `--jui-g-hero`, `--jui-g-support`, `--jui-g-success` | `hero`, `support` and `success` fill |
| `--jui-c-warning`, `--jui-c-danger` | `warning` and `danger` fill |
| `--jui-c-text-muted`, `--jui-s-xs` | header text |
| `--jui-r-pill` | bar shape |
| `--jui-sp-2` | gap under the header |
| `--jui-dur-slower`, `--jui-ease-smooth` | fill width transition |
