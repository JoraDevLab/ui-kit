import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiStepperComponent, JuiStepperStep } from '../stepper.component';
import { JuiButtonComponent } from '../../../atoms/button/button.component';

@Component({
  selector: 'jui-demo-stepper-wizard',
  standalone: true,
  imports: [JuiStepperComponent, JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jui-stepper [steps]="steps" [currentStep]="step()" aria-hidden="true" />
    <p role="status" style="margin: 0 0 12px">
      {{
        step() < steps.length
          ? 'Step ' + (step() + 1) + ' of ' + steps.length + ': ' + steps[step()].label
          : 'All steps done'
      }}
    </p>
    <div style="display: flex; gap: 12px">
      <button juiButton size="sm" variant="ghost" [disabled]="step() === 0" (clicked)="step.set(step() - 1)">
        Back
      </button>
      <button juiButton size="sm" [disabled]="step() === steps.length" (clicked)="step.set(step() + 1)">
        {{ step() >= steps.length - 1 ? 'Finish' : 'Next' }}
      </button>
    </div>
  `,
})
export class JuiDemoStepperWizardComponent {
  readonly steps: JuiStepperStep[] = [{ label: 'Details' }, { label: 'Members' }, { label: 'Review' }];
  readonly step = signal(0);
}
