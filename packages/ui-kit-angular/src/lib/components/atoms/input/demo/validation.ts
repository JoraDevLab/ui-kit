import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { JuiInputComponent } from '../input.component';

@Component({
  selector: 'jui-demo-input-validation',
  standalone: true,
  imports: [JuiInputComponent, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="max-width: 320px">
      <jui-input
        label="Email"
        type="email"
        placeholder="name@example.com"
        [formControl]="email"
        [ariaDescribedby]="showError() ? 'demo-input-email-error' : ''"
      />
      @if (showError()) {
        <p id="demo-input-email-error" style="margin: 4px 0 0; color: var(--jui-c-danger-text)">
          Enter an email address.
        </p>
      }
    </div>
  `,
})
export class JuiDemoInputValidationComponent {
  readonly email = new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] });

  protected showError(): boolean {
    return this.email.invalid && (this.email.touched || this.email.dirty);
  }
}
