import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JuiSpinboxComponent } from './spinbox.component';

@Component({
  standalone: true,
  imports: [JuiSpinboxComponent, FormsModule],
  template: `<jui-spinbox [min]="0" [max]="5" [(ngModel)]="value"></jui-spinbox>`,
})
class HostComponent {
  value = 2;
}

describe('JuiSpinboxComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let spinbox: JuiSpinboxComponent;
  let incBtn: HTMLButtonElement;
  let decBtn: HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    const de = fixture.debugElement.children[0];
    spinbox = de.componentInstance as JuiSpinboxComponent;
    const buttons = de.nativeElement.querySelectorAll('button');
    decBtn = buttons[0];
    incBtn = buttons[1];
  });

  it('writes the model value in via writeValue (ngModel)', () => {
    expect(spinbox.value()).toBe(2);
  });

  it('propagates increment/decrement clicks back to the model through registerOnChange', () => {
    incBtn.click();
    fixture.detectChanges();
    expect(host.value).toBe(3);

    decBtn.click();
    decBtn.click();
    fixture.detectChanges();
    expect(host.value).toBe(1);
  });

  it('clamps at max/min and disables the corresponding button at the bound', () => {
    for (let i = 0; i < 10; i++) incBtn.click();
    fixture.detectChanges();
    expect(host.value).toBe(5);
    expect(incBtn.disabled).toBe(true);

    for (let i = 0; i < 10; i++) decBtn.click();
    fixture.detectChanges();
    expect(host.value).toBe(0);
    expect(decBtn.disabled).toBe(true);
  });

  it('disables both buttons once setDisabledState(true) is called', () => {
    spinbox.setDisabledState(true);
    fixture.detectChanges();

    expect(incBtn.disabled).toBe(true);
    expect(decBtn.disabled).toBe(true);

    incBtn.click();
    fixture.detectChanges();
    expect(host.value).toBe(2);
  });

  it('has no aria-label on the field unless ariaLabel is set', () => {
    const field = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(field.hasAttribute('aria-label')).toBeFalse();
    expect(field.id).toMatch(/^jui-spinbox-\d+$/);
  });
});

describe('JuiSpinboxComponent accessible name', () => {
  it('forwards ariaLabel and inputId to the native field', () => {
    const fixture = TestBed.createComponent(JuiSpinboxComponent);
    fixture.componentRef.setInput('ariaLabel', 'Guests');
    fixture.componentRef.setInput('inputId', 'guests');
    fixture.detectChanges();
    const field = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(field.getAttribute('aria-label')).toBe('Guests');
    expect(field.id).toBe('guests');
  });
});
