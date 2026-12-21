---
name: verify-ui
description: Check a visual or interactive kit change in a real browser with Playwright MCP — story in light and dark, accessibility tree, console, keyboard, before/after screenshots, then the story tests. Use after changing a component, its SCSS, tokens or a story, before reporting the change as done.
---

# Verify a UI change

Playwright MCP starts from `.mcp.json` (after `npm ci`). This check does not replace
`test:stories`, and green tests do not replace looking.

**Before** editing existing UI, take the "before" screenshots (steps 1–4). If the code is already
changed, the `lin/` baseline of the story is the "before".

## Steps

1. `npm run storybook` in the background (port 6006). Wait until
   `http://localhost:6006/index.json` answers; story ids are in it, e.g.
   `ui-kit-forms-select--default`. Watch mode picks up component changes; a change in
   `.storybook/` or `angular.json` needs a restart.
2. Open the story alone:
   `http://localhost:6006/iframe.html?id=<id>&viewMode=story&globals=theme:light;palette:forest;textScale:m`,
   then again with `theme:dark`. Confirm the theme with `browser_evaluate`:
   `document.documentElement.dataset` (`mode`, `palette`).
3. Check:
   - `browser_snapshot`: every control has a role and an accessible name; states (checked,
     expanded, disabled, pressed, invalid) are right;
   - `browser_console_messages`: no errors;
   - keyboard with `browser_press_key`: Tab reaches each control in order with a visible focus,
     Enter and Space activate, Escape closes an overlay and focus returns to its trigger;
   - hover and focus states: `browser_hover`, then a screenshot.
4. Screenshots: `browser_take_screenshot` with
   `filename: '.playwright-mcp/<id>-<theme>-<before|after>.png'`; a filename is relative to the
   repository root. Take them at scroll position 0 only: scrolled ones can come out blank. For
   content lower on the page, hide what is above it with `browser_evaluate`, then `scrollTo(0, 0)`.
5. Don't judge touch behaviour from MCP taps: on a scaled display they land off target. Use a
   Playwright test for touch.
6. Stop the Storybook you started. Run `npm run build-storybook && npm run test:stories`. For an
   intended visual change, update with `--update-snapshots=all` and compare every changed PNG in
   `lin/` with its previous version (`git diff --stat`, then open the files).

Docs pages: `npm run docs:dev` and steps 2–5 on the URL Astro prints (port 4321 by default).

## Report

Per story: themes checked, what was checked, findings, screenshot paths (before and after), test
results. Say what was not checked.
