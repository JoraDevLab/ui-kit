import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, signal } from '@angular/core';
import { JuiRadioComponent } from './radio.component';
import { JuiRadioGroupComponent } from '../radio-group/radio-group.component';

@Component({
  standalone: true,
  imports: [JuiRadioComponent, JuiRadioGroupComponent],
  template: `
    <jui-radio-group>
      @for (v of values; track v) {
        <jui-radio
          [value]="v"
          [label]="v"
          [active]="picked() === v"
          [disabled]="v === 'c'"
          (selected)="onSelected($event)"
        />
      }
    </jui-radio-group>
    <jui-radio value="solo" label="Solo" name="own" />
  `,
})
class HostComponent {
  readonly values = ['a', 'b', 'c'];
  readonly picked = signal('a');
  accept = true;
  emitted: string[] = [];
  onSelected(v: string): void {
    this.emitted.push(v);
    if (this.accept) this.picked.set(v);
  }
}

describe('JuiRadioComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let inputs: HTMLInputElement[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    inputs = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('input'));
  });

  it('renders native radios inside transparent hosts', () => {
    const radio = (fixture.nativeElement as HTMLElement).querySelector('jui-radio')!;
    expect(inputs[0].type).toBe('radio');
    expect(radio.hasAttribute('role')).toBe(false);
    expect(radio.hasAttribute('tabindex')).toBe(false);
    expect(radio.hasAttribute('aria-checked')).toBe(false);
  });

  it('shares the group name; its own name wins outside the group', () => {
    const groupName = inputs[0].name;
    expect(groupName).toMatch(/^jui-radio-group-\d+$/);
    expect(inputs[1].name).toBe(groupName);
    expect(inputs[3].name).toBe('own');
    const group = (fixture.nativeElement as HTMLElement).querySelector('jui-radio-group')!;
    expect(group.getAttribute('role')).toBe('radiogroup');
  });

  it('binds [active] to the native checked state', () => {
    expect(inputs.map((i) => i.checked)).toEqual([true, false, false, false]);
  });

  it('emits (selected) once on a native change and follows the parent state', () => {
    inputs[1].click();
    fixture.detectChanges();
    expect(host.emitted).toEqual(['b']);
    expect(inputs.slice(0, 3).map((i) => i.checked)).toEqual([false, true, false]);
  });

  it('keeps showing [active] when the parent does not take the change', () => {
    host.accept = false;
    inputs[1].click();
    fixture.detectChanges();
    expect(host.emitted).toEqual(['b']);
    expect(inputs.slice(0, 3).map((i) => i.checked)).toEqual([true, false, false]);
  });

  it('leaves radios of other groups alone', () => {
    inputs[3].checked = true;
    host.accept = false;
    inputs[1].click();
    fixture.detectChanges();
    expect(inputs[3].checked).toBe(true);
  });

  it('forwards disabled to the native radio', () => {
    expect(inputs[2].disabled).toBe(true);
    inputs[2].click();
    fixture.detectChanges();
    expect(host.emitted).toEqual([]);
  });
});
