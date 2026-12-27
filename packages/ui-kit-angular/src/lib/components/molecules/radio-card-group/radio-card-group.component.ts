import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';

let radioCardGroupUid = 0;

/** Grid of `jui-radio-card` with a shared native `name`; the parent still sets `[selected]` on each. */
@Component({
  selector: 'jui-radio-card-group',
  standalone: true,
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'jui-radio-card-group',
    role: 'radiogroup',
    '[style.grid-template-columns]': 'gridColumns()',
  },
})
export class JuiRadioCardGroupComponent {
  /**
   * Native `name` of the cards inside; unique per group unless set.
   * @default `jui-radio-card-group-<n>`
   */
  readonly name = input(`jui-radio-card-group-${++radioCardGroupUid}`);
  /** Number of equal-width grid columns. */
  readonly columns = input(2);

  protected readonly gridColumns = computed(() => (this.columns() === 2 ? null : `repeat(${this.columns()}, 1fr)`));
}
