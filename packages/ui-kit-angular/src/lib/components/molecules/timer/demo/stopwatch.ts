import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { JuiTimerComponent, JuiTimerState } from '../timer.component';
import { JuiButtonComponent } from '../../../atoms/button/button.component';

@Component({
  selector: 'jui-demo-timer-stopwatch',
  standalone: true,
  imports: [JuiTimerComponent, JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jui-timer
      size="lg"
      aria-live="off"
      [minutes]="minutes()"
      [seconds]="seconds()"
      [state]="state()"
      [caption]="state()"
    />
    <div style="display: flex; justify-content: center; gap: 12px; margin-top: 12px">
      <button juiButton size="sm" (clicked)="state() === 'running' ? pause() : start()">
        {{ state() === 'running' ? 'Pause' : 'Start' }}
      </button>
      <button juiButton size="sm" variant="ghost" (clicked)="reset()">Reset</button>
    </div>
  `,
})
export class JuiDemoTimerStopwatchComponent {
  readonly state = signal<JuiTimerState>('idle');
  private readonly elapsed = signal(0);
  readonly minutes = computed(() => Math.floor(this.elapsed() / 60));
  readonly seconds = computed(() => this.elapsed() % 60);
  private handle?: ReturnType<typeof setInterval>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.handle));
  }

  protected start(): void {
    this.state.set('running');
    this.handle = setInterval(() => this.elapsed.update((n) => n + 1), 1000);
  }

  protected pause(): void {
    clearInterval(this.handle);
    this.state.set('paused');
  }

  protected reset(): void {
    clearInterval(this.handle);
    this.elapsed.set(0);
    this.state.set('idle');
  }
}
