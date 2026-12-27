import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiDotComponent, JuiDotStatus } from '../dot.component';

@Component({
  selector: 'jui-demo-dot-statuses',
  standalone: true,
  imports: [JuiDotComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul style="display: flex; flex-wrap: wrap; gap: 20px; list-style: none; padding: 0">
      @for (item of items; track item.status) {
        <li style="display: flex; align-items: center; gap: 8px; margin: 0">
          <jui-dot [status]="item.status" aria-hidden="true" />
          {{ item.label }}
        </li>
      }
    </ul>
  `,
})
export class JuiDemoDotStatusesComponent {
  readonly items: { status: JuiDotStatus; label: string }[] = [
    { status: 'success', label: 'Online' },
    { status: 'warning', label: 'Away' },
    { status: 'danger', label: 'Blocked' },
    { status: 'info', label: 'In a meeting' },
    { status: 'brand', label: 'New' },
  ];
}
