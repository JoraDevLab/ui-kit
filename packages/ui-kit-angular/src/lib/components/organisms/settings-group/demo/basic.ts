import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiSettingsGroupComponent, JuiSettingsItem, JuiSettingsToggleChange } from '../settings-group.component';

@Component({
  selector: 'jui-demo-settings-group-basic',
  standalone: true,
  imports: [JuiSettingsGroupComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="max-width: 420px">
      <jui-settings-group
        title="Account"
        [items]="items()"
        (itemClicked)="last.set('Opened: ' + $event.label)"
        (toggleChange)="onToggle($event)"
      />
      <p role="status" style="margin: 0">{{ last() }}</p>
    </div>
  `,
})
export class JuiDemoSettingsGroupBasicComponent {
  readonly items = signal<JuiSettingsItem[]>([
    { itemId: 'profile', icon: '👤', label: 'Profile', detail: 'Name and photo' },
    { itemId: 'push', icon: '🔔', label: 'Push notifications', type: 'toggle', toggleValue: true },
    { itemId: 'delete', icon: '🗑️', label: 'Delete account', type: 'danger' },
  ]);
  readonly last = signal('Nothing chosen yet');

  protected onToggle(change: JuiSettingsToggleChange): void {
    this.items.update((list) =>
      list.map((i) => (i.itemId === change.itemId ? { ...i, toggleValue: change.value } : i)),
    );
    this.last.set(change.label + (change.value ? ' on' : ' off'));
  }
}
