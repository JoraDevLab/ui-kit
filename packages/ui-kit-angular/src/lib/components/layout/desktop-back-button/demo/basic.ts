import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiDesktopBackButtonComponent } from '../desktop-back-button.component';

@Component({
  selector: 'jui-demo-desktop-back-button-basic',
  standalone: true,
  imports: [JuiDesktopBackButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jui-desktop-back-button title="All projects" (clicked)="count.set(count() + 1)" />
    <p role="status" style="margin: 12px 0 0">Pressed {{ count() }} times</p>
  `,
})
export class JuiDemoDesktopBackButtonBasicComponent {
  readonly count = signal(0);
}
