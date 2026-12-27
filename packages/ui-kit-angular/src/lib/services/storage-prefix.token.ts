import { InjectionToken } from '@angular/core';

/** Default prefix for the keys this library persists. */
export const JUI_DEFAULT_STORAGE_PREFIX = 'jui-';

/** Prefix of every localStorage key the kit writes; change it when two apps share an origin. */
export const JUI_STORAGE_PREFIX = new InjectionToken<string>('JUI_STORAGE_PREFIX', {
  providedIn: 'root',
  factory: () => JUI_DEFAULT_STORAGE_PREFIX,
});

/** Builds a storage key; also for code outside the injector, so the key shape lives in one place. */
export function juiStorageKey(prefix: string, slot: string): string {
  return `${prefix}${slot}`;
}
