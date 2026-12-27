import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiModalComponent } from '../modal.component';
import { JuiButtonComponent } from '../../../atoms/button/button.component';
import { JuiInputComponent } from '../../../atoms/input/input.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'jui-demo-modal-guarded-close',
  standalone: true,
  imports: [JuiModalComponent, JuiButtonComponent, JuiInputComponent, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button juiButton (clicked)="open.set(true)">Rename project</button>

    <jui-modal [open]="open()" size="sm" title="Rename project" (closed)="requestClose()">
      <jui-input label="Project name" [ngModel]="draft()" (ngModelChange)="draft.set($event)" />
      @if (blocked()) {
        <p style="margin: 8px 0 0; color: var(--jui-c-warning-text)">You have unsaved changes. Discard them?</p>
      }
      <div footer style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px">
        @if (blocked()) {
          <button juiButton variant="danger" (clicked)="discard()">Discard</button>
        }
        <button juiButton (clicked)="save()">Save</button>
      </div>
    </jui-modal>
  `,
})
export class JuiDemoModalGuardedCloseComponent {
  readonly open = signal(false);
  readonly draft = signal('');
  readonly blocked = signal(false);

  /** The close request is only honoured when there is nothing to lose. */
  protected requestClose(): void {
    if (this.draft().length > 0) {
      this.blocked.set(true);
      return;
    }
    this.open.set(false);
  }

  protected discard(): void {
    this.draft.set('');
    this.blocked.set(false);
    this.open.set(false);
  }

  protected save(): void {
    this.blocked.set(false);
    this.open.set(false);
  }
}
