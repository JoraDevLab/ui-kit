# Agent instructions

Commands, testing and baselines are explained in [README.md](./README.md); this file lists only
the rules an agent must not get wrong.

## Repository

- `packages/ui-kit-core`: `@joradev/ui-kit-core`, tokens, themes, `.jui-*` classes (SCSS → CSS), `jui.js`.
- `packages/ui-kit-angular`: `@joradev/ui-kit-angular`, Angular components that set `.jui-*` classes; Storybook and story tests.
- `docs-site`: documentation site (Astro Starlight). `scripts`: repository checks and release.
- Both packages ship together, with one version. Node version: `.nvmrc`. Run everything from the repository root; install with `npm ci`.
- If this repository is checked out as a submodule of an app, use the app's install and test commands and never install inside the submodule.

## Checks

Run `npm test` before every commit (versions, API names, lock, token manifest, ESLint, Prettier), then by change:

| Changed | Run |
| --- | --- |
| SCSS or tokens | `npm run test:tokens`, `npm run build`, story tests |
| Public token added or renamed | `npm run tokens:manifest`, commit `packages/ui-kit-core/tokens.json` |
| Component, template, story | `npm run test:unit -- --watch=false --browsers=ChromeHeadless`, story tests, `npm run docs:check` |
| `doc/`, `demo/`, JSDoc of inputs and outputs | `npm run docs:check` |
| `package.json`, `scripts/`, build config | `npm run build`, `npm run pack-test` |

Story tests: `npm run build-storybook && npm run test:stories`. Docker must be running. Rebuild Storybook after every change: the tests read the static build.

## Rules

- No app code in the kit: no NgRx, no Router, no domain or business logic. Inputs are primitives or interfaces declared next to the component; the consumer maps its models in its own adapter component.
- Selectors and classes start with `jui-`; classes are BEM (`jui-block__element--modifier`). Every class in a component's DOM is prefixed. State uses native attributes first (`:disabled`, `[aria-pressed]`, `[aria-current]`), then a modifier.
- Public TypeScript exports are `Jui…` (classes, types), `JUI_…` (constants), `jui…` / `provideJui…` (functions).
- Component styles live only in `packages/ui-kit-core/styles/components/_<name>.scss`, inside `@layer jui.components`. Angular components have no `styleUrl` or `styles`; a host rule becomes a host class.
- Styles use tokens, never literal colors. `--jui-*` tokens are public API under semver; `--_jui-*` are private.
- Motion: never `transition: all` or a transition on a broad selector (`*`, elements); name only the properties a state changes, never layout ones. Durations and easings come from `--jui-dur-*` / `--jui-ease-*` (stylelint checks both).
- Every animation has a reduced-motion path: token durations drop to `0.01ms` by themselves, an infinite animation needs its own `prefers-reduced-motion: reduce` rule. Theme switches are never animated. A new decorative infinite animation is opt-in, through a modifier.
- Light/dark and palette differences live in tokens only: no `[data-mode]`, `[data-palette]`, `:host-context` or `prefers-color-scheme` in component styles. Add a private token `--_jui-<block>-<prop>` instead.
- Don't write vendor prefixes that autoprefixer adds. The kit sets font stacks but ships no fonts.
- Renaming or removing a public token, SCSS partial, mixin or export is a breaking change.
- Icons: the kit defines icon roles, never icon sources; don't import icon packages. A plain string is always text, never markup.
- Content rendered in two places (list and card view) goes through `ng-template` slots (`contentChild` + `ngTemplateOutlet`), not `ng-content`.
- Every export of `packages/ui-kit-angular/src/public-api.ts` needs a docs page, or `docs:check` fails.
- Comments: only the non-obvious why, in one or two lines. No history, no usage manuals, no section banners. JSDoc on every input and output stays: the docs API tables are built from it.
- Don't edit generated files: `docs-site/src/content/docs/components/*.mdx` (edit `doc/` and `demo/` next to the component), `packages/ui-kit-core/tokens.json`, `packages/ui-kit-core/css/`, `dist/`.

## Tests

- Visual behaviour is checked by screenshots. Don't add markup or DOM-equality tests.
- Every story gets a screenshot in light + forest. Never tag a new story `matrix`: that set is frozen, per-theme colours are covered by the token snapshot. Create its baseline with `npm run test:stories -- e2e/screenshots.spec.ts -g "<Title>" --update-snapshots=missing`.
- Baselines are stored in Git LFS; git-lfs must be installed. If they are text pointers, run `git lfs pull`; never commit them as plain files.
- Commit only `lin/` baselines, made in Docker; never `win/` or `mac/`. Use `--update-snapshots=all` only for an intended visual change, after looking at the diff, and list the changed images.
- A new `KNOWN_VIOLATIONS` entry needs a comment with the reason.
- A check that was already failing before your change: report it; don't fix it or re-baseline it unasked.

## UI verification (Playwright MCP)

Every visual or interactive change is also checked in a browser, not only by tests. Procedure: [`.claude/skills/verify-ui/SKILL.md`](.claude/skills/verify-ui/SKILL.md). In short: open the story alone in Storybook (`iframe.html?id=<id>`) in light and dark, check the accessibility tree, console and keyboard, and report before and after screenshots saved in `.playwright-mcp/`. `.mcp.json` starts Playwright MCP from `node_modules`.

## Skills

Procedures in `.claude/skills/`; agents without skill support read the `SKILL.md` directly.

- `new-component`: checklist for adding a component (SCSS, Angular, public API, stories, docs page, baselines).
- `verify-ui`: browser check of a UI change with Playwright MCP.

## Never

- `npm publish`, `npm deprecate`, `git tag`, `git push`, `git lfs push`: the maintainer pushes and releases.
- `scripts/release.mjs` without `--dry-run`; changing package versions by hand.
- Committing before you are asked to.
