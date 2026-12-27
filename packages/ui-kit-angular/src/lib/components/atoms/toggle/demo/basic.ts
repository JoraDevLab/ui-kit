import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JuiToggleComponent } from '../toggle.component';

@Component({
  selector: 'jui-demo-toggle-basic',
  standalone: true,
  imports: [JuiToggleComponent, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: grid; gap: 16px; max-width: 320px">
      <jui-toggle
        label="Auto-save"
        description="Save changes as you type"
        [ngModel]="autoSave()"
        (ngModelChange)="autoSave.set($event)"
      />
      <jui-toggle label="Compact rows" [ngModel]="compact()" (ngModelChange)="compact.set($event)" />
    </div>
    <p style="margin: 12px 0 0">
      Auto-save is {{ autoSave() ? 'on' : 'off' }}, compact rows are {{ compact() ? 'on' : 'off' }}.
    </p>
  `,
})
export class JuiDemoToggleBasicComponent {
  readonly autoSave = signal(true);
  readonly compact = signal(false);
}
