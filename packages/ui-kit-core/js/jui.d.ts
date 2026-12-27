// Types for @joradev/ui-kit-core/jui.js. Public API: changes follow semver.

export type JuiToastType = 'success' | 'warning' | 'error' | 'info';
export type JuiThemeAxis = 'mode' | 'palette' | 'variant' | 'contrast';

export interface JuiToastOptions {
  type?: JuiToastType;
  title?: string;
  description?: string;
  /** Replaces the default glyph of the type; rendered as text. */
  icon?: string;
  /** Milliseconds before the toast goes away; `0` keeps it until `dismiss()`. Default 4000. */
  duration?: number;
}

export interface JuiTheme {
  mode: 'light' | 'dark';
  palette: string;
  variant: string;
  contrast: 'normal' | 'high';
}

export interface JuiThemeChangeDetail {
  axis: JuiThemeAxis;
  value: string;
}

/** Opens a `<dialog>` (element or id) with `showModal()`. */
export function openModal(target: string | HTMLDialogElement): HTMLDialogElement | null;
/** Closes a `<dialog>` (element or id), setting `returnValue`. */
export function closeModal(target: string | HTMLDialogElement, returnValue?: string): HTMLDialogElement | null;

/** Builds a `.jui-toast` element without showing it. */
export function createToast(options?: Omit<JuiToastOptions, 'duration'>): HTMLDivElement;
/** Shows a toast in the page's `.jui-toast-stack`, created on first use. */
export function showToast(options?: JuiToastOptions): { element: HTMLDivElement; dismiss: () => void };

/** The theme as it is on `<html>`; without `data-mode` the system preference decides. */
export function currentTheme(): JuiTheme;
/** Sets an axis on `<html>` without transitions, saves it under `<storagePrefix><axis>`, fires `jui:themechange`. */
export function setTheme(axis: JuiThemeAxis, value: string, options?: { storagePrefix?: string }): void;
/** Turns the kit's CSS transitions off for two frames (`data-jui-theme-switching` on `<html>`); for custom theme switchers. */
export function suspendTransitions(): void;
/** Re-syncs `aria-pressed`/`--active` of `[data-jui-theme]` buttons and the state read-out. */
export function syncThemeControls(scope?: ParentNode): void;

declare global {
  interface DocumentEventMap {
    'jui:themechange': CustomEvent<JuiThemeChangeDetail>;
  }
}
