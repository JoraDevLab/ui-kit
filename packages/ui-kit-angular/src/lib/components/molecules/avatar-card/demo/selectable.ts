import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiAvatarCardComponent } from '../avatar-card.component';

@Component({
  selector: 'jui-demo-avatar-card-selectable',
  standalone: true,
  imports: [JuiAvatarCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div role="group" aria-label="Invite members" style="display: grid; gap: 8px; max-width: 420px">
      @for (m of members; track m.name) {
        <jui-avatar-card
          mode="selectable"
          layout="list"
          [name]="m.name"
          [initials]="m.initials"
          [tags]="m.tags"
          [disabled]="m.busy"
          [checked]="picked().includes(m.name)"
          (toggle)="flip(m.name)"
        />
      }
    </div>
    <p role="status" style="margin: 12px 0 0">Picked: {{ picked().length }}</p>
  `,
})
export class JuiDemoAvatarCardSelectableComponent {
  readonly members = [
    { name: 'Alice Martin', initials: 'AM', tags: ['design'], busy: false },
    { name: 'Bruno Silva', initials: 'BS', tags: ['web', 'api'], busy: false },
    { name: 'Chen Wei', initials: 'CW', tags: ['on leave'], busy: true },
  ];
  readonly picked = signal<string[]>(['Alice Martin']);

  protected flip(name: string): void {
    this.picked.update((list) => (list.includes(name) ? list.filter((n) => n !== name) : [...list, name]));
  }
}
