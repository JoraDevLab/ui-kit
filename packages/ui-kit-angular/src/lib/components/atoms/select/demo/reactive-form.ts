import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { JuiSelectComponent, JuiSelectOption } from '../select.component';
import { JuiButtonComponent } from '../../button/button.component';

@Component({
  selector: 'jui-demo-select-reactive-form',
  standalone: true,
  imports: [JuiSelectComponent, ReactiveFormsModule, JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="max-width: 280px">
      <jui-select label="Priority" placeholder="Set a priority" [options]="priorities" [formControl]="priority" />
      <p style="margin: 12px 0 0">
        Status: <code>{{ priority.status }}</code>
      </p>
      <p style="margin: 4px 0 12px">
        Touched: <code>{{ priority.touched }}</code>
      </p>
      <button juiButton variant="secondary" size="sm" (clicked)="toggleDisabled()">
        {{ priority.disabled ? 'Enable' : 'Disable' }}
      </button>
    </div>
  `,
})
export class JuiDemoSelectReactiveFormComponent {
  readonly priorities: JuiSelectOption[] = [
    { value: 'low', label: 'Low' },
    { value: 'normal', label: 'Normal' },
    { value: 'high', label: 'High' },
  ];
  readonly priority = new FormControl('', { nonNullable: true, validators: Validators.required });

  protected toggleDisabled(): void {
    if (this.priority.disabled) this.priority.enable();
    else this.priority.disable();
  }
}
