import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiRadioComponent } from '../radio.component';
import { JuiRadioGroupComponent } from '../../radio-group/radio-group.component';
import { JuiButtonComponent } from '../../button/button.component';

@Component({
  selector: 'jui-demo-radio-confirm',
  standalone: true,
  imports: [JuiRadioComponent, JuiRadioGroupComponent, JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jui-radio-group aria-label="Visibility" style="max-width: 320px">
      @for (option of options; track option) {
        <jui-radio
          [value]="option"
          [label]="option"
          [active]="visibility() === option"
          (selected)="pending.set($event)"
        />
      }
    </jui-radio-group>
    @if (pending(); as next) {
      <div style="display: flex; align-items: center; gap: 12px; margin-top: 12px">
        <span>Switch to {{ next }}?</span>
        <button juiButton size="sm" (clicked)="visibility.set(next); pending.set('')">Switch</button>
        <button juiButton size="sm" variant="ghost" (clicked)="pending.set('')">Keep</button>
      </div>
    }
  `,
})
export class JuiDemoRadioConfirmComponent {
  readonly options = ['Private', 'Team', 'Public'];
  readonly visibility = signal('Private');
  readonly pending = signal('');
}
