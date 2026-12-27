import { Component, ChangeDetectionStrategy, input } from '@angular/core';

export type JuiSyncState = 'synced' | 'local' | 'syncing' | 'error';

/** Sync status pill. Renders the `.jui-sync-indicator` contract on its host. */
@Component({
  selector: 'jui-sync-indicator',
  standalone: true,
  templateUrl: './sync-indicator.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': '"jui-sync-indicator jui-sync-indicator--" + state()',
  },
})
export class JuiSyncIndicatorComponent {
  /** Colour and animation of the dot. */
  readonly state = input<JuiSyncState>('synced');
  /** Visible text. The state is conveyed to screen readers only through it. */
  readonly label = input('');
}
