#!/usr/bin/env node
// Releases both packages with one version; run without arguments for the list of commands.

import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ANGULAR_DIST, ANGULAR_PACKAGE, CORE_PACKAGE, KIT_ROOT } from './paths.mjs';

const CSS_NAME = '@joradev/ui-kit-core';
const ANGULAR_NAME = '@joradev/ui-kit-angular';
const RELEASE_DIR = join(KIT_ROOT, '.release');
const RELEASE_BRANCH = 'main';
/** The 5 version fields of the kit, each with its number of `"<V>"` occurrences. */
const VERSION_FILES = {
  'packages/ui-kit-core/package.json': 1,
  'packages/ui-kit-angular/package.json': 2, // version, peerDependencies["@joradev/ui-kit-core"]
  'docs-site/package.json': 2, // both dependencies
};
/** Files of the release commit, relative to the kit root. */
const COMMIT_FILES = [...Object.keys(VERSION_FILES), 'package-lock.json'];
const IS_WIN = process.platform === 'win32';
const SEMVER = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;

const tagName = (v) => `v${v}`;
const commitMessage = (v) => `ui-kit: release v${v}`;
const distTag = (v) => (v.includes('-') ? 'next' : 'latest');
const tarball = (name, v) => join(RELEASE_DIR, `${name.slice(1).replace('/', '-')}-${v}.tgz`);

class ReleaseError extends Error {}

function fail(message) {
  throw new ReleaseError(message);
}

