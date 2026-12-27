import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiBadgeComponent, JuiBadgeVariant } from '../badge.component';

@Component({
  selector: 'jui-demo-badge-status',
  standalone: true,
  imports: [JuiBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: grid; gap: 12px; max-width: 320px">
      @for (build of builds; track build.name) {
        <div style="display: flex; justify-content: space-between; align-items: center">
          <span>{{ build.name }}</span>
          <jui-badge [variant]="build.variant" [showDot]="true">{{ build.state }}</jui-badge>
        </div>
      }
    </div>
  `,
})
export class JuiDemoBadgeStatusComponent {
  readonly builds: { name: string; state: string; variant: JuiBadgeVariant }[] = [
    { name: 'web', state: 'Passed', variant: 'success' },
    { name: 'api', state: 'Running', variant: 'info' },
    { name: 'mobile', state: 'Failed', variant: 'danger' },
    { name: 'docs', state: 'Queued', variant: 'neutral' },
  ];
}
