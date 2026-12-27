import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiBottomSheetComponent } from '../bottom-sheet.component';
import { JuiButtonComponent } from '../../../atoms/button/button.component';

@Component({
  selector: 'jui-demo-bottom-sheet-no-title',
  standalone: true,
  imports: [JuiBottomSheetComponent, JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button juiButton variant="secondary" (clicked)="open.set(true)">File actions</button>
    <p role="status" style="margin: 12px 0 0">{{ last() }}</p>

    <jui-bottom-sheet [open]="open()" ariaLabel="File actions" (closed)="open.set(false)">
      <div style="display: grid; gap: 8px; padding-bottom: 12px">
        @for (action of actions; track action) {
          <button juiButton variant="secondary" size="touch" (clicked)="run(action)">{{ action }}</button>
        }
        <button juiButton variant="ghost" size="touch" (clicked)="open.set(false)">Cancel</button>
      </div>
    </jui-bottom-sheet>
  `,
})
export class JuiDemoBottomSheetNoTitleComponent {
  readonly actions = ['Rename', 'Duplicate', 'Archive'];
  readonly open = signal(false);
  readonly last = signal('No action yet');

  protected run(action: string): void {
    this.last.set(action + ' chosen');
    this.open.set(false);
  }
}
