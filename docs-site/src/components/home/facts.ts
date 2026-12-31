/** Every number on the home page, computed from the kit at build time. */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { getCollection } from 'astro:content';

// Kit root, defined in astro.config.mjs (vite.define); see Demo.astro.
declare const __JUI_KIT_ROOT__: string;

const kit = (path: string) => resolve(__JUI_KIT_ROOT__, path);
const readJson = (path: string) => JSON.parse(readFileSync(kit(path), 'utf8'));

/** gzip size in whole KB, or null if the built file is missing (the fact is then left out). */
function gzipKb(path: string): number | null {
  try {
    return Math.round(gzipSync(readFileSync(kit(path)), { level: 9 }).length / 1024);
  } catch {
    return null;
  }
}

const core = readJson('packages/ui-kit-core/package.json');
const angular = readJson('packages/ui-kit-angular/package.json');
const tokens = readJson('packages/ui-kit-core/tokens.json');

if (core.version !== angular.version) {
  throw new Error(
    `[home] @joradev/ui-kit-core ${core.version} and @joradev/ui-kit-angular ${angular.version} differ; the home page shows one version.`,
  );
}

/** The four theme axes and their values, as theme-init.js and ThemeSelect.astro know them. */
export const THEME_AXES = {
  palette: ['violet', 'ocean', 'forest', 'ember'],
  variant: ['standard', 'accented'],
  mode: ['dark', 'light'],
  contrast: ['normal', 'high'],
} as const;

const componentPages = await getCollection(
  'docs',
  (entry) => entry.id.startsWith('components/') && entry.id !== 'components',
);

const angularPeers = Object.keys(angular.peerDependencies ?? {}).filter((name) => name.startsWith('@angular/'));

export const facts = {
  version: core.version as string,
  license: core.license as string,
  prerelease: /-(alpha|beta|rc)/.exec(core.version)?.[1] ?? null,
  components: componentPages.length,
  tokens: (tokens.public as string[]).length,
  themes: Object.values(THEME_AXES).reduce((n, values) => n * values.length, 1),
  runtimeDeps: Object.keys(core.dependencies ?? {}).length,
  cssGzipKb: gzipKb('packages/ui-kit-core/css/all.min.css'),
  jsGzipKb: gzipKb('packages/ui-kit-core/js/jui.min.js'),
  angularMajor: /\d+/.exec(angular.peerDependencies?.['@angular/core'] ?? '')?.[0] ?? null,
  angularPeers: angularPeers.map((name) => name.replace('@angular/', '')),
};

/** The packages' npm pages. */
export const NPM = {
  core: `https://www.npmjs.com/package/${core.name}`,
  angular: `https://www.npmjs.com/package/${angular.name}`,
};

// Component folder name → Storybook docs id, defined in astro.config.mjs (vite.define).
declare const __JUI_STORYBOOK_IDS__: Record<string, string>;

/** The kit's Storybook, copied into the site by scripts/storybook.mjs. Keep the trailing slash. */
export const STORYBOOK = '/storybook/';

/** Link to a component's Storybook docs page; the build fails if the component has none. */
export function storybookHref(slug: string): string {
  const id = __JUI_STORYBOOK_IDS__[slug];
  if (!id) throw new Error(`[home] no Storybook docs page (autodocs story) for "${slug}"`);
  return `${STORYBOOK}?path=/docs/${id}`;
}
