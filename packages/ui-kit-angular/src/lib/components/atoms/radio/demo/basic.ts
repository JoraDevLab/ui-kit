import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiRadioComponent } from '../radio.component';
import { JuiRadioGroupComponent } from '../../radio-group/radio-group.component';

@Component({
  selector: 'jui-demo-radio-basic',
  standalone: true,
  imports: [JuiRadioComponent, JuiRadioGroupComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jui-radio-group aria-label="Export format" style="max-width: 320px">
      @for (format of formats; track format.value) {
        <jui-radio
          [value]="format.value"
          [label]="format.label"
          [disabled]="format.value === 'xlsx'"
          [active]="selected() === format.value"
          (selected)="selected.set($event)"
        />
      }
    </jui-radio-group>
    <p style="margin: 12px 0 0">
      Selected: <code>{{ selected() }}</code>
    </p>
  `,
})
export class JuiDemoRadioBasicComponent {
  readonly formats = [
    { value: 'csv', label: 'CSV' },
    { value: 'json', label: 'JSON' },
    { value: 'xlsx', label: 'Excel (not available)' },
  ];
  readonly selected = signal('csv');
}
