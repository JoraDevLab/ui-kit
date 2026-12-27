import { Component, ChangeDetectionStrategy, input } from '@angular/core';

export type JuiProgressVariant = 'hero' | 'support' | 'success' | 'warning' | 'danger';

/** Progress bar. Renders the `.jui-progress` contract on its host. */
@Component({
  selector: 'jui-progress',
  standalone: true,
  templateUrl: './progress.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'jui-progress',
  },
})
export class JuiProgressComponent {
  /** Completion in percent, 0 to 100. Not clamped. */
  readonly value = input(0);
  /** Visible label above the bar, also its accessible name. */
  readonly label = input('');
  /** Text at the right end of the header, such as `7 of 12`. */
  readonly detail = input('');
  /** Fill colour. */
  readonly variant = input<JuiProgressVariant>('hero');
  /** Accessible name of the bar when there is no visible `label`. Wins over `label` when both are set. */
  readonly ariaLabel = input('');
}
