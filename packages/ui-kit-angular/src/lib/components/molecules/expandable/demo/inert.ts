import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiExpandableComponent } from '../expandable.component';
import { JuiBadgeComponent } from '../../../atoms/badge/badge.component';
import { JuiButtonComponent } from '../../../atoms/button/button.component';

@Component({
  selector: 'jui-demo-expandable-inert',
  standalone: true,
  imports: [JuiExpandableComponent, JuiBadgeComponent, JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jui-expandable #overdue [labelTemplate]="title" style="max-width: 420px">
      <div [attr.inert]="overdue.isOpen() ? null : ''">
        <button juiButton size="sm" variant="secondary" (clicked)="reminders.set(reminders() + 1)">
          Send a reminder
        </button>
        <p style="margin: 8px 0 0">Reminders sent: {{ reminders() }}</p>
      </div>
    </jui-expandable>
    <ng-template #title>Overdue tasks <jui-badge variant="danger">3</jui-badge></ng-template>
  `,
})
export class JuiDemoExpandableInertComponent {
  readonly reminders = signal(0);
}
