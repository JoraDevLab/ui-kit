import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { JuiTagFilterComponent } from './tag-filter.component';

@Component({
  standalone: true,
  imports: [JuiTagFilterComponent],
  template: `<jui-tag-filter [tags]="tags" [selected]="selected" (selectionChange)="selected = $event" />`,
})
class HostComponent {
  tags = ['draft', 'final'];
  selected: string[] = [];
}

describe('JuiTagFilterComponent (desktop panel)', () => {
  let fixture: ComponentFixture<HostComponent>;
  let el: HTMLElement;
  let trigger: HTMLButtonElement;
  let filter: JuiTagFilterComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
    filter = fixture.debugElement.children[0].componentInstance as JuiTagFilterComponent;
    // The Karma window may be narrow; the test is about the desktop dropdown.
    filter.isMobile.set(false);
    trigger = el.querySelector('.jui-tag-filter__trigger') as HTMLButtonElement;
    trigger.click();
    fixture.detectChanges();
  });

  it('reflects the open state in aria-expanded', () => {
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    trigger.click();
    fixture.detectChanges();
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });

  it('names the search field and each tag checkbox', () => {
    expect(el.querySelector('.jui-tag-filter__search input')?.getAttribute('aria-label')).toBe('Search tags');
    const boxes = Array.from(el.querySelectorAll('.jui-tag-filter__panel input[type="checkbox"]'));
    expect(boxes.map((b) => b.getAttribute('aria-label'))).toEqual(['draft', 'final']);
  });

  it('closes on Escape from inside the panel and returns focus to the trigger', () => {
    const search = el.querySelector('.jui-tag-filter__search input') as HTMLInputElement;
    search.focus();
    search.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();

    expect(el.querySelector('.jui-tag-filter__panel')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('keeps the Escape that closes the panel from reaching document (an enclosing jui-modal)', () => {
    const onDocument = jasmine.createSpy('documentEscape');
    document.addEventListener('keydown', onDocument);
    try {
      const search = el.querySelector('.jui-tag-filter__search input') as HTMLInputElement;
      search.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      fixture.detectChanges();
      expect(onDocument).not.toHaveBeenCalled();

      // Panel already closed: Escape goes on to the modal as usual.
      trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      expect(onDocument).toHaveBeenCalledTimes(1);
    } finally {
      document.removeEventListener('keydown', onDocument);
    }
  });
});
