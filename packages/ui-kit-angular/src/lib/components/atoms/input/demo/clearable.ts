import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JuiInputComponent } from '../input.component';

@Component({
  selector: 'jui-demo-input-clearable',
  standalone: true,
  imports: [JuiInputComponent, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: grid; gap: 12px; max-width: 320px">
      <jui-input
        type="search"
        icon="🔍"
        placeholder="Search projects…"
        ariaLabel="Search projects"
        clearLabel="Clear search"
        [clearable]="true"
        [ngModel]="query()"
        (ngModelChange)="query.set($event)"
        (cleared)="clears.set(clears() + 1)"
      />
      <p style="margin: 0">
        Query: <code>{{ query() || "''" }}</code
        >, cleared {{ clears() }} times
      </p>
    </div>
  `,
})
export class JuiDemoInputClearableComponent {
  readonly query = signal('Apollo');
  readonly clears = signal(0);
}
