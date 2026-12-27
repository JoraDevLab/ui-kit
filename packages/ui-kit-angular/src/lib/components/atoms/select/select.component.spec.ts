import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Component } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { JuiSelectComponent } from './select.component';

@Component({
  standalone: true,
  imports: [JuiSelectComponent, FormsModule],
  template: `<jui-select [options]="options" [(ngModel)]="value"></jui-select>`,
})
class HostComponent {
  options = [
    { value: 'a', label: 'A' },
    { value: 'b', label: 'B' },
  ];
  value = '';
}

describe('JuiSelectComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let select: JuiSelectComponent;
  let nativeSelect: HTMLSelectElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    const de = fixture.debugElement.children[0];
    select = de.componentInstance as JuiSelectComponent;
    nativeSelect = de.nativeElement.querySelector('select') as HTMLSelectElement;
  });

  it('writes the model value in via writeValue (ngModel)', fakeAsync(() => {
    host.value = 'b';
    fixture.detectChanges();
    tick();
    fixture.detectChanges();
    expect(select.value()).toBe('b');
    expect(nativeSelect.value).toBe('b');
  }));

  it('propagates a selection change back to the model through registerOnChange', () => {
    nativeSelect.value = 'a';
    nativeSelect.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(select.value()).toBe('a');
    expect(host.value).toBe('a');
  });

  it('reflects setDisabledState(true) onto the native select', () => {
    select.setDisabledState(true);
    fixture.detectChanges();
    expect(nativeSelect.disabled).toBe(true);
  });
});

@Component({
  standalone: true,
  imports: [JuiSelectComponent, ReactiveFormsModule],
  template: `
    <jui-select [options]="options" [formControl]="control" ariaLabel="Priority" ariaDescribedby="priority-error" />
  `,
})
class ReactiveHostComponent {
  options = [
    { value: 'low', label: 'Low' },
    { value: 'high', label: 'High' },
  ];
  control = new FormControl('', { nonNullable: true, validators: Validators.required });
}

describe('JuiSelectComponent with a FormControl', () => {
  let fixture: ComponentFixture<ReactiveHostComponent>;
  let host: ReactiveHostComponent;
  let nativeSelect: HTMLSelectElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ReactiveHostComponent] }).compileComponents();
    fixture = TestBed.createComponent(ReactiveHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    nativeSelect = fixture.nativeElement.querySelector('select') as HTMLSelectElement;
  });

  it('is the value accessor of the control', () => {
    host.control.setValue('high');
    fixture.detectChanges();
    expect(nativeSelect.value).toBe('high');

    nativeSelect.value = 'low';
    nativeSelect.dispatchEvent(new Event('change'));
    expect(host.control.value).toBe('low');
  });

  it('forwards aria-label and aria-describedby to the native select', () => {
    expect(nativeSelect.getAttribute('aria-label')).toBe('Priority');
    expect(nativeSelect.getAttribute('aria-describedby')).toBe('priority-error');
  });

  it('sets aria-invalid only once an invalid control is touched', () => {
    expect(nativeSelect.hasAttribute('aria-invalid')).toBe(false);

    nativeSelect.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(host.control.touched).toBe(true);
    expect(nativeSelect.getAttribute('aria-invalid')).toBe('true');

    nativeSelect.value = 'high';
    nativeSelect.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(nativeSelect.hasAttribute('aria-invalid')).toBe(false);
  });

  it('follows disable() on the control', () => {
    host.control.disable();
    fixture.detectChanges();
    expect(nativeSelect.disabled).toBe(true);
  });
});

@Component({
  standalone: true,
  imports: [JuiSelectComponent],
  template: `<jui-select label="Sort" [options]="[{ value: 'a', label: 'A' }]" />`,
})
class NoFormHostComponent {}

describe('JuiSelectComponent without a form directive', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [NoFormHostComponent] }).compileComponents();
  });

  it('renders without NgControl and has no aria-invalid', () => {
    const fixture = TestBed.createComponent(NoFormHostComponent);
    fixture.detectChanges();
    const nativeSelect = fixture.nativeElement.querySelector('select') as HTMLSelectElement;
    expect(nativeSelect).toBeTruthy();
    expect(nativeSelect.hasAttribute('aria-invalid')).toBe(false);
    expect(nativeSelect.hasAttribute('aria-label')).toBe(false);
  });
});
