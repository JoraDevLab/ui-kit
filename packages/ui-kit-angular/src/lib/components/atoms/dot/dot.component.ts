import { Component, ChangeDetectionStrategy, input } from '@angular/core';

export type JuiDotStatus = 'success' | 'warning' | 'danger' | 'info' | 'brand';

/** Status dot. Renders the `.jui-dot` contract on its host. */
@Component({
  selector: 'jui-dot',
  standalone: true,
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'status',
    '[class]': '"jui-dot jui-dot--" + status()',
    '[attr.aria-label]': 'status()',
  },
})
export class JuiDotComponent {
  /** Colour of the dot, also used as its `aria-label`. */
  readonly status = input<JuiDotStatus>('success');
}
