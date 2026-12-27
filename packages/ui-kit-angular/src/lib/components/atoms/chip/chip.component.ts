import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { JuiDotComponent, JuiDotStatus } from '../dot/dot.component';

/** Toggle chip on a native button: `<button juiChip [active]>`, with `aria-pressed`. */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- attribute selector: the host stays a native <button>
  selector: 'button[juiChip]',
  standalone: true,
  imports: [JuiDotComponent],
  template: `
    @if (dotStatus(); as status) {
      <jui-dot [status]="status" />
    }
    <ng-content />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'jui-chip',
    type: 'button',
    '[class.jui-chip--active]': 'active()',
    '[attr.aria-pressed]': 'active()',
    '(click)': 'toggled.emit()',
  },
})
export class JuiChipComponent {
  /** Applies `.jui-chip--active` and `aria-pressed="true"`. Controlled by the parent. */
  readonly active = input(false);
  /** Renders a `jui-dot` before the projected content. `null` hides it. */
  readonly dotStatus = input<JuiDotStatus | null>(null);
  /** Emitted on every click, regardless of `active`. */
  readonly toggled = output<void>();
}
