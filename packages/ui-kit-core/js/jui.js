// Optional behaviour for `.jui-*` markup outside Angular: modals, toasts, theme buttons.
// One delegated click listener on `document`; importing twice is a no-op. Usage: README.md.

const INSTALLED = Symbol.for('jui.installed');
const DEFAULT_PREFIX = 'jui-';
const AXES = ['mode', 'palette', 'variant', 'contrast'];
const DEFAULTS = { palette: 'forest', variant: 'standard' };
/** Same glyphs as the kit's default icon set (provideJuiIcons not available here). */
const TOAST_ICONS = { success: '✅', warning: '⚠️', error: '❌', info: 'ℹ️' };
const TOAST_TYPES = Object.keys(TOAST_ICONS);

function dialogOf(target) {
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  return el instanceof HTMLDialogElement ? el : null;
}

/** Opens `<dialog>` (element or id) as a modal. No-op if it is missing or already open. */
export function openModal(target) {
  const dialog = dialogOf(target);
  if (dialog && !dialog.open) dialog.showModal();
  return dialog;
}

/** Closes `<dialog>` (element or id); `returnValue` ends up in `dialog.returnValue`. */
export function closeModal(target, returnValue) {
  const dialog = dialogOf(target);
  if (dialog && dialog.open) dialog.close(returnValue);
  return dialog;
}

/** A click whose target is the dialog itself and that lands outside its box hit ::backdrop. */
function isBackdropClick(event) {
  const dialog = event.target;
  if (!(dialog instanceof HTMLDialogElement) || !dialog.open || !dialog.classList.contains('jui-modal')) {
    return false;
  }
  // Keyboard-made clicks carry no coordinates.
  if (event.clientX === 0 && event.clientY === 0) return false;
  const r = dialog.getBoundingClientRect();
  return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
}

const hasPopover = () => typeof HTMLElement !== 'undefined' && 'showPopover' in HTMLElement.prototype;

/** The modal <dialog> on top, if any. */
function topModal() {
  const open = Array.from(document.querySelectorAll('dialog[open]')).filter((d) => d.matches(':modal'));
  return open[open.length - 1] ?? null;
}

/** Outside an open modal dialog the page is inert and a toast is never announced: move the stack into it. */
function placeStack(stack) {
  const host = topModal() ?? document.body;
  if (stack.parentElement !== host) host.append(stack);
}

function toastStack() {
  let stack = document.querySelector('.jui-toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.className = 'jui-toast-stack';
  }
  if (hasPopover() && !stack.hasAttribute('popover')) stack.setAttribute('popover', 'manual');
  placeStack(stack);
  return stack;
}

/** (Re-)opening puts the stack last in the top layer, i.e. above a dialog opened since. */
function raise(stack) {
  if (!stack.hasAttribute('popover') || !hasPopover() || !stack.children.length) return;
  if (stack.matches(':popover-open')) stack.hidePopover();
  stack.showPopover();
}

/** A dialog that holds the stack closed: move the remaining toasts out with it. */
function onDialogClose(event) {
  const stack = event.target instanceof HTMLDialogElement && event.target.querySelector(':scope > .jui-toast-stack');
  if (!stack) return;
  placeStack(stack);
  raise(stack);
}

function div(className, text) {
  const el = document.createElement('div');
  el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

/**
 * Builds a `.jui-toast` element without showing it. Text goes in as
 * text, never as HTML. `icon` replaces the default glyph of the type.
 */
export function createToast({ type = 'info', title = '', description = '', icon } = {}) {
  const kind = TOAST_TYPES.includes(type) ? type : 'info';
  const alert = kind === 'error' || kind === 'warning';
  const toast = div(`jui-toast jui-toast--${kind}`);
  toast.setAttribute('role', alert ? 'alert' : 'status');
  toast.setAttribute('aria-live', alert ? 'assertive' : 'polite');

  const iconBox = div('jui-toast__icon');
  iconBox.setAttribute('aria-hidden', 'true');
  const iconEl = document.createElement('span');
  iconEl.className = 'jui-icon';
  iconEl.setAttribute('aria-hidden', 'true');
  const glyph = document.createElement('span');
  glyph.className = 'jui-icon__glyph jui-icon__glyph--text';
  glyph.textContent = icon ?? TOAST_ICONS[kind];
  iconEl.append(glyph);
  iconBox.append(iconEl);

  const body = div('jui-toast__body');
  if (title) body.append(div('jui-toast__title', title));
  if (description) body.append(div('jui-toast__desc', description));

  toast.append(iconBox, body);
  return toast;
}

/**
 * Shows a toast in the page's `.jui-toast-stack` (created on first use). `duration` in ms,
 * `0` keeps it until `dismiss()`. Returns the element and a `dismiss` function.
 */
export function showToast(options = {}) {
  const { duration = 4000 } = options;
  const stack = toastStack();
  const element = createToast(options);
  stack.append(element);
  raise(stack);

  let timer = 0;
  const dismiss = () => {
    clearTimeout(timer);
    if (!element.isConnected) return;
    element.remove();
    if (!stack.children.length && stack.hasAttribute('popover') && stack.matches(':popover-open')) {
      stack.hidePopover();
    }
  };
  if (duration > 0) timer = setTimeout(dismiss, duration);
  return { element, dismiss };
}

const root = () => document.documentElement;

const SWITCHING = 'data-jui-theme-switching';
let switchId = 0;

/**
 * Turns the kit's CSS transitions off for two frames, so a theme change applies at once instead
 * of animating every component. `setTheme` calls it; call it in a switcher of your own.
 */
export function suspendTransitions() {
  const h = root();
  const id = ++switchId;
  h.setAttribute(SWITCHING, '');
  // The first frame paints the new theme with transitions off; the second turns them back on.
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      if (id === switchId) h.removeAttribute(SWITCHING);
    }),
  );
}

