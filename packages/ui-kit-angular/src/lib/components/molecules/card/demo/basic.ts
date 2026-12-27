import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiCardComponent } from '../card.component';
import { JuiButtonComponent } from '../../../atoms/button/button.component';

@Component({
  selector: 'jui-demo-card-basic',
  standalone: true,
  imports: [JuiCardComponent, JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jui-card>
      <h4 style="margin: 0 0 8px; font-size: var(--jui-s-md)">Website redesign</h4>
      <p style="margin: 0 0 12px; color: var(--jui-c-text-secondary)">12 tasks · In review · Due in 3 days</p>
      <button juiButton size="sm">Open</button>
    </jui-card>
  `,
})
export class JuiDemoCardBasicComponent {}
