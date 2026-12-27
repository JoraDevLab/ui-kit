import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JuiComboboxComponent, JuiComboboxOption } from '../combobox.component';

interface Member extends JuiComboboxOption {
  color: string;
}

@Component({
  selector: 'jui-demo-combobox-option-prefix',
  standalone: true,
  imports: [JuiComboboxComponent, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="max-width: 320px">
      <jui-combobox label="Assignee" placeholder="Unassigned" [options]="members" [(ngModel)]="assignee">
        <ng-template #optionPrefix let-option>
          <span
            aria-hidden="true"
            style="display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;
                   color:#fff;font-size:11px;font-weight:600"
            [style.background]="colorOf(option.value)"
            >{{ option.label[0] }}</span
          >
        </ng-template>
      </jui-combobox>
    </div>
  `,
})
export class JuiDemoComboboxOptionPrefixComponent {
  readonly members: Member[] = [
    { value: 'ana', label: 'Ana Costa', color: '#e11d48', keywords: ['design'] },
    { value: 'ben', label: 'Ben Okafor', color: '#2563eb', keywords: ['backend'] },
    { value: 'chloe', label: 'Chloé Martin', color: '#16a34a', keywords: ['frontend'] },
    { value: 'dev', label: 'Dev Patel', color: '#9333ea', keywords: ['ops'] },
  ];
  assignee = 'chloe';

  colorOf(value: string): string {
    return this.members.find((m) => m.value === value)?.color ?? 'gray';
  }
}
