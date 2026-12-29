import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiNavLink, JuiNavSection, JuiSidebarComponent } from '../sidebar.component';

@Component({
  selector: 'jui-demo-sidebar-basic',
  standalone: true,
  imports: [JuiSidebarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: flex; height: 400px">
      <jui-sidebar
        brandIcon="A"
        brandName="Acme"
        brandVersion="v1.4"
        navLabel="Main"
        [sections]="sections"
        [activeHref]="path()"
        [interceptNavigation]="true"
        (navigate)="go($event)"
      />
      <p style="margin: 0; padding: 16px">
        Path: <code>{{ path() }}</code>
      </p>
    </div>
  `,
})
export class JuiDemoSidebarBasicComponent {
  readonly sections: JuiNavSection[] = [
    {
      title: 'Work',
      links: [
        { label: 'Dashboard', href: '#/', icon: '🏠' },
        { label: 'Projects', href: '#/projects', icon: '📁' },
        { label: 'Members', href: '#/members', icon: '👥' },
        { label: 'Reports', icon: '📊' },
      ],
    },
    {
      title: 'Account',
      links: [{ label: 'Settings', href: '#/settings', icon: '⚙️' }],
    },
  ];
  readonly path = signal('#/projects/42');

  /** With a router: `this.router.navigateByUrl(link.href!)`. */
  protected go(link: JuiNavLink): void {
    this.path.set(link.href!);
  }
}
