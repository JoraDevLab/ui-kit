#!/usr/bin/env node
// package-lock.json matches the package.json of the root and every workspace, or `npm ci` fails.
// Reads JSON only. Fix: `npm install --package-lock-only --ignore-scripts`.

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { KIT_ROOT } from './paths.mjs';

/** Dependency fields npm copies from package.json into the lock entry of a workspace. */
const FIELDS = ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies'];

/**
 * @param {string} root folder with package.json and package-lock.json
 * @returns {string[]} errors, empty when the lock is in sync
 */
export function checkLock(root) {
  const readJson = (p) => JSON.parse(readFileSync(join(root, p), 'utf8'));
  const errors = [];
  if (!existsSync(join(root, 'package-lock.json'))) return ['package-lock.json is missing'];
  const lock = readJson('package-lock.json');
  const pkg = readJson('package.json');
  if (lock.lockfileVersion !== 3) errors.push(`lockfileVersion is ${lock.lockfileVersion}, expected 3`);
  const entries = lock.packages ?? {};

  // Workspace folders, as npm expands the `workspaces` globs (only `dir/*` and plain paths here).
  const workspaces = [];
  for (const pattern of pkg.workspaces ?? []) {
    if (pattern.endsWith('/*')) {
      const base = pattern.slice(0, -2);
      for (const d of existsSync(join(root, base)) ? readdirSync(join(root, base)) : []) {
        if (existsSync(join(root, base, d, 'package.json'))) workspaces.push(`${base}/${d}`);
      }
    } else if (existsSync(join(root, pattern, 'package.json'))) {
      workspaces.push(pattern);
    }
  }

  for (const key of ['', ...workspaces]) {
    const label = key || '<root>';
    const manifest = readJson(join(key, 'package.json'));
    const entry = entries[key];
    if (!entry) {
      errors.push(`${label}: no entry in the lock`);
      continue;
    }
    if (key && entry.version !== manifest.version) {
      errors.push(`${label}: version ${manifest.version} in package.json, ${entry.version} in the lock`);
    }
    for (const field of FIELDS) {
      const want = manifest[field] ?? {};
      const have = entry[field] ?? {};
      for (const name of new Set([...Object.keys(want), ...Object.keys(have)])) {
        if (want[name] !== have[name]) {
          errors.push(
            `${label}: ${field}["${name}"] is ${JSON.stringify(want[name])} in package.json, ${JSON.stringify(have[name])} in the lock`,
          );
          continue;
        }
        if (field === 'peerDependencies') continue; // provided by whoever installs the package
        // Resolvable the way Node resolves it: the workspace's own node_modules, then the root's.
        const found = [key && `${key}/node_modules/${name}`, `node_modules/${name}`].some((p) => p && entries[p]);
        if (!found) errors.push(`${label}: ${field}["${name}"] has no installed entry in the lock`);
      }
    }
    if (key) {
      const link = entries[`node_modules/${manifest.name}`];
      if (!link?.link || link.resolved !== key) {
        errors.push(`${label}: node_modules/${manifest.name} is not a link to ${key} in the lock`);
      }
    }
  }
  return errors;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const errors = checkLock(KIT_ROOT);
  if (errors.length) {
    console.error(errors.map((e) => `✗ ${e}`).join('\n'));
    console.error('package-lock.json is out of sync with package.json: npm ci would fail. Regenerate the lock.');
    process.exit(1);
  }
  console.log('✓ package-lock.json matches package.json of the kit root and its workspaces');
}
