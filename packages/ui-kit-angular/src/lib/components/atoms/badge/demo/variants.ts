import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiBadgeComponent, JuiBadgeVariant } from '../badge.component';

@Component({
  selector: 'jui-demo-badge-variants',
  standalone: true,
  imports: [JuiBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 12px">
      @for (v of variants; track v) {
        <jui-badge [variant]="v">{{ v }}</jui-badge>
      }
    </div>
  `,
})
export class JuiDemoBadgeVariantsComponent {
  readonly variants: JuiBadgeVariant[] = ['brand', 'hero', 'neutral', 'success', 'warning', 'danger', 'info'];
}
