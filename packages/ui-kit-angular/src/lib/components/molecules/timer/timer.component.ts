import { Component, ChangeDetectionStrategy, input, computed } from '@angular/core';

export type JuiTimerState = 'idle' | 'running' | 'paused' | 'overtime';
export type JuiTimerSize = 'md' | 'lg';

@Component({
  selector: 'jui-timer',
  standalone: true,
  templateUrl: './timer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'timer',
    'aria-live': 'polite',
    class: 'jui-timer',
    '[class.jui-timer--running]': 'state() === "running"',
    '[class.jui-timer--paused]': 'state() === "paused"',
    '[class.jui-timer--overtime]': 'state() === "overtime"',
    '[class.jui-timer--lg]': 'size() === "lg"',
  },
})
export class JuiTimerComponent {
  /** Minutes to display, padded to two digits. */
  readonly minutes = input(0);
  /** Seconds to display, padded to two digits. */
  readonly seconds = input(0);
  /** Free-form label under the digits: a phase, a lap, a session name. */
  readonly caption = input('');
  /** Colour of the digits; `overtime` also pulses. */
  readonly state = input<JuiTimerState>('idle');
  /** Digit size. */
  readonly size = input<JuiTimerSize>('md');

  readonly minStr = computed(() => String(this.minutes()).padStart(2, '0'));
  readonly secStr = computed(() => String(this.seconds()).padStart(2, '0'));
}
