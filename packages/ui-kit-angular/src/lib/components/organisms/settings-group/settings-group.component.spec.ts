import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { JuiSettingsGroupComponent, JuiSettingsItem, JuiSettingsToggleChange } from './settings-group.component';

@Component({
  standalone: true,
  imports: [JuiSettingsGroupComponent],
  template: `
    <jui-settings-group
      title="General"
      [items]="items"
      (itemClicked)="clicked.push($event.label)"
      (toggleChange)="toggled.push($event)"
    />
  `,
})
class HostComponent {
  items: JuiSettingsItem[] = [
    { icon: '🌐', label: 'Language', detail: 'English' },
    { icon: '🔔', label: 'Notifications', type: 'toggle', toggleValue: false, itemId: 'notify' },
    { icon: '🗑', label: 'Reset data', type: 'danger' },
  ];
  clicked: string[] = [];
  toggled: JuiSettingsToggleChange[] = [];
}

describe('JuiSettingsGroupComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
  });

  it('renders clickable rows as buttons and the toggle row as a plain row', () => {
    const rows = Array.from(el.querySelectorAll<HTMLElement>('.jui-settings-group__item'));
    expect(rows.map((r) => r.tagName)).toEqual(['BUTTON', 'DIV', 'BUTTON']);
    expect((rows[0] as HTMLButtonElement).type).toBe('button');
    expect(rows[2].classList).toContain('jui-settings-group__item--danger');
    expect(rows[1].classList).toContain('jui-settings-group__item--toggle');
  });

  it('emits itemClicked from a row button', () => {
    (el.querySelector('button.jui-settings-group__item') as HTMLButtonElement).click();
    expect(host.clicked).toEqual(['Language']);
  });

  it('names the switch after the row label and emits its change', () => {
    const toggle = el.querySelector('input[role="switch"]') as HTMLInputElement;
    expect(toggle.getAttribute('aria-label')).toBe('Notifications');

    toggle.click();
    expect(host.toggled).toEqual([{ itemId: 'notify', label: 'Notifications', value: true }]);
    expect(host.clicked).toEqual([]);
  });
});
