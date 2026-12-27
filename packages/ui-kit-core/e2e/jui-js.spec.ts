import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';
import { test, expect, type Page } from '@playwright/test';

// jui.js on the plain-markup fixtures in e2e/fixtures/, served from a routed fake origin.

const PKG = fileURLToPath(new URL('..', import.meta.url));
const STYLES = resolve(PKG, 'styles');
const css = (entry: string) => sass.compile(resolve(STYLES, entry), { loadPaths: [STYLES] }).css;
// base.css as a template would load it (border-box sizing).
const CSS = css('_index.scss') + css('_base.scss') + css('_components.scss');
const JS = readFileSync(resolve(PKG, 'js/jui.js'), 'utf8');
const fixture = (name: string) => readFileSync(resolve(PKG, `e2e/fixtures/${name}.html`), 'utf8');
const ORIGIN = 'http://jui.test/';

async function open(page: Page, body: string, init?: () => void) {
  await page.route(`${ORIGIN}**`, (route) => {
    const url = route.request().url();
    if (url.startsWith(`${ORIGIN}jui.js`)) {
      return route.fulfill({ contentType: 'text/javascript', body: JS });
    }
    return route.fulfill({
      contentType: 'text/html',
      body: `<!doctype html><html data-mode="light"><head><meta charset="utf-8"><style>${CSS}</style>
        <script type="module" src="/jui.js"></script></head><body>${body}</body></html>`,
    });
  });
  if (init) await page.addInitScript(init);
  await page.goto(ORIGIN);
  await page.waitForFunction(() => (globalThis as Record<symbol, unknown>)[Symbol.for('jui.installed')] === true);
}

const isOpen = (page: Page, id: string) =>
  page.evaluate((i) => (document.getElementById(i) as HTMLDialogElement).open, id);

test.describe('modal', () => {
  const page$ = (page: Page) =>
    open(
      page,
      `<button type="button" id="opener" data-jui-open="rename-dialog">Rename</button>${fixture('modal/default')}`,
    );

  test('opens from data-jui-open, centred, Esc closes and focus returns to the trigger', async ({ page }) => {
    await page$(page);
    await page.click('#opener');
    expect(await isOpen(page, 'rename-dialog')).toBe(true);

    const box = (await page.locator('#rename-dialog').boundingBox())!;
    const vp = page.viewportSize()!;
    expect(Math.abs(box.x + box.width / 2 - vp.width / 2)).toBeLessThan(2);
    expect(Math.abs(box.y + box.height / 2 - vp.height / 2)).toBeLessThan(2);
    expect(box.width).toBe(400); // .jui-modal--md

    await page.keyboard.press('Escape');
    expect(await isOpen(page, 'rename-dialog')).toBe(false);
    expect(await page.evaluate(() => document.activeElement?.id)).toBe('opener');
  });

  test('close button and backdrop close it; a click inside does not', async ({ page }) => {
    await page$(page);
    await page.click('#opener');
    await page.click('.jui-modal__body');
    expect(await isOpen(page, 'rename-dialog')).toBe(true);
    await page.click('.jui-modal__close');
    expect(await isOpen(page, 'rename-dialog')).toBe(false);

    await page.click('#opener');
    await page.mouse.click(5, 5);
    expect(await isOpen(page, 'rename-dialog')).toBe(false);
  });

  test('keeps a side gutter on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 700 });
    await page$(page);
    await page.click('#opener');
    const box = (await page.locator('#rename-dialog').boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(15);
    expect(box.x + box.width).toBeLessThanOrEqual(345);
  });

  test('a data-jui-close button passes its value as returnValue', async ({ page }) => {
    await open(
      page,
      `<button type="button" id="opener" data-jui-open="members-dialog">Members</button>${fixture('modal/with-footer')}`,
    );
    await page.click('#opener');
    await page.getByRole('button', { name: 'Apply' }).click();
    expect(
      await page.evaluate(() => (document.getElementById('members-dialog') as HTMLDialogElement).returnValue),
    ).toBe('apply');
  });

  test('confirmation: form method="dialog" closes natively with the button value', async ({ page }) => {
    await open(
      page,
      `<button type="button" id="opener" data-jui-open="leave-dialog">Leave</button>${fixture('confirmation-modal/default')}`,
    );
    await page.click('#opener');
    await page.locator('#leave-dialog').getByRole('button', { name: 'Leave' }).click();
    expect(await isOpen(page, 'leave-dialog')).toBe(false);
    expect(await page.evaluate(() => (document.getElementById('leave-dialog') as HTMLDialogElement).returnValue)).toBe(
      'confirm',
    );
  });
});

