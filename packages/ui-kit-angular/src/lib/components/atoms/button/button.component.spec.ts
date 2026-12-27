import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { JuiButtonComponent } from './button.component';

@Component({
  standalone: true,
  imports: [JuiButtonComponent],
  template: `
    <form (submit)="submits = submits + 1; $event.preventDefault()">
      <button juiButton id="plain" [disabled]="disabled" (clicked)="clicks = clicks + 1">Save</button>
      <button juiButton id="submit" type="submit">Send</button>
    </form>
    <a juiButton id="link" href="/next" variant="ghost" [disabled]="disabled" (clicked)="linkClicks = linkClicks + 1"
      >Next</a
    >
  `,
})
class HostComponent {
  disabled = false;
  clicks = 0;
  linkClicks = 0;
  submits = 0;
}

describe('JuiButtonComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  const el = (id: string) => fixture.nativeElement.querySelector(`#${id}`) as HTMLElement;
  const key = (target: HTMLElement, k: string) =>
    target.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('renders the .jui-btn contract on the native button', () => {
    const btn = el('plain');
    expect(btn.className).toBe('jui-btn jui-btn--hero');
    expect(btn.getAttribute('type')).toBe('button');
  });

  it('adds no key handlers of its own: Enter and Space do not emit a second click', () => {
    // A native <button> turns trusted Enter/Space into one click itself; synthetic
    // key events do not, so any emission here would come from a handler of ours.
    key(el('plain'), 'Enter');
    key(el('plain'), ' ');
    expect(host.clicks).toBe(0);
    el('plain').click();
    expect(host.clicks).toBe(1);
  });

  it('does not submit the surrounding form by default', () => {
    el('plain').click();
    expect(host.submits).toBe(0);
  });

  it('submits when type="submit" is set', () => {
    el('submit').click();
    expect(host.submits).toBe(1);
  });

  it('uses the native disabled attribute on <button>', () => {
    host.disabled = true;
    fixture.detectChanges();
    expect((el('plain') as HTMLButtonElement).disabled).toBe(true);
    el('plain').click();
    expect(host.clicks).toBe(0);
  });

  describe('on <a>', () => {
    it('has no type and activates on Space', () => {
      expect(el('link').hasAttribute('type')).toBe(false);
      el('link').addEventListener('click', (e) => e.preventDefault());
      key(el('link'), ' ');
      expect(host.linkClicks).toBe(1);
    });

    it('when disabled: aria-disabled, out of the tab order, no href, no navigation', () => {
      host.disabled = true;
      fixture.detectChanges();
      const link = el('link');
      expect(link.getAttribute('aria-disabled')).toBe('true');
      expect(link.getAttribute('tabindex')).toBe('-1');
      expect(link.hasAttribute('href')).toBe(false);

      const click = new MouseEvent('click', { bubbles: true, cancelable: true });
      link.dispatchEvent(click);
      expect(click.defaultPrevented).toBe(true);
      expect(host.linkClicks).toBe(0);
    });

    it('restores href when enabled again', () => {
      host.disabled = true;
      fixture.detectChanges();
      host.disabled = false;
      fixture.detectChanges();
      expect(el('link').getAttribute('href')).toBe('/next');
      expect(el('link').hasAttribute('aria-disabled')).toBe(false);
    });
  });
});
