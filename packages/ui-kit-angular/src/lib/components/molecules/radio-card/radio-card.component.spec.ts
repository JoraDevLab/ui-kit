import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, signal } from '@angular/core';
import { JuiRadioCardComponent } from './radio-card.component';
import { JuiRadioCardGroupComponent } from '../radio-card-group/radio-card-group.component';

@Component({
  standalone: true,
  imports: [JuiRadioCardComponent, JuiRadioCardGroupComponent],
  template: `
    <jui-radio-card-group [columns]="1">
      <jui-radio-card value="quick" [title]="'Quick'" [selected]="mode() === 'quick'" (selectedChange)="pick($event)" />
      <jui-radio-card
        value="custom"
        [title]="'Custom'"
        [selected]="mode() === 'custom'"
        (selectedChange)="pick($event)"
      />
    </jui-radio-card-group>
  `,
})
class HostComponent {
  readonly mode = signal('quick');
  accept = true;
  emitted: string[] = [];
  pick(v: string): void {
    this.emitted.push(v);
    if (this.accept) this.mode.set(v);
  }
}

describe('JuiRadioCardComponent', () => {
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

  it('renders native radios with the group name inside transparent hosts', () => {
    const card = (fixture.nativeElement as HTMLElement).querySelector('jui-radio-card')!;
    expect(inputs.map((i) => i.type)).toEqual(['radio', 'radio']);
    expect(inputs[0].name).toMatch(/^jui-radio-card-group-\d+$/);
    expect(inputs[1].name).toBe(inputs[0].name);
    expect(card.hasAttribute('role')).toBe(false);
    expect(inputs.map((i) => i.checked)).toEqual([true, false]);
  });

  it('emits (selectedChange) once on a click anywhere on the card', () => {
    ((fixture.nativeElement as HTMLElement).querySelectorAll('.jui-radio-card__title')[1] as HTMLElement).click();
    fixture.detectChanges();
    expect(host.emitted).toEqual(['custom']);
    expect(inputs.map((i) => i.checked)).toEqual([false, true]);
  });

  it('keeps the previous card selected when the parent does not take the change', () => {
    host.accept = false;
    inputs[1].click();
    fixture.detectChanges();
    expect(host.emitted).toEqual(['custom']);
    expect(inputs.map((i) => i.checked)).toEqual([true, false]);
  });
});
