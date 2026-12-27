import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiRadioCardComponent } from '../radio-card.component';
import { JuiRadioCardGroupComponent } from '../../radio-card-group/radio-card-group.component';

@Component({
  selector: 'jui-demo-radio-card-basic',
  standalone: true,
  imports: [JuiRadioCardComponent, JuiRadioCardGroupComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jui-radio-card-group aria-label="Plan">
      @for (plan of plans; track plan.value) {
        <jui-radio-card
          [value]="plan.value"
          [icon]="plan.icon"
          [title]="plan.title"
          [description]="plan.description"
          [selected]="chosen() === plan.value"
          (selectedChange)="chosen.set($event)"
        />
      }
    </jui-radio-card-group>
    <p style="margin: 12px 0 0">
      Chosen: <code>{{ chosen() }}</code>
    </p>
  `,
})
export class JuiDemoRadioCardBasicComponent {
  readonly plans = [
    { value: 'solo', icon: '👤', title: 'Solo', description: 'One person, unlimited drafts.' },
    { value: 'team', icon: '👥', title: 'Team', description: 'Shared projects and roles.' },
  ];
  readonly chosen = signal('solo');
}
