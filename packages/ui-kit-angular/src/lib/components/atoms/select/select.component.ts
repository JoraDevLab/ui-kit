import { Component, ChangeDetectionStrategy, DoCheck, computed, inject, input, signal } from '@angular/core';
import { ControlValueAccessor, NgControl } from '@angular/forms';
import { JUI_LABELS } from '../../../services/labels.token';

export interface JuiSelectOption {
  /** Written to the form control when the option is picked. */
  value: string;
  /** Text shown in the list. */
  label: string;
}

let selectUid = 0;

@Component({
  selector: 'jui-select',
  standalone: true,
  templateUrl: './select.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JuiSelectComponent implements ControlValueAccessor, DoCheck {
  /** Visible label above the field, tied to the `<select>` by `for`/`id`. */
  readonly label = input('');
  /** Accessible name of the field when there is no visible `label`. */
  readonly ariaLabel = input('');
  /** Space-separated ids of elements that describe the field: a hint, a validation message. */
  readonly ariaDescribedby = input('');
  /** Options in display order. */
  readonly options = input<JuiSelectOption[]>([]);
  /** Disabled first option, shown while the value is `''`. Defaults to the `selectPlaceholder` label; an empty string removes it. */
  readonly placeholder = input<string>();
  /**
   * `id` of the native `<select>`; set it to point an outside `<label for>` at the field.
   * @default `jui-select-<n>`
   */
  readonly selectId = input<string>(`jui-select-${++selectUid}`);

  readonly value = signal('');
  readonly disabled = signal(false);
  /** `aria-invalid`: the bound control is invalid and the user has touched or changed it. */
  protected readonly invalid = signal(false);

  // The host's form directive, to read validity (NG_VALUE_ACCESSOR would make the injection circular).
  private readonly ngControl = inject(NgControl, { self: true, optional: true });
  private readonly labels = inject(JUI_LABELS);
  protected readonly placeholderText = computed(() => this.placeholder() ?? this.labels.selectPlaceholder);

  private onChange: (val: string) => void = () => {};
  private onTouched: () => void = () => {};

  constructor() {
    if (this.ngControl) this.ngControl.valueAccessor = this;
  }

  // Runs whenever the parent is checked, OnPush or not: validity has no event of its own here.
  ngDoCheck(): void {
    const c = this.ngControl;
    this.invalid.set(!!c && !!c.invalid && !!(c.touched || c.dirty));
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

  protected onSelect(event: Event): void {
    const val = (event.target as HTMLSelectElement).value;
    this.value.set(val);
    this.onChange(val);
  }

  protected onBlur(): void {
    this.onTouched();
  }
}
