import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiModalComponent } from '../modal.component';
import { JuiButtonComponent } from '../../../atoms/button/button.component';

type ModalSize = 'sm' | 'md' | 'lg' | 'full';

@Component({
  selector: 'jui-demo-modal-sizes',
  standalone: true,
  imports: [JuiModalComponent, JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px">
      @for (s of sizes; track s) {
        <button juiButton variant="secondary" (clicked)="current.set(s)">{{ s }}</button>
      }
    </div>

    <jui-modal
      [open]="current() !== null"
      [size]="current() ?? 'md'"
      [title]="'size = ' + current()"
      (closed)="current.set(null)"
    >
      <p>Resize the window to see how this preset behaves under 768px.</p>
      <div footer>
        <button juiButton (clicked)="current.set(null)">Close</button>
      </div>
    </jui-modal>
  `,
})
export class JuiDemoModalSizesComponent {
  readonly sizes: ModalSize[] = ['sm', 'md', 'lg', 'full'];
  readonly current = signal<ModalSize | null>(null);
}
