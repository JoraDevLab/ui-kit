import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiBottomSheetComponent } from '../bottom-sheet.component';
import { JuiRadioComponent } from '../../../atoms/radio/radio.component';
import { JuiRadioGroupComponent } from '../../../atoms/radio-group/radio-group.component';
import { JuiButtonComponent } from '../../../atoms/button/button.component';

@Component({
  selector: 'jui-demo-bottom-sheet-basic',
  standalone: true,
  imports: [JuiBottomSheetComponent, JuiRadioComponent, JuiRadioGroupComponent, JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button juiButton (clicked)="open.set(true)">Sort: {{ sort() }}</button>

    <jui-bottom-sheet [open]="open()" title="Sort by" height="50" (closed)="open.set(false)">
      <jui-radio-group aria-label="Sort by">
        @for (option of options; track option) {
          <jui-radio [value]="option" [label]="option" [active]="sort() === option" (selected)="sort.set($event)" />
        }
      </jui-radio-group>
      <div footer>
        <button juiButton size="touch" style="width: 100%" (clicked)="open.set(false)">Done</button>
      </div>
    </jui-bottom-sheet>
  `,
})
export class JuiDemoBottomSheetBasicComponent {
  readonly options = ['Name', 'Due date', 'Priority'];
  readonly sort = signal('Name');
  readonly open = signal(false);
}
