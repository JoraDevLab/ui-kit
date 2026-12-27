import { Component, ChangeDetectionStrategy, inject, input } from '@angular/core';
import { JUI_LABELS } from '../../../services/labels.token';

export type JuiSkeletonType = 'text' | 'title' | 'circle' | 'card' | 'badge';

/** Loading placeholder. Renders the `.jui-skeleton` contract on its host. */
@Component({
  selector: 'jui-skeleton',
  standalone: true,
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'status',
    'aria-busy': 'true',
    '[attr.aria-label]': 'label() ?? labels.loading',
    '[class]': '"jui-skeleton jui-skeleton--" + type()',
    '[style.width]': 'width()',
    '[style.height]': 'height()',
  },
})
export class JuiSkeletonComponent {
  /** Shape preset: corner radius, and a default height for `text`, `title` and `badge`. */
  readonly type = input<JuiSkeletonType>('text');
  /** CSS width of the placeholder. */
  readonly width = input('100%');
  /** CSS height. Needed for `circle` and `card`, which have no default height. */
  readonly height = input<string | undefined>(undefined);
  /** Accessible name announced for the placeholder. Defaults to the `loading` label. */
  readonly label = input<string>();

  protected readonly labels = inject(JUI_LABELS);
}
