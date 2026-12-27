import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiTopbarComponent } from '../topbar.component';
import { JuiDesktopBackButtonComponent } from '../../desktop-back-button/desktop-back-button.component';
import { JuiButtonComponent } from '../../../atoms/button/button.component';

@Component({
  selector: 'jui-demo-topbar-basic',
  standalone: true,
  imports: [JuiTopbarComponent, JuiDesktopBackButtonComponent, JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      tabindex="0"
      role="region"
      aria-label="Page preview"
      style="height: 220px; overflow-y: auto; border: 1px solid var(--jui-c-border); border-radius: 8px"
    >
      <jui-topbar title="Projects" [subtitle]="count() + ' active'" style="padding-inline: 16px">
        <jui-desktop-back-button leading title="Home" (clicked)="last.set('Back to Home')" />
        <button actions juiButton size="sm" (clicked)="count.set(count() + 1)">New</button>
      </jui-topbar>
      <div style="padding: 16px">
        <p role="status" style="margin: 0 0 12px">{{ last() }}</p>
        @for (n of rows; track n) {
          <p style="margin: 0 0 12px">Project {{ n }}</p>
        }
      </div>
    </div>
  `,
})
export class JuiDemoTopbarBasicComponent {
  readonly count = signal(12);
  readonly last = signal('Scroll to see the bar stay in place.');
  readonly rows = [1, 2, 3, 4, 5, 6, 7, 8];
}
