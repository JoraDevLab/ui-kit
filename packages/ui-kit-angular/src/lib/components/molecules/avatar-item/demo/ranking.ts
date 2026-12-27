import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiAvatarItemComponent } from '../avatar-item.component';

@Component({
  selector: 'jui-demo-avatar-item-ranking',
  standalone: true,
  imports: [JuiAvatarItemComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: grid; gap: 8px; max-width: 420px">
      @for (m of members; track m.name; let i = $index) {
        <jui-avatar-item
          [initials]="m.initials"
          [name]="m.name"
          [meta]="m.meta"
          [tags]="m.tags"
          [rank]="i + 1"
          [avatarGradient]="m.background"
        />
      }
    </div>
  `,
})
export class JuiDemoAvatarItemRankingComponent {
  readonly members = [
    { initials: 'AM', name: 'Alice Martin', meta: '42 points', tags: ['design'], background: 'var(--jui-g-hero)' },
    {
      initials: 'BS',
      name: 'Bruno Silva',
      meta: '37 points',
      tags: ['web', 'api', 'ops', 'qa', 'docs'],
      background: 'var(--jui-g-support)',
    },
    { initials: 'CW', name: 'Chen Wei', meta: '30 points', tags: [], background: 'var(--jui-g-success)' },
  ];
}
