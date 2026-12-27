#!/usr/bin/env node
// Installs the real tarballs into temp projects outside any repository and builds them with Sass,
// Vite and the Angular CLI: a workspace symlink resolves subpaths differently from a tarball.
//   node scripts/pack-test.mjs [--css <tgz> --angular <tgz>] [--keep]

import { spawnSync } from 'node:child_process';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { ANGULAR_DIST, ANGULAR_PACKAGE, CORE_PACKAGE, KIT_ROOT } from './paths.mjs';

const CSS_NAME = '@joradev/ui-kit-core';
const ANGULAR_NAME = '@joradev/ui-kit-angular';
const IS_WIN = process.platform === 'win32';
const NPM_INSTALL = ['install', '--prefer-offline', '--no-audit', '--no-fund', '--legacy-peer-deps=false'];

const args = parseArgs(process.argv.slice(2));
const TMP = mkdtempSync(join(tmpdir(), 'jui-pack-test-'));
const failures = [];

function parseArgs(argv) {
  const out = { keep: false, css: null, angular: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--keep') out.keep = true;
    else if (a === '--css' || a === '--angular') out[a.slice(2)] = resolve(argv[++i] ?? '');
    else die(`unknown argument ${a}`);
  }
  if (!!out.css !== !!out.angular) die('pass both --css and --angular, or neither');
  return out;
}

function die(message) {
  console.error(`✗ ${message}`);
  process.exit(2);
}

