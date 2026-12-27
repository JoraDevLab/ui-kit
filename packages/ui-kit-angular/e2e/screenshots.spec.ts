import { expect, test } from '@playwright/test';
import { osFontUsage } from './os-fonts';
import { PADDING, paintedBox, RENDERS_ON_LINUX, settle } from './shot';
import { screenshotStories } from './stories-index';

// Every story in one theme (light, forest, text scale M), all toolbar globals pinned.
const GLOBALS = [
  'theme:light',
  'palette:forest',
  'variant:standard',
  'textScale:m',
  'contrast:normal',
  'iconSet:emoji',
].join(';');

for (const story of screenshotStories) {
  test(`shot: ${story.title} / ${story.name}`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${story.id}&viewMode=story&globals=${GLOBALS}`);
    await page.locator('body.sb-show-main, body.sb-show-errordisplay').waitFor();
    if (await page.locator('body.sb-show-errordisplay').count()) {
      throw new Error(`story failed to render: ${(await page.locator('#error-message').innerText()).trim()}`);
    }
    await page.waitForLoadState('networkidle');

    // Guard against silently shooting the wrong theme: the decorator mirrors the globals onto <html>.
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-mode', 'light');
    await expect(html).toHaveAttribute('data-palette', 'forest');
    await expect(html).toHaveAttribute('data-text-scale', 'm');

    await settle(page);

    // Linux only: lin/ is shared by Docker and a local browser; win/ and mac/ use their own fonts.
    if (RENDERS_ON_LINUX) {
      expect(await osFontUsage(page), 'glyphs missing from the webfonts, see .storybook/fonts.css').toEqual([]);
    }

    const box = await paintedBox(page, PADDING);

    // A blank baseline would only "pass" forever. Skip loudly instead, so the report lists the
    // story as something to look at (usually the story itself is broken, e.g. a zero-height box).
    test.skip(!box, 'story paints nothing visible, nothing to compare');

    await expect(page).toHaveScreenshot(`${story.id}.png`, { fullPage: true, clip: box! });
  });
}
