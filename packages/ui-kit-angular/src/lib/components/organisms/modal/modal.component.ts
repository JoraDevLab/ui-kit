import {
  Component,
  ChangeDetectionStrategy,
  HostListener,
  PLATFORM_ID,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { A11yModule } from '@angular/cdk/a11y';
import { JUI_LABELS } from '../../../services/labels.token';

/** Max width preset of `jui-modal`. */
export type JuiModalSize = 'sm' | 'md' | 'lg' | 'full';

let modalUid = 0;

@Component({
  selector: 'jui-modal',
  standalone: true,
  imports: [A11yModule],
  templateUrl: './modal.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'jui-modal-host',
    // `title` is an input: without this a static title="..." stays on the host and shows as a native tooltip.
    '[attr.title]': 'null',
  },
})
export class JuiModalComponent {
  /** Whether the dialog is rendered. Fully controlled. */
  readonly open = input(false);
  /** Heading text. When empty, the header renders with only the close button. */
  readonly title = input('');
  /** Secondary text under the header, wired to `aria-describedby`. */
  readonly description = input('');
  /** Max width preset: 320 / 400 / 560px, or `full`: the viewport minus a gutter, in both dimensions. */
  readonly size = input<JuiModalSize>('md');
  /** Accessible name of the close button. Defaults to the `close` label. */
  readonly closeLabel = input<string>();
  /** Close *request* from backdrop, close button or Escape. */
  readonly closed = output<void>();

  protected readonly labels = inject(JUI_LABELS);
  protected readonly titleId = `jui-modal-title-${++modalUid}`;
  protected readonly descId = `jui-modal-desc-${modalUid}`;

  private trigger: HTMLElement | null = null;

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    const doc = inject(DOCUMENT);
    // Return focus to the opener on close. The CDK trap does this only on destroy.
    effect(() => {
      if (this.open()) {
        const active = doc.activeElement;
        this.trigger = active instanceof HTMLElement && active !== doc.body ? active : null;
      } else if (this.trigger) {
        const target = this.trigger;
        this.trigger = null;
        if (target.isConnected) {
          queueMicrotask(() => target.focus());
        }
      }
    });
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.open()) {
      this.closed.emit();
    }
  }
}
