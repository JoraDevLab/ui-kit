import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiCardComponent, JuiCardVariant } from '../card.component';

@Component({
  selector: 'jui-demo-card-variants',
  standalone: true,
  imports: [JuiCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 12px">
      @for (v of variants; track v) {
        <jui-card [variant]="v">
          <strong>{{ v }}</strong>
          <p style="margin: 8px 0 0">variant="{{ v }}"</p>
        </jui-card>
      }
    </div>
  `,
})
export class JuiDemoCardVariantsComponent {
  readonly variants: JuiCardVariant[] = ['default', 'sm', 'glass', 'tinted', 'hero', 'ghost', 'primary'];
}
