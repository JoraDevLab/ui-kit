---
category: Components
subtitle: Stepper
type: Organisms
title: Stepper
order: 3
description: A horizontal row of numbered steps that marks the finished ones and the current one.
---

`jui-stepper` shows where the user is in a process with a fixed number of stages. It is a
display: the steps cannot be clicked, and the parent moves `currentStep`.

```html
<jui-stepper [steps]="steps" [currentStep]="step()" />
```

```ts
readonly steps: JuiStepperStep[] = [{ label: 'Details' }, { label: 'Members' }, { label: 'Review' }];
readonly step = signal(0);
```

Steps before `currentStep` show a check mark, the current one is highlighted, later ones
are plain. Set `currentStep` to the number of steps to mark them all as done.

It is an Angular-only component.

## When To Use

- A wizard of two to five stages in a fixed order.
- Labels do not wrap. On a phone, keep them short and the list small.
- For a continuous share of a task, use [`jui-progress`](/components/progress/).

## Accessibility

The component renders numbers and labels as plain text, with no list semantics and no
mark for the current step that a screen reader can hear. State the position in text next to
it:

```html
<jui-stepper [steps]="steps" [currentStep]="step()" aria-hidden="true" />
<p role="status">Step {{ step() + 1 }} of {{ steps.length }}: {{ steps[step()].label }}</p>
```

## API

### `<jui-stepper>`

<!-- api: JuiStepperComponent -->

### `JuiStepperStep`

<!-- api: JuiStepperStep -->

### Styling hooks

<!-- styling-hooks: stepper -->
| Token | Used for |
| ----- | -------- |
| `--jui-c-card`, `--jui-c-border-med` | upcoming step circle and line |
| `--jui-g-hero`, `--jui-glow-hero-themed`, `--jui-c-brand-text` | current step |
| `--jui-c-success`, `--jui-c-success-text` | finished steps and lines |
| `--jui-c-text-on-hero`, `--jui-c-text-muted` | number on a filled circle; upcoming text |
| `--jui-f-display`, `--jui-s-sm`, `--jui-s-xs` | number and label type |
| `--jui-sp-1`, `--jui-sp-2`, `--jui-sp-4`, `--jui-sp-5` | spacing |
| `--jui-dur-slow`, `--jui-ease-smooth` | state transition |
