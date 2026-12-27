import { Component, ChangeDetectionStrategy, input, forwardRef, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

/** Checkbox: a `<label>` around a native checkbox, which gives the role, focus and keyboard. */
@Component({
  selector: 'jui-checkbox',
  standalone: true,
  templateUrl: './checkbox.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => JuiCheckboxComponent),
      multi: true,
    },
  ],
})
export class JuiCheckboxComponent implements ControlValueAccessor {
  /** Visible label next to the box. Projected content is rendered after it. */
  readonly label = input('');
  /** Accessible name of the checkbox when there is no visible `label` or projected text. */
  readonly ariaLabel = input('');

  readonly checked = signal(false);
  readonly disabled = signal(false);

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
    this.disabled.set(d);
  }

  /** Flips the value, like a user change. */
  toggle(): void {
    if (this.disabled()) return;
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
