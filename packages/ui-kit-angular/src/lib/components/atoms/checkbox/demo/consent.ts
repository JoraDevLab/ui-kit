import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { JuiCheckboxComponent } from '../checkbox.component';
import { JuiButtonComponent } from '../../button/button.component';

@Component({
  selector: 'jui-demo-checkbox-consent',
  standalone: true,
  imports: [JuiCheckboxComponent, JuiButtonComponent, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jui-checkbox [formControl]="terms">
      <span class="jui-checkbox__label">I have read the terms of use</span>
    </jui-checkbox>
    <button juiButton size="sm" [disabled]="terms.invalid" (clicked)="accepted.set(true)">Continue</button>
    @if (accepted()) {
      <p role="status" style="margin: 12px 0 0">Accepted.</p>
    }
  `,
})
export class JuiDemoCheckboxConsentComponent {
  readonly terms = new FormControl(false, { nonNullable: true, validators: Validators.requiredTrue });
  readonly accepted = signal(false);
}
