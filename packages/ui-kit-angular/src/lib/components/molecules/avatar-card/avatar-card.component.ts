import {
  Component,
  ChangeDetectionStrategy,
  TemplateRef,
  contentChild,
  inject,
  input,
  output,
  computed,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { JuiIconComponent } from '../../../icons/icon.component';
import { JUI_LABELS } from '../../../services/labels.token';

/**
 * What the card offers to do with the entry.
 * - `editable`: edit / delete buttons (default).
 * - `removable`: a single remove button, for an entry already added somewhere.
 * - `selectable`: the whole card is a checkbox driven by `checked`, emitting `toggle` on click
 *   or Space. Its accessible name is `name`.
 */
export type JuiAvatarCardMode = 'editable' | 'removable' | 'selectable';
export type JuiAvatarCardLayout = 'auto' | 'list' | 'card';

/**
 * What fills the avatar.
 * - `initials`: the `initials` input only (default).
 * - `media`: the `#avatarMedia` template, stretched over the whole avatar.
 * - `initials-badge`: initials plus the `#avatarBadge` template pinned to the corner.
 */
export type JuiAvatarContent = 'initials' | 'media' | 'initials-badge';

/** Card for a person or a group, with a list and a card view. */
@Component({
  selector: 'jui-avatar-card',
  standalone: true,
  imports: [JuiIconComponent, NgTemplateOutlet],
  templateUrl: './avatar-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'jui-avatar-card',
    '[class.jui-avatar-card--list]': 'layout() === "list"',
    '[class.jui-avatar-card--card]': 'layout() === "card"',
    '[class.jui-avatar-card--editable]': 'mode() === "editable"',
    '[class.jui-avatar-card--removable]': 'mode() === "removable"',
    '[class.jui-avatar-card--selectable]': 'mode() === "selectable"',
    '[class.jui-avatar-card--checked]': 'checked()',
    '[class.jui-avatar-card--disabled]': 'disabled()',
  },
})
export class JuiAvatarCardComponent {
  /** Primary text; the accessible name in `selectable` mode. */
  readonly name = input('');
  /** Text inside the avatar circle. */
  readonly initials = input('');
  /** CSS background of the avatar circle. */
  readonly avatarGradient = input('var(--jui-g-hero)');
  /** Abbreviation under the name, shown in the card layout only. */
  readonly shortName = input('');
  /** Tags under the name. Three are shown, the rest become a `+N` tag. */
  readonly tags = input<string[]>([]);
  /** What to render inside the avatar. Defaults to plain initials. */
  readonly avatarContent = input<JuiAvatarContent>('initials');

  /** What the card offers to do with the entry. */
  readonly mode = input<JuiAvatarCardMode>('editable');
  /** `auto` shows a row under 1024px and a card from 1024px up; `list` and `card` force one. */
  readonly layout = input<JuiAvatarCardLayout>('auto');
  /** Checked state in `selectable` mode. Controlled by the parent. */
  readonly checked = input(false);
  /** In `selectable` mode, dims the card, blocks toggling and removes the tab stop. No effect in other modes. */
  readonly disabled = input(false);

  /** Accessible name of the edit button. Defaults to the `edit` label. */
  readonly editLabel = input<string>();
  /** Accessible name of the delete button. Defaults to the `delete` label. */
  readonly deleteLabel = input<string>();
  /** Accessible name of the remove button. Defaults to the `remove` label. */
  readonly removeLabel = input<string>();

  /** The edit button was pressed (`editable` mode). */
  readonly edit = output<void>();
  /** The delete button was pressed (`editable` mode, card layout only). */
  readonly delete = output<void>();
  /** The remove button was pressed (`removable` mode). */
  readonly remove = output<void>();
  /** A click or <kbd>Space</kbd> on a `selectable` card. */
  // eslint-disable-next-line @angular-eslint/no-output-native -- public API name; the native `toggle` fires only on <details> and popovers
  readonly toggle = output<void>();

  /** Fills the whole avatar when `avatarContent` is `'media'`. */
  readonly avatarMedia = contentChild<TemplateRef<unknown>>('avatarMedia');
  /** Corner badge next to the initials when `avatarContent` is `'initials-badge'`. */
  readonly avatarBadge = contentChild<TemplateRef<unknown>>('avatarBadge');

  readonly displayTags = computed(() => this.tags().slice(0, 3));
  readonly extraTagCount = computed(() => Math.max(0, this.tags().length - 3));

  protected readonly labels = inject(JUI_LABELS);
  protected readonly selectable = computed(() => this.mode() === 'selectable');

  protected onCardClick(): void {
    if (this.selectable() && !this.disabled()) {
      this.toggle.emit();
    }
  }

  /** Space toggles a selectable card, as on a native checkbox. */
  protected onCardKeydown(event: KeyboardEvent): void {
    if (event.key !== ' ' || event.target !== event.currentTarget || !this.selectable()) return;
    event.preventDefault();
    this.onCardClick();
  }

  protected onEdit(event: Event): void {
    event.stopPropagation();
    this.edit.emit();
  }

  protected onDelete(event: Event): void {
    event.stopPropagation();
    this.delete.emit();
  }

  protected onRemove(event: Event): void {
    event.stopPropagation();
    this.remove.emit();
  }
}