function systemMode() {
  return typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

/** The theme as it is on `<html>` now; without data-mode the system preference decides. */
export function currentTheme() {
  const h = root();
  return {
    mode: h.getAttribute('data-mode') || systemMode(),
    palette: h.getAttribute('data-palette') || DEFAULTS.palette,
    variant: h.getAttribute('data-variant') || DEFAULTS.variant,
    contrast: h.getAttribute('data-contrast') === 'high' ? 'high' : 'normal',
  };
}

/**
 * Sets one axis on `<html>` without transitions (contrast `normal` removes the attribute), saves
 * it under `<storagePrefix><axis>` (the keys the theme snippet and JuiThemeService read), updates
 * every `[data-jui-theme]` button and fires `jui:themechange` on `document`.
 */
export function setTheme(axis, value, { storagePrefix = DEFAULT_PREFIX } = {}) {
  if (!AXES.includes(axis) || typeof value !== 'string' || !value) return;
  const h = root();
  suspendTransitions();
  if (axis === 'contrast') {
    if (value === 'high') h.setAttribute('data-contrast', 'high');
    else h.removeAttribute('data-contrast');
  } else {
    h.setAttribute(`data-${axis}`, value);
  }
  try {
    localStorage.setItem(storagePrefix + axis, axis === 'contrast' && value !== 'high' ? 'normal' : value);
  } catch {
    /* storage blocked: the attribute still applies for this page */
  }
  syncThemeControls();
  document.dispatchEvent(new CustomEvent('jui:themechange', { detail: { axis, value } }));
}

/** `jui-x__el` becomes `jui-x__el--active`: the first BEM element class of the button. */
function activeClass(el) {
  const base = Array.from(el.classList).find((c) => /^jui-[\w-]+__[\w-]+$/.test(c) && !c.includes('--'));
  return base ? `${base}--active` : null;
}

/** Pressed state of every `[data-jui-theme]` button and the `[data-jui-theme-label]` read-out. */
export function syncThemeControls(scope = document) {
  const theme = currentTheme();
  scope.querySelectorAll('[data-jui-theme]').forEach((btn) => {
    const axis = btn.getAttribute('data-jui-theme');
    if (!AXES.includes(axis)) return;
    const value = btn.getAttribute('value');
    const on = axis === 'contrast' ? theme.contrast === 'high' && value === 'high' : theme[axis] === value;
    btn.setAttribute('aria-pressed', String(on));
    const cls = activeClass(btn);
    if (cls) btn.classList.toggle(cls, on);
  });
  scope.querySelectorAll('[data-jui-theme-label]').forEach((label) => {
    const base = `${theme.mode} / ${theme.palette} / ${theme.variant}`;
    const suffix = label.getAttribute('data-jui-theme-label') || 'high-contrast';
    label.textContent = theme.contrast === 'high' ? `${base} / ${suffix}` : base;
  });
}

function onThemeButton(btn) {
  const axis = btn.getAttribute('data-jui-theme');
  let value = btn.getAttribute('value');
  // The contrast button is a toggle: pressing it while high goes back to normal.
  if (axis === 'contrast' && btn.getAttribute('aria-pressed') === 'true') value = 'normal';
  const host = btn.closest('[data-jui-storage-prefix]');
  setTheme(axis, value, { storagePrefix: host?.getAttribute('data-jui-storage-prefix') || DEFAULT_PREFIX });
}

function onClick(event) {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  const opener = target.closest('[data-jui-open]');
  if (opener) {
    openModal(opener.getAttribute('data-jui-open'));
    return;
  }
  const closer = target.closest('[data-jui-close]');
  if (closer) {
    const dialog = closer.closest('dialog');
    if (dialog) closeModal(dialog, closer.getAttribute('value') ?? undefined);
    return;
  }
  if (isBackdropClick(event)) {
    closeModal(event.target);
    return;
  }
  const themeBtn = target.closest('[data-jui-theme]');
  if (themeBtn) onThemeButton(themeBtn);
}

function install() {
  if (typeof document === 'undefined' || globalThis[INSTALLED]) return;
  globalThis[INSTALLED] = true;
  document.addEventListener('click', onClick);
  // `close` does not bubble: listen in the capture phase.
  document.addEventListener('close', onDialogClose, true);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => syncThemeControls(), { once: true });
  } else {
    syncThemeControls();
  }
  // In `auto` mode (no data-mode) the theme and the pressed mode button follow the system.
  if (typeof matchMedia === 'function') {
    matchMedia('(prefers-color-scheme: light)').addEventListener?.('change', () => {
      if (!root().hasAttribute('data-mode')) suspendTransitions();
      syncThemeControls();
    });
  }
}

install();
