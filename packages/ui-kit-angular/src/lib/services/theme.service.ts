import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { JuiThemeMode, JuiThemePalette, JuiThemeVariant, JuiThemeContrast } from '../models/theme.types';
import { JUI_STORAGE_PREFIX, juiStorageKey } from './storage-prefix.token';

/** Persisted theme slots; the full key is the JUI_STORAGE_PREFIX value plus the slot. */
type ThemeSlot = 'mode' | 'palette' | 'variant' | 'contrast';

const MODES: readonly JuiThemeMode[] = ['light', 'dark'];
const PALETTES: readonly JuiThemePalette[] = ['violet', 'ocean', 'forest', 'ember'];
const VARIANTS: readonly JuiThemeVariant[] = ['standard', 'accented'];
const CONTRASTS: readonly JuiThemeContrast[] = ['normal', 'high'];
const SWITCHING_ATTR = 'data-jui-theme-switching';

const isMode = (v: string | null): v is JuiThemeMode => !!v && (MODES as readonly string[]).includes(v);
const isPalette = (v: string | null): v is JuiThemePalette => !!v && (PALETTES as readonly string[]).includes(v);
const isVariant = (v: string | null): v is JuiThemeVariant => !!v && (VARIANTS as readonly string[]).includes(v);
const isContrast = (v: string | null): v is JuiThemeContrast => !!v && (CONTRASTS as readonly string[]).includes(v);

@Injectable({ providedIn: 'root' })
export class JuiThemeService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly prefix = inject(JUI_STORAGE_PREFIX);

  /**
   * Active mode. Without a saved one the `data-mode` already on `<html>` is adopted, else the
   * system preference is mirrored and no `data-mode` is written.
   */
  readonly mode = signal<JuiThemeMode>('dark');
  readonly palette = signal<JuiThemePalette>('forest');
  readonly variant = signal<JuiThemeVariant>('standard');
  readonly contrast = signal<JuiThemeContrast>('normal');

  /** False while the mode only mirrors the system preference. */
  private modeExplicit = true;
  private switchId = 0;

  readonly label = computed(() => {
    const base = `${this.mode()} / ${this.palette()} / ${this.variant()}`;
    return this.contrast() === 'high' ? `${base} / high-contrast` : base;
  });

  constructor() {
    this.restore();
    this.applyAll();
  }

  setMode(mode: JuiThemeMode): void {
    this.modeExplicit = true;
    this.mode.set(mode);
    this.applyAttr('data-mode', mode);
    this.persist('mode', mode);
  }

  setPalette(palette: JuiThemePalette): void {
    this.palette.set(palette);
    this.applyAttr('data-palette', palette);
    this.persist('palette', palette);
  }

  setVariant(variant: JuiThemeVariant): void {
    this.variant.set(variant);
    this.applyAttr('data-variant', variant);
    this.persist('variant', variant);
  }

  setContrast(contrast: JuiThemeContrast): void {
    this.contrast.set(contrast);
    this.applyAttr('data-contrast', contrast === 'high' ? 'high' : null);
    this.persist('contrast', contrast);
  }

  toggleMode(): void {
    this.setMode(this.mode() === 'light' ? 'dark' : 'light');
  }

  toggleContrast(): void {
    this.setContrast(this.contrast() === 'normal' ? 'high' : 'normal');
  }

  private restore(): void {
    if (!this.isBrowser) return;
    const mode = localStorage.getItem(this.key('mode'));
    const palette = localStorage.getItem(this.key('palette'));
    const variant = localStorage.getItem(this.key('variant'));
    const contrast = localStorage.getItem(this.key('contrast'));

    const preset = document.documentElement.getAttribute('data-mode');
    if (isMode(mode)) this.mode.set(mode);
    else if (isMode(preset)) this.mode.set(preset);
    else this.followSystemMode();
    if (isPalette(palette)) this.palette.set(palette);
    if (isVariant(variant)) this.variant.set(variant);
    if (isContrast(contrast)) this.contrast.set(contrast);
  }

  /** No mode anywhere: mirror `prefers-color-scheme`, and keep mirroring it. */
  private followSystemMode(): void {
    this.modeExplicit = false;
    if (typeof matchMedia !== 'function') return;
    const light = matchMedia('(prefers-color-scheme: light)');
    this.mode.set(light.matches ? 'light' : 'dark');
    light.addEventListener?.('change', (e) => {
      if (this.modeExplicit) return;
      // The CSS follows the media query by itself; only the transitions need stopping.
      this.suspendTransitions();
      this.mode.set(e.matches ? 'light' : 'dark');
    });
  }

  private applyAll(): void {
    if (!this.isBrowser) return;
    if (this.modeExplicit) this.applyAttr('data-mode', this.mode());
    this.applyAttr('data-palette', this.palette());
    this.applyAttr('data-variant', this.variant());
    this.applyAttr('data-contrast', this.contrast() === 'high' ? 'high' : null);
  }

  private applyAttr(attr: string, value: string | null): void {
    if (!this.isBrowser) return;
    const root = document.documentElement;
    if (root.getAttribute(attr) === value) return;
    this.suspendTransitions();
    if (value === null) {
      root.removeAttribute(attr);
    } else {
      root.setAttribute(attr, value);
    }
  }

  /** The kit's tokens.css turns its own transitions off while this attribute is set, so a theme applies at once. */
  private suspendTransitions(): void {
    const root = document.documentElement;
    const id = ++this.switchId;
    root.setAttribute(SWITCHING_ATTR, '');
    // The first frame paints the new theme with transitions off; the second turns them back on.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (id === this.switchId) root.removeAttribute(SWITCHING_ATTR);
      }),
    );
  }

  private key(slot: ThemeSlot): string {
    return juiStorageKey(this.prefix, slot);
  }

  private persist(slot: ThemeSlot, value: string): void {
    if (this.isBrowser) {
      localStorage.setItem(this.key(slot), value);
    }
  }
}
