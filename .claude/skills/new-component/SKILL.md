---
name: new-component
description: Checklist for adding a component to the kit — SCSS partial in ui-kit-core, Angular component, public API, stories, docs page, screenshot baselines. Use when asked to create, add or scaffold a kit component.
---

# New kit component

The rules in AGENTS.md apply. Copy the layout of a similar component instead of inventing one:
`atoms/badge` (simple), `atoms/select` (form control, demos). Below, `<name>` is kebab-case and
`<Name>` is PascalCase.

## 1. Styles: `packages/ui-kit-core/styles`

- [ ] `components/_<name>.scss`: header comment, `@use '../layers';`, rules inside
      `@layer jui.components { … }`. Block `.jui-<name>`, BEM elements and modifiers, tokens only.
- [ ] `@use 'components/<name>';` in `_components.scss`; under `// Angular-only` when the markup
      exists only in the Angular component.
- [ ] Transitions list only the properties a state changes, with `--jui-dur-*` / `--jui-ease-*`;
      an infinite animation stops under `prefers-reduced-motion: reduce`.
- [ ] A value that differs between light and dark: private token `--_jui-<name>-<prop>` in
      `tokens/_modes.scss`; the component reads only the token.
- [ ] A new public `--jui-*` token: `npm run tokens:manifest`. A token set from Angular
      (`[style.--jui-x]`) must be declared in SCSS or in `manifest/bindings.scss`.

## 2. Component: `packages/ui-kit-angular/src/lib/components/<group>/<name>/`

`<group>` is `atoms`, `molecules`, `organisms` or `layout`.

- [ ] `<name>.component.ts` (+ `.html`): `Jui<Name>Component`, selector `jui-<name>`, standalone,
      OnPush, `input()` / `output()`. Classes through `host: { '[class]': … }`; no `styleUrl` or
      `styles`.
- [ ] One JSDoc line on every input and output: it becomes the API table of the docs page.
- [ ] Exported types are `Jui<Name>…`, declared in the same file.
- [ ] In kit templates, bind values on kit hosts (`[name]="'x'"`), not static attributes: a static
      attribute stays in the DOM (`title` turns into a tooltip).
- [ ] `<name>.component.spec.ts` only for logic a story cannot show: `ControlValueAccessor`,
      services, safety invariants.
- [ ] `export * from './lib/components/<group>/<name>/<name>.component';` in `src/public-api.ts`.

## 3. Stories

- [ ] `<name>.stories.ts`, `title: 'UI Kit/<Section>/<Name>'`. Sections: General, Forms,
      Data Display, Feedback, Navigation, Overlay, Layout. One story per meaningful state.
- [ ] Random or time-driven content: `tags: ['no-screenshot']`. Never tag `matrix`: that set is frozen, per-theme colours are covered by the token snapshot.

## 4. Docs page, next to the component

- [ ] `doc/index.en-US.md`: front-matter `title`, `description`, `type` (Atoms, Molecules,
      Organisms, Layout), `order`; directives `<!-- api: Jui<Name>Component -->` and
      `<!-- styling-hooks: <name> -->` above a token table that lists exactly the `--jui-*`
      tokens `_<name>.scss` reads.
- [ ] Per example: `demo/<id>.md` (front-matter `title`, `order`, then the text) and
      `demo/<id>.ts` (`JuiDemo<Name><Id>Component`, selector `jui-demo-<name>-<id>`). Import the
      kit by relative path; use only kit components and inline styles.
- [ ] Per demo, a story:
      `export const Docs<Id>: Story = { ...demoStory(JuiDemo<Name><Id>Component), name: 'Docs: <Title>', tags: ['no-screenshot'] };`
- [ ] Every new export is on the page: `api` or `covers` directive, or a heading that is exactly
      the name.

## 5. Verify

1. `npm test`, `npm run test:tokens`, `npm run build`
2. `npm run test:unit -- --watch=false --browsers=ChromeHeadless`
3. `npm run docs:check`
4. `npm run build-storybook`, then baselines for the new stories (Docker running):
   `npm run test:stories -- e2e/screenshots.spec.ts -g "<Name>" --update-snapshots=missing`.
   Open every new PNG in `lin/` and check it shows what the story should.
5. Full `npm run test:stories`.
6. Look at the component in the browser: the `verify-ui` skill.

A new docs page shows in the sidebar only after a `docs:dev` restart.

Report: files added, each command with its result, the new baselines.