function quote(arg) {
  return /[\s"&|<>^]/.test(arg) ? `"${arg.replace(/"/g, '\\"')}"` : arg;
}

/** Runs a command: `inherit` streams, otherwise `out` is stdout and `all` is stdout + stderr. */
function run(cmd, args, { cwd = KIT_ROOT, inherit = false } = {}) {
  const r = spawnSync(IS_WIN ? [cmd, ...args].map(quote).join(' ') : cmd, IS_WIN ? [] : args, {
    cwd,
    shell: IS_WIN,
    encoding: 'utf8',
    stdio: inherit ? 'inherit' : 'pipe',
    env: { ...process.env, NG_CLI_ANALYTICS: 'false' },
    maxBuffer: 64 * 1024 * 1024,
  });
  return { ok: r.status === 0, out: (r.stdout ?? '').trim(), all: `${r.stdout ?? ''}${r.stderr ?? ''}`.trim() };
}

function mustRun(cmd, args, opts = {}) {
  const shown = `${cmd} ${args.join(' ')}`;
  console.log(`  $ ${shown}${opts.cwd && opts.cwd !== KIT_ROOT ? `   (in ${rel(opts.cwd)})` : ''}`);
  const r = run(cmd, args, opts);
  if (!r.ok) fail(`${shown} failed${r.all ? `:\n${r.all}` : ''}`);
  return r.out;
}

const rel = (p) => p.slice(KIT_ROOT.length + 1).replace(/\\/g, '/') || '.';
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const currentVersion = () => readJson(join(CORE_PACKAGE, 'package.json')).version;

function step(title) {
  console.log(`\n▶ ${title}`);
}

/** Problem that is an error in a real run and a warning with --dry-run. */
function strict(ctx, message) {
  if (ctx.dryRun) console.log(`  ⚠ ${message} (--dry-run: warning only)`);
  else fail(message);
}

/** Changed tracked files inside the kit, relative to its root. */
function dirtyFiles() {
  const out = mustQuiet('git', ['diff', 'HEAD', '--name-only', '--relative']);
  return out ? out.split(/\r?\n/) : [];
}

function mustQuiet(cmd, args) {
  const r = run(cmd, args);
  if (!r.ok) fail(`${cmd} ${args.join(' ')} failed:\n${r.all}`);
  return r.out;
}

function checkCleanTree(ctx) {
  const dirty = dirtyFiles();
  if (!dirty.length) return console.log('  ✓ tree is clean (tracked files)');
  strict(
    ctx,
    `tracked files with changes: ${dirty.slice(0, 8).join(', ')}${dirty.length > 8 ? ` (+${dirty.length - 8})` : ''}`,
  );
}

function checkBranch(ctx) {
  const branch = mustQuiet('git', ['rev-parse', '--abbrev-ref', 'HEAD']);
  if (branch === RELEASE_BRANCH) console.log(`  ✓ branch ${branch}`);
  else strict(ctx, `branch is ${branch}, releases go from ${RELEASE_BRANCH}`);
}

function checkWhoami(ctx) {
  const r = run('npm', ['whoami']);
  if (r.ok) console.log(`  ✓ npm user ${r.out}`);
  else strict(ctx, 'npm whoami failed: not logged in to npm');
}

/** true if <name>@<v> is already in the registry. A 404 of the whole package means "free". */
function isPublished(name, v) {
  const r = run('npm', ['view', `${name}@${v}`, 'version']);
  if (r.ok) return r.out.split(/\r?\n/).pop().trim() === v;
  if (/E404|404 Not Found/i.test(r.all)) return false;
  fail(`npm view ${name}@${v} failed (network?):\n${r.all}`);
}

function checkVersionFree(v) {
  for (const name of [CSS_NAME, ANGULAR_NAME]) {
    if (isPublished(name, v)) fail(`${name}@${v} is already published; pick the next version`);
  }
  console.log(`  ✓ ${v} is free in the registry for both packages`);
}

function checkSemver(v) {
  if (!v || !SEMVER.test(v)) fail(`"${v ?? ''}" is not a version like 0.1.0 or 0.1.0-alpha.3`);
}

/** Replaces every `"<OLD>"` with `"<V>"` in the 5 kit version fields. */
function bump(ctx, v) {
  checkSemver(v);
  const old = currentVersion();
  step(`prechecks for bump ${old} -> ${v}`);
  if (old === v) fail(`the kit is already at ${v}`);
  checkCleanTree(ctx);
  checkBranch(ctx);
  checkVersionFree(v);

  step(`version in the kit: ${old} -> ${v}`);
  const needle = `"${old}"`;
  const contents = {};
  for (const [file, expected] of Object.entries(VERSION_FILES)) {
    const text = readFileSync(join(KIT_ROOT, file), 'utf8');
    const found = text.split(needle).length - 1;
    if (found !== expected)
      fail(`${file}: ${needle} occurs ${found} times, expected ${expected}; fix by hand, then rerun`);
    // keeps the reverse replacement (the undo of a dry run) exact
    if (text.includes(`"${v}"`)) fail(`${file} already contains "${v}"; fix by hand, then rerun`);
    contents[file] = text.split(needle).join(`"${v}"`);
  }
  for (const [file, text] of Object.entries(contents)) {
    writeFileSync(join(KIT_ROOT, file), text);
    console.log(`  ✓ ${file}`);
  }
  // The kit lock records the workspace versions; `npm ci` in the kit repository fails if it is stale.
  mustRun('npm', ['install', '--package-lock-only', '--ignore-scripts', '--no-audit', '--no-fund']);
  mustRun('node', ['scripts/check-versions.mjs']);
}

/** Test, build, release files, tarballs, pack-test. */
function pack(ctx) {
  const v = currentVersion();
  step(`prechecks for pack ${v}`);
  checkBranch(ctx);

  step('build');
  mustRun('npm', ['test']);
  mustRun('npx', ['ng', 'build'], { cwd: ANGULAR_PACKAGE, inherit: true });
  // ng-packagr takes no assets from outside the package (README.md is an ng-package.json asset);
  // ui-kit-core copies the same LICENSE in its own prepack.
  copyFileSync(join(KIT_ROOT, 'LICENSE'), join(ANGULAR_DIST, 'LICENSE'));
  console.log('  ✓ LICENSE copied to packages/ui-kit-angular/dist');

  step('tarballs and pack-test');
  rmSync(RELEASE_DIR, { recursive: true, force: true });
  mkdirSync(RELEASE_DIR);
  mustRun('npm', ['pack', '--pack-destination', '../../.release'], { cwd: CORE_PACKAGE });
  mustRun('npm', ['pack', '--pack-destination', '../../../.release'], { cwd: ANGULAR_DIST });
  const css = tarball(CSS_NAME, v);
  const angular = tarball(ANGULAR_NAME, v);
  const made = readdirSync(RELEASE_DIR).sort();
  const expected = [css, angular].map((p) => p.slice(RELEASE_DIR.length + 1)).sort();
  if (JSON.stringify(made) !== JSON.stringify(expected))
    fail(`.release/ holds ${made.join(', ')}, expected ${expected.join(', ')}`);
  mustRun('node', ['scripts/pack-test.mjs', '--css', css, '--angular', angular], { inherit: true });
  console.log(`  ✓ .release/: ${made.join(', ')}`);
}

function requireTarballs(v) {
  for (const name of [CSS_NAME, ANGULAR_NAME]) {
    if (!existsSync(tarball(name, v))) fail(`${rel(tarball(name, v))} is missing; run pack first`);
  }
}

/** Commits the kit files only, with an explicit list. */
function commit(ctx) {
  const v = currentVersion();
  step(`commit "${commitMessage(v)}"`);
  checkBranch(ctx);
  requireTarballs(v);
  const staged = mustQuiet('git', ['diff', '--cached', '--name-only', '--relative']);
  const extra = staged ? staged.split(/\r?\n/).filter((f) => !COMMIT_FILES.includes(f)) : [];
  if (extra.length) fail(`other files are already staged: ${extra.join(', ')}; unstage them first`);
  if (ctx.dryRun) {
    console.log(`  would run: git add ${COMMIT_FILES.join(' ')}`);
    console.log(`  would run: git commit -m "${commitMessage(v)}"`);
    return;
  }
  mustRun('git', ['add', '--', ...COMMIT_FILES]);
  mustRun('git', ['commit', '-m', commitMessage(v)]);
}

/** ui-kit-core first, then ui-kit-angular. Idempotent: an already published package is skipped. */
function publish(ctx) {
  const v = currentVersion();
  const tag = distTag(v);
  step(`publish ${v} with --tag ${tag}`);
  requireTarballs(v);
  checkWhoami(ctx);
  checkBranch(ctx);
  const subject = mustQuiet('git', ['log', '-50', '--format=%s']).split(/\r?\n/);
  if (!subject.includes(commitMessage(v)))
    strict(ctx, `no "${commitMessage(v)}" commit in the last 50; run commit first`);
  for (const name of [CSS_NAME, ANGULAR_NAME]) {
    const file = rel(tarball(name, v));
    if (isPublished(name, v)) {
      console.log(`  ✓ ${name}@${v} is already published, skipped`);
      continue;
    }
    if (ctx.dryRun) {
      console.log(`  would run: npm publish ${file} --tag ${tag}`);
      continue;
    }
    // stdio inherited: npm asks for the OTP itself.
    mustRun('npm', ['publish', file, '--tag', tag], { inherit: true });
  }
  if (!ctx.dryRun) {
    for (const name of [CSS_NAME, ANGULAR_NAME]) {
      const got = mustQuiet('npm', ['view', `${name}@${tag}`, 'version']);
      if (got !== v) fail(`${name}@${tag} is ${got}, expected ${v}`);
      console.log(`  ✓ ${name}@${tag} = ${v}`);
    }
  }
}

/** Tags HEAD with an annotated tag, removes .release/. */
function tag(ctx) {
  const v = currentVersion();
  const name = tagName(v);
  step(`tag ${name} and clean up`);
  if (!ctx.dryRun) {
    for (const pkg of [CSS_NAME, ANGULAR_NAME]) {
      if (!isPublished(pkg, v)) fail(`${pkg}@${v} is not published; run publish first`);
    }
  }
  const existing = run('git', ['rev-parse', '-q', '--verify', `refs/tags/${name}`]);
  if (ctx.dryRun) {
    console.log(existing.ok ? `  tag ${name} already exists` : `  would run: git tag -a ${name} -m ${name}`);
    console.log('  would remove .release/');
    return;
  }
  if (existing.ok) {
    const head = mustQuiet('git', ['rev-parse', 'HEAD']);
    const at = mustQuiet('git', ['rev-list', '-n', '1', name]);
    if (at !== head) fail(`tag ${name} exists and points to ${at.slice(0, 8)}, not HEAD`);
    // `git push --follow-tags` skips lightweight tags.
    if (mustQuiet('git', ['cat-file', '-t', `refs/tags/${name}`]) !== 'tag')
      fail(`tag ${name} is a lightweight tag; delete it (git tag -d ${name}) and rerun`);
    console.log(`  ✓ tag ${name} already on HEAD`);
  } else {
    mustRun('git', ['tag', '-a', name, '-m', name]);
  }
  rmSync(RELEASE_DIR, { recursive: true, force: true });
  console.log('  ✓ .release/ removed');
  console.log(`  git push origin ${RELEASE_BRANCH} --follow-tags is up to you`);
}

function all(ctx, v) {
  checkSemver(v);
  const old = currentVersion();
  step(`prechecks for all ${v}${ctx.dryRun ? ' --dry-run' : ''}`);
  checkWhoami(ctx);
  bump(ctx, v);
  pack(ctx);
  commit(ctx);
  publish(ctx);
  tag(ctx);
  if (ctx.dryRun) {
    console.log(`\n✓ dry run of ${v} done. Tarballs are in .release/. To undo the bump (from the kit root):`);
    console.log(
      `  sed -i 's/"${v}"/"${old}"/g' ${Object.keys(VERSION_FILES).join(' ')} && git checkout -- package-lock.json`,
    );
  }
}

const USAGE = `usage: node scripts/release.mjs <command> [--dry-run]
  bump <V>   set version V in both packages and the docs site, refresh the lock
  pack       test, build, make the tarballs in .release/, run pack-test
  commit     commit the version files and the lock
  publish    publish the tarballs (ui-kit-core first)
  tag        annotated tag ${tagName('<V>')} on HEAD, remove .release/
  all <V>    all of the above in order
  --dry-run  bump and pack for real; only print commit, publish and tag`;

const argv = process.argv.slice(2);
const ctx = { dryRun: argv.includes('--dry-run') };
const [cmd, arg, ...rest] = argv.filter((a) => a !== '--dry-run');
const unknown = argv.find((a) => a.startsWith('--') && a !== '--dry-run');
const commands = { bump, pack, commit, publish, tag, all };
const takesVersion = cmd === 'bump' || cmd === 'all';

if (!commands[cmd] || unknown || rest.length || (takesVersion ? !arg : arg)) {
  console.error(USAGE);
  process.exit(2);
}

try {
  commands[cmd](ctx, arg);
  if (!ctx.dryRun) console.log(`\n✓ ${cmd} done`);
} catch (e) {
  if (!(e instanceof ReleaseError)) throw e;
  console.error(`\n✗ ${e.message}`);
  process.exit(1);
}
