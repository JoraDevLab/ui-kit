import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiIconComponent } from '../icon.component';
import { provideJuiIcons } from '../icon.tokens';

@Component({
  selector: 'jui-demo-icon-override',
  standalone: true,
  imports: [JuiIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideJuiIcons({ back: '⬅', delete: '✖' })],
  template: `
    <p style="display: flex; gap: 20px; margin: 0; font-size: 24px">
      <jui-icon name="back" label="back, overridden" />
      <jui-icon name="delete" label="delete, overridden" />
      <jui-icon name="edit" label="edit, inherited" />
    </p>
  `,
})
export class JuiDemoIconOverrideComponent {}
