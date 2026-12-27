import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiChipComponent } from '../chip.component';
import { JuiChipGroupComponent } from '../../chip-group/chip-group.component';

@Component({
  selector: 'jui-demo-chip-filter-group',
  standalone: true,
  imports: [JuiChipComponent, JuiChipGroupComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jui-chip-group mode="single">
      @for (f of filters; track f) {
        <button juiChip [active]="selected() === f" (toggled)="selected.set(f)">{{ f }}</button>
      }
    </jui-chip-group>
    <p style="margin: 12px 0 0; color: var(--jui-c-text-secondary)">Selected: {{ selected() }}</p>
  `,
})
export class JuiDemoChipFilterGroupComponent {
  readonly filters = ['All', 'Open', 'In progress', 'Done'];
  readonly selected = signal('All');
}
