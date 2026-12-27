import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiModalComponent } from '../modal.component';
import { JuiButtonComponent } from '../../../atoms/button/button.component';

@Component({
  selector: 'jui-demo-modal-basic',
  standalone: true,
  imports: [JuiModalComponent, JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button juiButton (clicked)="open.set(true)">Open dialog</button>

    <jui-modal
      [open]="open()"
      title="Reset the project?"
      description="All task assignments will be cleared."
      (closed)="open.set(false)"
    >
      <p>This cannot be undone.</p>

      <div footer style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px">
        <button juiButton variant="secondary" (clicked)="open.set(false)">Cancel</button>
        <button juiButton variant="danger" (clicked)="open.set(false)">Reset</button>
      </div>
    </jui-modal>
  `,
})
export class JuiDemoModalBasicComponent {
  readonly open = signal(false);
}
