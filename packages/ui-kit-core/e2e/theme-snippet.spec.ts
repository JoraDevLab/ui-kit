import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { test, expect, type Page } from '@playwright/test';

// snippets/theme-init.js, on a routed fake origin (localStorage needs an origin).

const SNIPPET = readFileSync(fileURLToPath(new URL('../snippets/theme-init.js', import.meta.url)), 'utf8');
const ORIGIN = 'http://snippet.test/';

async function run(
  page: Page,
  opts: { attrs?: string; storage?: Record<string, string>; colorScheme?: 'light' | 'dark' } = {},
) {
  await page.route(ORIGIN, (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: `<!doctype html><html><head><script ${opts.attrs ?? ''}>${SNIPPET}</script></head><body></body></html>`,
    }),
  );
  if (opts.colorScheme) await page.emulateMedia({ colorScheme: opts.colorScheme });
  if (opts.storage) {
    await page.addInitScript((s) => {
      for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v);
    }, opts.storage);
  }
  await page.goto(ORIGIN);
  return page.evaluate(() => {
    const h = document.documentElement;
    const out: Record<string, string | null> = {};
    for (const a of ['data-mode', 'data-palette', 'data-variant', 'data-text-scale', 'data-contrast']) {
      out[a] = h.getAttribute(a);
    }
    return out;
  });
}

test('no attributes, empty storage: kit defaults, mode left to the system', async ({ page }) => {
  expect(await run(page, { colorScheme: 'light' })).toEqual({
    'data-mode': null,
    'data-palette': 'forest',
    'data-variant': 'standard',
    'data-text-scale': 'm',
    'data-contrast': null,
  });
});

test('default prefix jui- restores every axis', async ({ page }) => {
  const attrs = await run(page, {
    storage: {
      'jui-mode': 'light',
      'jui-palette': 'ocean',
      'jui-variant': 'accented',
      'jui-text-scale': 'xl',
      'jui-contrast': 'high',
    },
  });
  expect(attrs).toEqual({
    'data-mode': 'light',
    'data-palette': 'ocean',
    'data-variant': 'accented',
    'data-text-scale': 'xl',
    'data-contrast': 'high',
  });
});

test('custom prefix and default mode come from the script attributes', async ({ page }) => {
  const attrs = await run(page, {
    attrs: 'data-jui-storage-prefix="acme-" data-jui-default-mode="dark"',
    storage: { 'jui-mode': 'light', 'acme-palette': 'ember' },
  });
  expect(attrs['data-mode']).toBe('dark'); // jui-mode belongs to another prefix
  expect(attrs['data-palette']).toBe('ember');
});

test('a saved mode beats the default mode', async ({ page }) => {
  const attrs = await run(page, {
    attrs: 'data-jui-default-mode="dark"',
    storage: { 'jui-mode': 'light' },
  });
  expect(attrs['data-mode']).toBe('light');
});

test('default palette and variant come from the script attributes', async ({ page }) => {
  const attrs = await run(page, { attrs: 'data-jui-default-palette="ocean" data-jui-default-variant="accented"' });
  expect(attrs['data-palette']).toBe('ocean');
  expect(attrs['data-variant']).toBe('accented');
});

test('a saved palette and variant beat the defaults', async ({ page }) => {
  const attrs = await run(page, {
    attrs: 'data-jui-default-palette="ocean" data-jui-default-variant="accented"',
    storage: { 'jui-palette': 'ember', 'jui-variant': 'standard' },
  });
  expect(attrs['data-palette']).toBe('ember');
  expect(attrs['data-variant']).toBe('standard');
});

test('an invalid stored palette falls back to the default palette', async ({ page }) => {
  const attrs = await run(page, {
    attrs: 'data-jui-default-palette="ocean"',
    storage: { 'jui-palette': 'nope' },
  });
  expect(attrs['data-palette']).toBe('ocean');
});

test('invalid stored values and invalid defaults fall back to the kit defaults', async ({ page }) => {
  const attrs = await run(page, {
    attrs: 'data-jui-default-mode="purple" data-jui-default-palette="pink" data-jui-default-variant="loud"',
    storage: { 'jui-mode': 'sepia', 'jui-palette': 'nope', 'jui-text-scale': 'xxl', 'jui-contrast': 'medium' },
  });
  expect(attrs).toEqual({
    'data-mode': null,
    'data-palette': 'forest',
    'data-variant': 'standard',
    'data-text-scale': 'm',
    'data-contrast': null,
  });
});

test('the snippet never contains a closing script tag (it is inlined verbatim)', () => {
  expect(SNIPPET.toLowerCase()).not.toContain('</script');
});
