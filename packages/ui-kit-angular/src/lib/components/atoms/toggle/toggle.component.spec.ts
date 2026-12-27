import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JuiToggleComponent } from './toggle.component';

@Component({
  standalone: true,
  imports: [JuiToggleComponent, FormsModule],
  template: `<jui-toggle
    label="Alerts"
    [disabled]="disabled"
    [(ngModel)]="value"
    (ngModelChange)="changes = changes + 1"
  ></jui-toggle>`,
})
class HostComponent {
  disabled = false;
  value = false;
  changes = 0;
}

describe('JuiToggleComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let toggleEl: HTMLElement;
  let nativeInput: HTMLInputElement;
  let toggle: JuiToggleComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    const de = fixture.debugElement.children[0];
    toggleEl = de.nativeElement as HTMLElement;
    nativeInput = toggleEl.querySelector('input')!;
    toggle = de.componentInstance as JuiToggleComponent;
  });

  it('renders a native switch inside a transparent host', () => {
    expect(nativeInput.type).toBe('checkbox');
    expect(nativeInput.getAttribute('role')).toBe('switch');
    expect(toggleEl.hasAttribute('role')).toBe(false);
    expect(toggleEl.hasAttribute('tabindex')).toBe(false);
    expect(toggleEl.hasAttribute('aria-checked')).toBe(false);
  });

  it('toggles the model once on a click of the native input', () => {
    nativeInput.click();
    fixture.detectChanges();
    expect(toggle.checked()).toBe(true);
    expect(host.value).toBe(true);
    expect(host.changes).toBe(1);
  });

  it('toggles once on a click anywhere on the label', () => {
    (toggleEl.querySelector('.jui-toggle__label') as HTMLElement).click();
    fixture.detectChanges();
    expect(host.value).toBe(true);
    expect(host.changes).toBe(1);
  });

  it('writes the model value into the native input (ngModel)', fakeAsync(() => {
    host.value = true;
    fixture.detectChanges();
    tick();
    fixture.detectChanges();
    expect(nativeInput.checked).toBe(true);
  }));

  it('flips the model state, not a stale native one, and syncs the input', () => {
    toggle.writeValue(true); // not rendered yet: the native input still says unchecked
    nativeInput.click();
    expect(host.value).toBe(false);
    expect(nativeInput.checked).toBe(false);
    fixture.detectChanges();
    expect(nativeInput.checked).toBe(false);
  });

  it('does NOT toggle when the [disabled] input is true', () => {
    host.disabled = true;
    fixture.detectChanges();

    expect(toggle.isDisabled()).toBe(true);
    expect(nativeInput.disabled).toBe(true);
    nativeInput.click();
    fixture.detectChanges();

    expect(toggle.checked()).toBe(false);
    expect(host.changes).toBe(0);
  });

  it('reflects setDisabledState (forms) as well as the input', () => {
    toggle.setDisabledState(true);
    fixture.detectChanges();
    expect(toggle.isDisabled()).toBe(true);
    expect(nativeInput.disabled).toBe(true);

    toggle.setDisabledState(false);
    host.disabled = true;
    fixture.detectChanges();
    expect(toggle.isDisabled()).toBe(true);
  });
});
