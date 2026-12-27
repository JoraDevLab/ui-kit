import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiButtonComponent } from '../button.component';

@Component({
  selector: 'jui-demo-button-basic',
  standalone: true,
  imports: [JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px">
      <button juiButton (clicked)="count.set(count() + 1)">Click me</button>
      <button juiButton variant="secondary">Cancel</button>
    </div>
    <p style="margin: 12px 0 0; color: var(--jui-c-text-secondary)">Clicked {{ count() }} time(s)</p>
  `,
})
export class JuiDemoButtonBasicComponent {
  readonly count = signal(0);
}
