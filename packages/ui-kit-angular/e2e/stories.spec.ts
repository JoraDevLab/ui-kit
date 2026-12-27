import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { EXPECT_EMPTY, stories } from './stories-index';

// Themes axe runs in, with every toolbar global pinned (as in screenshots.spec.ts). The smoke
// checks run in the first theme only; axe runs in every theme.
const THEMES = {
  'light-violet': { theme: 'light', palette: 'violet' },
  'dark-forest': { theme: 'dark', palette: 'forest' },
} as const;
type ThemeName = keyof typeof THEMES;

const PINNED_GLOBALS = ['variant:standard', 'textScale:m', 'contrast:normal', 'iconSet:emoji'];
const globalsFor = ({ theme, palette }: (typeof THEMES)[ThemeName]) =>
  [`theme:${theme}`, `palette:${palette}`, ...PINNED_GLOBALS].join(';');

const SMOKE_THEME: ThemeName = 'light-violet';

// Known axe violations per theme and story. A new one fails, and so does a listed one that is gone.
const KNOWN_VIOLATIONS: Record<ThemeName, Record<string, string[]>> = {
  'light-violet': {
    // GFM task-list checkboxes, kept as a renderer emits them (the fixture is reference output,
    // not kit markup).
    'ui-kit-prose-prose--kitchen-sink': ['label'],
  },
  'dark-forest': {
    // Same GFM task-list checkboxes as in light-violet (reference fixture, not kit markup).
    'ui-kit-prose-prose--kitchen-sink': ['label'],
  },
};

for (const [themeName, themeGlobals] of Object.entries(THEMES) as [ThemeName, (typeof THEMES)[ThemeName]][]) {
  const globals = globalsFor(themeGlobals);
  const smoke = themeName === SMOKE_THEME;

  for (const story of stories) {
    test(`${themeName}: ${story.title} / ${story.name}`, async ({ page }) => {
      const problems: string[] = [];
      if (smoke) {
        page.on('pageerror', (err) => problems.push(`pageerror: ${err.message}`));
        page.on('console', (msg) => {
          if (msg.type() === 'error') problems.push(`console.error: ${msg.text()}`);
        });
      }

      await page.goto(`/iframe.html?id=${story.id}&viewMode=story&globals=${globals}`);

      // Storybook marks the iframe body once the story either rendered or failed.
      await page.locator('body.sb-show-main, body.sb-show-errordisplay').waitFor();

      if (smoke) {
        const failed = await page.locator('body.sb-show-errordisplay').count();
        if (failed) {
          problems.push(`storybook error: ${(await page.locator('#error-message').innerText()).trim()}`);
        }

        // Smoke: an element rendered (some stories have no text) and no errors were logged.
        if (!EXPECT_EMPTY.includes(story.id)) {
          await expect(page.locator('#storybook-root *:not(storybook-root)').first()).toBeAttached();
        }
        expect(problems, 'story must render without errors').toEqual([]);
      }

      // Let the story settle (play functions, lazy assets). Starting axe while the iframe is still
      // re-rendering is what produces "Axe is already running".
      await page.waitForLoadState('networkidle');

      // Guard against silently checking the wrong theme: the decorator mirrors the globals onto <html>.
      const html = page.locator('html');
      await expect(html).toHaveAttribute('data-mode', themeGlobals.theme);
      await expect(html).toHaveAttribute('data-palette', themeGlobals.palette);

      // A11y: whole page, not just #storybook-root, so CDK overlays (modal, toast) are covered.
      // Only WCAG A/AA rules; best-practice rules such as `region` are noise for an isolated story.
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      const known = KNOWN_VIOLATIONS[themeName][story.id] ?? [];

      expect(
        violations
          .filter((v) => !known.includes(v.id))
          .map((v) => ({
            rule: v.id,
            impact: v.impact,
            help: v.help,
            nodes: v.nodes.map((n) => n.target.join(' ')),
          })),
        'new WCAG A/AA violations',
      ).toEqual([]);

      expect(
        known.filter((rule) => !violations.some((v) => v.id === rule)),
        'listed in KNOWN_VIOLATIONS but no longer reproduces: remove the entry',
      ).toEqual([]);
    });
  }
}
