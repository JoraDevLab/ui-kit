import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { JuiToggleComponent } from '../../atoms/toggle/toggle.component';
import { JuiIconComponent } from '../../../icons/icon.component';
import { JuiIconValue } from '../../../icons/icon.types';

export interface JuiSettingsItem {
  /** Icon on the leading plate. */
  icon: string | JuiIconValue;
  /** CSS background of the icon plate. */
  iconBg?: string;
  /** Primary text; the accessible name of a toggle row. */
  label: string;
  /** Secondary line under the label. */
  detail?: string;
  /** Row kind: a button, a switch row, or a destructive button. */
  type?: 'default' | 'toggle' | 'danger';
  /** State of the switch in a `toggle` row. */
  toggleValue?: boolean;
  /** Stable identifier, used for tracking and in `toggleChange`. Falls back to `label`. */
  itemId?: string;
}

export interface JuiSettingsToggleChange {
  /** `itemId` of the row, or its `label` when it has none. */
  itemId: string;
  /** `label` of the row. */
  label: string;
  /** New state of the switch. */
  value: boolean;
}

@Component({
  selector: 'jui-settings-group',
  standalone: true,
  imports: [NgTemplateOutlet, FormsModule, JuiToggleComponent, JuiIconComponent],
  templateUrl: './settings-group.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'jui-settings-group' },
})
export class JuiSettingsGroupComponent {
  /** Heading of the group. Empty hides it. */
  readonly title = input('');
  /** The rows, in order. */
  readonly items = input<JuiSettingsItem[]>([]);
  /** A `default` or `danger` row was activated. */
  readonly itemClicked = output<JuiSettingsItem>();
  /** The user flipped a switch. Write the value back into `items`. */
  readonly toggleChange = output<JuiSettingsToggleChange>();

  protected onToggle(item: JuiSettingsItem, value: boolean): void {
    this.toggleChange.emit({
      itemId: item.itemId ?? item.label,
      label: item.label,
      value,
    });
  }

  protected onItemClick(item: JuiSettingsItem): void {
    if (item.type !== 'toggle') {
      this.itemClicked.emit(item);
    }
  }
}
