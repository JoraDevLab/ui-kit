import { Component, ChangeDetectionStrategy, computed, forwardRef, inject, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { JUI_LABELS } from '../../../services/labels.token';

let spinboxUid = 0;

@Component({
  selector: 'jui-spinbox',
  standalone: true,
  templateUrl: './spinbox.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => JuiSpinboxComponent),
      multi: true,
    },
  ],
  host: {
    class: 'jui-spinbox',
    '[class.jui-spinbox--sm]': 'size() === "sm"',
    '[class.jui-spinbox--lg]': 'size() === "lg"',
  },
})
export class JuiSpinboxComponent implements ControlValueAccessor {
  /** Smallest allowed value. */
  readonly min = input(0);
  /** Largest allowed value. */
  readonly max = input(99);
  /** Amount added or subtracted by the buttons. */
  readonly step = input(1);
  /** Size preset of the buttons and the number. */
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  /** Accessible name of the decrement button. Defaults to the `decrement` label. */
  readonly decrementLabel = input<string>();
  /** Accessible name of the increment button. Defaults to the `increment` label. */
  readonly incrementLabel = input<string>();
  /** Accessible name of the number field. Set it unless an outside `<label for>` points at `inputId`. */
  readonly ariaLabel = input('');
  /**
   * `id` of the native `<input>`; set it to point an outside `<label for>` at the field.
   * @default `jui-spinbox-<n>`
   */
  readonly inputId = input<string>(`jui-spinbox-${++spinboxUid}`);

  private readonly labels = inject(JUI_LABELS);
  protected readonly decrementText = computed(() => this.decrementLabel() ?? this.labels.decrement);
  protected readonly incrementText = computed(() => this.incrementLabel() ?? this.labels.increment);

  readonly value = signal(0);
  readonly disabled = signal(false);

  private onChange: (val: number) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(val: number): void {
    this.value.set(val ?? 0);
  }

  registerOnChange(fn: (val: number) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  decrement(): void {
    const next = this.value() - this.step();
    if (next >= this.min()) {
      this.value.set(next);
      this.onChange(next);
    }
  }

  increment(): void {
    const next = this.value() + this.step();
    if (next <= this.max()) {
      this.value.set(next);
      this.onChange(next);
    }
  }

  protected onInputChange(event: Event): void {
    const raw = (event.target as HTMLInputElement).valueAsNumber;
    this.applyInputValue(raw, event.target as HTMLInputElement);
  }

  protected onInputBlur(event: Event): void {
    const raw = (event.target as HTMLInputElement).valueAsNumber;
    this.applyInputValue(raw, event.target as HTMLInputElement);
    this.onTouched();
  }

  private applyInputValue(raw: number, input: HTMLInputElement): void {
    if (isNaN(raw)) {
      input.value = String(this.value());
      return;
    }
    const clamped = Math.min(this.max(), Math.max(this.min(), Math.round(raw)));
    this.value.set(clamped);
    this.onChange(clamped);
    input.value = String(clamped);
  }
}
