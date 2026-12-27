import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { JuiIconComponent } from '../../../icons/icon.component';
import { JuiIconValue } from '../../../icons/icon.types';

/** Empty placeholder. Renders the `.jui-empty-state` contract on its host. */
@Component({
  selector: 'jui-empty-state',
  standalone: true,
  imports: [JuiIconComponent],
  templateUrl: './empty-state.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'jui-empty-state',
  },
})
export class JuiEmptyStateComponent {
  /** Large icon above the title. Empty hides it. */
  readonly icon = input<string | JuiIconValue>('');
  /** Short statement of what is missing. */
  readonly title = input('');
  /** What the user can do about it. */
  readonly description = input('');
}
