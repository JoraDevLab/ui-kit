import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JuiToggleComponent } from '../toggle.component';

@Component({
  selector: 'jui-demo-toggle-disabled',
  standalone: true,
  imports: [JuiToggleComponent, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: grid; gap: 16px; max-width: 320px">
      <jui-toggle label="Notifications" [ngModel]="enabled()" (ngModelChange)="enabled.set($event)" />
      <jui-toggle
        label="Notification sound"
        [disabled]="!enabled()"
        [ngModel]="sound()"
        (ngModelChange)="sound.set($event)"
      />
    </div>
  `,
})
export class JuiDemoToggleDisabledComponent {
  readonly enabled = signal(false);
  readonly sound = signal(true);
}
