#!/usr/bin/env node
// Public tokens: `manifest` writes packages/ui-kit-core/tokens.json from the SCSS; `check` fails on
// a stale manifest, a public token removed without a breaking bump, an Angular binding not in
// the manifest, a private token in docs-site, or a var() nobody declares.

import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const KIT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CSS_PKG = join(KIT, 'packages/ui-kit-core');
const MANIFEST = join(CSS_PKG, 'tokens.json');
const BINDINGS_LIST = join(CSS_PKG, 'manifest/bindings.scss');

// git runs in the kit root, so paths and `<rev>:./path` are relative to it.
const git = (args) => execSync(`git ${args}`, { cwd: KIT, encoding: 'utf8' });
const lines = (s) => s.split('\n').filter(Boolean);
// `ls-files -c` still lists tracked files deleted in the working tree.
const present = (f) => existsSync(join(KIT, f));

/** Public names of @joradev/ui-kit-core: `--jui-x:` in its SCSS plus the set-from-markup list. */
function publicNames() {
  const files = lines(git(`ls-files -co --exclude-standard -- packages/ui-kit-core/styles`)).filter(
    (f) => /\.scss$/.test(f) && present(f),
  );
  const names = new Set();
  for (const f of files) {
    const src = readFileSync(join(KIT, f), 'utf8');
    for (const m of src.matchAll(/(?<![\w-])(--jui-[a-z0-9-]+)\s*:/g)) names.add(m[1]);
  }
  if (existsSync(BINDINGS_LIST)) {
    // Only the Sass list itself; `//` comments may mention token names as examples.
    const list = readFileSync(BINDINGS_LIST, 'utf8')
      .replace(/\/\/.*$/gm, '')
      .replace(/\/\*[\s\S]*?\*\//g, '');
    for (const m of list.matchAll(/(?<![\w-])(--jui-[a-z0-9-]+)/g)) names.add(m[1]);
  }
  return [...names].sort();
}

/** `[style.--jui-x]` bindings in the Angular package: name -> files using it. */
function angularBindings() {
  const files = lines(git(`ls-files -co --exclude-standard -- packages/ui-kit-angular/src`)).filter(
    (f) => /\.(html|ts)$/.test(f) && !/\.(stories|spec)\.ts$/.test(f) && present(f),
  );
  const found = new Map();
  for (const f of files) {
    for (const m of readFileSync(join(KIT, f), 'utf8').matchAll(/style\.(--jui-[a-z0-9-]+)/g)) {
      if (!found.has(m[1])) found.set(m[1], new Set());
      found.get(m[1]).add(f);
    }
  }
  return found;
}

const manifestOf = (names, version) => ({ package: '@joradev/ui-kit-core', version, public: names });
const kitVersion = () => JSON.parse(readFileSync(join(CSS_PKG, 'package.json'), 'utf8')).version;

function writeManifest() {
  const m = manifestOf(publicNames(), kitVersion());
  writeFileSync(MANIFEST, JSON.stringify(m, null, 2) + '\n');
  console.log(`tokens.json: ${m.public.length} public tokens`);
}

// versionsort.suffix=- sorts v1.0.0-alpha.1 before v1.0.0.
function lastReleaseTag() {
  const tags = lines(git('-c versionsort.suffix=- tag -l "v*" --sort=-v:refname'));
  return tags.find((t) => /^v\d/.test(t)) ?? null;
}

function breakingBump(from, to) {
  const [fMaj, fMin] = from.split(/[.-]/).map(Number);
  const [tMaj, tMin] = to.split(/[.-]/).map(Number);
  if (tMaj > fMaj) return true;
  return fMaj === 0 && tMaj === 0 && tMin > fMin;
}

function check() {
  const errors = [];

  // 1. Fresh manifest.
  const current = publicNames();
  const saved = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')).public : null;
  if (!saved || JSON.stringify(saved) !== JSON.stringify(current)) {
    errors.push('tokens.json is stale: run `npm run tokens:manifest` and commit it.');
  }

  // 2. Compatibility with the last release.
  const tag = lastReleaseTag();
  if (!tag) {
    console.log('No release tag (v<version>) yet: compatibility diff skipped.');
  } else {
    let released = [];
    try {
      released = JSON.parse(git(`show ${tag}:./packages/ui-kit-core/tokens.json`)).public;
    } catch {
      console.log(`${tag} has no tokens.json: compatibility diff skipped.`);
    }
    const removed = released.filter((n) => !current.includes(n));
    const added = current.filter((n) => !released.includes(n));
    if (added.length) console.log(`Added since ${tag} (minor): ${added.join(', ')}`);
    if (removed.length) {
      const from = tag.replace(/^v/, '');
      const to = kitVersion();
      const msg = `Removed or renamed since ${tag}: ${removed.join(', ')}`;
      if (breakingBump(from, to)) console.log(`${msg} (breaking bump ${from} -> ${to}: ok)`);
      else errors.push(`${msg}: needs a breaking version bump (now ${from} -> ${to}).`);
    }
  }

  // 3. Angular bindings use public names only (SCSS is the source of truth, bindings are checked).
  for (const [name, files] of angularBindings()) {
    if (!current.includes(name)) {
      errors.push(
        `Binding [style.${name}] (${[...files].join(', ')}) is not in the token manifest: ` +
          'declare it in packages/ui-kit-core/styles or packages/ui-kit-core/manifest/bindings.scss.',
      );
    }
  }

  // 4. No private tokens in docs-site: it is a consumer.
  const leaks = lines(
    git(
      `grep -n -e "--_jui-" -- "*.scss" "*.css" "*.ts" "*.html" "*.astro" "*.js" "*.mjs" ":!packages" ":!scripts" || true`,
    ),
  );
  if (leaks.length) errors.push(`Private --_jui-* tokens used outside the kit packages:\n  ${leaks.join('\n  ')}`);

  // 5. var() of a property nobody declares silently does not apply.
  const undeclared = undeclaredRefs();
  if (undeclared.size) {
    const refs = [...undeclared.values()].reduce((n, at) => n + at.length, 0);
    const list = [...undeclared]
      .sort((a, b) => b[1].length - a[1].length)
      .map(([name, at]) => `  ${name} ×${at.length}  ${at.slice(0, 3).join(', ')}${at.length > 3 ? ', …' : ''}`);
    errors.push(`${undeclared.size} undeclared custom properties, ${refs} references:\n${list.join('\n')}`);
  }

  if (errors.length) {
    console.error(errors.map((e) => `✗ ${e}`).join('\n'));
    process.exit(1);
  }
  console.log(
    `✓ ${current.length} public tokens; manifest fresh; Angular bindings declared; no private tokens outside the kit packages; no undeclared custom properties.`,
  );
}

// Custom properties owned by third parties: set by their CSS, not ours.
// `__sl-` are Starlight's internal aliases of its `sl-` properties.
const FOREIGN = /^--(ion-|sl-|__sl-)/;
// Consumer hooks: read with a fallback, the host app or page may set them.
const CONSUMER_HOOKS = new Set([
  '--jui-bottom-sheet-offset', // .jui-bottom-sheet__sheet bottom edge (e.g. above a tab bar)
  '--fx-grid-size', // docs-site home: cell size of the .fx-grid / .fx-grid--dots backgrounds
]);

/** `var(--x)` references in the kit packages and docs-site whose `--x` is never declared there. */
function undeclaredRefs() {
  const files = lines(
    git(`ls-files -co --exclude-standard -- "*.scss" "*.css" "*.ts" "*.html" "*.astro" "*.mdx"`),
  ).filter((f) => /^(packages|docs-site)\//.test(f) && !/\.spec\.ts$/.test(f) && present(f));
  const declared = new Set();
  const refs = new Map();
  for (const f of files) {
    const src = readFileSync(join(KIT, f), 'utf8');
    // `--x: v`, `[style.--x]`, `setProperty('--x', …)`, `style="--x: v"`.
    for (const m of src.matchAll(/(?<![\w-])(--[a-zA-Z_][\w-]*)\s*:/g)) declared.add(m[1]);
    for (const m of src.matchAll(/style\.(--[\w-]+)/g)) declared.add(m[1]);
    for (const m of src.matchAll(/setProperty\(\s*['"`](--[\w-]+)/g)) declared.add(m[1]);
    // `'--x': value` keys in TS style objects.
    for (const m of src.matchAll(/['"`](--[\w-]+)['"`]\s*:/g)) declared.add(m[1]);
    src.split('\n').forEach((line, i) => {
      for (const m of line.matchAll(/var\(\s*(--[\w-]+)/g)) {
        if (FOREIGN.test(m[1]) || CONSUMER_HOOKS.has(m[1]) || m[1].endsWith('-')) continue; // `-`: `var(--jui-c-*)` in prose
        if (!refs.has(m[1])) refs.set(m[1], []);
        refs.get(m[1]).push(`${f}:${i + 1}`);
      }
    });
  }
  for (const name of declared) refs.delete(name);
  return refs;
}

const cmd = process.argv[2];
if (cmd === 'manifest') writeManifest();
else if (cmd === 'check') check();
else {
  console.error('usage: tokens.mjs manifest|check');
  process.exit(2);
}
