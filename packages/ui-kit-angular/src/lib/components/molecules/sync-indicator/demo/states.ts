import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiSyncIndicatorComponent, JuiSyncState } from '../sync-indicator.component';

@Component({
  selector: 'jui-demo-sync-indicator-states',
  standalone: true,
  imports: [JuiSyncIndicatorComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 16px">
      @for (item of items; track item.state) {
        <jui-sync-indicator [state]="item.state" [label]="item.label" />
      }
    </div>
  `,
})
export class JuiDemoSyncIndicatorStatesComponent {
  readonly items: { state: JuiSyncState; label: string }[] = [
    { state: 'synced', label: 'Saved' },
    { state: 'local', label: 'Saved on this device' },
    { state: 'syncing', label: 'Saving' },
    { state: 'error', label: 'Sync failed' },
  ];
}
