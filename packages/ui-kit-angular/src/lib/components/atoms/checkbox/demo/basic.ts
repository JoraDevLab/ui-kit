import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JuiCheckboxComponent } from '../checkbox.component';

@Component({
  selector: 'jui-demo-checkbox-basic',
  standalone: true,
  imports: [JuiCheckboxComponent, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div role="group" aria-label="Notifications" style="display: grid; max-width: 320px">
      <jui-checkbox label="Mentions" [ngModel]="mentions()" (ngModelChange)="mentions.set($event)" />
      <jui-checkbox label="Weekly summary" [ngModel]="weekly()" (ngModelChange)="weekly.set($event)" />
      <jui-checkbox label="Product news (unavailable)" [ngModel]="false" [disabled]="true" />
    </div>
    <p style="margin: 12px 0 0">Selected: {{ count() }}</p>
  `,
})
export class JuiDemoCheckboxBasicComponent {
  readonly mentions = signal(true);
  readonly weekly = signal(false);
  readonly count = computed(() => Number(this.mentions()) + Number(this.weekly()));
}
