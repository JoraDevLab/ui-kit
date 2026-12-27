import { Component, ChangeDetectionStrategy, input } from '@angular/core';

let radioGroupUid = 0;

/** Column of `jui-radio` with a shared native `name`; the parent still sets `[active]` on each. */
@Component({
  selector: 'jui-radio-group',
  standalone: true,
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'jui-radio-group',
    role: 'radiogroup',
  },
})
export class JuiRadioGroupComponent {
  /**
   * Native `name` of the radios inside; unique per group unless set.
   * @default `jui-radio-group-<n>`
   */
  readonly name = input(`jui-radio-group-${++radioGroupUid}`);
}
