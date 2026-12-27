import {
  Component,
  ChangeDetectionStrategy,
  OnInit,
  OnDestroy,
  input,
  output,
  signal,
  computed,
  inject,
  viewChild,
  ElementRef,
  PLATFORM_ID,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgTemplateOutlet, isPlatformBrowser } from '@angular/common';
import { JuiInputComponent } from '../../atoms/input/input.component';
import { JuiCheckboxComponent } from '../../atoms/checkbox/checkbox.component';
import { JuiButtonComponent } from '../../atoms/button/button.component';
import { JuiBottomSheetComponent } from '../../organisms/bottom-sheet/bottom-sheet.component';
import { JUI_LABELS } from '../../../services/labels.token';

@Component({
  selector: 'jui-tag-filter',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormsModule,
    NgTemplateOutlet,
    JuiInputComponent,
    JuiCheckboxComponent,
    JuiButtonComponent,
    JuiBottomSheetComponent,
  ],
  templateUrl: './tag-filter.component.html',
  host: { class: 'jui-tag-filter', '(keydown.escape)': 'onEscape($event)' },
})
export class JuiTagFilterComponent implements OnInit, OnDestroy {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  protected readonly labels = inject(JUI_LABELS);

  /** Every tag that can be picked. */
  readonly tags = input<string[]>([]);
  /** The picked tags. Controlled by the parent. */
  readonly selected = input<string[]>([]);
  /** The new selection after the user ticks, unticks or clears. Write it back to `selected`. */
  readonly selectionChange = output<string[]>();

  readonly isOpen = signal(false);
  readonly searchQuery = signal('');
  readonly isMobile = signal(false);

  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');

  readonly selectedSet = computed(() => new Set(this.selected()));

  readonly filteredTags = computed(() => {
    const q = this.searchQuery().toLowerCase();
    return q ? this.tags().filter((t) => t.toLowerCase().includes(q)) : this.tags();
  });

  readonly selectedCount = computed(() => this.selected().length);

  readonly triggerLabel = computed(() =>
    this.selectedCount() > 0
      ? this.labels.tagFilterTriggerSelected(this.selectedCount())
      : this.labels.tagFilterTrigger,
  );

  private resizeTimer?: ReturnType<typeof setTimeout>;
  private readonly resizeListener = (): void => {
    if (this.resizeTimer) clearTimeout(this.resizeTimer);
    this.resizeTimer = setTimeout(() => this.checkMobile(), 150);
  };

  ngOnInit(): void {
    if (!this.isBrowser) return;
    this.checkMobile();
    window.addEventListener('resize', this.resizeListener);
  }

  ngOnDestroy(): void {
    if (!this.isBrowser) return;
    if (this.resizeTimer) clearTimeout(this.resizeTimer);
    window.removeEventListener('resize', this.resizeListener);
  }

  toggleOpen(): void {
    if (this.isOpen()) {
      this.close();
    } else {
      this.isOpen.set(true);
    }
  }

  close(): void {
    this.isOpen.set(false);
    this.searchQuery.set('');
  }

  /** Escape closes the desktop panel and stops there, so an enclosing modal stays open. */
  protected onEscape(event: Event): void {
    if (!this.isOpen() || this.isMobile()) return;
    event.stopPropagation();
    this.close();
    this.trigger().nativeElement.focus();
  }

  toggleTag(tag: string): void {
    const current = this.selected();
    const next = current.includes(tag) ? current.filter((t) => t !== tag) : [...current, tag];
    this.selectionChange.emit(next);
  }

  clearAll(): void {
    this.selectionChange.emit([]);
  }

  private checkMobile(): void {
    if (this.isBrowser) {
      this.isMobile.set(window.innerWidth < 1024);
    }
  }
}
