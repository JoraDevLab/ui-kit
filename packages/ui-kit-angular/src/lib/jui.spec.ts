// jui.js toasts and theme buttons; dialogs and popovers: packages/ui-kit-core/e2e/jui-js.spec.ts.
import { createToast, setTheme, syncThemeControls } from '@joradev/ui-kit-core/jui.js';

/** The parts of the theme-controls markup that setTheme() and syncThemeControls() touch. */
const THEME_CONTROLS = `
<div class="jui-theme-controls">
  <button type="button" class="jui-theme-controls__btn" aria-pressed="false" data-jui-theme="mode" value="light">Light</button>
  <button type="button" class="jui-theme-controls__btn" aria-pressed="false" data-jui-theme="mode" value="dark">Dark</button>
  <button type="button" class="jui-theme-controls__swatch jui-theme-controls__swatch--active" aria-pressed="true" data-jui-theme="palette" value="forest"></button>
  <button type="button" class="jui-theme-controls__swatch" aria-pressed="false" data-jui-theme="palette" value="ember"></button>
  <button type="button" class="jui-theme-controls__btn" aria-pressed="true" data-jui-theme="variant" value="standard">Standard</button>
  <button type="button" class="jui-theme-controls__btn" aria-pressed="false" data-jui-theme="variant" value="accented">Accented</button>
  <button type="button" class="jui-theme-controls__btn" aria-pressed="false" data-jui-theme="contrast" value="high">High</button>
  <div class="jui-theme-controls__state" data-jui-theme-label="high-contrast"></div>
</div>`;

describe('jui.js', () => {
  describe('createToast()', () => {
    it('puts text in as text, never as markup', () => {
      const payload = '<img src=x onerror=alert(1)>';
      const toast = createToast({ title: payload });
      expect(toast.querySelector('img')).toBeNull();
      expect(toast.querySelector('.jui-toast__title')!.textContent).toBe(payload);
    });
  });

  describe('setTheme() and theme-controls markup', () => {
    const html = document.documentElement;
    const AXES = ['mode', 'palette', 'variant', 'contrast'];
    let saved: [string, string | null][];
    let host: HTMLElement;

    beforeEach(() => {
      saved = AXES.map((a) => [`data-${a}`, html.getAttribute(`data-${a}`)]);
      html.setAttribute('data-palette', 'forest');
      html.setAttribute('data-variant', 'standard');
      html.removeAttribute('data-contrast');
      host = document.createElement('div');
      host.innerHTML = THEME_CONTROLS;
      document.body.append(host);
    });
    afterEach(() => {
      host.remove();
      for (const [a, v] of saved) {
        if (v === null) html.removeAttribute(a);
        else html.setAttribute(a, v);
      }
      for (const k of AXES) localStorage.removeItem(`jui-test-${k}`);
    });

    const pressed = (axis: string) =>
      Array.from(host.querySelectorAll(`[data-jui-theme="${axis}"][aria-pressed="true"]`)).map((b) =>
        b.getAttribute('value'),
      );

    it('writes the attribute and the prefixed storage key, and syncs the buttons', () => {
      setTheme('palette', 'ember', { storagePrefix: 'jui-test-' });
      expect(html.getAttribute('data-palette')).toBe('ember');
      expect(localStorage.getItem('jui-test-palette')).toBe('ember');
      expect(pressed('palette')).toEqual(['ember']);
      expect(host.querySelector('[value="ember"]')!.classList).toContain('jui-theme-controls__swatch--active');
      expect(host.querySelector('[value="forest"]')!.classList).not.toContain('jui-theme-controls__swatch--active');
    });

    it('contrast normal removes the attribute; the read-out follows', () => {
      html.setAttribute('data-mode', 'light');
      setTheme('contrast', 'high', { storagePrefix: 'jui-test-' });
      expect(html.getAttribute('data-contrast')).toBe('high');
      expect(host.querySelector('[data-jui-theme-label]')!.textContent).toBe(
        'light / forest / standard / high-contrast',
      );
      setTheme('contrast', 'normal', { storagePrefix: 'jui-test-' });
      expect(html.hasAttribute('data-contrast')).toBeFalse();
      expect(localStorage.getItem('jui-test-contrast')).toBe('normal');
      expect(pressed('contrast')).toEqual([]);
    });

    it('fires jui:themechange', () => {
      const seen: unknown[] = [];
      const listener = (e: CustomEvent) => seen.push(e.detail);
      document.addEventListener('jui:themechange', listener);
      setTheme('variant', 'accented', { storagePrefix: 'jui-test-' });
      document.removeEventListener('jui:themechange', listener);
      expect(seen).toEqual([{ axis: 'variant', value: 'accented' }]);
    });

    it('ignores unknown axes', () => {
      setTheme('font' as never, 'x');
      expect(html.hasAttribute('data-font')).toBeFalse();
    });

    it('without data-mode the pressed mode button follows the system preference', () => {
      html.removeAttribute('data-mode');
      syncThemeControls(host);
      const system = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      expect(pressed('mode')).toEqual([system]);
    });
  });
});
