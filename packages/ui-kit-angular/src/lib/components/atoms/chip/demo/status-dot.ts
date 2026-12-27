import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiChipComponent } from '../chip.component';
import { JuiDotStatus } from '../../dot/dot.component';

@Component({
  selector: 'jui-demo-chip-status-dot',
  standalone: true,
  imports: [JuiChipComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px">
      @for (s of statuses; track s) {
        <button juiChip [dotStatus]="s">{{ s }}</button>
      }
    </div>
  `,
})
export class JuiDemoChipStatusDotComponent {
  readonly statuses: JuiDotStatus[] = ['success', 'warning', 'danger', 'info', 'brand'];
}
