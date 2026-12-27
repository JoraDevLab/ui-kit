import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { JuiIconComponent } from '../../../icons/icon.component';

/** Back button for desktop layouts. */
@Component({
  selector: 'jui-desktop-back-button',
  standalone: true,
  imports: [JuiIconComponent],
  templateUrl: './desktop-back-button.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JuiDesktopBackButtonComponent {
  /** Visible text after the back icon. */
  readonly title = input('');
  /** The button was activated. Navigate here. */
  readonly clicked = output<void>();
}
