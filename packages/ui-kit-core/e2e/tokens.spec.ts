import { test, expect, type Page } from '@playwright/test';
import * as sass from 'sass';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Computed value of every token for each theme combination: guards the cascade across the
// matrix that screenshots cover at one point. Accept an intended change: npm run test:tokens:update.

const HERE = fileURLToPath(new URL('.', import.meta.url));
const STYLES = resolve(HERE, '../styles');
const SNAPSHOT = resolve(HERE, '__tokens__/tokens.snapshot.json');
// Optional {"--old-name": "--new-name"} map, applied to the snapshot before comparing.
const RENAMES = resolve(HERE, '__tokens__/renames.json');
const ACCEPT = !!process.env.TOKENS_ACCEPT;

type Scheme = 'light' | 'dark';
interface Combo {
  mode?: string;
  palette?: string;
  variant?: string;
  contrast?: string;
  scale?: string;
  scheme: Scheme;
}
interface Snapshot {
  combos: string[];
  values: string[];
  /** Maps a token to its index into `values`, one per combo. */
  tokens: Record<string, number[]>;
}

const MODES = ['light', 'dark'];
const PALETTES = ['violet', 'ocean', 'forest', 'ember'];
const VARIANTS = ['standard', 'accented'];
const CONTRASTS = [undefined, 'high'];
const SCALES = ['s', 'm', 'l', 'xl'];

function buildCombos(): Combo[] {
  const combos: Combo[] = [];
  // Every explicit combination.
  for (const mode of MODES)
    for (const palette of PALETTES)
      for (const variant of VARIANTS)
        for (const contrast of CONTRASTS)
          for (const scale of SCALES) combos.push({ mode, palette, variant, contrast, scale, scheme: 'light' });
  // Auto mode: no data-mode, the OS color scheme decides.
  for (const scheme of ['light', 'dark'] as const)
    for (const palette of PALETTES)
      for (const variant of VARIANTS)
        for (const contrast of CONTRASTS) combos.push({ palette, variant, contrast, scale: 'm', scheme });
  // One axis left unset at a time, then all but mode, then nothing at all.
  for (const mode of MODES) {
    combos.push({ mode, variant: 'standard', scale: 'm', scheme: 'light' });
    combos.push({ mode, palette: 'forest', scale: 'm', scheme: 'light' });
    combos.push({ mode, palette: 'forest', variant: 'standard', scheme: 'light' });
    combos.push({ mode, scheme: 'light' });
  }
  combos.push({ scheme: 'light' }, { scheme: 'dark' });
  return combos;
}

function comboId(c: Combo): string {
  const v = (x?: string) => x ?? '-';
  return `mode=${v(c.mode)} palette=${v(c.palette)} variant=${v(c.variant)} contrast=${v(c.contrast)} scale=${v(c.scale)} scheme=${c.scheme}`;
}

function compileCss(): string {
  return sass.compileString(`@use 'index'; @use 'tokens/ionic-bridge';`, {
    loadPaths: [STYLES],
    silenceDeprecations: ['import'],
  }).css;
}

function declaredTokens(css: string): string[] {
  return [...new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]))].sort();
}

/** Reads every token on <html> for each combo, in the page's current color scheme. */
async function readTokens(page: Page, combos: Combo[], names: string[]): Promise<string[][]> {
  return page.evaluate(
    ({ combos, names }) => {
      const html = document.documentElement;
      const probe = document.getElementById('probe')!;
      const attrs = ['mode', 'palette', 'variant', 'contrast', 'scale'] as const;
      const attrName = (a: string) => (a === 'scale' ? 'data-text-scale' : `data-${a}`);
      const ch = (x: number) => Math.round(x * 255);
      const alpha = (x: number) => +x.toFixed(3);

      // Brings every color in a computed value to rgba(r, g, b, a).
      const canonColors = (v: string) =>
        v
          .replace(
            /color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.e-]+))?\)/g,
            (_, r, g, b, a) => `rgba(${ch(+r)}, ${ch(+g)}, ${ch(+b)}, ${alpha(a === undefined ? 1 : +a)})`,
          )
          .replace(/rgba\((\d+), (\d+), (\d+), ([\d.]+)\)/g, (_, r, g, b, a) => `rgba(${r}, ${g}, ${b}, ${alpha(+a)})`)
          .replace(/rgb\((\d+), (\d+), (\d+)\)/g, 'rgba($1, $2, $3, 1)');

      const normalize = (raw: string) => {
        const v = raw.trim().replace(/\s+/g, ' ');
        if (!v) return v;
        const prop = ['color', 'background-image', 'box-shadow'].find((p) => CSS.supports(p, v));
        if (!prop) return v;
        probe.style.setProperty(prop, v);
        const computed = getComputedStyle(probe).getPropertyValue(prop);
        probe.style.removeProperty(prop);
        return canonColors(computed);
      };

      return combos.map((c) => {
        for (const a of attrs) {
          const value = c[a];
          if (value === undefined) html.removeAttribute(attrName(a));
          else html.setAttribute(attrName(a), value);
        }
        const style = getComputedStyle(html);
        return names.map((n) => normalize(style.getPropertyValue(n)));
      });
    },
    { combos, names },
  );
}

