import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { JuiIconComponent } from '../../../icons/icon.component';
import { JuiIconValue } from '../../../icons/icon.types';

export type JuiStatCardVariant = 'default' | 'hero' | 'tinted';

/** Metric tile. Renders the `.jui-stat-card` contract on its host. */
@Component({
  selector: 'jui-stat-card',
  standalone: true,
  imports: [JuiIconComponent],
  templateUrl: './stat-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'jui-stat-card',
    '[class.jui-stat-card--hero]': 'variant() === "hero"',
    '[class.jui-stat-card--tinted]': 'variant() === "tinted"',
  },
})
export class JuiStatCardComponent {
  /** Icon on a plate above the label. Empty hides the plate. */
  readonly icon = input<string | JuiIconValue>('');
  /** Name of the metric. */
  readonly label = input('');
  /** The metric, already formatted. */
  readonly value = input('');
  /** Change since the previous period, already formatted (`+4`, `-2%`). */
  readonly delta = input('');
  /** Colours the delta green or red. Empty keeps the neutral colour. */
  readonly deltaDirection = input<'up' | 'down' | ''>('');
  /** Fills the value with the hero gradient. Leave it off for `variant="hero"`. */
  readonly gradientText = input(false);
  /** Surface treatment. */
  readonly variant = input<JuiStatCardVariant>('default');
  /** Caption after the delta. */
  readonly sub = input('');
}
