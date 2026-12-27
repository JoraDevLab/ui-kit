import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JuiCheckboxComponent } from './checkbox.component';

@Component({
  standalone: true,
  imports: [JuiCheckboxComponent, FormsModule],
  template: `<jui-checkbox label="Design" [(ngModel)]="value" (ngModelChange)="changes = changes + 1"></jui-checkbox>`,
})
class HostComponent {
  value = false;
  changes = 0;
}

describe('JuiCheckboxComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let checkbox: JuiCheckboxComponent;
  let el: HTMLElement;
  let nativeInput: HTMLInputElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    const de = fixture.debugElement.children[0];
    el = de.nativeElement as HTMLElement;
    nativeInput = el.querySelector('input')!;
    checkbox = de.componentInstance as JuiCheckboxComponent;
  });

  it('renders a native checkbox inside a transparent host', () => {
    expect(nativeInput.type).toBe('checkbox');
    expect(el.hasAttribute('role')).toBe(false);
    expect(el.hasAttribute('tabindex')).toBe(false);
    expect(el.hasAttribute('aria-checked')).toBe(false);
  });

  it('writes the model value in via writeValue (ngModel)', fakeAsync(() => {
    expect(checkbox.checked()).toBe(false);
    host.value = true;
    fixture.detectChanges();
    tick();
    fixture.detectChanges();
    expect(nativeInput.checked).toBe(true);
  }));

  it('propagates a click back to the model once', () => {
    (el.querySelector('.jui-checkbox__label') as HTMLElement).click();
    fixture.detectChanges();
    expect(checkbox.checked()).toBe(true);
    expect(host.value).toBe(true);
    expect(host.changes).toBe(1);
  });

  it('does not toggle once setDisabledState(true) is called', () => {
    checkbox.setDisabledState(true);
    fixture.detectChanges();
    expect(nativeInput.disabled).toBe(true);

    nativeInput.click();
    fixture.detectChanges();

    expect(checkbox.checked()).toBe(false);
    expect(host.changes).toBe(0);
  });
});
