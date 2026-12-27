import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiCardComponent } from '../card.component';
import { JuiBadgeComponent } from '../../../atoms/badge/badge.component';

@Component({
  selector: 'jui-demo-card-nested',
  standalone: true,
  imports: [JuiCardComponent, JuiBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jui-card>
      <h4 style="margin: 0 0 8px; font-size: var(--jui-s-md)">Members</h4>
      <div style="display: grid; gap: 8px">
        @for (m of members; track m.name) {
          <jui-card variant="sm">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px">
              <span>{{ m.name }}</span>
              <jui-badge [variant]="m.status" [showDot]="true">{{ m.done }} done</jui-badge>
            </div>
          </jui-card>
        }
        <jui-card variant="tinted">
          <p style="margin: 0">Red marks a member with overdue tasks.</p>
        </jui-card>
      </div>
    </jui-card>
  `,
})
export class JuiDemoCardNestedComponent {
  readonly members = [
    { name: 'Alice Martin', done: 7, status: 'success' as const },
    { name: 'Bruno Silva', done: 5, status: 'success' as const },
    { name: 'Chen Wei', done: 3, status: 'warning' as const },
    { name: 'Dana Kowalski', done: 0, status: 'danger' as const },
  ];
}
