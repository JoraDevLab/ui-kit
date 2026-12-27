import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiButtonComponent, JuiButtonVariant } from '../button.component';

@Component({
  selector: 'jui-demo-button-variants',
  standalone: true,
  imports: [JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px">
      @for (v of variants; track v) {
        <button juiButton [variant]="v">{{ v }}</button>
      }
    </div>
  `,
})
export class JuiDemoButtonVariantsComponent {
  readonly variants: JuiButtonVariant[] = ['hero', 'support', 'secondary', 'ghost', 'danger', 'success'];
}
