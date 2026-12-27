#!/usr/bin/env node
// Builds css/ and js/jui.min.js; runs in `prepack`.

import { buildCss } from './build-css.mjs';
import { buildJs } from './build-js.mjs';

await buildCss();
await buildJs();
