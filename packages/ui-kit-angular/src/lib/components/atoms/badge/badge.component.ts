import { Component, ChangeDetectionStrategy, input } from '@angular/core';

export type JuiBadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'brand' | 'hero' | 'neutral';

/** Status label. Renders the `.jui-badge` contract on its host. */
@Component({
  selector: 'jui-badge',
  standalone: true,
  templateUrl: './badge.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': '"jui-badge jui-badge--" + variant()',
  },
})
export class JuiBadgeComponent {
  /** Colour role of the badge. */
  readonly variant = input<JuiBadgeVariant>('brand');
  /** Renders a decorative dot in the text colour before the content. */
  readonly showDot = input(false);
}
