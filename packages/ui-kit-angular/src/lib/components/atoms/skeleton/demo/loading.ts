import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiSkeletonComponent } from '../skeleton.component';
import { JuiButtonComponent } from '../../button/button.component';

@Component({
  selector: 'jui-demo-skeleton-loading',
  standalone: true,
  imports: [JuiSkeletonComponent, JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button juiButton size="sm" variant="secondary" (clicked)="loading.set(!loading())">
      {{ loading() ? 'Show content' : 'Show placeholders' }}
    </button>
    <p role="status" style="margin: 12px 0">{{ loading() ? 'Loading profile' : 'Profile loaded' }}</p>
    <div style="display: flex; gap: 16px; max-width: 360px; min-height: 64px">
      @if (loading()) {
        <jui-skeleton type="circle" width="48px" height="48px" aria-hidden="true" style="flex-shrink: 0" />
        <div style="flex: 1">
          <jui-skeleton type="title" width="50%" aria-hidden="true" />
          <jui-skeleton type="text" aria-hidden="true" />
        </div>
      } @else {
        <div
          aria-hidden="true"
          style="width: 48px; height: 48px; flex-shrink: 0; border-radius: 50%; background: var(--jui-g-hero)"
        ></div>
        <div>
          <strong>Alice Martin</strong>
          <p style="margin: 4px 0 0">Product designer</p>
        </div>
      }
    </div>
  `,
})
export class JuiDemoSkeletonLoadingComponent {
  readonly loading = signal(true);
}
