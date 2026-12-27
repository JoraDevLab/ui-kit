import { TestBed } from '@angular/core/testing';
import { PLATFORM_ID } from '@angular/core';
import { JuiThemeService } from './theme.service';

describe('JuiThemeService', () => {
  const html = document.documentElement;
  const system = () => (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

  beforeEach(() => {
    localStorage.clear();
    html.removeAttribute('data-mode');
  });

  afterEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-mode');
    document.documentElement.removeAttribute('data-palette');
    document.documentElement.removeAttribute('data-variant');
    document.documentElement.removeAttribute('data-contrast');
    document.documentElement.removeAttribute('data-jui-theme-switching');
  });

  it('turns transitions off for two frames around a change, not for an unchanged value', () => {
    const frames: FrameRequestCallback[] = [];
    spyOn(window, 'requestAnimationFrame').and.callFake((cb) => frames.push(cb));
    const nextFrame = () => frames.splice(0).forEach((cb) => cb(performance.now()));
    const switching = () => html.hasAttribute('data-jui-theme-switching');

    const theme = TestBed.inject(JuiThemeService);
    nextFrame();
    nextFrame();
    expect(switching()).toBeFalse();

    theme.setPalette('ocean');
    expect(html.getAttribute('data-palette')).toBe('ocean');
    expect(switching()).toBeTrue();
    nextFrame();
    expect(switching()).toBeTrue();
    nextFrame();
    expect(switching()).toBeFalse();

    theme.setPalette('ocean');
    expect(switching()).toBeFalse();
  });

  it('falls back to defaults when localStorage is empty; mode follows the system, unwritten', () => {
    const theme = TestBed.inject(JuiThemeService);
    expect(theme.mode()).toBe(system());
    expect(html.hasAttribute('data-mode')).toBeFalse();
    expect(theme.palette()).toBe('forest');
    expect(theme.variant()).toBe('standard');
    expect(theme.contrast()).toBe('normal');
  });

  it('ignores garbage persisted values and falls back to defaults', () => {
    localStorage.setItem('jui-mode', 'purple');
    localStorage.setItem('jui-palette', 'nope');
    localStorage.setItem('jui-variant', 'extra');
    localStorage.setItem('jui-contrast', 'medium');

    const theme = TestBed.inject(JuiThemeService);
    expect(theme.mode()).toBe(system());
    expect(theme.palette()).toBe('forest');
    expect(theme.variant()).toBe('standard');
    expect(theme.contrast()).toBe('normal');
  });

  it('without a saved mode, adopts data-mode set before Angular (theme snippet)', () => {
    html.setAttribute('data-mode', 'light');
    const theme = TestBed.inject(JuiThemeService);
    expect(theme.mode()).toBe('light');
    expect(html.getAttribute('data-mode')).toBe('light');
  });

  it('a saved mode wins over data-mode on <html>', () => {
    localStorage.setItem('jui-mode', 'dark');
    html.setAttribute('data-mode', 'light');
    const theme = TestBed.inject(JuiThemeService);
    expect(theme.mode()).toBe('dark');
    expect(html.getAttribute('data-mode')).toBe('dark');
  });

  it('setMode() after following the system writes data-mode', () => {
    const theme = TestBed.inject(JuiThemeService);
    theme.setMode('light');
    expect(html.getAttribute('data-mode')).toBe('light');
    expect(localStorage.getItem('jui-mode')).toBe('light');
  });

  it('restores valid persisted values', () => {
    localStorage.setItem('jui-mode', 'light');
    localStorage.setItem('jui-palette', 'ocean');
    localStorage.setItem('jui-variant', 'accented');
    localStorage.setItem('jui-contrast', 'high');

    const theme = TestBed.inject(JuiThemeService);
    expect(theme.mode()).toBe('light');
    expect(theme.palette()).toBe('ocean');
    expect(theme.variant()).toBe('accented');
    expect(theme.contrast()).toBe('high');
  });

  it('removes data-contrast from <html> when switching back to normal', () => {
    const theme = TestBed.inject(JuiThemeService);

    theme.setContrast('high');
    expect(document.documentElement.getAttribute('data-contrast')).toBe('high');

    theme.setContrast('normal');
    expect(document.documentElement.getAttribute('data-contrast')).toBeNull();
  });

  it('never touches localStorage or the document under SSR (non-browser platform)', () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    });

    const setItemSpy = spyOn(localStorage, 'setItem');
    const getItemSpy = spyOn(localStorage, 'getItem');
    const setAttrSpy = spyOn(document.documentElement, 'setAttribute');

    const theme = TestBed.inject(JuiThemeService);
    theme.setMode('light');
    theme.setPalette('ocean');

    expect(getItemSpy).not.toHaveBeenCalled();
    expect(setItemSpy).not.toHaveBeenCalled();
    expect(setAttrSpy).not.toHaveBeenCalled();
  });
});
