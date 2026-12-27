import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, signal } from '@angular/core';
import { JuiAvatarCardComponent, JuiAvatarCardMode } from './avatar-card.component';

@Component({
  standalone: true,
  imports: [JuiAvatarCardComponent],
  template: `
    <jui-avatar-card
      [name]="name()"
      initials="AM"
      layout="list"
      [mode]="mode()"
      [checked]="checked()"
      [disabled]="disabled()"
      (toggle)="toggles = toggles + 1"
    />
  `,
})
class HostComponent {
  readonly name = signal('Alice Martin');
  readonly mode = signal<JuiAvatarCardMode>('selectable');
  readonly checked = signal(false);
  readonly disabled = signal(false);
  toggles = 0;
}

describe('JuiAvatarCardComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let row: HTMLElement;

  const press = (key: string, target: HTMLElement = row): KeyboardEvent => {
    const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
    target.dispatchEvent(event);
    return event;
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    row = fixture.nativeElement.querySelector('.jui-avatar-card__list') as HTMLElement;
  });

  it('is a named, focusable checkbox when selectable', () => {
    expect(row.getAttribute('role')).toBe('checkbox');
    expect(row.getAttribute('tabindex')).toBe('0');
    expect(row.getAttribute('aria-checked')).toBe('false');
    expect(row.getAttribute('aria-label')).toBe('Alice Martin');
    expect(row.querySelector('.jui-avatar-card__check')?.getAttribute('aria-hidden')).toBe('true');

    host.checked.set(true);
    fixture.detectChanges();
    expect(row.getAttribute('aria-checked')).toBe('true');
  });

  it('drops aria-label instead of writing an empty one when the name is empty', () => {
    host.name.set('');
    fixture.detectChanges();
    expect(row.hasAttribute('aria-label')).toBe(false);
  });

  it('toggles on Space and prevents the page scroll', () => {
    const event = press(' ');
    expect(host.toggles).toBe(1);
    expect(event.defaultPrevented).toBe(true);

    press('Enter');
    expect(host.toggles).toBe(1);
  });

  it('ignores Space while disabled and leaves the tab order', () => {
    host.disabled.set(true);
    fixture.detectChanges();
    expect(row.hasAttribute('tabindex')).toBe(false);
    expect(row.getAttribute('aria-disabled')).toBe('true');

    press(' ');
    expect(host.toggles).toBe(0);
  });

  it('has no checkbox semantics in the other modes', () => {
    host.mode.set('editable');
    fixture.detectChanges();
    expect(row.hasAttribute('role')).toBe(false);
    expect(row.hasAttribute('tabindex')).toBe(false);
    expect(row.hasAttribute('aria-checked')).toBe(false);

    const event = press(' ');
    expect(event.defaultPrevented).toBe(false);
    expect(host.toggles).toBe(0);
  });

  it('leaves Space on an inner button alone', () => {
    host.mode.set('editable');
    fixture.detectChanges();
    const edit = row.querySelector('button') as HTMLButtonElement;
    const event = press(' ', edit);
    expect(event.defaultPrevented).toBe(false);
  });
});
