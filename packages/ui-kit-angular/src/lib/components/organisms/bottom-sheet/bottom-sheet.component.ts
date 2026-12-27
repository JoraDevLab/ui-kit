import { Component, ChangeDetectionStrategy, HostListener, inject, input, output } from '@angular/core';
import { A11yModule } from '@angular/cdk/a11y';
import { JUI_LABELS } from '../../../services/labels.token';

export type JuiBottomSheetHeight = '50' | '75' | '90';

let bottomSheetUid = 0;

@Component({
  selector: 'jui-bottom-sheet',
  standalone: true,
  imports: [A11yModule],
  templateUrl: './bottom-sheet.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'jui-bottom-sheet',
    '[class.jui-bottom-sheet--open]': 'open()',
  },
})
export class JuiBottomSheetComponent {
  /** Whether the sheet is rendered. Fully controlled. */
  readonly open = input(false);
  /** Heading text. The header, with its close button, renders only when set. */
  readonly title = input('');
  /** Accessible name of the dialog when there is no `title`. */
  readonly ariaLabel = input('');
  /** Maximum height as a percentage of the viewport. */
  readonly height = input<JuiBottomSheetHeight>('75');
  /** Accessible name of the close button. Defaults to the `close` label. */
  readonly closeLabel = input<string>();
  /** Close request from the backdrop, the close button or <kbd>Escape</kbd>. */
  readonly closed = output<void>();

  protected readonly labels = inject(JUI_LABELS);
  protected readonly titleId = `jui-bs-title-${++bottomSheetUid}`;

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.open()) {
      this.closed.emit();
    }
  }
}
