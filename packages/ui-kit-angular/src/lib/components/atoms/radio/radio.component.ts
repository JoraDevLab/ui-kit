import { Component, ChangeDetectionStrategy, computed, inject, input, output } from '@angular/core';
import { JuiRadioGroupComponent } from '../radio-group/radio-group.component';
import { restoreRadioGroup } from './restore-radio-group';

/**
 * Radio: a `<label>` around a native radio. The checked state is the parent's: a change emits
 * `(selected)` and the input shows `[active]` again.
 */
@Component({
  selector: 'jui-radio',
  standalone: true,
  templateUrl: './radio.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JuiRadioComponent {
  private readonly group = inject(JuiRadioGroupComponent, { optional: true });

  /** Value of this option; emitted by `(selected)`. */
  readonly value = input.required<string>();
  /** Visible label next to the dot. Projected content is rendered after it. */
  readonly label = input('');
  /** Whether this option is checked. Controlled by the parent. */
  readonly active = input(false);
  /** Sets the native `disabled` on the radio. */
  readonly disabled = input(false);
  /** Native `name`; defaults to the enclosing `jui-radio-group`'s. */
  readonly name = input('');
  /** Emits `value` when the user picks this option. The radio stays as `[active]` says until the parent updates it. */
  readonly selected = output<string>();

  protected readonly nativeName = computed(() => this.name() || this.group?.name() || null);

  protected onNativeChange(event: Event): void {
    restoreRadioGroup(event.target as HTMLInputElement);
    if (this.disabled()) return;
    this.selected.emit(this.value());
  }
}
