// Serves the static Storybook under /storybook/ in dev and copies it into dist/. Its assets load by
// relative paths, so the copied index.html redirects /storybook to /storybook/.

import {
  cpSync,
  createReadStream,
  existsSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { basename, extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ANGULAR_SRC, STORYBOOK_STATIC } from '../../scripts/paths.mjs';

/** Where the Storybook lives on the site. */
export const STORYBOOK_PATH = '/storybook/';

/** Storybook's own id rule for a title: 'UI Kit/General/Button' → 'ui-kit-general-button'. */
function storyIdFromTitle(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function* storyFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* storyFiles(path);
    else if (entry.name.endsWith('.stories.ts')) yield path;
  }
}

/**
 * Id of the Storybook docs page a `*.stories.ts` file produces, read from its meta `title`;
 * null unless the meta has the `autodocs` tag (no docs page to link to).
 */
function storyDocsId(file) {
  const source = readFileSync(file, 'utf8');
  // The meta title is the one with a hierarchy ('UI Kit/General/Button'); args may carry
  // plain `title:` values of their own.
  const title = source.match(/\btitle:\s*['"]([^'"]*\/[^'"]*)['"]/)?.[1];
  if (!title || !/\btags:\s*\[[^\]]*['"]autodocs['"]/.test(source)) return null;
  return `${storyIdFromTitle(title)}--docs`;
}

/** Component folder name (the default docs slug) → id of its Storybook docs page. */
export function storybookDocsIds() {
  const ids = {};
  for (const file of storyFiles(ANGULAR_SRC)) {
    const id = storyDocsId(file);
    if (id) ids[basename(file, '.stories.ts')] = id;
  }
  return ids;
}

/** Site link to the Storybook docs page of the component in `componentDir`, or null if none. */
export function storybookDocsHref(componentDir) {
  for (const name of readdirSync(componentDir)) {
    if (!name.endsWith('.stories.ts')) continue;
    const id = storyDocsId(join(componentDir, name));
    if (id) return `${STORYBOOK_PATH}?path=/docs/${id}`;
  }
  return null;
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.map': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

/** Without a Storybook build, a production build (DOCS_SITE_URL set) fails; a local one warns. */
export function storybook() {
  const built = () => existsSync(join(STORYBOOK_STATIC, 'index.html'));
  const missing = `no Storybook build in ${STORYBOOK_STATIC}; run \`npm run build-storybook\` in the kit root`;

  return {
    name: 'jui-storybook',
    hooks: {
      'astro:server:setup': ({ server, logger }) => {
        if (!built()) logger.warn(`${missing}, ${STORYBOOK_PATH} will answer 404.`);
        server.middlewares.use((req, res, next) => {
          const url = new URL(req.url ?? '/', 'http://localhost');
          if (url.pathname === STORYBOOK_PATH.slice(0, -1)) {
            res.writeHead(301, { Location: STORYBOOK_PATH + url.search });
            return res.end();
          }
          if (!url.pathname.startsWith(STORYBOOK_PATH)) return next();
          const rel = normalize(decodeURIComponent(url.pathname.slice(STORYBOOK_PATH.length)) || 'index.html');
          if (rel.startsWith('..') || rel.includes(`${sep}..`)) return next();
          let file = join(STORYBOOK_STATIC, rel);
          if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
          if (!existsSync(file)) return next();
          res.setHeader('Content-Type', MIME[extname(file)] ?? 'application/octet-stream');
          createReadStream(file).pipe(res);
        });
      },
      'astro:build:done': ({ dir, logger }) => {
        if (!built()) {
          if (process.env.DOCS_SITE_URL) throw new Error(`[docs-site] ${missing}.`);
          logger.warn(`${missing}; the build has no ${STORYBOOK_PATH} and its links will answer 404.`);
          return;
        }
        const out = join(fileURLToPath(dir), STORYBOOK_PATH);
        rmSync(out, { recursive: true, force: true });
        // Source maps are for debugging the kit, not for visitors.
        cpSync(STORYBOOK_STATIC, out, { recursive: true, filter: (src) => !src.endsWith('.map') });
        const index = join(out, 'index.html');
        const html = readFileSync(index, 'utf8');
        if (!/<head>/.test(html)) throw new Error(`[docs-site] no <head> in ${index}`);
        const slashless = JSON.stringify(STORYBOOK_PATH.slice(0, -1));
        const redirect =
          `<script>if(location.pathname===${slashless})` +
          `location.replace(${JSON.stringify(STORYBOOK_PATH)}+location.search+location.hash)</script>`;
        writeFileSync(index, html.replace('<head>', `<head><base href="${STORYBOOK_PATH}">${redirect}`));
        logger.info(`copied Storybook into ${STORYBOOK_PATH}`);
      },
    },
  };
}
