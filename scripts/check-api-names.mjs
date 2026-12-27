#!/usr/bin/env node
// Every export of public-api.ts carries the kit prefix: Jui… (types), JUI_… (constants),
// jui… / provideJui… (functions). Uses the TypeScript checker, so `export *` counts too.

import { createRequire } from 'node:module';
import { join } from 'node:path';
import { ANGULAR_SRC } from './paths.mjs';

const ts = createRequire(import.meta.url)('typescript');

const entry = join(ANGULAR_SRC, 'public-api.ts');
const program = ts.createProgram([entry], {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  noEmit: true,
  skipLibCheck: true,
  types: [],
});
const checker = program.getTypeChecker();
const moduleSymbol = checker.getSymbolAtLocation(program.getSourceFile(entry));
const names = checker.getExportsOfModule(moduleSymbol).map((s) => s.name);

const rules = [
  [/^Jui[A-Z][A-Za-z0-9]*$/, 'class / interface / type'],
  [/^JUI_[A-Z0-9_]+$/, 'constant'],
  [/^(jui|provideJui)[A-Z][A-Za-z0-9]*$/, 'function'],
];
const bad = names.filter((n) => !rules.some(([re]) => re.test(n)));

if (bad.length) {
  console.error(`✗ public-api.ts exports without the kit prefix (Jui… / JUI_… / jui…):\n  ${bad.sort().join('\n  ')}`);
  process.exit(1);
}
console.log(`✓ ${names.length} exports of public-api.ts carry the kit prefix`);
