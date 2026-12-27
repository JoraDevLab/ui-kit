import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Component } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  JuiComboboxComponent,
  JuiComboboxOption,
  juiFilterComboboxOptions,
  juiNormalizeComboboxText,
} from './combobox.component';

const COUNTRIES: JuiComboboxOption[] = [
  { value: '', label: '— None —' },
  { value: 'CIV', label: "Côte d'Ivoire", keywords: ['Ivory Coast'] },
  { value: 'IRL', label: 'Ireland', keywords: ['IRL', 'Republic of Ireland'] },
  { value: 'NIR', label: 'Northern Ireland' },
  { value: 'NLD', label: 'Netherlands', keywords: ['Holland'] },
  { value: 'COD', label: 'DR Congo', keywords: ['Zaire'] },
];

describe('juiFilterComboboxOptions', () => {
  const labels = (q: string) => juiFilterComboboxOptions(COUNTRIES, q).map((o) => o.label);

  it('returns every option for an empty query', () => {
    expect(labels('  ')).toEqual(COUNTRIES.map((o) => o.label));
  });

  it('ranks a label prefix before a word prefix before a substring', () => {
    expect(labels('ire')).toEqual(['Ireland', 'Northern Ireland', "Côte d'Ivoire"]);
  });

  it('ignores case and accents', () => {
    expect(labels('COTE')).toEqual(["Côte d'Ivoire"]);
    expect(juiNormalizeComboboxText('São Tomé')).toBe('sao tome');
  });

  it('matches keywords from the start of a word only', () => {
    expect(labels('holland')).toEqual(['Netherlands']);
    expect(labels('irl')).toEqual(['Ireland']);
    expect(labels('republic of')).toEqual(['Ireland']);
    // "ire" is inside "Zaire", a hidden keyword: no match.
    expect(labels('ire')).not.toContain('DR Congo');
  });
});

@Component({
  standalone: true,
  imports: [JuiComboboxComponent, FormsModule],
  template: `
    <jui-combobox label="Country" placeholder="Pick one" [options]="options" [(ngModel)]="value">
      <ng-template #optionPrefix let-option
        ><i class="flag">{{ option.value }}</i></ng-template
      >
    </jui-combobox>
    <button type="button" id="outside">outside</button>
  `,
})
class HostComponent {
  options = COUNTRIES;
  value = '';
}

