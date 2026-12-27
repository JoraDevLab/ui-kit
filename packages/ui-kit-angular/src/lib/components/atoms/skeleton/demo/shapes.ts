import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiSkeletonComponent } from '../skeleton.component';

@Component({
  selector: 'jui-demo-skeleton-shapes',
  standalone: true,
  imports: [JuiSkeletonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: grid; gap: 12px; max-width: 360px">
      <jui-skeleton type="title" width="60%" />
      <jui-skeleton type="text" />
      <jui-skeleton type="badge" width="72px" />
      <jui-skeleton type="circle" width="48px" height="48px" />
      <jui-skeleton type="card" height="96px" />
    </div>
  `,
})
export class JuiDemoSkeletonShapesComponent {}
