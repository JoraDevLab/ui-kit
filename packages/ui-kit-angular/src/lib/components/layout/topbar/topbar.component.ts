import { Component, ChangeDetectionStrategy, input } from '@angular/core';

/** Sticky page header. Renders the `.jui-topbar` contract on its host. */
@Component({
  selector: 'jui-topbar',
  standalone: true,
  templateUrl: './topbar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'jui-topbar',
  },
})
export class JuiTopbarComponent {
  /** Page title. */
  readonly title = input('');
  /** Line under the title. */
  readonly subtitle = input('');
}
