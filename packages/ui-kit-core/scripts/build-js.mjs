#!/usr/bin/env node
// js/jui.js -> js/jui.min.js (+ .map) for hosts without a bundler; target from browserslist.

import browserslist from 'browserslist';
import * as esbuild from 'esbuild';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const PKG = join(dirname(fileURLToPath(import.meta.url)), '..');
const JS = join(PKG, 'js');

/** esbuild engine names for browserslist ids; browsers esbuild does not know are skipped. */
const ENGINES = { chrome: 'chrome', edge: 'edge', firefox: 'firefox', safari: 'safari', ios_saf: 'ios' };

/** Converts browserslist to an esbuild `target`: the lowest version of every browser, e.g. ['chrome111', 'ios16.2']. */
function esbuildTargets() {
  const lowest = new Map();
  for (const entry of browserslist(undefined, { path: PKG })) {
    const [id, range] = entry.split(' ');
    const engine = ENGINES[id];
    if (!engine) continue;
    const version = range.split('-')[0];
    const prev = lowest.get(engine);
    if (prev === undefined || parseFloat(version) < parseFloat(prev)) lowest.set(engine, version);
  }
  return [...lowest].map(([engine, version]) => `${engine}${version}`);
}

export async function buildJs() {
  const target = esbuildTargets();
  await esbuild.build({
    entryPoints: [join(JS, 'jui.js')],
    outfile: join(JS, 'jui.min.js'),
    format: 'esm',
    minify: true,
    sourcemap: true,
    target,
    logLevel: 'warning',
  });
  const size = (f) => `${(readFileSync(join(JS, f)).length / 1024).toFixed(1)} KB`;
  console.log(
    `js/jui.js            ${size('jui.js').padStart(8)}   .min ${size('jui.min.js').padStart(8)}   (${target.join(', ')})`,
  );
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await buildJs();
}
