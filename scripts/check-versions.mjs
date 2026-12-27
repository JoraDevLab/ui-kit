#!/usr/bin/env node
// Both packages, the core peer of ui-kit-angular and the docs-site dependencies carry one
// version: npm links a workspace only on an exact match, otherwise it goes to the registry.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { KIT_ROOT } from './paths.mjs';

const read = (p) => JSON.parse(readFileSync(join(KIT_ROOT, p), 'utf8'));
const css = read('packages/ui-kit-core/package.json');
const ng = read('packages/ui-kit-angular/package.json');
const docs = read('docs-site/package.json');
const v = css.version;

const checks = [
  ['packages/ui-kit-angular version', ng.version],
  ['packages/ui-kit-angular peerDependencies["@joradev/ui-kit-core"]', ng.peerDependencies?.['@joradev/ui-kit-core']],
  ['docs-site dependencies["@joradev/ui-kit-core"]', docs.dependencies?.['@joradev/ui-kit-core']],
  ['docs-site dependencies["@joradev/ui-kit-angular"]', docs.dependencies?.['@joradev/ui-kit-angular']],
];

const errors = checks
  .filter(([, got]) => got !== v)
  .map(([what, got]) => `${what} is ${got === undefined ? 'missing' : `"${got}"`}, expected "${v}"`);
if (errors.length) {
  console.error(`✗ kit versions differ from @joradev/ui-kit-core ${v}:\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log(`✓ kit version ${v}: ui-kit-core, ui-kit-angular, peer and docs-site agree`);
