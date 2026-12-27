import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JuiSelectComponent, JuiSelectOption } from '../select.component';

@Component({
  selector: 'jui-demo-select-basic',
  standalone: true,
  imports: [JuiSelectComponent, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="max-width: 280px">
      <jui-select label="Layout" placeholder="Choose a layout" [options]="layouts" [(ngModel)]="layout" />
      <p style="margin: 12px 0 0">
        Value: <code>{{ layout || "''" }}</code>
      </p>
    </div>
  `,
})
export class JuiDemoSelectBasicComponent {
  readonly layouts: JuiSelectOption[] = [
    { value: 'board', label: 'Board' },
    { value: 'list', label: 'List' },
    { value: 'timeline', label: 'Timeline' },
  ];
  layout = '';
}
