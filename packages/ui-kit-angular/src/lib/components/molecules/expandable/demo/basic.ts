import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiExpandableComponent } from '../expandable.component';

@Component({
  selector: 'jui-demo-expandable-basic',
  standalone: true,
  imports: [JuiExpandableComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: grid; gap: 8px; max-width: 420px">
      <jui-expandable label="What is included" [defaultOpen]="true">
        <p style="margin: 0">Unlimited projects, ten members and a year of history.</p>
      </jui-expandable>
      <jui-expandable label="How billing works">
        <p style="margin: 0">You are charged on the first day of each month.</p>
      </jui-expandable>
    </div>
  `,
})
export class JuiDemoExpandableBasicComponent {}
