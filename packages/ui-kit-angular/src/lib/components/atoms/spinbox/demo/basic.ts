import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JuiSpinboxComponent } from '../spinbox.component';

@Component({
  selector: 'jui-demo-spinbox-basic',
  standalone: true,
  imports: [JuiSpinboxComponent, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px">
      <label for="demo-spinbox-minutes">Minutes</label>
      <jui-spinbox
        inputId="demo-spinbox-minutes"
        [min]="5"
        [max]="60"
        [step]="5"
        [ngModel]="minutes()"
        (ngModelChange)="minutes.set($event)"
      />
    </div>
    <p style="margin: 12px 0 0">
      Value: <code>{{ minutes() }}</code>
    </p>
  `,
})
export class JuiDemoSpinboxBasicComponent {
  readonly minutes = signal(15);
}
