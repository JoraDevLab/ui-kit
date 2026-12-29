import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { JuiModalComponent } from './modal.component';

describe('JuiModalComponent focus restore', () => {
  function openOn(platform: 'browser' | 'server'): jasmine.Spy {
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: platform }] });
    // The class only: the CDK focus trap in the template reads the document by itself.
    TestBed.overrideComponent(JuiModalComponent, { set: { template: '', imports: [] } });
    const activeElement = spyOnProperty(document, 'activeElement').and.callThrough();
    const fixture = TestBed.createComponent(JuiModalComponent);
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();
    return activeElement;
  }

  it('remembers the focused element when it opens in a browser', () => {
    expect(openOn('browser')).toHaveBeenCalled();
  });

  it('does not read the document on the server', () => {
    expect(openOn('server')).not.toHaveBeenCalled();
  });
});
