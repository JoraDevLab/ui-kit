---
category: Components
subtitle: Skeleton
type: Atoms
title: Skeleton
order: 10
description: A shimmering placeholder shaped like the content that is still loading.
---

`jui-skeleton` holds the place of content while it loads, so the layout does not jump when
the data arrives.

```html
<jui-skeleton type="title" width="60%" />
<jui-skeleton type="text" />
<jui-skeleton type="circle" width="48px" height="48px" />
```

## Sizes

| `type` | Default height | Corners |
| ------ | -------------- | ------- |
| `text` | 12px | `--jui-r-sm` |
| `title` | 20px | `--jui-r-sm` |
| `badge` | 22px | pill |
| `circle` | none: set `height` | round |
| `card` | none: set `height` | `--jui-r-lg` |

`width` defaults to `100%` and is written as an inline style, so it applies to `badge` and
`circle` too. Give both of them an explicit width.

## Without Angular

Load `css/components.css`. Outside Angular a `badge` skeleton is 72px wide unless you set
a width.

```html
<div class="jui-skeleton jui-skeleton--title" style="width: 60%" aria-hidden="true"></div>
<div class="jui-skeleton jui-skeleton--text" aria-hidden="true"></div>
```

## When To Use

- Content with a predictable shape that takes noticeably long to arrive.
- Skip it for waits that end almost at once, where placeholders would only flash.
- For a task with a known length, use [`jui-progress`](/components/progress/).

## Accessibility

Each host has `role="status"`, `aria-busy="true"` and the label "Loading" (the `label` input or the `loading`
label from [`provideJuiLabels`](/guides/localization/)). Several placeholders therefore make several status regions. For a block of them,
add `aria-hidden="true"` to each one and render a single status message of your own.

## API

### `<jui-skeleton>`

<!-- api: JuiSkeletonComponent -->

### Types

<!-- covers: JuiSkeletonType -->

`JuiSkeletonType` is the union of the five shape names.

### Styling hooks

<!-- styling-hooks: skeleton -->
| Token | Used for |
| ----- | -------- |
| `--jui-r-sm`, `--jui-r-lg`, `--jui-r-pill` | corners per type |

The shimmer colour follows the mode through a private token; it is not a styling hook.
