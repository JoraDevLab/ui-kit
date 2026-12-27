import { Component, ChangeDetectionStrategy, computed, inject, input, output } from '@angular/core';
import { JuiIconComponent } from '../../../icons/icon.component';
import { JuiIconValue } from '../../../icons/icon.types';
import { JuiRadioCardGroupComponent } from '../radio-card-group/radio-card-group.component';
import { restoreRadioGroup } from '../../atoms/radio/restore-radio-group';

/**
 * Selectable card: a `<label>` around a native radio. The selected state is the parent's: a change
 * emits `(selectedChange)` and the input shows `[selected]` again.
 */
@Component({
  selector: 'jui-radio-card',
  standalone: true,
  imports: [JuiIconComponent],
  templateUrl: './radio-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JuiRadioCardComponent {
  private readonly group = inject(JuiRadioCardGroupComponent, { optional: true });

  /** Value of this option; emitted by `(selectedChange)`. */
  readonly value = input('');
  /** Icon above the title. Empty hides it. */
  readonly icon = input<string | JuiIconValue>('');
  /** Option name. */
  readonly title = input('');
  /** Short explanation under the title. */
  readonly description = input('');
  /** Whether this card is checked. Controlled by the parent. */
  readonly selected = input(false);
  /** Native `name`; defaults to the enclosing `jui-radio-card-group`'s. */
  readonly name = input('');
  /** Emits `value` when the user picks this card. The card stays as `[selected]` says until the parent updates it. */
  readonly selectedChange = output<string>();

  protected readonly nativeName = computed(() => this.name() || this.group?.name() || null);

  protected onNativeChange(event: Event): void {
    restoreRadioGroup(event.target as HTMLInputElement);
    this.selectedChange.emit(this.value());
  }
}
