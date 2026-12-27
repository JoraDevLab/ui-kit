import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiStatCardComponent } from '../stat-card.component';

@Component({
  selector: 'jui-demo-stat-card-variants',
  standalone: true,
  imports: [JuiStatCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px">
      <jui-stat-card variant="hero" label="Revenue" value="$48k" delta="+12%" deltaDirection="up" sub="May" />
      <jui-stat-card variant="tinted" label="Orders" value="318" sub="May" />
      <jui-stat-card label="Rating" value="4.8" [gradientText]="true" sub="212 reviews" />
    </div>
  `,
})
export class JuiDemoStatCardVariantsComponent {}
