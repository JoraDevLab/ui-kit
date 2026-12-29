import {
  Component,
  ChangeDetectionStrategy,
  DoCheck,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { ControlValueAccessor, NgControl } from '@angular/forms';
import { JuiIconComponent } from '../../../icons/icon.component';
import { JuiIconValue } from '../../../icons/icon.types';
import { JUI_LABELS } from '../../../services/labels.token';

let inputUid = 0;

@Component({
  selector: 'jui-input',
  standalone: true,
  imports: [JuiIconComponent],
  templateUrl: './input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JuiInputComponent implements ControlValueAccessor, DoCheck {
  /** Visible label above the field, tied to the `<input>` by `for`/`id`. */
  readonly label = input('');
  /** Hint inside the empty field. Not a label: it disappears as soon as the user types. */
  readonly placeholder = input('');
  /** Leading icon, decorative. */
  readonly icon = input<string | JuiIconValue>('');
  /** Native `type` of the field. */
  readonly type = input<'text' | 'number' | 'email' | 'password' | 'search'>('text');
  /** Marks the field invalid regardless of the form state. */
  readonly error = input(false);
  /** Accessible name of the field when there is no visible `label`. */
  readonly ariaLabel = input('');
  /** Space-separated ids of elements that describe the field: a hint, a validation message. */
  readonly ariaDescribedby = input('');
  /**
   * `id` of the native `<input>`; set it to point an outside `<label for>` at the field.
   * @default `jui-input-<n>`
   */
  readonly inputId = input<string>(`jui-input-${++inputUid}`);
  /** A clear button (×) while the field has a value; it and <kbd>Escape</kbd> empty the field and keep the focus. */
  readonly clearable = input(false);
  /** Accessible name of the clear button. */
  readonly clearLabel = input<string>();
  /** Emitted after the user clears the field with the clear button or <kbd>Escape</kbd>. */
  readonly cleared = output<void>();

  readonly value = signal('');
  readonly disabled = signal(false);
  /** The bound control is invalid and the user has touched or changed it. */
  protected readonly controlInvalid = signal(false);

  // The host's form directive, to read validity (NG_VALUE_ACCESSOR would make the injection circular).
  private readonly ngControl = inject(NgControl, { self: true, optional: true });
  protected readonly labels = inject(JUI_LABELS);

  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');

  private onChange: (val: string) => void = () => {};
  private onTouched: () => void = () => {};

  constructor() {
    if (this.ngControl) this.ngControl.valueAccessor = this;
  }

  // Runs whenever the parent is checked, OnPush or not: validity has no event of its own here.
  ngDoCheck(): void {
    const c = this.ngControl;
    this.controlInvalid.set(!!c && !!c.invalid && !!(c.touched || c.dirty));
  }

  writeValue(val: string): void {
    this.value.set(val ?? '');
  }

  registerOnChange(fn: (val: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  protected onInput(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.value.set(val);
    this.onChange(val);
  }

  protected onBlur(): void {
    this.onTouched();
  }

  /** Empties the field, reports `''` to the form, emits `cleared` and keeps the focus. */
  clear(): void {
    this.value.set('');
    this.onChange('');
    this.cleared.emit();
    this.field().nativeElement.focus();
  }

  protected onEscape(event: Event): void {
    if (!this.clearable() || (event as KeyboardEvent).isComposing) return;
    if (this.value() && !this.disabled()) {
      // Handled here: an enclosing dialog that closes on Escape stays open.
      event.preventDefault();
      event.stopPropagation();
      this.clear();
    } else {
      this.field().nativeElement.blur();
    }
  }
}