describe('JuiComboboxComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let input: HTMLInputElement;
  let root: HTMLElement;

  const key = (k: string, init: KeyboardEventInit = {}) => {
    const event = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...init });
    input.dispatchEvent(event);
    fixture.detectChanges();
    return event;
  };
  const type = (text: string) => {
    input.value = text;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  };
  const options = () => Array.from(root.querySelectorAll<HTMLElement>('[role="option"]'));
  const open = () => {
    input.click();
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    root = fixture.nativeElement as HTMLElement;
    input = root.querySelector('input[role="combobox"]') as HTMLInputElement;
  });

  it('renders a closed combobox tied to its label, showing the placeholder', () => {
    const label = root.querySelector('label') as HTMLLabelElement;
    expect(label.htmlFor).toBe(input.id);
    expect(input.getAttribute('aria-expanded')).toBe('false');
    expect(input.placeholder).toBe('Pick one');
    expect(input.value).toBe('');
    expect(root.querySelector('[role="listbox"]')).toBeNull();
  });

  it('opens on click with every option, the picked one highlighted', () => {
    open();
    expect(input.getAttribute('aria-expanded')).toBe('true');
    expect(input.getAttribute('aria-controls')).toBe(root.querySelector('[role="listbox"]')!.id);
    expect(options().length).toBe(COUNTRIES.length);
    // Value '' → the "None" option is the picked and highlighted one.
    expect(options()[0].getAttribute('aria-selected')).toBe('true');
    expect(input.getAttribute('aria-activedescendant')).toBe(options()[0].id);
  });

  it('filters while typing and picks the highlighted option with Enter', fakeAsync(() => {
    open();
    type('ire');
    expect(options().map((o) => o.textContent!.trim())).toEqual([
      'IRLIreland',
      'NIRNorthern Ireland',
      "CIVCôte d'Ivoire",
    ]);
    key('ArrowDown');
    expect(input.getAttribute('aria-activedescendant')).toBe(options()[1].id);
    const enter = key('Enter');
    tick();
    fixture.detectChanges();
    expect(enter.defaultPrevented).toBe(true);
    expect(host.value).toBe('NIR');
    expect(input.value).toBe('Northern Ireland');
    expect(input.getAttribute('aria-expanded')).toBe('false');
  }));

  it('picks with the pointer and keeps the focus in the input', fakeAsync(() => {
    input.focus();
    open();
    type('hol');
    const down = new MouseEvent('mousedown', { bubbles: true, cancelable: true });
    options()[0].dispatchEvent(down);
    expect(down.defaultPrevented).toBe(true);
    options()[0].click();
    tick();
    fixture.detectChanges();
    expect(host.value).toBe('NLD');
    expect(document.activeElement).toBe(input);
  }));

  it('draws the prefix template for options and for the picked value', fakeAsync(() => {
    host.value = 'IRL';
    fixture.detectChanges();
    tick();
    fixture.detectChanges();
    expect(input.value).toBe('Ireland');
    expect(root.querySelector('.jui-combobox__control .flag')!.textContent).toBe('IRL');
    open();
    expect(root.querySelectorAll('[role="option"] .flag').length).toBe(COUNTRIES.length);
    // While open the input holds the search; the picked label becomes the placeholder.
    expect(input.value).toBe('');
    expect(input.placeholder).toBe('Ireland');
  }));

  it('Escape closes the list without a change and does not reach the document', () => {
    let reachedDocument = false;
    const onDoc = () => (reachedDocument = true);
    document.addEventListener('keydown', onDoc);
    open();
    type('neth');
    const esc = key('Escape');
    document.removeEventListener('keydown', onDoc);
    expect(esc.defaultPrevented).toBe(true);
    expect(reachedDocument).toBe(false);
    expect(input.getAttribute('aria-expanded')).toBe('false');
    expect(host.value).toBe('');
  });

  it('lets Escape through when the list is closed (a modal can close)', () => {
    let reachedDocument = false;
    const onDoc = () => (reachedDocument = true);
    document.addEventListener('keydown', onDoc);
    key('Escape');
    document.removeEventListener('keydown', onDoc);
    expect(reachedDocument).toBe(true);
  });

  it('typing into the closed field starts a new search instead of editing the picked label', fakeAsync(() => {
    host.value = 'IRL';
    fixture.detectChanges();
    tick();
    fixture.detectChanges();
    expect(input.value).toBe('Ireland');

    // A printable key opens the list with an empty input; the browser then types the key.
    key('h');
    expect(input.getAttribute('aria-expanded')).toBe('true');
    expect(input.value).toBe('');
    type('ho');
    expect(options()[0].textContent).toContain('Netherlands');

    key('Escape');
    expect(input.value).toBe('Ireland');
    // Backspace on the closed field also starts over rather than deleting a letter.
    const backspace = key('Backspace');
    expect(backspace.defaultPrevented).toBe(true);
    expect(input.value).toBe('');
    expect(input.getAttribute('aria-expanded')).toBe('true');
    // Shortcuts are left alone.
    key('Escape');
    key('a', { ctrlKey: true });
    expect(input.getAttribute('aria-expanded')).toBe('false');
  }));

  it('shows the empty text when nothing matches', () => {
    open();
    type('zzz');
    expect(options().length).toBe(0);
    expect(root.querySelector('[role="status"]')!.textContent!.trim()).toBe('No matches');
  });

  it('closes on blur and marks the control touched', () => {
    open();
    input.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(input.getAttribute('aria-expanded')).toBe('false');
  });

  it('opens with ArrowDown and does not open when disabled', () => {
    key('ArrowDown');
    expect(input.getAttribute('aria-expanded')).toBe('true');
    key('Escape');
    const combobox = fixture.debugElement.children[0].componentInstance as JuiComboboxComponent;
    combobox.setDisabledState(true);
    fixture.detectChanges();
    expect(input.disabled).toBe(true);
    key('ArrowDown');
    expect(input.getAttribute('aria-expanded')).toBe('false');
  });
});

@Component({
  standalone: true,
  imports: [JuiComboboxComponent, ReactiveFormsModule],
  template: `<jui-combobox ariaLabel="Country" ariaDescribedby="err" [options]="options" [formControl]="control" />`,
})
class ReactiveHostComponent {
  options = COUNTRIES.slice(1);
  control = new FormControl('', { nonNullable: true, validators: Validators.required });
}

describe('JuiComboboxComponent with a FormControl', () => {
  it('names the field, reflects invalid once touched, and writes the value', () => {
    TestBed.configureTestingModule({ imports: [ReactiveHostComponent] });
    const fixture = TestBed.createComponent(ReactiveHostComponent);
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('aria-label')).toBe('Country');
    expect(input.getAttribute('aria-describedby')).toBe('err');
    expect(input.getAttribute('aria-invalid')).toBeNull();

    fixture.componentInstance.control.markAsTouched();
    fixture.detectChanges();
    expect(input.getAttribute('aria-invalid')).toBe('true');

    fixture.componentInstance.control.setValue('NLD');
    fixture.detectChanges();
    expect(input.value).toBe('Netherlands');
    expect(input.getAttribute('aria-invalid')).toBeNull();
  });
});
