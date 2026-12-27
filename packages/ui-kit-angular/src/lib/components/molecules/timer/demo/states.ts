import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiTimerComponent, JuiTimerState } from '../timer.component';

@Component({
  selector: 'jui-demo-timer-states',
  standalone: true,
  imports: [JuiTimerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 24px">
      @for (s of states; track s) {
        <jui-timer aria-live="off" [minutes]="12" [seconds]="5" [state]="s" [caption]="s" />
      }
    </div>
  `,
})
export class JuiDemoTimerStatesComponent {
  readonly states: JuiTimerState[] = ['idle', 'running', 'paused', 'overtime'];
}