function quote(arg) {
  return /[\s"&|<>^]/.test(arg) ? `"${arg.replace(/"/g, '\\"')}"` : arg;
}

/** Runs a command; returns { ok, out }. On Windows npm/npx are .cmd files, hence the shell. */
function run(cmd, cmdArgs, cwd, env = {}) {
  const r = spawnSync(IS_WIN ? [cmd, ...cmdArgs].map(quote).join(' ') : cmd, IS_WIN ? [] : cmdArgs, {
    cwd,
    shell: IS_WIN,
    encoding: 'utf8',
    env: { ...process.env, NG_CLI_ANALYTICS: 'false', NO_COLOR: '1', ...env },
    maxBuffer: 64 * 1024 * 1024,
  });
  return { ok: r.status === 0, out: `${r.stdout ?? ''}${r.stderr ?? ''}` };
}

function mustRun(cmd, cmdArgs, cwd, what) {
  const r = run(cmd, cmdArgs, cwd);
  if (!r.ok) throw new Error(`${what} failed:\n${tail(r.out)}`);
  return r.out;
}

function tail(text, lines = 25) {
  return text
    .trim()
    .split(/\r?\n/)
    .slice(-lines)
    .map((l) => `    ${l}`)
    .join('\n');
}

function check(name, fn) {
  try {
    const note = fn();
    console.log(`  ✓ ${name}${note ? `: ${note}` : ''}`);
  } catch (e) {
    failures.push(name);
    console.log(
      `  ✗ ${name}\n${String(e.message ?? e)
        .split('\n')
        .map((l) => `    ${l}`)
        .join('\n')}`,
    );
  }
}

function assert(cond, message) {
  if (!cond) throw new Error(message);
}

/** Version of a package installed next to the kit (walks up node_modules, ignores `exports`). */
function installedVersion(name) {
  for (let dir = KIT_ROOT; ; dir = dirname(dir)) {
    const file = join(dir, 'node_modules', name, 'package.json');
    if (existsSync(file)) return JSON.parse(readFileSync(file, 'utf8')).version;
    if (dirname(dir) === dir) throw new Error(`${name} is not installed next to the kit`);
  }
}

/** Reads a .tgz into Map<path without "package/", Buffer>. Handles ustar prefix and pax paths. */
function readTarball(file) {
  const data = gunzipSync(readFileSync(file));
  const entries = new Map();
  let paxPath = null;
  for (let off = 0; off + 512 <= data.length;) {
    const header = data.subarray(off, off + 512);
    if (header.every((b) => b === 0)) break;
    const str = (a, b) => header.subarray(a, b).toString('utf8').replace(/\0.*$/s, '');
    const size = parseInt(str(124, 136).trim() || '0', 8);
    const type = str(156, 157) || '0';
    const body = data.subarray(off + 512, off + 512 + size);
    if (type === 'x') {
      const m = /\d+ path=([^\n]*)\n/.exec(body.toString('utf8'));
      paxPath = m ? m[1] : null;
    } else if (type === '0' || type === '') {
      const prefix = str(345, 500);
      const name = paxPath ?? (prefix ? `${prefix}/${str(0, 100)}` : str(0, 100));
      entries.set(name.replace(/^package\//, ''), Buffer.from(body));
      paxPath = null;
    }
    off += 512 + Math.ceil(size / 512) * 512;
  }
  return entries;
}

function extractTarball(file, dest) {
  for (const [path, body] of readTarball(file)) {
    mkdirSync(dirname(join(dest, path)), { recursive: true });
    writeFileSync(join(dest, path), body);
  }
}

/** `npm pack` of a folder into TMP/tarballs; returns the tarball path. */
function pack(dir, ignoreScripts = false) {
  const out = join(TMP, 'tarballs');
  mkdirSync(out, { recursive: true });
  const before = new Set(readdirSync(out));
  const flags = ['pack', quote(dir), '--pack-destination', quote(out)];
  if (ignoreScripts) flags.push('--ignore-scripts');
  mustRun('npm', flags, TMP, `npm pack ${dir}`);
  const created = readdirSync(out).filter((f) => f.endsWith('.tgz') && !before.has(f));
  assert(created.length === 1, `npm pack ${dir}: expected one new tarball, got ${created.join(', ') || 'none'}`);
  return join(out, created[0]);
}

function project(name, pkg, files = {}) {
  const dir = join(TMP, name);
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    join(dir, 'package.json'),
    `${JSON.stringify({ name: `pack-test-${name}`, version: '0.0.0', private: true, ...pkg }, null, 2)}\n`,
  );
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), content);
  }
  return dir;
}

const fileDep = (tgz) => `file:${tgz.replace(/\\/g, '/')}`;

function readAll(dir, ext) {
  return readdirSync(dir, { recursive: true })
    .filter((f) => String(f).endsWith(ext))
    .map((f) => readFileSync(join(dir, String(f)), 'utf8'))
    .join('\n');
}

console.log(`pack-test in ${TMP}`);
let cssTgz = args.css;
let angularTgz = args.angular;

try {
  if (!cssTgz) {
    console.log(`building ${ANGULAR_NAME} (ng build)…`);
    mustRun('npx', ['ng', 'build'], ANGULAR_PACKAGE, 'ng build');
    copyFileSync(join(KIT_ROOT, 'LICENSE'), join(ANGULAR_DIST, 'LICENSE'));
    angularTgz = pack(ANGULAR_DIST, true);
    console.log(`packing ${CSS_NAME} (prepack builds css/)…`);
    cssTgz = pack(CORE_PACKAGE);
  }
} catch (e) {
  console.error(`✗ ${e.message}`);
  console.error(`temp folder kept: ${TMP}`);
  process.exit(1);
}

const cssFiles = readTarball(cssTgz);
const angularFiles = readTarball(angularTgz);
const cssPkg = JSON.parse(cssFiles.get('package.json').toString('utf8'));
const angularPkg = JSON.parse(angularFiles.get('package.json').toString('utf8'));
const VERSION = cssPkg.version;

console.log(`\ntarballs\n  ${cssTgz}\n  ${angularTgz}`);

check(`${CSS_NAME} tarball contents`, () => {
  assert(cssPkg.name === CSS_NAME, `name is ${cssPkg.name}`);
  const required = [
    ...['tokens', 'base', 'ambient', 'components', 'ionic-bridge', 'prose', 'all'].map((n) => `css/${n}.css`),
    'styles/_index.scss',
    'styles/_all.scss',
    'styles/_components.scss',
    'js/jui.js',
    'js/jui.d.ts',
    'snippets/theme-init.js',
    'tokens.json',
  ];
  const missing = required.filter((f) => !cssFiles.has(f));
  assert(!missing.length, `missing: ${missing.join(', ')}`);
  const leaked = [...cssFiles.keys()].filter((f) =>
    /^(e2e|scripts|manifest|test-results|node_modules)\/|^playwright\.config/.test(f),
  );
  assert(!leaked.length, `not for publishing: ${leaked.slice(0, 5).join(', ')}`);
  return `${cssFiles.size} files`;
});

check(`${ANGULAR_NAME} tarball package.json`, () => {
  assert(angularPkg.name === ANGULAR_NAME, `name is ${angularPkg.name}`);
  assert(angularPkg.version === VERSION, `version ${angularPkg.version} ≠ ${CSS_NAME} ${VERSION}`);
  assert(
    angularPkg.peerDependencies?.[CSS_NAME] === VERSION,
    `peer ${CSS_NAME} is ${angularPkg.peerDependencies?.[CSS_NAME]}, expected ${VERSION}`,
  );
  const exportKeys = Object.keys(angularPkg.exports ?? {}).sort();
  assert(JSON.stringify(exportKeys) === JSON.stringify(['.', './package.json']), `exports: ${exportKeys.join(', ')}`);
  assert(!angularPkg.private, '"private" is set: the tarball cannot be published');
  assert(!angularPkg.scripts && !angularPkg.devDependencies, 'scripts/devDependencies leaked into dist');
  assert(
    [...angularFiles.keys()].some((f) => /^fesm2022\/.+\.mjs$/.test(f)),
    'no fesm2022 bundle',
  );
  assert(angularFiles.has('index.d.ts') || [...angularFiles.keys()].some((f) => f.endsWith('.d.ts')), 'no typings');
  return `peer ${CSS_NAME}@${VERSION}`;
});

// README and LICENSE in both tarballs (ng-packagr copies only README).
check('README and LICENSE in tarballs', () => {
  const missing = [];
  for (const [files, name] of [
    [cssFiles, CSS_NAME],
    [angularFiles, ANGULAR_NAME],
  ]) {
    for (const f of ['README.md', 'LICENSE']) if (!files.has(f)) missing.push(`${name}: ${f}`);
  }
  assert(!missing.length, `missing: ${missing.join(', ')}`);
});

console.log('\nnode project');
const toolVersions = Object.fromEntries(
  [
    '@angular/core',
    '@angular/common',
    '@angular/compiler',
    '@angular/compiler-cli',
    '@angular/platform-browser',
    '@angular/forms',
    '@angular/cdk',
    '@angular/cli',
    '@angular/build',
    'typescript',
    'rxjs',
    'tslib',
    'vite',
    'sass',
  ].map((n) => [n, installedVersion(n)]),
);

const nodeDir = project(
  'node',
  { type: 'module', dependencies: { [CSS_NAME]: fileDep(cssTgz) } },
  {
    'check.mjs': [
      `const t = await import('${CSS_NAME}/tokens.json', { with: { type: 'json' } });`,
      `console.log(JSON.stringify({ tokens: Object.keys(t.default).length }));`,
    ].join('\n'),
  },
);
const nodeInstall = run('npm', NPM_INSTALL, nodeDir);
check('install', () => assert(nodeInstall.ok, tail(nodeInstall.out)));
check('exactly one package installed (sass is an optional peer)', () => {
  const nm = join(nodeDir, 'node_modules');
  const pkgs = readdirSync(nm)
    .filter((d) => !d.startsWith('.'))
    .flatMap((d) => (d.startsWith('@') ? readdirSync(join(nm, d)).map((s) => `${d}/${s}`) : [d]));
  assert(pkgs.length === 1 && pkgs[0] === CSS_NAME, `node_modules: ${pkgs.join(', ')}`);
});
check('css/*.css on disk, including all.css; each with .min.css and source maps', () => {
  const dir = join(nodeDir, 'node_modules', CSS_NAME, 'css');
  const files = readdirSync(dir);
  const css = files.filter((f) => f.endsWith('.css') && !f.endsWith('.min.css'));
  assert(css.includes('all.css') && css.length === 7, `css/: ${css.join(', ')}`);
  const missing = css
    .flatMap((f) => [`${f}.map`, f.replace(/\.css$/, '.min.css'), f.replace(/\.css$/, '.min.css.map')])
    .filter((f) => !files.includes(f));
  assert(!missing.length, `missing in css/: ${missing.join(', ')}`);
  return css.join(', ');
});
check('source maps point inside the package (no local paths)', () => {
  const pkgDir = join(nodeDir, 'node_modules', CSS_NAME);
  const maps = [
    ...readdirSync(join(pkgDir, 'css'))
      .filter((f) => f.endsWith('.map'))
      .map((f) => `css/${f}`),
    'js/jui.min.js.map',
  ];
  const bad = maps.flatMap((m) =>
    JSON.parse(readFileSync(join(pkgDir, m), 'utf8'))
      .sources.filter((s) => /^(file:|[a-z]:|\/)/i.test(s) || !existsSync(join(pkgDir, dirname(m), s)))
      .map((s) => `${m} -> ${s}`),
  );
  assert(!bad.length, bad.slice(0, 5).join('\n'));
  return `${maps.length} maps`;
});
// Size budget, gzip -9 of the published file: raise a limit in the commit that needs it.
const SIZE_BUDGET_GZIP = {
  'css/all.min.css': 11_500,
  'css/components.min.css': 8_750,
  'css/tokens.min.css': 3_100,
  'js/jui.min.js': 2_300,
};
check('size budget (gzip)', () => {
  const pkgDir = join(nodeDir, 'node_modules', CSS_NAME);
  const sizes = Object.entries(SIZE_BUDGET_GZIP).map(([file, limit]) => {
    const size = gzipSync(readFileSync(join(pkgDir, file)), { level: 9 }).length;
    return { file, size, limit };
  });
  const over = sizes.filter((s) => s.size > s.limit);
  assert(!over.length, over.map((s) => `${s.file}: ${s.size} B > ${s.limit} B`).join('\n'));
  return sizes.map((s) => `${s.file} ${(s.size / 1024).toFixed(1)}/${(s.limit / 1024).toFixed(1)} KB`).join(', ');
});
check('ESM import of tokens.json in Node', () => {
  const r = run('node', ['check.mjs'], nodeDir);
  assert(r.ok, tail(r.out));
  return r.out.trim().split(/\r?\n/).pop();
});

console.log('\nsass + vite project');
const viteDir = project(
  'vite',
  {
    type: 'module',
    dependencies: { [CSS_NAME]: fileDep(cssTgz) },
    devDependencies: { vite: toolVersions.vite, sass: toolVersions.sass },
  },
  {
    'sass-entry.scss': `@use 'pkg:${CSS_NAME}/styles';\n@use 'pkg:${CSS_NAME}/styles/components';\n`,
    'index.html':
      '<!doctype html><html><head><script type="module" src="/main.js"></script></head><body><button class="jui-btn">x</button></body></html>\n',
    'main.js': `import '${CSS_NAME}/css/all.css';\nimport './style.scss';\n`,
    'style.scss': `@use '${CSS_NAME}/styles/components';\n`,
  },
);
const viteInstall = run('npm', NPM_INSTALL, viteDir);
check(`install (vite ${toolVersions.vite}, sass ${toolVersions.sass})`, () =>
  assert(viteInstall.ok, tail(viteInstall.out)),
);
check('sass --pkg-importer=node: pkg:…/styles + …/styles/components', () => {
  const r = run('npx', ['sass', '--pkg-importer=node', '--no-source-map', 'sass-entry.scss', 'sass-out.css'], viteDir);
  assert(r.ok, tail(r.out));
  const css = readFileSync(join(viteDir, 'sass-out.css'), 'utf8');
  assert(css.includes('--jui-') && css.includes('.jui-btn'), 'output lacks tokens or .jui-btn');
  return `${(css.length / 1024).toFixed(1)} KB`;
});
check("vite build: @use '…/styles/components' + import '…/css/all.css'", () => {
  const r = run('npx', ['vite', 'build', '--logLevel', 'warn'], viteDir);
  assert(r.ok, tail(r.out));
  const css = readAll(join(viteDir, 'dist'), '.css');
  assert(css.includes('--jui-') && css.includes('.jui-btn'), 'bundle lacks tokens or .jui-btn');
  return `${(css.length / 1024).toFixed(1)} KB CSS`;
});

console.log('\nangular project');
const ngDeps = Object.fromEntries(
  [
    '@angular/core',
    '@angular/common',
    '@angular/compiler',
    '@angular/platform-browser',
    '@angular/forms',
    '@angular/cdk',
    'rxjs',
    'tslib',
  ].map((n) => [n, toolVersions[n]]),
);
const ngDir = project(
  'angular',
  {
    dependencies: { ...ngDeps, [CSS_NAME]: fileDep(cssTgz), [ANGULAR_NAME]: fileDep(angularTgz) },
    devDependencies: Object.fromEntries(
      ['@angular/cli', '@angular/build', '@angular/compiler-cli', 'typescript'].map((n) => [n, toolVersions[n]]),
    ),
  },
  {
    'angular.json': `${JSON.stringify(
      {
        version: 1,
        cli: { analytics: false },
        projects: {
          app: {
            projectType: 'application',
            root: '',
            sourceRoot: 'src',
            architect: {
              build: {
                builder: '@angular/build:application',
                options: {
                  browser: 'src/main.ts',
                  index: 'src/index.html',
                  tsConfig: 'tsconfig.json',
                  styles: ['src/styles.scss'],
                  outputPath: 'dist',
                },
                configurations: { production: { outputHashing: 'none' } },
                defaultConfiguration: 'production',
              },
            },
          },
        },
      },
      null,
      2,
    )}\n`,
    'tsconfig.json': `${JSON.stringify(
      {
        compilerOptions: {
          strict: true,
          target: 'ES2022',
          module: 'ES2022',
          moduleResolution: 'bundler',
          lib: ['ES2022', 'dom'],
          skipLibCheck: true,
        },
        files: ['src/main.ts'],
        angularCompilerOptions: { strictTemplates: true },
      },
      null,
      2,
    )}\n`,
    'src/index.html':
      '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>pack-test</title></head><body><app-root></app-root></body></html>\n',
    'src/styles.scss': `@use '${CSS_NAME}/styles';\n@use '${CSS_NAME}/styles/components';\n`,
    'src/main.ts': [
      `import { Component, provideZonelessChangeDetection } from '@angular/core';`,
      `import { bootstrapApplication } from '@angular/platform-browser';`,
      `import { JuiCardComponent, JuiChipComponent } from '${ANGULAR_NAME}';`,
      '',
      `@Component({`,
      `  selector: 'app-root',`,
      `  imports: [JuiCardComponent, JuiChipComponent],`,
      '  template: `<jui-card><button juiChip>Live</button></jui-card>`,',
      `})`,
      `class App {}`,
      '',
      `bootstrapApplication(App, { providers: [provideZonelessChangeDetection()] }).catch(console.error);`,
      '',
    ].join('\n'),
  },
);
const ngInstall = run('npm', NPM_INSTALL, ngDir);
check(`install (Angular ${toolVersions['@angular/core']}, CLI ${toolVersions['@angular/cli']}): peers satisfied`, () =>
  assert(ngInstall.ok, tail(ngInstall.out)),
);
check('ng build (production): global @use …/styles + …/styles/components, <button juiChip>, <jui-card>', () => {
  const r = run('npx', ['ng', 'build'], ngDir);
  assert(r.ok, tail(r.out));
  const out = join(ngDir, 'dist', 'browser');
  const css = readAll(out, '.css');
  const js = readAll(out, '.js');
  assert(
    css.includes('--jui-') && css.includes('.jui-chip') && css.includes('.jui-card'),
    'styles lack tokens, .jui-chip or .jui-card',
  );
  assert(js.includes('jui-card'), 'bundle lacks jui-card');
  const warnings = r.out.split(/\r?\n/).filter((l) => /WARNING/.test(l));
  return `${(css.length / 1024).toFixed(1)} KB CSS${warnings.length ? `, ${warnings.length} warning(s): ${warnings[0].trim()}` : ''}`;
});

// ui-kit-angular next to another ui-kit-core version: npm must report a peer conflict.
console.log('\npeer conflict');
check(`${ANGULAR_NAME}@${VERSION} + ${CSS_NAME}@<other> -> ERESOLVE`, () => {
  const other = join(TMP, 'css-other');
  extractTarball(cssTgz, other);
  const pkgFile = join(other, 'package.json');
  const pkg = JSON.parse(readFileSync(pkgFile, 'utf8'));
  pkg.version = '0.0.0-packtest.0';
  writeFileSync(pkgFile, `${JSON.stringify(pkg, null, 2)}\n`);
  const otherTgz = pack(other, true);
  const dir = project('peer', {
    dependencies: { ...ngDeps, [CSS_NAME]: fileDep(otherTgz), [ANGULAR_NAME]: fileDep(angularTgz) },
  });
  const r = run('npm', [...NPM_INSTALL, '--dry-run'], dir);
  assert(!r.ok, 'npm install succeeded; the exact peer did not catch the mismatch');
  assert(
    /ERESOLVE/.test(r.out) && r.out.includes(CSS_NAME),
    `failed, but not with a peer conflict on ${CSS_NAME}:\n${tail(r.out)}`,
  );
  return 'npm refused to install';
});

if (failures.length) {
  console.log(`\n✗ pack-test: ${failures.length} check(s) failed. Temp folder kept: ${TMP}`);
  process.exit(1);
}
if (args.keep) console.log(`\ntemp folder kept: ${TMP}`);
else rmSync(TMP, { recursive: true, force: true });
console.log(`\n✓ pack-test: ${CSS_NAME}@${VERSION} and ${ANGULAR_NAME}@${VERSION} pass`);
