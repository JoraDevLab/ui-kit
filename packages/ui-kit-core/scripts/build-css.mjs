#!/usr/bin/env node
// SCSS entry points -> css/<name>.css and .min.css (autoprefixer, then cssnano), with source maps,
// for hosts without Sass. Runs in `prepack`, so every tarball carries css/.

import autoprefixer from 'autoprefixer';
import cssnano from 'cssnano';
import postcss from 'postcss';
import * as sass from 'sass';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const PKG = join(dirname(fileURLToPath(import.meta.url)), '..');
const STYLES = join(PKG, 'styles');
const OUT = join(PKG, 'css');

const ENTRIES = {
  'tokens.css': '_index.scss',
  'base.css': '_base.scss',
  'ambient.css': '_ambient.scss',
  'ionic-bridge.css': 'tokens/_ionic-bridge.scss',
  'components.css': '_components.scss',
  'prose.css': '_prose.scss',
  'all.css': '_all.scss',
};

const kb = (s) => `${(Buffer.byteLength(s) / 1024).toFixed(1)} KB`;

/** Sass reports sources as absolute file: URLs; the published map must not carry local paths. */
function relativeSources(map) {
  return {
    ...map,
    sources: map.sources.map((s) => relative(OUT, s.startsWith('file:') ? fileURLToPath(s) : s).replace(/\\/g, '/')),
  };
}

const prefix = postcss([autoprefixer()]);
const minify = postcss([cssnano({ preset: ['default', { discardComments: { removeAll: true } }] })]);

export async function buildCss() {
  mkdirSync(OUT, { recursive: true });
  for (const [out, entry] of Object.entries(ENTRIES)) {
    const min = out.replace(/\.css$/, '.min.css');
    const compiled = sass.compile(join(STYLES, entry), {
      style: 'expanded',
      loadPaths: [STYLES],
      sourceMap: true,
      sourceMapIncludeSources: true,
    });

    const full = await prefix.process(compiled.css, {
      from: join(OUT, out),
      to: join(OUT, out),
      map: { prev: relativeSources(compiled.sourceMap), inline: false, sourcesContent: true },
    });
    writeFileSync(join(OUT, out), full.css + '\n');
    writeFileSync(join(OUT, `${out}.map`), full.map.toString());

    const small = await minify.process(full.css, {
      from: join(OUT, out),
      to: join(OUT, min),
      map: { prev: full.map.toJSON(), inline: false, sourcesContent: true },
    });
    writeFileSync(join(OUT, min), small.css);
    writeFileSync(join(OUT, `${min}.map`), small.map.toString());

    for (const w of [...full.warnings(), ...small.warnings()]) console.warn(`  ⚠ ${out}: ${w.toString()}`);
    console.log(`css/${out.padEnd(17)} ${kb(full.css).padStart(8)}   .min ${kb(small.css).padStart(8)}`);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await buildCss();
}
