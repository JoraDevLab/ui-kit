import { Injectable, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { JUI_STORAGE_PREFIX, juiStorageKey } from './storage-prefix.token';

/** Discrete text-size levels, from smallest to largest. */
export type JuiTextScale = 's' | 'm' | 'l' | 'xl';

/** Persist slot; full key = JUI_STORAGE_PREFIX + this. */
const STORAGE_SLOT = 'text-scale';
const SCALES: readonly JuiTextScale[] = ['s', 'm', 'l', 'xl'];
const isScale = (v: string | null): v is JuiTextScale => !!v && (SCALES as readonly string[]).includes(v);

/** Text size: `data-text-scale` on <html>, saved under {@link JUI_STORAGE_PREFIX}. Default 'm'. */
@Injectable({ providedIn: 'root' })
export class JuiTextScaleService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly storageKey = juiStorageKey(inject(JUI_STORAGE_PREFIX), STORAGE_SLOT);

  readonly scale = signal<JuiTextScale>('m');

  constructor() {
    this.restore();
    this.apply(this.scale());
  }

  setScale(scale: JuiTextScale): void {
    this.scale.set(scale);
    this.apply(scale);
    if (this.isBrowser) localStorage.setItem(this.storageKey, scale);
  }

  private restore(): void {
    if (!this.isBrowser) return;
    const stored = localStorage.getItem(this.storageKey);
    if (isScale(stored)) this.scale.set(stored);
  }

  private apply(scale: JuiTextScale): void {
    if (!this.isBrowser) return;
    document.documentElement.setAttribute('data-text-scale', scale);
  }
}
