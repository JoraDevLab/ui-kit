import { InjectionToken, Provider, inject } from '@angular/core';
import { JuiIconSet, JuiIconSetOverride } from './icon.types';

/** Emoji defaults: with no icon dependency, a role still never renders a blank box. */
export const JUI_DEFAULT_ICONS: JuiIconSet = {
  success: '✅',
  warning: '⚠️',
  error: '❌',
  info: 'ℹ️',
  back: '←',
  edit: '✏️',
  delete: '🗑️',
  light: '☀️',
  dark: '🌙',
};

/** The active icon set. Immutable: icons from data go through the `value` input of `jui-icon`. */
export const JUI_ICONS = new InjectionToken<JuiIconSet>('jui.icons', {
  providedIn: 'root',
  factory: () => JUI_DEFAULT_ICONS,
});

/**
 * Registers an icon set. A nested injector may override single roles; the rest come from the
 * parent. A CDK overlay uses the injector it was created with, not the lazy route's.
 */
export function provideJuiIcons(set: JuiIconSetOverride): Provider {
  return {
    provide: JUI_ICONS,
    useFactory: () => ({
      ...(inject(JUI_ICONS, { skipSelf: true, optional: true }) ?? JUI_DEFAULT_ICONS),
      ...set,
    }),
  };
}
