import { Component, ChangeDetectionStrategy, TemplateRef, contentChild, input, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { JuiBadgeComponent, JuiBadgeVariant } from '../../atoms/badge/badge.component';
import { JuiProgressComponent, JuiProgressVariant } from '../progress/progress.component';
import { JuiIconComponent } from '../../../icons/icon.component';
import { JuiIconValue } from '../../../icons/icon.types';

/** Clickable list row: icon, name, badges, meta, optional progress. */
@Component({
  selector: 'jui-list-card',
  standalone: true,
  imports: [JuiBadgeComponent, JuiProgressComponent, JuiIconComponent, NgTemplateOutlet],
  templateUrl: './list-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'jui-list-card',
    '(click)': 'clicked.emit()',
    '[style.--_jui-list-card-accent]': 'accentColor() || null',
  },
})
export class JuiListCardComponent {
  /** Icon on the leading plate. */
  readonly icon = input<string | JuiIconValue>('');
  /** CSS background of the icon plate. */
  readonly iconBg = input('var(--jui-c-brand-subtle)');
  /** Glyph colour on the icon plate. Empty keeps the inherited text colour; emoji ignore it. */
  readonly iconColor = input('');
  /** Primary text. */
  readonly name = input('');
  /** Secondary line under the name. */
  readonly meta = input('');
  /** Text of the main badge. Empty hides it. */
  readonly badgeText = input('');
  /** Colour of the main badge. */
  readonly badgeVariant = input<JuiBadgeVariant>('brand');
  /** Text of a second badge, placed before the main one. Empty hides it. */
  readonly secondaryBadgeText = input('');
  /** Colour of the second badge. */
  readonly secondaryBadgeVariant = input<JuiBadgeVariant>('neutral');
  /** Percent for the progress bar. `null` hides the bar. */
  readonly progressValue = input<number | null>(null);
  /** Left header text of the bar; also its accessible name. */
  readonly progressLabel = input('');
  /** Right header text of the bar. */
  readonly progressDetail = input('');
  /** Fill colour of the bar. */
  readonly progressVariant = input<JuiProgressVariant>('hero');
  /** CSS colour of the accent stripe on the leading edge. Empty keeps the default. */
  readonly accentColor = input('');
  /** A click anywhere on the card. Pointer only: the card is not focusable. */
  readonly clicked = output<void>();

  /** Rendered before {@link badgeText}. A plain `<ng-template>` ref: the host owns the markup. */
  readonly badgeIcon = contentChild<TemplateRef<unknown>>('badgeIcon');
}
