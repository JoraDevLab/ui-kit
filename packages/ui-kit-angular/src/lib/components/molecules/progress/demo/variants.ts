import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiProgressComponent, JuiProgressVariant } from '../progress.component';

@Component({
  selector: 'jui-demo-progress-variants',
  standalone: true,
  imports: [JuiProgressComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: grid; gap: 16px; max-width: 360px">
      @for (v of variants; track v; let i = $index) {
        <jui-progress [label]="v" [variant]="v" [value]="30 + i * 15" />
      }
    </div>
  `,
})
export class JuiDemoProgressVariantsComponent {
  readonly variants: JuiProgressVariant[] = ['hero', 'support', 'success', 'warning', 'danger'];
}
