import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiStatCardComponent } from '../stat-card.component';

@Component({
  selector: 'jui-demo-stat-card-grid',
  standalone: true,
  imports: [JuiStatCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px">
      <jui-stat-card icon="📋" label="Open tasks" value="24" delta="+4" deltaDirection="up" sub="this week" />
      <jui-stat-card icon="⏱" label="Review time" value="6 h" delta="-2 h" deltaDirection="down" sub="median" />
      <jui-stat-card icon="👥" label="Members" value="12" sub="3 teams" />
    </div>
  `,
})
export class JuiDemoStatCardGridComponent {}
