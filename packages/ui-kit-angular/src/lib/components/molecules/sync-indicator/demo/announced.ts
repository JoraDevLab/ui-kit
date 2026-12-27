import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiSyncIndicatorComponent, JuiSyncState } from '../sync-indicator.component';
import { JuiButtonComponent } from '../../../atoms/button/button.component';

@Component({
  selector: 'jui-demo-sync-indicator-announced',
  standalone: true,
  imports: [JuiSyncIndicatorComponent, JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 16px">
      <span role="status">
        <jui-sync-indicator [state]="state()" [label]="labels[state()]" />
      </span>
      <button juiButton size="sm" variant="secondary" (clicked)="next()">Next state</button>
    </div>
  `,
})
export class JuiDemoSyncIndicatorAnnouncedComponent {
  readonly labels: Record<JuiSyncState, string> = {
    local: 'Saved on this device',
    syncing: 'Saving',
    synced: 'Saved',
    error: 'Sync failed',
  };
  readonly state = signal<JuiSyncState>('local');

  protected next(): void {
    const order: JuiSyncState[] = ['local', 'syncing', 'synced', 'error'];
    this.state.update((s) => order[(order.indexOf(s) + 1) % order.length]);
  }
}
