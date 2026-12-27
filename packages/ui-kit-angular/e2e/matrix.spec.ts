import { expect, type Page, test } from '@playwright/test';
import { PADDING, paintedBox, RENDERS_ON_LINUX, settle } from './shot';
import { matrixStories } from './stories-index';

// Theme matrix for the stories tagged `matrix`; auto mode is compared with the explicit baselines.

interface Theme {
  mode: 'light' | 'dark';
  palette: string;
  textScale: string;
  variant?: 'accented';
  contrast?: 'high';
}

const EXPLICIT: Theme[] = [];
for (const mode of ['light', 'dark'] as const)
  for (const palette of ['forest', 'violet'])
    for (const textScale of ['m', 'xl']) EXPLICIT.push({ mode, palette, textScale });
const EDGES: Theme[] = [
  { mode: 'dark', palette: 'forest', textScale: 'm', variant: 'accented' },
  { mode: 'dark', palette: 'forest', textScale: 'm', contrast: 'high' },
];
// Auto mode: the dark shots that matter most, plus auto light.
const AUTO: Theme[] = [
  { mode: 'dark', palette: 'forest', textScale: 'm' },
  { mode: 'light', palette: 'forest', textScale: 'm' },
  ...EDGES,
];

const TOLERANCE = RENDERS_ON_LINUX ? {} : { threshold: 0.05, maxDiffPixelRatio: 0.002 };

const label = (t: Theme) => [t.mode, t.palette, t.textScale, t.variant, t.contrast].filter(Boolean).join('-');
const shotName = (id: string, t: Theme) => ['matrix', `${id}--${label(t)}.png`];

async function shoot(page: Page, id: string, t: Theme, auto: boolean): Promise<void> {
  const globals = [
    `theme:${auto ? 'auto' : t.mode}`,
    `palette:${t.palette}`,
    `variant:${t.variant ?? 'standard'}`,
    `textScale:${t.textScale}`,
    `contrast:${t.contrast ?? 'normal'}`,
    'iconSet:emoji',
  ].join(';');
  await page.emulateMedia({ colorScheme: t.mode });
  await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=${globals}`);
  await page.locator('body.sb-show-main').waitFor();
  await page.waitForLoadState('networkidle');

  const html = page.locator('html');
  if (auto) await expect(html).not.toHaveAttribute('data-mode', /.*/);
  else await expect(html).toHaveAttribute('data-mode', t.mode);
  await expect(html).toHaveAttribute('data-text-scale', t.textScale);

  await settle(page);
  const box = await paintedBox(page, PADDING);
  expect(box, 'story paints something').not.toBeNull();
  await expect(page).toHaveScreenshot(shotName(id, t), { fullPage: true, clip: box!, ...TOLERANCE });
}

for (const story of matrixStories) {
  test.describe(`matrix: ${story.title} / ${story.name}`, () => {
    for (const t of [...EXPLICIT, ...EDGES]) {
      test(label(t), async ({ page }) => {
        await shoot(page, story.id, t, false);
      });
    }
    for (const t of AUTO) {
      test(`auto ${label(t)}`, async ({ page }) => {
        await shoot(page, story.id, t, true);
      });
    }
  });
}
