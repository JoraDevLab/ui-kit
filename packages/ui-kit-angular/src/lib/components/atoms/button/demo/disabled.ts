import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiButtonComponent } from '../button.component';

@Component({
  selector: 'jui-demo-button-disabled',
  standalone: true,
  imports: [JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px">
      <button juiButton [disabled]="true" (clicked)="fired.set(fired() + 1)">Disabled hero</button>
      <button juiButton variant="danger" [disabled]="true">Disabled danger</button>
      <button juiButton variant="ghost" [disabled]="true">Disabled ghost</button>
    </div>
    <p style="margin: 12px 0 0; color: var(--jui-c-text-secondary)">(clicked) fired {{ fired() }} times</p>
  `,
})
export class JuiDemoButtonDisabledComponent {
  readonly fired = signal(0);
}
