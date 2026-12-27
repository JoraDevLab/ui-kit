import {
  Component,
  ChangeDetectionStrategy,
  ElementRef,
  Renderer2,
  computed,
  effect,
  inject,
  input,
  output,
} from '@angular/core';

export type JuiButtonVariant = 'hero' | 'support' | 'secondary' | 'ghost' | 'danger' | 'success' | 'icon';
export type JuiButtonSize = 'sm' | 'md' | 'lg' | 'pill' | 'icon' | 'touch';
export type JuiButtonType = 'button' | 'submit' | 'reset';

/** `.jui-btn` classes for a variant and size; `md` is the unmodified size. */
export function juiButtonClasses(variant: JuiButtonVariant, size: JuiButtonSize): string {
  return `jui-btn jui-btn--${variant}` + (size !== 'md' ? ` jui-btn--${size}` : '');
}

/**
 * Button on `<button juiButton>` or `<a juiButton href>`. A disabled link gets `aria-disabled`,
 * leaves the tab order and swallows clicks; `(clicked)` never fires while disabled.
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- attribute selector: the host stays a native <button>/<a>
  selector: 'button[juiButton], a[juiButton]',
  standalone: true,
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'classes()',
    '[attr.type]': 'isLink ? null : type()',
    '[attr.disabled]': '!isLink && disabled() ? "" : null',
    '[attr.aria-disabled]': 'isLink && disabled() ? "true" : null',
    '[attr.tabindex]': 'isLink && disabled() ? -1 : null',
    '(click)': 'onClick($event)',
    '(keydown.space)': 'onSpace($event)',
  },
})
export class JuiButtonComponent {
  /** Visual role of the button. */
  readonly variant = input<JuiButtonVariant>('hero');
  /** Size preset. `md` adds no size class; `touch` guarantees a 44px hit target; `pill` is fully rounded. */
  readonly size = input<JuiButtonSize>('md');
  /** Native `disabled` on `<button>`; `aria-disabled`, no tab stop and no navigation on `<a>`. */
  readonly disabled = input(false);
  /** Button type. Ignored on `<a>`. */
  readonly type = input<JuiButtonType>('button');
  /** Emitted on activation. Never emitted while `disabled`. Plain `(click)` works too. */
  readonly clicked = output<MouseEvent>();

  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  protected readonly isLink = this.host.tagName === 'A';
  protected readonly classes = computed(() => juiButtonClasses(this.variant(), this.size()));

  constructor() {
    if (!this.isLink) return;
    const renderer = inject(Renderer2);
    let href: string | null = null;
    effect(() => {
      if (this.disabled()) {
        href = this.host.getAttribute('href') ?? href;
        renderer.removeAttribute(this.host, 'href');
      } else if (href !== null && !this.host.hasAttribute('href')) {
        renderer.setAttribute(this.host, 'href', href);
      }
    });
  }

  protected onClick(event: MouseEvent): void {
    if (this.disabled()) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    this.clicked.emit(event);
  }

  protected onSpace(event: Event): void {
    if (!this.isLink) return;
    event.preventDefault();
    if (!this.disabled()) this.host.click();
  }
}
