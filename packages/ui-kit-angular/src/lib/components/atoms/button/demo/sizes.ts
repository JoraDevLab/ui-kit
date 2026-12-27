import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiButtonComponent } from '../button.component';
import { JuiIconComponent } from '../../../../icons/icon.component';

@Component({
  selector: 'jui-demo-button-sizes',
  standalone: true,
  imports: [JuiButtonComponent, JuiIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 12px">
      <button juiButton size="sm">Small</button>
      <button juiButton size="md">Medium</button>
      <button juiButton size="lg">Large</button>
      <button juiButton size="pill" variant="support">Pill</button>
      <button juiButton size="touch" variant="secondary">Touch</button>
      <button juiButton size="icon" variant="icon" aria-label="Edit">
        <jui-icon name="edit" />
      </button>
    </div>
  `,
})
export class JuiDemoButtonSizesComponent {}
