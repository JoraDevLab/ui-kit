import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { JuiButtonComponent, JuiButtonVariant } from '../../atoms/button/button.component';
import { JuiModalComponent } from '../modal/modal.component';

@Component({
  selector: 'jui-confirmation-modal',
  standalone: true,
  imports: [JuiButtonComponent, JuiModalComponent],
  templateUrl: './confirmation-modal.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JuiConfirmationModalComponent {
  /** Whether the dialog is rendered. Fully controlled. */
  readonly open = input(false);
  /** Heading of the dialog: the question being asked. */
  readonly title = input('');
  /** Consequence of confirming, shown in the body. */
  readonly description = input('');
  /** Text of the confirm button. */
  readonly confirmLabel = input('Confirm');
  /** Button variant of the confirm button. */
  readonly confirmVariant = input<JuiButtonVariant>('danger');
  /** Text of the cancel button. */
  readonly cancelLabel = input('Cancel');
  /** The confirm button was pressed. Close the dialog yourself. */
  readonly confirmed = output<void>();
  /** Cancel button, close button, backdrop click or <kbd>Escape</kbd>. */
  readonly closed = output<void>();
}
