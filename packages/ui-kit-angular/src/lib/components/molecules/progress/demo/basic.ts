import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { JuiProgressComponent } from '../progress.component';
import { JuiButtonComponent } from '../../../atoms/button/button.component';

@Component({
  selector: 'jui-demo-progress-basic',
  standalone: true,
  imports: [JuiProgressComponent, JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="max-width: 360px">
      <jui-progress label="Checklist" [detail]="done() + ' of ' + total" [value]="percent()" />
      <div style="display: flex; gap: 12px; margin-top: 12px">
        <button juiButton size="sm" [disabled]="done() === total" (clicked)="done.set(done() + 1)">Complete one</button>
        <button juiButton size="sm" variant="ghost" (clicked)="done.set(0)">Reset</button>
      </div>
    </div>
  `,
})
export class JuiDemoProgressBasicComponent {
  readonly total = 8;
  readonly done = signal(3);
  readonly percent = computed(() => Math.round((this.done() / this.total) * 100));
}
