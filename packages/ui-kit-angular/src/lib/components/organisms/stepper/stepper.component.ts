import { Component, ChangeDetectionStrategy, input } from '@angular/core';

export interface JuiStepperStep {
  /** Text under the step circle. Must be unique within the list. */
  label: string;
}

@Component({
  selector: 'jui-stepper',
  standalone: true,
  templateUrl: './stepper.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'jui-stepper' },
})
export class JuiStepperComponent {
  /** The steps, in order. */
  readonly steps = input<JuiStepperStep[]>([]);
  /** Zero-based index of the active step; earlier steps show as done. */
  readonly currentStep = input(0);

  isActive(index: number): boolean {
    return index === this.currentStep();
  }

  isDone(index: number): boolean {
    return index < this.currentStep();
  }
}
