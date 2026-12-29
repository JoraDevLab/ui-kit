import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiNavSection, JuiSidebarComponent } from '../sidebar.component';
import { JuiButtonComponent } from '../../../atoms/button/button.component';

@Component({
  selector: 'jui-demo-sidebar-collapsed',
  standalone: true,
  imports: [JuiSidebarComponent, JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: flex; height: 360px">
      <jui-sidebar
        brandIcon="A"
        brandName="Acme"
        [sections]="sections"
        [collapsed]="collapsed()"
        activeHref="#/inbox"
        [interceptNavigation]="true"
      >
        <button
          footer
          juiButton
          variant="ghost"
          size="sm"
          [attr.aria-expanded]="!collapsed()"
          [attr.aria-label]="collapsed() ? 'Expand sidebar' : 'Collapse sidebar'"
          (clicked)="collapsed.set(!collapsed())"
        >
          {{ collapsed() ? '»' : '« Collapse' }}
        </button>
      </jui-sidebar>
    </div>
  `,
})
export class JuiDemoSidebarCollapsedComponent {
  readonly sections: JuiNavSection[] = [
    {
      title: 'Mail',
      links: [
        { label: 'Inbox', href: '#/inbox', icon: '📥' },
        { label: 'Sent', href: '#/sent', icon: '📤' },
        { label: 'Archive', href: '#/archive', icon: '🗄️' },
      ],
    },
  ];
  readonly collapsed = signal(true);
}
