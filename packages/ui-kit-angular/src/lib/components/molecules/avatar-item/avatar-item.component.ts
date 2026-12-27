import { Component, ChangeDetectionStrategy, input, output, computed } from '@angular/core';

/** Compact row for a person or a group. Renders the `.jui-avatar-item` contract on its host. */
@Component({
  selector: 'jui-avatar-item',
  standalone: true,
  templateUrl: './avatar-item.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'jui-avatar-item',
    '(click)': 'clicked.emit()',
  },
})
export class JuiAvatarItemComponent {
  /** Primary text of the row. */
  readonly name = input('');
  /** Text inside the avatar circle. */
  readonly initials = input('');
  /** CSS background of the avatar circle. */
  readonly avatarGradient = input('var(--jui-g-hero)');
  /** Ordinal position shown as a corner badge. `null` hides the badge. */
  readonly rank = input<number | null>(null);
  /** Secondary line under the name. */
  readonly meta = input('');
  /** Tags under the name. Three are shown, the rest become a `+N` tag. */
  readonly tags = input<string[]>([]);
  /** A click anywhere on the row. Pointer only: the row is not focusable. */
  readonly clicked = output<void>();

  readonly displayTags = computed(() => this.tags().slice(0, 3));
  readonly extraTagCount = computed(() => Math.max(0, this.tags().length - 3));
}
