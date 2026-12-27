import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiChipComponent } from '../chip.component';

@Component({
  selector: 'jui-demo-chip-basic',
  standalone: true,
  imports: [JuiChipComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px">
      <button juiChip [active]="on()" (toggled)="on.set(!on())">Open tasks</button>
    </div>
    <p style="margin: 12px 0 0; color: var(--jui-c-text-secondary)">active = {{ on() }}</p>
  `,
})
export class JuiDemoChipBasicComponent {
  readonly on = signal(false);
}
