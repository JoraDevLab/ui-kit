import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JuiExpandableComponent } from './expandable.component';

describe('JuiExpandableComponent', () => {
  let fixture: ComponentFixture<JuiExpandableComponent>;

  const host = () => fixture.nativeElement as HTMLElement;
  const trigger = () => fixture.nativeElement.querySelector('.jui-expandable__trigger') as HTMLButtonElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(JuiExpandableComponent);
  });

  it('is closed by default', () => {
    fixture.detectChanges();
    expect(host().classList).not.toContain('jui-expandable--open');
  });

  it('defaultOpen=true renders open on the very first change detection (no closed flash)', () => {
    fixture.componentRef.setInput('defaultOpen', true);
    fixture.detectChanges();
    expect(host().classList).toContain('jui-expandable--open');
    expect(trigger().getAttribute('aria-expanded')).toBe('true');
  });

  it('the user toggle overrides defaultOpen', () => {
    fixture.componentRef.setInput('defaultOpen', true);
    fixture.detectChanges();
    trigger().click();
    fixture.detectChanges();
    expect(host().classList).not.toContain('jui-expandable--open');
  });

  it('names its region after the trigger, so several sections stay distinguishable', () => {
    fixture.detectChanges();
    const region = host().querySelector('[role="region"]') as HTMLElement;
    expect(trigger().id).toBeTruthy();
    expect(region.getAttribute('aria-labelledby')).toBe(trigger().id);
    expect(trigger().getAttribute('aria-controls')).toBe(region.id);
  });
});
