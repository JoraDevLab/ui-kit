import { Component, ChangeDetectionStrategy, input } from '@angular/core';

export type JuiChipGroupMode = 'single' | 'multi';

/** Chip row layout. Renders the `.jui-chip-group` contract on its host. */
@Component({
  selector: 'jui-chip-group',
  standalone: true,
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'jui-chip-group', role: 'group' },
})
export class JuiChipGroupComponent {
  /** Layout/semantic hint for the group. Does **not** enforce selection; the group is presentational. */
  readonly mode = input<JuiChipGroupMode>('single');
}
