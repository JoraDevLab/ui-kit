import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiConfirmationModalComponent } from '../../confirmation-modal/confirmation-modal.component';
import { JuiButtonComponent } from '../../../atoms/button/button.component';

@Component({
  selector: 'jui-demo-modal-confirm',
  standalone: true,
  imports: [JuiConfirmationModalComponent, JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button juiButton variant="danger" (clicked)="open.set(true)">Delete project</button>
    <p role="status" style="margin: 12px 0 0">{{ result() }}</p>

    <jui-confirmation-modal
      [open]="open()"
      title="Delete the project?"
      description="Its tasks and files are removed for everyone. This cannot be undone."
      confirmLabel="Delete"
      cancelLabel="Keep it"
      (confirmed)="finish('Deleted')"
      (closed)="finish('Kept')"
    />
  `,
})
export class JuiDemoModalConfirmComponent {
  readonly open = signal(false);
  readonly result = signal('');

  protected finish(result: string): void {
    this.result.set(result);
    this.open.set(false);
  }
}
