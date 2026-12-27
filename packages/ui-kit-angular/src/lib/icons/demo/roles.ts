import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiIconComponent } from '../icon.component';
import { JuiIconName } from '../icon.types';

@Component({
  selector: 'jui-demo-icon-roles',
  standalone: true,
  imports: [JuiIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul style="display: flex; flex-wrap: wrap; gap: 20px; list-style: none; padding: 0">
      @for (role of roles; track role) {
        <li style="display: flex; align-items: center; gap: 8px; margin: 0">
          <jui-icon [name]="role" />
          <code>{{ role }}</code>
        </li>
      }
    </ul>
  `,
})
export class JuiDemoIconRolesComponent {
  readonly roles: JuiIconName[] = ['success', 'warning', 'error', 'info', 'back', 'edit', 'delete', 'light', 'dark'];
}
