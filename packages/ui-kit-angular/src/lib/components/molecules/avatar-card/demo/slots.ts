import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiAvatarCardComponent } from '../avatar-card.component';

@Component({
  selector: 'jui-demo-avatar-card-slots',
  standalone: true,
  imports: [JuiAvatarCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: grid; gap: 8px; max-width: 420px">
      <jui-avatar-card name="Photo avatar" mode="removable" layout="list" avatarContent="media">
        <ng-template #avatarMedia>
          <img [src]="photo" alt="" style="width: 100%; height: 100%; object-fit: cover" />
        </ng-template>
      </jui-avatar-card>

      <jui-avatar-card name="Badged avatar" initials="BA" mode="removable" layout="list" avatarContent="initials-badge">
        <ng-template #avatarBadge>⭐</ng-template>
      </jui-avatar-card>
    </div>
  `,
})
export class JuiDemoAvatarCardSlotsComponent {
  readonly photo =
    'data:image/svg+xml,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#46a758"/>' +
        '<circle cx="20" cy="15" r="8" fill="#fff"/><rect x="7" y="27" width="26" height="14" rx="7" fill="#fff"/></svg>',
    );
}
