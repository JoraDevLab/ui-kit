// Kit paths, all relative to the kit root.

import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Absolute path of the kit root, the folder of the workspace package.json. */
export const KIT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** @joradev/ui-kit-core: published from this folder. */
export const CORE_PACKAGE = join(KIT_ROOT, 'packages/ui-kit-core');
/** @joradev/ui-kit-angular: sources here, published from its dist/ (ng-packagr). */
export const ANGULAR_PACKAGE = join(KIT_ROOT, 'packages/ui-kit-angular');
export const ANGULAR_SRC = join(ANGULAR_PACKAGE, 'src');
export const ANGULAR_DIST = join(ANGULAR_PACKAGE, 'dist');
/** Static Storybook build of the Angular package (build-storybook outputDir). */
export const STORYBOOK_STATIC = join(ANGULAR_PACKAGE, 'storybook-static');

/** Resolves a kit-root-relative path (e.g. a docs-site `<Demo src>`) to an absolute path. */
export function fromKitRoot(path) {
  return resolve(KIT_ROOT, path);
}
