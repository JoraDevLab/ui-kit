import { Component, ChangeDetectionStrategy, input, computed } from '@angular/core';
import { JuiIconComponent } from '../../../icons/icon.component';

/** Doubles as the icon role name; see `JuiIconName`. */
export type JuiToastType = 'success' | 'warning' | 'error' | 'info';

@Component({
  selector: 'jui-toast',
  standalone: true,
  imports: [JuiIconComponent],
  templateUrl: './toast.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'jui-toast',
    '[class.jui-toast--success]': 'type() === "success"',
    '[class.jui-toast--warning]': 'type() === "warning"',
    '[class.jui-toast--error]': 'type() === "error"',
    '[class.jui-toast--info]': 'type() === "info"',
    '[attr.role]': 'isAlert() ? "alert" : "status"',
    '[attr.aria-live]': 'isAlert() ? "assertive" : "polite"',
  },
})
export class JuiToastComponent {
  /** Colour, icon role and live-region politeness. */
  readonly type = input<JuiToastType>('info');
  /** Bold first line. */
  readonly title = input('');
  /** Secondary text. */
  readonly description = input('');

  protected readonly isAlert = computed(() => this.type() === 'error' || this.type() === 'warning');
}
