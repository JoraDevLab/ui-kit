import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiAvatarCardComponent } from '../avatar-card.component';
import { JuiButtonComponent } from '../../../atoms/button/button.component';

interface Team {
  name: string;
  initials: string;
  shortName: string;
  tags: string[];
}

const TEAMS: Team[] = [
  { name: 'Platform', initials: 'PL', shortName: 'PLT', tags: ['api', 'ops', 'data', 'security'] },
  { name: 'Mobile', initials: 'MO', shortName: 'MOB', tags: ['ios', 'android'] },
];

@Component({
  selector: 'jui-demo-avatar-card-cards',
  standalone: true,
  imports: [JuiAvatarCardComponent, JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px">
      @for (t of teams(); track t.name) {
        <jui-avatar-card
          layout="card"
          [name]="t.name"
          [initials]="t.initials"
          [shortName]="t.shortName"
          [tags]="t.tags"
          (edit)="last.set('Edit ' + t.name)"
          (delete)="remove(t)"
        />
      }
    </div>
    <p role="status" style="margin: 12px 0">{{ last() }}</p>
    @if (teams().length < 2) {
      <button juiButton size="sm" variant="secondary" (clicked)="reset()">Restore teams</button>
    }
  `,
})
export class JuiDemoAvatarCardCardsComponent {
  readonly teams = signal(TEAMS);
  readonly last = signal('No action yet');

  protected remove(team: Team): void {
    this.teams.update((list) => list.filter((t) => t !== team));
    this.last.set('Deleted ' + team.name);
  }

  protected reset(): void {
    this.teams.set(TEAMS);
    this.last.set('Restored');
  }
}
