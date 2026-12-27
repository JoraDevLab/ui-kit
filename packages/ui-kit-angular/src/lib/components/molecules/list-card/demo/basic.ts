import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiListCardComponent } from '../list-card.component';
import { JuiBadgeVariant } from '../../../atoms/badge/badge.component';

interface Project {
  name: string;
  meta: string;
  state: string;
  variant: JuiBadgeVariant;
  done: number;
}

@Component({
  selector: 'jui-demo-list-card-basic',
  standalone: true,
  imports: [JuiListCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: grid; gap: 12px; max-width: 480px">
      @for (p of projects; track p.name) {
        <jui-list-card
          role="button"
          tabindex="0"
          icon="📁"
          [name]="p.name"
          [meta]="p.meta"
          [badgeText]="p.state"
          [badgeVariant]="p.variant"
          [progressValue]="p.done"
          progressLabel="Progress"
          [progressDetail]="p.done + '%'"
          (clicked)="opened.set(p.name)"
          (keydown.enter)="opened.set(p.name)"
          (keydown.space)="$event.preventDefault(); opened.set(p.name)"
        />
      }
    </div>
    <p role="status" style="margin: 12px 0 0">{{ opened() ? 'Opened: ' + opened() : 'Nothing opened yet' }}</p>
  `,
})
export class JuiDemoListCardBasicComponent {
  readonly projects: Project[] = [
    { name: 'Website redesign', meta: '12 tasks · due Friday', state: 'Active', variant: 'success', done: 40 },
    { name: 'Mobile release', meta: '31 tasks · due in 3 weeks', state: 'At risk', variant: 'warning', done: 15 },
  ];
  readonly opened = signal('');
}
