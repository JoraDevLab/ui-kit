import { expect, test } from '@playwright/test';

// Prose must not reach kit components: a button in the fixture must compute the same styles as
// its copy inside `.jui-not-prose`.

const STORY = '/iframe.html?id=ui-kit-prose-prose--kitchen-sink&viewMode=story';

// <a class="jui-btn"> is the case that matters: prose styles every other `a`.
for (const selector of ['button.jui-btn', 'a.jui-btn'])
  test(`prose rules do not reach ${selector} inside .jui-prose`, async ({ page }) => {
    await page.goto(STORY);
    const inside = page.locator(`.jui-prose p > ${selector}`);
    await expect(inside).toBeVisible();

    const diff = await inside.evaluate((btn) => {
      const escape = btn.closest('.jui-prose')!.querySelector('.jui-not-prose p')!;
      const ref = btn.cloneNode(true) as HTMLElement;
      escape.appendChild(ref);
      const a = getComputedStyle(btn);
      const b = getComputedStyle(ref);
      const out: string[] = [];
      for (const prop of Array.from(a)) {
        // Geometry follows the surrounding text, not the button's own styles.
        if (/^(inset|top|left|right|bottom|perspective-origin|transform-origin)/.test(prop)) continue;
        if (a.getPropertyValue(prop) !== b.getPropertyValue(prop))
          out.push(`${prop}: ${a.getPropertyValue(prop)} ≠ ${b.getPropertyValue(prop)}`);
      }
      ref.remove();
      return out;
    });
    expect(diff).toEqual([]);
  });

test('.jui-not-prose opts out: its heading keeps no prose typography', async ({ page }) => {
  await page.goto(STORY);
  await expect(page.locator('.jui-not-prose h3')).toBeVisible();
  const styles = await page.evaluate(() => {
    const font = (sel: string) => getComputedStyle(document.querySelector(sel)!).fontFamily;
    return { prose: font('.jui-prose > h3'), escaped: font('.jui-not-prose h3') };
  });
  expect(styles.escaped).not.toBe(styles.prose);
});