test.describe('toast', () => {
  const show = (page: Page, duration = 0) =>
    page.evaluate(async (d) => {
      const jui = await import('/jui.js' as string);
      jui.showToast({ type: 'success', title: 'Saved', duration: d });
    }, duration);

  test('over an open modal dialog: drawn on top, announced, back in <body> after close', async ({ page }) => {
    await open(
      page,
      `<button type="button" id="opener" data-jui-open="rename-dialog">Rename</button>${fixture('modal/default')}`,
    );
    await page.click('#opener');
    await show(page);
    const toast = page.locator('.jui-toast');
    await expect(toast).toBeVisible();
    expect(await page.locator('.jui-toast-stack').getAttribute('popover')).toBe('manual');

    // Inside the dialog, so not inert: clickable and announced.
    await page.addStyleTag({ content: '.jui-toast-stack { pointer-events: auto }' });
    const box = (await toast.boundingBox())!;
    const hit = await page.evaluate(
      ([x, y]) => document.elementFromPoint(x, y)?.closest('.jui-toast') !== null,
      [box.x + box.width / 2, box.y + box.height / 2],
    );
    expect(hit).toBe(true);
    await expect(page.getByRole('status')).toContainText('Saved');

    await page.keyboard.press('Escape');
    // `close` is queued after the key press.
    await page.waitForFunction(() => document.querySelector('.jui-toast-stack')!.parentElement === document.body);
    await expect(toast).toBeVisible();
    expect(await page.locator('.jui-toast-stack').evaluate((el) => el.matches(':popover-open'))).toBe(true);
  });

  test('goes away after its duration; the empty stack closes', async ({ page }) => {
    await open(page, '');
    await show(page, 200);
    await expect(page.locator('.jui-toast')).toHaveCount(1);
    await expect(page.locator('.jui-toast')).toHaveCount(0);
    expect(await page.evaluate(() => document.querySelector('.jui-toast-stack')!.matches(':popover-open'))).toBe(false);
  });

  test('without the Popover API: a fixed box, still above an open dialog (it lives inside it)', async ({ page }) => {
    await open(
      page,
      `<button type="button" id="opener" data-jui-open="rename-dialog">Rename</button>${fixture('modal/default')}`,
      () => {
        delete (HTMLElement.prototype as Partial<HTMLElement>).showPopover;
      },
    );
    await page.click('#opener');
    await show(page);
    const toast = page.locator('.jui-toast');
    await expect(toast).toBeVisible();
    expect(await page.locator('.jui-toast-stack').getAttribute('popover')).toBeNull();
    await page.addStyleTag({ content: '.jui-toast-stack { pointer-events: auto }' });
    const box = (await toast.boundingBox())!;
    expect(
      await page.evaluate(
        ([x, y]) => document.elementFromPoint(x, y)?.closest('.jui-toast') !== null,
        [box.x + box.width / 2, box.y + box.height / 2],
      ),
    ).toBe(true);
  });
});

test.describe('theme-controls', () => {
  const bar = () =>
    fixture('theme-controls/default').replace(
      '<div class="jui-theme-controls">',
      '<div class="jui-theme-controls" data-jui-storage-prefix="app-">',
    );

  test('syncs to <html> on load, writes attributes and prefixed keys on click', async ({ page }) => {
    await open(page, bar());
    // <html data-mode="light"> while the fixture says dark: jui.js re-syncs on load.
    await expect(page.getByRole('button', { name: 'Light' })).toHaveAttribute('aria-pressed', 'true');

    await page.getByRole('button', { name: 'Ocean palette' }).click();
    await page.getByRole('button', { name: 'Dark' }).click();
    const state = await page.evaluate(() => ({
      palette: document.documentElement.getAttribute('data-palette'),
      mode: document.documentElement.getAttribute('data-mode'),
      stored: [localStorage.getItem('app-palette'), localStorage.getItem('app-mode')],
      label: document.querySelector('[data-jui-theme-label]')!.textContent,
    }));
    expect(state).toEqual({
      palette: 'ocean',
      mode: 'dark',
      stored: ['ocean', 'dark'],
      label: 'dark / ocean / standard',
    });
    await expect(page.getByRole('button', { name: 'Ocean palette' })).toHaveClass(/jui-theme-controls__swatch--active/);
  });

  test('contrast is a toggle, and a second import adds no second listener', async ({ page }) => {
    await open(page, bar());
    await page.evaluate(() => import('/jui.js?again' as string));
    const high = page.getByRole('button', { name: 'High' });
    await high.click();
    expect(await page.evaluate(() => document.documentElement.getAttribute('data-contrast'))).toBe('high');
    await high.click();
    expect(await page.evaluate(() => document.documentElement.hasAttribute('data-contrast'))).toBe(false);
    expect(await page.evaluate(() => localStorage.getItem('app-contrast'))).toBe('normal');
  });
});

test('setTheme applies the theme without transitions, back on after two frames', async ({ page }) => {
  await open(page, '<button type="button" class="jui-btn jui-btn--secondary">Save</button>');
  const r = await page.evaluate(async () => {
    const { setTheme } = await import('/jui.js' as string);
    const frame = () => new Promise((res) => requestAnimationFrame(res));
    const h = document.documentElement;
    setTheme('mode', 'dark');
    const during = h.hasAttribute('data-jui-theme-switching');
    await frame();
    const transitions = document.getAnimations().length;
    await frame();
    const btn = getComputedStyle(document.querySelector('.jui-btn')!).transitionProperty;
    return { during, transitions, after: h.hasAttribute('data-jui-theme-switching'), btn };
  });
  expect(r).toEqual({
    during: true,
    transitions: 0,
    after: false,
    btn: 'background-color, border-color, color, filter, opacity, transform',
  });
});

test('expandable: <details> opens without JS and rotates the chevron', async ({ page }) => {
  await open(page, fixture('expandable/closed'));
  await page.click('summary');
  expect(await page.evaluate(() => document.querySelector('details')!.open)).toBe(true);
  await expect(page.locator('.jui-expandable__chevron')).toHaveCSS('transform', /matrix\(0, 1, -1, 0/);
});
