import type { Page } from '@playwright/test';

// Shared by screenshots.spec.ts (one theme, every story) and matrix.spec.ts (a subset
// of stories across the theme matrix).

// True when the browser renders on Linux, so the shots go to lin/ (see playwright.config.ts).
export const RENDERS_ON_LINUX = process.env['JUI_SB_LOCAL_BROWSER'] !== '1' || process.platform === 'linux';

// Room around the content so shadows and glows are not cut off.
export const PADDING = 16;

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** The smallest area holding everything the story paints, overlays included; null if nothing paints. */
export async function paintedBox(page: Page, padding: number): Promise<Box | null> {
  return page.evaluate((pad) => {
    const scopes = [document.querySelector('#storybook-root'), document.querySelector('.cdk-overlay-container')].filter(
      (n): n is Element => !!n,
    );

    const REPLACED = new Set(['IMG', 'SVG', 'CANVAS', 'VIDEO', 'INPUT', 'SELECT', 'TEXTAREA']);
    const isClear = (c: string) => c === 'transparent' || c === 'rgba(0, 0, 0, 0)';

    let left = Infinity;
    let top = Infinity;
    let right = -Infinity;
    let bottom = -Infinity;

    for (const scope of scopes) {
      for (const el of Array.from(scope.querySelectorAll('*'))) {
        // Skip the backdrop element itself, not its subtree: the dialog is a child of it.
        if (el.matches('.cdk-overlay-backdrop, [class*="backdrop"]')) continue;
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) continue;

        const rect = el.getBoundingClientRect();
        if (rect.width < 1 || rect.height < 1) continue;

        const ownText = Array.from(el.childNodes).some(
          (n) => n.nodeType === Node.TEXT_NODE && (n.textContent ?? '').trim() !== '',
        );
        const bordered = ['Top', 'Right', 'Bottom', 'Left'].some(
          (side) =>
            parseFloat(cs.getPropertyValue(`border-${side.toLowerCase()}-width`)) > 0 &&
            cs.getPropertyValue(`border-${side.toLowerCase()}-style`) !== 'none' &&
            !isClear(cs.getPropertyValue(`border-${side.toLowerCase()}-color`)),
        );
        const painted =
          ownText ||
          REPLACED.has(el.tagName.toUpperCase()) ||
          !isClear(cs.backgroundColor) ||
          cs.backgroundImage !== 'none' ||
          cs.boxShadow !== 'none' ||
          bordered;
        if (!painted) continue;

        left = Math.min(left, rect.left);
        top = Math.min(top, rect.top);
        right = Math.max(right, rect.right);
        bottom = Math.max(bottom, rect.bottom);
      }
    }

    if (!isFinite(left)) return null;

    // Page coordinates (what `clip` + `fullPage` expect), clamped to the document.
    const docW = document.documentElement.scrollWidth;
    const docH = document.documentElement.scrollHeight;
    const x = Math.max(0, Math.floor(left + window.scrollX - pad));
    const y = Math.max(0, Math.floor(top + window.scrollY - pad));
    return {
      x,
      y,
      width: Math.min(docW, Math.ceil(right + window.scrollX + pad)) - x,
      height: Math.min(docH, Math.ceil(bottom + window.scrollY + pad)) - y,
    };
  }, padding);
}

/** Waits for the final layout before measuring: fonts loaded, animations finished or cancelled. */
export async function settle(page: Page): Promise<void> {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const animations = document.getAnimations();
    animations.filter((a) => a.effect?.getComputedTiming().iterations === Infinity).forEach((a) => a.cancel());
    await Promise.all(
      animations
        .filter((a) => a.effect?.getComputedTiming().iterations !== Infinity)
        .map((a) => a.finished.catch(() => undefined)),
    );
  });
}
