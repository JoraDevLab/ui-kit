import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JuiInputComponent } from '../input.component';

@Component({
  selector: 'jui-demo-input-basic',
  standalone: true,
  imports: [JuiInputComponent, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: grid; gap: 12px; max-width: 320px">
      <jui-input
        label="Project name"
        placeholder="Website redesign"
        [ngModel]="name()"
        (ngModelChange)="name.set($event)"
      />
      <jui-input
        label="Search"
        icon="🔍"
        placeholder="Task or member"
        [ngModel]="query()"
        (ngModelChange)="query.set($event)"
      />
      <p style="margin: 0">
        Name: <code>{{ name() || "''" }}</code>
      </p>
    </div>
  `,
})
export class JuiDemoInputBasicComponent {
  readonly name = signal('');
  readonly query = signal('');
}
