import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Component } from '@angular/core';
import { By } from '@angular/platform-browser';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { JuiInputComponent } from './input.component';

@Component({
  standalone: true,
  imports: [JuiInputComponent, FormsModule],
  template: `<jui-input [(ngModel)]="value"></jui-input>`,
})
class HostComponent {
  value = '';
}

describe('JuiInputComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let input: JuiInputComponent;
  let nativeInput: HTMLInputElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    const de = fixture.debugElement.children[0];
    input = de.componentInstance as JuiInputComponent;
    nativeInput = de.nativeElement.querySelector('input') as HTMLInputElement;
  });

  it('writes the model value in via writeValue (ngModel)', fakeAsync(() => {
    host.value = 'seeded';
    fixture.detectChanges();
    tick();
    fixture.detectChanges();
    expect(input.value()).toBe('seeded');
    expect(nativeInput.value).toBe('seeded');
  }));

  it('propagates typed input back to the model through registerOnChange', () => {
    nativeInput.value = 'typed';
    nativeInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(input.value()).toBe('typed');
    expect(host.value).toBe('typed');
  });

  it('reflects setDisabledState(true) onto the native input', () => {
    input.setDisabledState(true);
    fixture.detectChanges();
    expect(nativeInput.disabled).toBe(true);
  });
});

@Component({
  standalone: true,
  imports: [JuiInputComponent, ReactiveFormsModule],
  template: `<jui-input [formControl]="control" ariaLabel="Project name" ariaDescribedby="name-error" />`,
})
class ReactiveHostComponent {
  control = new FormControl('', { nonNullable: true, validators: Validators.required });
}

describe('JuiInputComponent with a FormControl', () => {
  let fixture: ComponentFixture<ReactiveHostComponent>;
  let host: ReactiveHostComponent;
  let nativeInput: HTMLInputElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ReactiveHostComponent] }).compileComponents();
    fixture = TestBed.createComponent(ReactiveHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    nativeInput = fixture.nativeElement.querySelector('input') as HTMLInputElement;
  });

  it('is the value accessor of the control', () => {
    host.control.setValue('Alpha');
    fixture.detectChanges();
    expect(nativeInput.value).toBe('Alpha');

    nativeInput.value = 'Beta';
    nativeInput.dispatchEvent(new Event('input'));
    expect(host.control.value).toBe('Beta');
  });

  it('forwards aria-label and aria-describedby to the native input', () => {
    expect(nativeInput.getAttribute('aria-label')).toBe('Project name');
    expect(nativeInput.getAttribute('aria-describedby')).toBe('name-error');
  });

  it('sets aria-invalid only once an invalid control is touched', () => {
    expect(nativeInput.hasAttribute('aria-invalid')).toBe(false);

    nativeInput.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(host.control.touched).toBe(true);
    expect(nativeInput.getAttribute('aria-invalid')).toBe('true');

    nativeInput.value = 'Alpha';
    nativeInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(nativeInput.hasAttribute('aria-invalid')).toBe(false);
  });
});

@Component({
  standalone: true,
  imports: [JuiInputComponent],
  template: `<jui-input label="Name" [error]="true" />`,
})
class NoFormHostComponent {}

describe('JuiInputComponent without a form directive', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [NoFormHostComponent] }).compileComponents();
  });

  it('renders without NgControl and keeps the explicit error input', () => {
    const fixture = TestBed.createComponent(NoFormHostComponent);
    fixture.detectChanges();
    const nativeInput = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(nativeInput.getAttribute('aria-invalid')).toBe('true');
    expect(nativeInput.hasAttribute('aria-label')).toBe(false);
  });
});

@Component({
  standalone: true,
  imports: [JuiInputComponent, FormsModule],
  template: `
    <div (keydown)="onOuterKey($event)" tabindex="-1">
      <jui-input
        [(ngModel)]="value"
        [clearable]="clearable"
        [type]="type"
        clearLabel="Clear search"
        (cleared)="clearedCount = clearedCount + 1"
      />
    </div>
  `,
})
class ClearableHostComponent {
  value = '';
  clearable = true;
  type: 'text' | 'search' = 'search';
  clearedCount = 0;
  outerKeys: string[] = [];

  onOuterKey(event: KeyboardEvent): void {
    this.outerKeys.push(event.key);
  }
}

describe('JuiInputComponent clearable', () => {
  let fixture: ComponentFixture<ClearableHostComponent>;
  let host: ClearableHostComponent;
  let field: HTMLInputElement;

  const clearBtn = (): HTMLButtonElement | null => fixture.nativeElement.querySelector('.jui-input__clear');
  const type = (text: string): void => {
    field.value = text;
    field.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  };
  const escape = (): KeyboardEvent => {
    const ev = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    field.dispatchEvent(ev);
    fixture.detectChanges();
    return ev;
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ClearableHostComponent] }).compileComponents();
    fixture = TestBed.createComponent(ClearableHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    field = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    document.body.appendChild(fixture.nativeElement);
  });

  afterEach(() => fixture.nativeElement.remove());

  it('renders no clear button when not clearable', () => {
    const f = TestBed.createComponent(ClearableHostComponent);
    f.componentInstance.clearable = false;
    f.detectChanges();
    expect(f.nativeElement.querySelector('.jui-input__clear')).toBeNull();
    expect(f.nativeElement.querySelector('.jui-input__row--clearable')).toBeNull();
  });

  it('hides the button while empty or disabled and shows it after typing', () => {
    expect(clearBtn()!.hidden).toBe(true);
    type('apo');
    expect(clearBtn()!.hidden).toBe(false);
    const input = fixture.debugElement.query(By.directive(JuiInputComponent)).componentInstance as JuiInputComponent;
    input.setDisabledState(true);
    fixture.detectChanges();
    expect(clearBtn()!.hidden).toBe(true);
  });

  it('names the button with clearLabel', () => {
    expect(clearBtn()!.getAttribute('aria-label')).toBe('Clear search');
  });

  it('click clears the model, emits cleared and keeps focus in the field', () => {
    field.focus();
    type('apo');
    clearBtn()!.click();
    fixture.detectChanges();
    expect(host.value).toBe('');
    expect(field.value).toBe('');
    expect(host.clearedCount).toBe(1);
    expect(document.activeElement).toBe(field);
  });

  it('cancels mousedown on the button so the field keeps focus', () => {
    type('apo');
    const ev = new MouseEvent('mousedown', { bubbles: true, cancelable: true });
    clearBtn()!.dispatchEvent(ev);
    expect(ev.defaultPrevented).toBe(true);
  });

  it('Escape with a value clears it and stops there', () => {
    field.focus();
    type('apo');
    const ev = escape();
    expect(host.value).toBe('');
    expect(host.clearedCount).toBe(1);
    expect(ev.defaultPrevented).toBe(true);
    expect(host.outerKeys).toEqual([]);
    expect(document.activeElement).toBe(field);
  });

  it('Escape on an empty field leaves it without clearing and propagates', () => {
    field.focus();
    escape();
    expect(host.clearedCount).toBe(0);
    expect(host.outerKeys).toEqual(['Escape']);
    expect(document.activeElement).not.toBe(field);
  });

  it('type="search" asks for a search enter key', () => {
    expect(field.getAttribute('enterkeyhint')).toBe('search');
    expect(field.type).toBe('search');
  });
});
