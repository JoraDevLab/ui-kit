import {
  ChangeDetectionStrategy,
  Component,
  DoCheck,
  ElementRef,
  TemplateRef,
  afterRenderEffect,
  computed,
  contentChild,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ControlValueAccessor, NgControl } from '@angular/forms';
import { JUI_LABELS } from '../../../services/labels.token';

export interface JuiComboboxOption {
  /** Written to the form control when the option is picked. */
  value: string;
  /** Text shown in the list and in the closed field; searched. */
  label: string;
  /** Other names the search also matches (former names, abbreviations, codes). Never shown. */
  keywords?: readonly string[];
}

/** Context of the `#optionPrefix` template: the option it is drawn for. */
export interface JuiComboboxOptionContext {
  /** The option the template is drawn for: `let-option`. */
  $implicit: JuiComboboxOption;
}

let comboboxUid = 0;

/** Lower-case, accents stripped: "Côte" and "cote" compare equal. */
export function juiNormalizeComboboxText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

const WORD_SEPARATOR = /[\s\-'’&(),.]+/;

function hasWordStartingWith(text: string, q: string): boolean {
  return text.startsWith(q) || text.split(WORD_SEPARATOR).some((word) => word.startsWith(q));
}

/**
 * Options matching `query`, best first: label prefix, word prefix, anywhere in the label, then
 * keyword prefix (keywords are hidden, so a match inside one would look random).
 */
export function juiFilterComboboxOptions(options: readonly JuiComboboxOption[], query: string): JuiComboboxOption[] {
  const q = juiNormalizeComboboxText(query);
  if (!q) return [...options];
  const ranked: { option: JuiComboboxOption; rank: number; index: number }[] = [];
  options.forEach((option, index) => {
    const label = juiNormalizeComboboxText(option.label);
    let rank = -1;
    if (label.startsWith(q)) rank = 0;
    else if (hasWordStartingWith(label, q)) rank = 1;
    else if (label.includes(q)) rank = 2;
    else if (option.keywords?.some((k) => hasWordStartingWith(juiNormalizeComboboxText(k), q))) rank = 3;
    if (rank >= 0) ranked.push({ option, rank, index });
  });
  return ranked.sort((a, b) => a.rank - b.rank || a.index - b.index).map((r) => r.option);
}

/** A select with a search field. The list opens in the page flow, so no container clips it. */
@Component({
  selector: 'jui-combobox',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './combobox.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JuiComboboxComponent implements ControlValueAccessor, DoCheck {
  /** Visible label above the field, tied to the input by `for`/`id`. */
  readonly label = input('');
  /** Accessible name of the field when there is no visible `label`. */
  readonly ariaLabel = input('');
  /** Space-separated ids of elements that describe the field: a hint, a validation message. */
  readonly ariaDescribedby = input('');
  /** Options in display order. */
  readonly options = input<JuiComboboxOption[]>([]);
  /** Shown in the closed field while the value is `''`. Defaults to the `comboboxPlaceholder` label. */
  readonly placeholder = input<string>();
  /** Shown while the list is open and nothing is picked. Defaults to the `comboboxSearchPlaceholder` label. */
  readonly searchPlaceholder = input<string>();
  /** Shown when no option matches the search. Defaults to the `comboboxEmpty` label. */
  readonly emptyText = input<string>();
  /**
   * `id` of the input; set it to point an outside `<label for>` at the field.
   * @default `jui-combobox-<n>`
   */
  readonly comboboxId = input<string>(`jui-combobox-${++comboboxUid}`);

  /** Template drawn before each option label and the picked value: `<ng-template #optionPrefix let-option>`. */
  readonly optionPrefix = contentChild<TemplateRef<JuiComboboxOptionContext>>('optionPrefix');

  readonly value = signal('');
  readonly disabled = signal(false);
  protected readonly open = signal(false);
  protected readonly query = signal('');
  /** Index of the highlighted option in `filtered`, -1 when none. */
  protected readonly activeIndex = signal(-1);
  /** `aria-invalid`: the bound control is invalid and the user has touched or changed it. */
  protected readonly invalid = signal(false);

  protected readonly listId = computed(() => `${this.comboboxId()}-list`);
  /** The picked option; `''` means none, even if an option has the value `''`. */
  protected readonly selected = computed(() =>
    this.value() === '' ? undefined : this.options().find((o) => o.value === this.value()),
  );
  protected readonly filtered = computed(() => juiFilterComboboxOptions(this.options(), this.query()));
  protected readonly activeId = computed(() =>
    this.open() && this.activeIndex() >= 0 ? this.optionId(this.activeIndex()) : null,
  );
  /** Text of the input: the search while open, the picked label while closed. */
  protected readonly inputText = computed(() => (this.open() ? this.query() : (this.selected()?.label ?? '')));
  protected readonly inputPlaceholder = computed(() =>
    this.open()
      ? (this.selected()?.label ?? this.searchPlaceholder() ?? this.labels.comboboxSearchPlaceholder)
      : (this.placeholder() ?? this.labels.comboboxPlaceholder),
  );
  protected readonly emptyMessage = computed(() => this.emptyText() ?? this.labels.comboboxEmpty);

  private readonly inputRef = viewChild.required<ElementRef<HTMLInputElement>>('field');
  private readonly listRef = viewChild<ElementRef<HTMLElement>>('list');

  // The host's form directive, to read validity (NG_VALUE_ACCESSOR would make the injection circular).
  private readonly ngControl = inject(NgControl, { self: true, optional: true });
  private readonly labels = inject(JUI_LABELS);

  private onChange: (val: string) => void = () => {};
  private onTouched: () => void = () => {};
  /** The list was open at the last render: tells an opening from a highlight move. */
  private wasOpen = false;
  /** Last pointer position over the field or the list, to tell a real move from a layout shift. */
  private lastPointer = { x: NaN, y: NaN };

  constructor() {
    if (this.ngControl) this.ngControl.valueAccessor = this;

    // On open, centre the picked option and scroll the list into view; then keep the highlighted
    // option visible by scrolling the list only.
    afterRenderEffect(() => {
      const open = this.open();
      const index = this.activeIndex();
      const list = this.listRef()?.nativeElement;
      if (!open || !list) {
        this.wasOpen = false;
        return;
      }
      const justOpened = !this.wasOpen;
      this.wasOpen = true;
      const item = index >= 0 ? list.querySelector<HTMLElement>(`#${CSS.escape(this.optionId(index))}`) : null;
      if (justOpened) {
        if (item) list.scrollTop = item.offsetTop - (list.clientHeight - item.offsetHeight) / 2;
        list.scrollIntoView?.({ block: 'nearest' });
      } else if (item) {
        if (item.offsetTop < list.scrollTop) {
          list.scrollTop = item.offsetTop;
        } else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight) {
          list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight;
        }
      }
    });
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
    if (isDisabled) this.close();
  }

  protected optionId(index: number): string {
    return `${this.comboboxId()}-opt-${index}`;
  }

  protected onInputClick(event: MouseEvent): void {
    // Where the pointer stands as the list opens: a list drawn under it must not count as a move.
    this.lastPointer = { x: event.screenX, y: event.screenY };
    if (!this.open()) this.openList();
  }

  protected onInput(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    if (!this.open()) this.open.set(true);
    this.activeIndex.set(this.filtered().length ? 0 : -1);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (this.disabled()) return;
    const count = this.filtered().length;
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!this.open()) {
          this.openList();
        } else if (count) {
          this.activeIndex.set(Math.min(this.activeIndex() + 1, count - 1));
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (event.altKey) {
          this.close();
        } else if (!this.open()) {
          this.openList();
        } else if (count) {
          this.activeIndex.set(Math.max(this.activeIndex() - 1, 0));
        }
        break;
      case 'PageDown':
      case 'PageUp':
        if (this.open() && count) {
          event.preventDefault();
          const step = event.key === 'PageDown' ? 10 : -10;
          this.activeIndex.set(Math.min(Math.max(this.activeIndex() + step, 0), count - 1));
        }
        break;
      case 'Enter':
        if (this.open()) {
          // Inside a <form> Enter would otherwise submit it.
          event.preventDefault();
          const option = this.filtered()[this.activeIndex()];
          if (option) this.pick(option);
          else this.close();
        }
        break;
      case 'Escape':
        if (this.open()) {
          // Closing the list must not also close a modal or sheet that listens on document.
          event.preventDefault();
          event.stopPropagation();
          this.close();
        }
        break;
      case 'Tab':
        this.close();
        break;
      case 'Backspace':
      case 'Delete':
        // Closed, the input holds the picked label: start a new search, do not edit the label.
        if (!this.open()) {
          event.preventDefault();
          this.openList();
        }
        break;
      default:
        // A printable key on the closed field starts a new search with that key.
        if (!this.open() && event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
          this.openList();
        }
    }
  }

  protected onBlur(): void {
    this.close();
    this.onTouched();
  }

  /**
   * Highlights the option under a moving pointer. Not `pointerenter`: it also fires when the
   * layout shifts under a still pointer; the position check ignores moves without movement.
   */
  protected onOptionHover(index: number, event: PointerEvent): void {
    const moved = event.screenX !== this.lastPointer.x || event.screenY !== this.lastPointer.y;
    this.lastPointer = { x: event.screenX, y: event.screenY };
    if (moved && this.activeIndex() !== index) this.activeIndex.set(index);
  }

  /** Keeps the focus in the input while the pointer presses an option. */
  protected onOptionPointerDown(event: Event): void {
    event.preventDefault();
  }

  protected pick(option: JuiComboboxOption): void {
    if (option.value !== this.value()) {
      this.value.set(option.value);
      this.onChange(option.value);
    }
    this.close();
    this.inputRef().nativeElement.focus();
  }

  private openList(): void {
    if (this.disabled()) return;
    // Cleared now, not at the next render: a key being typed lands in the empty input.
    this.inputRef().nativeElement.value = '';
    this.query.set('');
    this.open.set(true);
    this.activeIndex.set(this.filtered().findIndex((o) => o.value === this.value()));
  }

  private close(): void {
    this.open.set(false);
    this.query.set('');
    this.activeIndex.set(-1);
  }
}
