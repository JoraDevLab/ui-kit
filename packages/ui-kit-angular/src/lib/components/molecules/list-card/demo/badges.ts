import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiListCardComponent } from '../list-card.component';
import { JuiIconComponent } from '../../../../icons/icon.component';

@Component({
  selector: 'jui-demo-list-card-badges',
  standalone: true,
  imports: [JuiListCardComponent, JuiIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jui-list-card
      style="max-width: 480px"
      icon="🚀"
      name="Release 2.0"
      meta="Updated yesterday"
      secondaryBadgeText="Public"
      badgeText="Starred"
      accentColor="var(--jui-c-success)"
    >
      <ng-template #badgeIcon><jui-icon value="★" /></ng-template>
    </jui-list-card>
  `,
})
export class JuiDemoListCardBadgesComponent {}
