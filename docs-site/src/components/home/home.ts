/** Home page behaviour; without JS the page stays static and readable. */
import * as jui from '@joradev/ui-kit-core/jui.js';
import { applyTheme, initFx } from './fx.js';

type Axis = 'mode' | 'palette' | 'variant' | 'contrast';
interface DocsTheme {
  get(): Record<Axis, string> & { modeSetting: string };
  set(key: Axis, value: string): void;
}

const theme = (window as unknown as { juiDocsTheme?: DocsTheme }).juiDocsTheme;
document.documentElement.setAttribute('data-home-js', '');

const live = document.createElement('div');
live.className = 'sr-only';
live.setAttribute('aria-live', 'polite');
document.body.append(live);
const announce = (message: string) => {
  live.textContent = '';
  setTimeout(() => (live.textContent = message), 30);
};

if (theme) {
  // Kit theme buttons: route them through juiDocsTheme instead of jui.js's own storage
  // keys. Registered before initFx, so this capture listener runs first.
  window.addEventListener(
    'click',
    (event) => {
      const button = event.target instanceof Element ? event.target.closest('button[data-jui-theme]') : null;
      if (!button) return;
      event.stopImmediatePropagation();
      const axis = button.getAttribute('data-jui-theme') as Axis;
      let value = button.getAttribute('value') ?? '';
      // The contrast button is a toggle.
      if (axis === 'contrast' && button.getAttribute('aria-pressed') === 'true') value = 'normal';
      applyTheme({ [axis]: value });
    },
    true,
  );

  initFx({ jui: { setTheme: (axis: Axis, value: string) => theme.set(axis, value), currentTheme: jui.currentTheme } });

  const render = () => {
    const s = theme.get();
    jui.syncThemeControls();
    const list = (['mode', 'palette', 'variant', 'contrast'] as const).map((axis) => `data-${axis}="${s[axis]}"`);
    const attrs = list.join(' ');
    // One span per attribute (see HomeThemes.astro): line breaks fall between attributes.
    document.querySelectorAll('[data-attr-line]').forEach((el) => {
      const parts: (string | Node)[] = ['<html'];
      list.forEach((attr) => {
        const span = document.createElement('span');
        span.textContent = attr;
        parts.push(' ', span);
      });
      parts.push('>');
      el.replaceChildren(...parts);
    });
    document.querySelectorAll('[data-copy-attrs]').forEach((el) => el.setAttribute('data-copy', attrs));
  };
  document.addEventListener('jui-docs-theme-change', (event) => {
    render();
    const { key, value } = (event as CustomEvent<{ key: Axis; value: string }>).detail ?? {};
    if (key) announce(`Theme ${key}: ${value}`);
  });
  render();
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

const copyTimers = new WeakMap<Element, number>();
document.addEventListener('click', async (event) => {
  const button = event.target instanceof Element ? event.target.closest('.home [data-copy]') : null;
  if (!button) return;
  const text = button.getAttribute('data-copy') ?? '';
  const ok = await copyText(text);
  const label = (button.querySelector('[data-copy-label]') ?? button) as HTMLElement;
  label.dataset.idle ??= label.textContent ?? '';
  label.textContent = ok ? 'Copied' : 'Copy failed';
  button.setAttribute('data-copied', String(ok));
  announce(ok ? `Copied: ${text}` : 'Copy failed. Select the text and copy it by hand.');
  clearTimeout(copyTimers.get(button));
  copyTimers.set(
    button,
    window.setTimeout(() => {
      label.textContent = label.dataset.idle ?? '';
      button.removeAttribute('data-copied');
    }, 1800),
  );
});