async function snapshotMatrix(page: Page, names: string[]) {
  const combos = buildCombos();
  const values: string[][] = new Array(combos.length);
  for (const scheme of ['light', 'dark'] as const) {
    const idx = combos.map((c, i) => (c.scheme === scheme ? i : -1)).filter((i) => i >= 0);
    await page.emulateMedia({ colorScheme: scheme });
    const rows = await readTokens(
      page,
      idx.map((i) => combos[i]),
      names,
    );
    idx.forEach((i, k) => (values[i] = rows[k]));
  }
  return { combos, values };
}

function toSnapshot(combos: Combo[], names: string[], rows: string[][]): Snapshot {
  const table: string[] = [];
  const index = new Map<string, number>();
  const ref = (v: string) => {
    if (!index.has(v)) index.set(v, table.push(v) - 1);
    return index.get(v)!;
  };
  const tokens: Record<string, number[]> = {};
  names.forEach((n, t) => {
    const col = rows.map((r) => r[t]);
    if (col.some((v) => v !== '')) tokens[n] = col.map(ref);
  });
  return { combos: combos.map(comboId), values: table, tokens };
}

/** Equal up to rounding: same text around the numbers, numbers within 1 (or 0.005 below 2). */
function sameValue(a: string, b: string): boolean {
  if (a === b) return true;
  const num = /-?\d*\.?\d+(?:e-?\d+)?/g;
  if (a.replace(num, '#') !== b.replace(num, '#')) return false;
  const na = a.match(num) ?? [];
  const nb = b.match(num) ?? [];
  return na.every((x, i) => {
    const d = Math.abs(+x - +nb[i]);
    return Math.max(Math.abs(+x), Math.abs(+nb[i])) >= 2 ? d <= 1 : d <= 0.005;
  });
}

test.beforeEach(async ({ page }) => {
  const css = compileCss();
  await page.setContent(
    `<!doctype html><html><head><style>${css}</style></head><body><div id="probe"></div></body></html>`,
  );
});

test('token values across the theme matrix match the snapshot', async ({ page }) => {
  const names = declaredTokens(compileCss());
  const { combos, values } = await snapshotMatrix(page, names);
  const current = toSnapshot(combos, names, values);

  if (ACCEPT || !existsSync(SNAPSHOT)) {
    mkdirSync(dirname(SNAPSHOT), { recursive: true });
    // Write, then rename: no half-written snapshot, even when another process holds the file.
    writeFileSync(`${SNAPSHOT}.tmp`, JSON.stringify(current, null, 1) + '\n');
    renameSync(`${SNAPSHOT}.tmp`, SNAPSHOT);
    test.info().annotations.push({
      type: 'snapshot',
      description: `written: ${Object.keys(current.tokens).length} tokens × ${combos.length} combos`,
    });
    return;
  }

  const saved: Snapshot = JSON.parse(readFileSync(SNAPSHOT, 'utf8'));
  const renames: Record<string, string> = existsSync(RENAMES) ? JSON.parse(readFileSync(RENAMES, 'utf8')) : {};
  expect(current.combos, 'combo list changed; re-accept the snapshot').toEqual(saved.combos);

  const problems: string[] = [];
  const savedNames = new Set<string>();
  for (const [oldName, refs] of Object.entries(saved.tokens)) {
    const name = renames[oldName] ?? oldName;
    savedNames.add(name);
    const now = current.tokens[name];
    if (!now) {
      problems.push(`removed: ${oldName}${name !== oldName ? ` (renamed to ${name})` : ''}`);
      continue;
    }
    const diffs = refs
      .map((r, i) => ({ i, was: saved.values[r], is: current.values[now[i]] }))
      .filter((d) => !sameValue(d.was, d.is));
    if (diffs.length) {
      const d = diffs[0];
      problems.push(
        `changed: ${name} in ${diffs.length}/${refs.length} combos, e.g. [${saved.combos[d.i]}]\n` +
          `    was: ${d.was || '(unset)'}\n    is:  ${d.is || '(unset)'}`,
      );
    }
  }
  const added = Object.keys(current.tokens).filter((n) => !savedNames.has(n));
  if (added.length) test.info().annotations.push({ type: 'added tokens', description: added.join(', ') });

  expect(problems, `${problems.length} token(s) differ from the snapshot:\n${problems.join('\n')}`).toEqual([]);
});

test('an explicit data-mode ignores the OS color scheme', async ({ page }) => {
  const names = declaredTokens(compileCss());
  const explicit = buildCombos().filter((c) => c.mode && c.scheme === 'light');
  await page.emulateMedia({ colorScheme: 'light' });
  const light = await readTokens(page, explicit, names);
  await page.emulateMedia({ colorScheme: 'dark' });
  const dark = await readTokens(page, explicit, names);

  const diffs: string[] = [];
  explicit.forEach((c, i) =>
    names.forEach((n, t) => {
      if (!sameValue(light[i][t], dark[i][t])) diffs.push(`${n} [${comboId(c)}]: ${light[i][t]} vs ${dark[i][t]}`);
    }),
  );
  expect(diffs.slice(0, 20), `${diffs.length} value(s) depend on the OS scheme`).toEqual([]);
});
