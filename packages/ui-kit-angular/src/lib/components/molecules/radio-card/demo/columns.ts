import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiRadioCardComponent } from '../radio-card.component';
import { JuiRadioCardGroupComponent } from '../../radio-card-group/radio-card-group.component';

@Component({
  selector: 'jui-demo-radio-card-columns',
  standalone: true,
  imports: [JuiRadioCardComponent, JuiRadioCardGroupComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jui-radio-card-group aria-label="Sync" [columns]="1" style="max-width: 420px">
      @for (option of options; track option.value) {
        <jui-radio-card
          [value]="option.value"
          [title]="option.title"
          [description]="option.description"
          [selected]="chosen() === option.value"
          (selectedChange)="chosen.set($event)"
        />
      }
    </jui-radio-card-group>
  `,
})
export class JuiDemoRadioCardColumnsComponent {
  readonly options = [
    { value: 'auto', title: 'Automatic', description: 'Changes are sent as soon as the device is online.' },
    { value: 'manual', title: 'Manual', description: 'Changes stay on the device until you press Sync.' },
  ];
  readonly chosen = signal('auto');
}
