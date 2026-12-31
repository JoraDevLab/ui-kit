# jui UI kit

[![@joradev/ui-kit-core version](https://img.shields.io/npm/v/@joradev/ui-kit-core/next?label=@joradev%2Fui-kit-core)](https://www.npmjs.com/package/@joradev/ui-kit-core)
[![@joradev/ui-kit-angular version](https://img.shields.io/npm/v/@joradev/ui-kit-angular/next?label=@joradev%2Fui-kit-angular)](https://www.npmjs.com/package/@joradev/ui-kit-angular)
[![MIT license](https://img.shields.io/npm/l/@joradev/ui-kit-core)](./LICENSE)

The jui design system, published as two npm packages. Both are released together, with one
version.

Documentation: <https://ui-kit.jora.dev>

| Package | What | When to use |
|---|---|---|
| [`@joradev/ui-kit-core`](./packages/ui-kit-core) | Tokens, themes, `.jui-*` component classes (SCSS and compiled CSS), optional `jui.js`, theme snippet | Any stack: plain HTML, Astro, MkDocs, another framework |
| [`@joradev/ui-kit-angular`](./packages/ui-kit-angular) | Angular 20 standalone components on top of these classes | Angular apps, together with `@joradev/ui-kit-core` |

```bash
npm install @joradev/ui-kit-core@next                                # CSS only
npm install @joradev/ui-kit-angular@next @joradev/ui-kit-core@next   # Angular
```

The current versions are prereleases, published under the npm dist-tag `next`: install them
with `@next`. Without a tag npm installs `latest`, which prereleases do not update.

`@joradev/ui-kit-angular` requires exactly the same version of `@joradev/ui-kit-core`. Usage is in
each package's README; the documentation site is in [`docs-site`](./docs-site).

## Layout

| Path | What |
|---|---|
| `packages/ui-kit-core` | `@joradev/ui-kit-core`, published from this folder |
| `packages/ui-kit-angular` | `@joradev/ui-kit-angular`, published from `dist/` (ng-packagr) |
| `docs-site` | Documentation site (Astro Starlight), private |
| `scripts` | Kit scripts: versions, token manifest, pack test, release (`scripts/release.mjs`) |
| `LICENSE` | Common to both packages, copied into each tarball |

## Setup

- Node `22.23.4` or newer (`.nvmrc`; `engine-strict` is on, so an older Node fails the install).
- [Git LFS](https://git-lfs.com/) for the screenshot baselines: install it and run
  `git lfs install` before cloning.
- `npm ci` in the repository root.
- Story tests need Docker; unit tests need Chrome; `test:tokens` needs Playwright's Chromium
  (`npx playwright install chromium`).

## Development

All commands run from the kit root (this folder). Kit scripts compute paths from the kit root
only, so they behave the same whether the kit is its own repository or a folder inside another
one.

```bash
npm run build         # ui-kit-core (css/, jui.min.js), then ui-kit-angular (dist/)
npm test              # versions, API names, lock, token manifest, ESLint, Prettier
npm run pack-test     # installs the real tarballs in temp projects; slow, uses the registry cache
```

### Storybook

Component documentation and live examples are available in Storybook:

```bash
npm run storybook
```

Storybook loads the kit's fonts itself from `@fontsource` (`packages/ui-kit-angular/.storybook/fonts.css`,
devDependencies), so stories and their screenshot baselines show the real typefaces offline.

### Documentation site

```bash
npm run docs:dev      # Astro dev server for docs-site
npm run docs:build    # Storybook, then the static site into docs-site/dist
npm run docs:check    # generate the component pages, check API coverage, exit 1 on errors (no Astro)
```

Canonical URLs, the sitemap and `robots.txt` use `https://ui-kit.jora.dev`; `DOCS_SITE_URL`
overrides it, for example for a preview deploy.

The site serves the kit's Storybook under `/storybook/` (`docs-site/scripts/storybook.mjs`): the
build copies `packages/ui-kit-angular/storybook-static` into `dist/storybook/`, and `docs:dev`
serves it from there. With `DOCS_SITE_URL` set, the build fails if Storybook is not built; links
must keep the trailing slash, since Storybook loads its assets by relative paths.

Component pages are generated; `docs-site/src/content/docs/components/<name>.mdx` is
git-ignored and rewritten on every dev start, build and source change. Write the sources
next to the component:

| File | Holds |
| --- | --- |
| `doc/index.en-US.md` | the page; front-matter `title`, `description`, `type` (sidebar group), `order`, optional `slug` (default: the folder name) |
| `demo/<id>.md` | one example: front-matter `title`, `order`, then the text above it |
| `demo/<id>.ts` | the example component, rendered live and shown as source |

Directives in `doc/index.en-US.md`:

- `<!-- api: JuiSelectComponent -->`: the inputs/outputs table, from compodoc. Descriptions
  are the JSDoc of each `input()`/`output()`; `@default` overrides a default that reads
  badly as code. An interface name gives its fields.
- `<!-- styling-hooks: select -->` above the token table: the table must list every
  `--jui-*` token that `packages/ui-kit-core/styles/components/_select.scss` reads, and
  nothing else. `--jui-sp-1 … --jui-sp-5` covers the steps between.
- `<!-- examples -->`: where the demos go; by default they go before `## API`.
- `<!-- covers: JuiButtonVariant -->`: the page documents these exports without an API table.
  Each name must also appear in the text. In a guide (`.mdx`) write
  `{/* covers: JuiThemeService */}`.

**Coverage.** Every export of `public-api.ts` needs a page: a component page or a guide that
names it in an `api` or `covers` directive, or has a heading that is exactly the name
(``### `JuiNavSection` ``). A new export without one fails `docs:check` and the build. Types in
API tables link to such headings.

The text is MDX: `{`, `}` and a bare `<` outside code need escaping. Demos import the kit
by relative path and use only kit components and inline styles, since the Code tab is what
readers copy. Storybook renders the same files as the `Docs: …` stories (`demoStory()` in
`packages/ui-kit-angular/.storybook/demo-story.ts`), tagged `no-screenshot`; add one for a
new demo. A new page needs a dev-server restart to appear in the sidebar.

### Testing

#### Unit tests (Karma + Jasmine)

Cover the logic that stories can't: the icon-markup safety invariant, `JuiThemeService`, storage
prefix, and the `ControlValueAccessor` contract of the form controls.

```bash
npm run test:unit                                            # watch mode
npm run test:unit -- --watch=false --browsers=ChromeHeadless   # single run
```

#### Story tests (Playwright + axe)

Every story is opened in a real browser from a **static Storybook build**. Two spec files run
against the same list of stories; two more cover a fixed set of them:

| Spec | What it checks |
| --- | --- |
| `packages/ui-kit-angular/e2e/stories.spec.ts` | Smoke: the story renders, logs no `console.error` / page errors. A11y: [axe-core](https://github.com/dequelabs/axe-core) against WCAG 2.x A/AA on the whole page (so CDK overlays are included). |
| `packages/ui-kit-angular/e2e/screenshots.spec.ts` | Visual regression against stored baselines. **Every** story, one theme (light + `forest`, text scale M), clipped to the smallest area that holds what the story paints, plus 16px for shadows. |
| `packages/ui-kit-angular/e2e/matrix.spec.ts` | A frozen set of stories (tagged `matrix`) screenshotted in several themes. New stories are not added to it: per-theme colours are covered by the token snapshot. |
| `packages/ui-kit-angular/e2e/prose.spec.ts` | Prose rules do not reach kit components: a `.jui-btn` inside `.jui-prose` computes the same styles as outside it. |

```bash
npm run build-storybook   # 1. build the static Storybook the tests read from
npm run test:stories      # 2. run the specs
```

The tests serve `packages/ui-kit-angular/storybook-static` themselves on port 6007 (see
`packages/ui-kit-angular/playwright.config.ts`), so no dev server is needed. **Rebuild Storybook after changing a
component or a story**, otherwise the tests run against the old build.

##### The browser runs in Docker

**Docker must be running.** Global setup (`packages/ui-kit-angular/e2e/docker/global-setup.ts`)
builds the image from `e2e/docker/Dockerfile` (the official Playwright image of the installed
`@playwright/test` version) and starts `playwright run-server` in it through
[testcontainers](https://node.testcontainers.org/). Only the browser runs in the container:

- the runner, the image comparison, the HTML report and the baselines stay on the host, so
  `--update-snapshots` writes straight into `e2e/__screenshots__/` and the report opens locally;
- the container browser reaches the host's Storybook server through the client
  (`connectOptions.exposeNetwork: '<loopback>'`), so `baseURL` stays `127.0.0.1`;
- the first run pulls the base image (~2 GB); later runs reuse it and start in a few seconds.
  A Playwright upgrade builds a new image (`jui-playwright-server:<version>`).

`JUI_SB_LOCAL_BROWSER=1` uses a local browser instead (no Docker; also for `--headed` / `--ui`).
It compares against the baselines of the host OS, see below.

`stories.spec.ts` and `screenshots.spec.ts` cover every story. Run a single story or one spec:

```bash
npm run test:stories -- -g "Toggle / Default"
npm run test:stories -- e2e/screenshots.spec.ts
```

The HTML report is written to `packages/ui-kit-angular/test-results/playwright-report/index.html`
(`npx playwright show-report packages/ui-kit-angular/test-results/playwright-report`).

##### Screenshot baselines

Baselines live in `packages/ui-kit-angular/e2e/__screenshots__/`. Only `lin/` (Docker) is committed,
in [Git LFS](https://git-lfs.com/): install git-lfs and run `git lfs install` before cloning. A clone
made without it holds text pointers instead of images; global setup then stops with an error, and
`git lfs pull` fetches the images. `win/` and `mac/` are git-ignored local baselines for runs
without Docker. The first run without
baselines (a clean checkout for `win/` and `mac/`, a new story for any folder)
reports "A snapshot doesn't exist, writing actual" and fails once while it creates them; the
next run compares. After an **intended** visual change, review the diff in the report and
update:

```bash
npm run test:stories -- e2e/screenshots.spec.ts --update-snapshots=all
```

Use `all`: the default `changed` mode rewrites only baselines that fail, so a change within the
tolerance never reaches the baseline. Unchanged stories are written byte for byte as before, so
`git diff` lists only real changes.

`lin/` is compared with no tolerance (`threshold: 0`, `maxDiffPixels: 0`, both specs): a one-level
colour change fails, so a visual change comes with its new baselines. The only exception is built
into Playwright's comparator, which skips pixels it detects as anti-aliasing. `win/` and `mac/`
allow some noise (`playwright.config.ts`, `matrix.spec.ts`).

Fonts render differently per OS, so baselines are kept per OS **the browser renders on**: the
browser in Docker always renders on Linux, a local browser on the host OS. The config picks the
folder, the commands stay the same:

| Mode | Renders on | Baselines | Run |
| --- | --- | --- | --- |
| Browser in Docker (default) | Linux | `e2e/__screenshots__/lin/` | `npm run test:stories` |
| Local browser on Linux | Linux | `e2e/__screenshots__/lin/` | `JUI_SB_LOCAL_BROWSER=1 npm run test:stories` |
| Local browser on Windows | Windows | `e2e/__screenshots__/win/` (local only, git-ignored) | `JUI_SB_LOCAL_BROWSER=1 npm run test:stories` |
| Local browser on macOS | macOS | `e2e/__screenshots__/mac/` (local only, git-ignored) | `JUI_SB_LOCAL_BROWSER=1 npm run test:stories` |

A local Linux browser shares `lin/` with Docker. It matches when it is Playwright's own Chromium
of the installed version with its system deps (`npx playwright install --with-deps chromium`,
not a system Chrome), ideally on Ubuntu 24.04 like the image. Update `lin/` from Docker, the
reference for that folder.

PowerShell: `$env:JUI_SB_LOCAL_BROWSER=1; npm run test:stories` (and `Remove-Item Env:JUI_SB_LOCAL_BROWSER`
afterwards, the variable stays set in the session). `lin/` is the reference: after an intended
visual change update it from Docker. Local `win/` and `mac/` baselines are only for your own
debugging; regenerate them from a commit whose `lin/` passes.

##### Same pixels on every machine

The Docker image alone does not guarantee that. Three things are needed on top of it:

- `--disable-skia-runtime-opts` (`RENDER_ARGS` in the Playwright config). Skia picks code paths
  by CPU features, and a container sees the host CPU: with AVX2 some gradient pixels differ by
  one level from a machine or VM without it.
- `--disable-partial-raster` (same place). Without it the edges of an element depend on the timing
  of its CSS transitions, so two runs on one machine differ.
- No OS fonts for text. Glyphs missing from the `@fontsource` fonts go to the DejaVu fallback in
  `.storybook/fonts.css`; `screenshots.spec.ts` fails a story that still takes an OS font, other
  than Noto Color Emoji and Liberation Sans (both come with Playwright's system deps). Add the
  missing range to the fallback. Emoji can still differ on a Linux host with another emoji font
  version.

The image is `linux/amd64` on x86 hosts. An arm64 host builds an arm64 image, which has not been
compared with these baselines.

How the screenshots stay stable and what they cover:

- All toolbar globals are pinned in the URL, and the test asserts `data-mode`, `data-palette`
  and `data-text-scale` on `<html>`. Looping animations are cancelled; finite animations and
  transitions are awaited before the area is measured.
- A story that paints nothing is skipped rather than baselined, since an empty PNG would pass
  forever. The skip is listed in the report and usually means the story itself is broken.
- To opt a story out, put `tags: ['no-screenshot']` on its meta or on the story (random or
  time-driven content). The tag is read from Storybook's `index.json`.
- Overlay stories (Modal, ConfirmationModal) are clipped to the dialog; BottomSheet and Overview
  come out nearly full-viewport because their own story frames are that large.

##### Known accessibility violations

Axe runs every story in two themes, each with all toolbar globals pinned (variant `standard`,
text scale M, normal contrast, emoji icons): **light + `violet`** and **dark + `forest`**. The test
checks that `<html>` carries the expected `data-mode` and `data-palette` before running axe. The
smoke checks (story renders, no console errors) run once per story, in light + `violet` only.
Screenshots use a third combination, light + `forest`. The `ocean` and `ember` palettes, light +
`forest`, dark + `violet` and the high-contrast variant are not checked by axe.

Violations that are understood but not yet fixed are listed in `KNOWN_VIOLATIONS` at the top of
`packages/ui-kit-angular/e2e/stories.spec.ts`, per theme (theme name to story id to axe rule ids),
each with a comment giving the reason. An entry is tolerated only in its own theme. The list
works both ways: a **new** violation fails the test, and a listed violation that **no longer
reproduces** fails too, so you remove the entry once it is fixed. Don't add an entry without a
reason.

The test fails only on WCAG A/AA rules axe could decide. Contrast on gradients and under
pseudo-elements comes back as "incomplete" (needs review), and the test does not check it, so
white text on the gradient buttons, chips and avatars is not covered.

#### Token snapshot (Playwright)

```bash
npm run test:tokens           # compare against the snapshot
npm run test:tokens:update    # re-accept (deliberate changes only, own commit)
```

`packages/ui-kit-core/e2e/tokens.spec.ts` compiles `styles/_index.scss` + `tokens/ionic-bridge` with `sass` and reads the
computed value of every declared custom property on `<html>` for 170 theme combinations: every
explicit `mode × palette × variant × contrast × text-scale`, auto mode (no `data-mode`, OS scheme
light/dark) and combinations with axes left unset. No Storybook build or server is needed.

- Snapshot: `packages/ui-kit-core/e2e/__tokens__/tokens.snapshot.json`. Colors, gradients and shadows are compared by
  computed value, so `rgba(var(--x-rgb), .3)` and `color-mix(in srgb, var(--x) 30%, transparent)`
  count as equal.
- A changed or removed token fails; a new token is only reported (test annotation).
- Renaming tokens: create `packages/ui-kit-core/e2e/__tokens__/renames.json` with `{"--old": "--new"}` pairs; the
  snapshot is read through that map. Delete the file once the snapshot is re-accepted.
- A second test checks that with an explicit `data-mode` no token depends on the OS color scheme.

`test:tokens` also runs stylelint and two more specs in `packages/ui-kit-core/e2e/`:
`jui-js.spec.ts` (`jui.js` on plain-markup fixtures) and `theme-snippet.spec.ts`
(`snippets/theme-init.js`).

## License

[MIT](./LICENSE)
