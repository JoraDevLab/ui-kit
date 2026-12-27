---
category: Components
subtitle: Timer
type: Molecules
title: Timer
order: 8
description: A minutes and seconds display with idle, running, paused and overtime states.
---

`jui-timer` displays a time. It does not count: the parent owns the clock and passes
`minutes` and `seconds`.

```html
<jui-timer [minutes]="4" [seconds]="9" state="running" caption="Focus" />
```

Both numbers are padded to two digits and printed as given, so pass `seconds` from 0 to 59
and keep both non-negative. In `overtime`, pass the extra time as a number that counts
up.

It is an Angular-only component.

## States

| `state` | Digits |
| ------- | ------ |
| `idle` | default text colour |
| `running` | success colour |
| `paused` | warning colour |
| `overtime` | danger colour, pulsing |

## When To Use

- Showing a clock the user watches: a countdown, a stopwatch, a time limit.
- For the share of a time limit used up, add a [`jui-progress`](/components/progress/).

## Accessibility

- The host has `role="timer"` and `aria-live="polite"`, so a screen reader may announce
  every change. For a clock that updates each second, set `aria-live="off"` on the element
  and announce the moments that matter in a status message.
- The state is shown by colour. Say it in `caption` or next to the timer.

```html
<jui-timer aria-live="off" [minutes]="m()" [seconds]="s()" [state]="state()" [caption]="state()" />
```

## API

### `<jui-timer>`

<!-- api: JuiTimerComponent -->

### Types

<!-- covers: JuiTimerState, JuiTimerSize -->

`JuiTimerState` and `JuiTimerSize` are the unions behind `state` and `size`.

### Styling hooks

<!-- styling-hooks: timer -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-card`, `--jui-c-border`, `--jui-shadow-sm` | digit boxes |
| `--jui-c-text-primary`, `--jui-c-text-muted` | idle digits; separator and caption |
| `--jui-c-success-text`, `--jui-c-warning-text`, `--jui-c-danger-text` | running, paused, overtime |
| `--jui-f-mono` | digit and caption font |
| `--jui-s-3xl`, `--jui-s-4xl`, `--jui-s-xs` | `md` digits, `lg` digits, caption |
| `--jui-r-sm`, `--jui-sp-2`, `--jui-sp-3` | digit box corners and padding |
| `--jui-dur-std`, `--jui-ease-std` | colour transition |
