#!/usr/bin/env node
// prepublishOnly: blocks `npm publish` of a package folder. A release publishes tarballs, which
// run no lifecycle scripts.
const name = process.env.npm_package_name ?? 'this package';
console.error(
  `✗ ${name}: do not publish this folder.\n` +
    '  Publish the checked tarball from .release/ at the kit root (scripts/release.mjs publish).',
);
process.exit(1);
