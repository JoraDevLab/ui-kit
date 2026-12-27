import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JuiSpinboxComponent } from '../spinbox.component';

@Component({
  selector: 'jui-demo-spinbox-sizes',
  standalone: true,
  imports: [JuiSpinboxComponent, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 16px">
      <jui-spinbox size="sm" ariaLabel="Small" [ngModel]="1" />
      <jui-spinbox size="md" ariaLabel="Medium" [ngModel]="2" />
      <jui-spinbox size="lg" ariaLabel="Large" [ngModel]="3" />
    </div>
  `,
})
export class JuiDemoSpinboxSizesComponent {}
