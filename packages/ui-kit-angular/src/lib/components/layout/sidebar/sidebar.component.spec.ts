import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, signal } from '@angular/core';
import { JuiNavLink, JuiNavSection, JuiSidebarComponent } from './sidebar.component';

@Component({
  standalone: true,
  imports: [JuiSidebarComponent],
  template: `
    <jui-sidebar
      brandName="Acme"
      [sections]="sections"
      activeHref="/projects/42"
      [collapsed]="collapsed()"
      [navLabel]="navLabel()"
      [interceptNavigation]="intercept()"
      (navigate)="navigated.push($event)"
    />
  `,
})
class HostComponent {
  sections: JuiNavSection[] = [
    {
      title: 'Work',
      links: [
        { label: 'Dashboard', href: '/', icon: 'D' },
        { label: 'Projects', href: '/projects', icon: 'P' },
        { label: 'Soon', icon: 'S' },
      ],
    },
    { title: 'Account', links: [{ label: 'Settings', href: '/settings' }] },
  ];
  collapsed = signal(false);
  navLabel = signal('');
  intercept = signal(false);
  navigated: JuiNavLink[] = [];
}

describe('JuiSidebarComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let el: HTMLElement;

  const links = () => Array.from(el.querySelectorAll<HTMLAnchorElement>('a.jui-sidebar__link'));
  const link = (label: string) => links().find((a) => a.textContent!.includes(label))!;
  /** Clicks a link; returns whether the sidebar prevented the default. Never lets Karma navigate. */
  const click = (target: Element, init: MouseEventInit = {}): boolean => {
    let preventedBySidebar = false;
    const guard = (event: Event) => {
      preventedBySidebar = event.defaultPrevented;
      event.preventDefault();
    };
    el.addEventListener('click', guard);
    target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0, ...init }));
    el.removeEventListener('click', guard);
    return preventedBySidebar;
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    el = fixture.nativeElement;
  });

  it('marks the prefix-matched link with aria-current', () => {
    expect(link('Projects').getAttribute('aria-current')).toBe('page');
    expect(link('Dashboard').hasAttribute('aria-current')).toBe(false);
  });

  it('labels each section group with its title', () => {
    const groups = Array.from(el.querySelectorAll('[role="group"]'));
    expect(groups.length).toBe(2);
    const titles = groups.map((g) => el.querySelector(`#${g.getAttribute('aria-labelledby')}`)?.textContent);
    expect(titles).toEqual(['Work', 'Account']);
  });

  it('gives section ids that do not clash between instances', () => {
    const other = TestBed.createComponent(HostComponent);
    other.detectChanges();
    const id = (root: HTMLElement) => root.querySelector('[role="group"]')!.getAttribute('aria-labelledby');
    expect(id(other.nativeElement)).not.toBe(id(el));
  });

  it('names the nav only when navLabel is set', () => {
    const nav = el.querySelector('nav')!;
    expect(nav.hasAttribute('aria-label')).toBe(false);
    host.navLabel.set('Main');
    fixture.detectChanges();
    expect(nav.getAttribute('aria-label')).toBe('Main');
  });

  it('renders an item without href as text, not as a link', () => {
    expect(links().some((a) => a.textContent!.includes('Soon'))).toBe(false);
    const item = el.querySelector('.jui-sidebar__link--static')!;
    expect(item.tagName).toBe('SPAN');
    expect(item.textContent).toContain('Soon');
  });

  it('marks an active item without href with aria-current too', () => {
    const item = () => el.querySelector('.jui-sidebar__link--static')!;
    expect(item().hasAttribute('aria-current')).toBe(false);
    host.sections = [{ title: 'Work', links: [{ label: 'Soon', active: true }] }];
    fixture.detectChanges();
    expect(item().getAttribute('aria-current')).toBe('page');
  });

  it('keeps the label in the DOM and adds a title when collapsed', () => {
    expect(link('Projects').hasAttribute('title')).toBe(false);
    host.collapsed.set(true);
    fixture.detectChanges();
    expect(link('Projects').getAttribute('title')).toBe('Projects');
    expect(link('Projects').querySelector('.jui-sidebar__link-label')!.textContent).toBe('Projects');
  });

  it('leaves clicks to the browser by default', () => {
    expect(click(link('Projects'))).toBe(false);
    expect(host.navigated).toEqual([]);
  });

  describe('with interceptNavigation', () => {
    beforeEach(() => {
      host.intercept.set(true);
      fixture.detectChanges();
    });

    it('turns a plain click into (navigate)', () => {
      expect(click(link('Settings'))).toBe(true);
      expect(host.navigated.map((l) => l.href)).toEqual(['/settings']);
    });

    it('keeps modified and middle-button clicks native', () => {
      for (const init of [{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { button: 1 }]) {
        expect(click(link('Settings'), init)).toBe(false);
      }
      expect(host.navigated).toEqual([]);
    });
  });
});
