import { Component, ChangeDetectionStrategy, input, computed, forwardRef, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

/** Switch: a `<label>` around a native `<input type="checkbox" role="switch">`. */
@Component({
  selector: 'jui-toggle',
  standalone: true,
  templateUrl: './toggle.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => JuiToggleComponent),
      multi: true,
    },
  ],
})
export class JuiToggleComponent implements ControlValueAccessor {
  /** Visible label next to the switch; also its accessible name. */
  readonly label = input('');
  /** Secondary line under the label. It is inside the `<label>`, so it is part of the accessible name. */
  readonly description = input('');
  /** Accessible name of the switch when there is no visible `label`. */
  readonly ariaLabel = input('');
  /** Disables the switch. A disabled form control disables it too. */
  readonly disabled = input(false);

  readonly checked = signal(false);
  private readonly disabledByForm = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.disabledByForm());

  private onChange: (val: boolean) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(val: boolean): void {
    this.checked.set(!!val);
  }
  registerOnChange(fn: (val: boolean) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(d: boolean): void {
    this.disabledByForm.set(d);
  }

  /** Flips the value, like a user change. */
  toggle(): void {
    if (this.isDisabled()) return;
    this.setChecked(!this.checked());
  }

  // The model is the source of truth; the native input may lag behind an unrendered `writeValue`.
  protected onNativeChange(event: Event): void {
    const next = !this.checked();
    (event.target as HTMLInputElement).checked = next;
    this.setChecked(next);
  }

  protected onBlur(): void {
    this.onTouched();
  }

  private setChecked(value: boolean): void {
    this.checked.set(value);
    this.onChange(value);
    this.onTouched();
  }
}
