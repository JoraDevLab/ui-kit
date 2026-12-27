import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JuiEmptyStateComponent } from '../empty-state.component';
import { JuiInputComponent } from '../../../atoms/input/input.component';
import { JuiButtonComponent } from '../../../atoms/button/button.component';

@Component({
  selector: 'jui-demo-empty-state-search',
  standalone: true,
  imports: [JuiEmptyStateComponent, JuiInputComponent, JuiButtonComponent, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jui-input
      ariaLabel="Search members"
      placeholder="Search members"
      [ngModel]="query()"
      (ngModelChange)="query.set($event)"
    />
    @if (found().length) {
      <ul style="margin: 12px 0 0; padding-left: 20px">
        @for (name of found(); track name) {
          <li>{{ name }}</li>
        }
      </ul>
    } @else {
      <jui-empty-state icon="🔍" title="No members found" description="Check the spelling or clear the search.">
        <button juiButton size="sm" variant="secondary" (clicked)="query.set('')">Clear search</button>
      </jui-empty-state>
    }
  `,
})
export class JuiDemoEmptyStateSearchComponent {
  readonly query = signal('zed');
  private readonly names = ['Alice Martin', 'Bruno Silva', 'Chen Wei'];
  readonly found = computed(() => this.names.filter((n) => n.toLowerCase().includes(this.query().toLowerCase())));
}
