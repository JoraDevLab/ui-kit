import { Component, ChangeDetectionStrategy, computed, inject, input } from '@angular/core';
import { JUI_ICONS } from './icon.tokens';
import { JuiIconResolver, ResolvedIcon } from './icon-resolver.service';
import { JuiIconName, JuiIconValue } from './icon.types';

/**
 * Icon by role (`name`, looks set by `provideJuiIcons`) or by value (`value`, for glyphs from
 * data). Without a `label` it is decorative and hidden from assistive tech.
 */
@Component({
  selector: 'jui-icon',
  standalone: true,
  templateUrl: './icon.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'jui-icon',
    '[attr.aria-hidden]': 'label() ? null : "true"',
    '[attr.role]': 'label() ? "img" : null',
    '[attr.aria-label]': 'label() || null',
  },
})
export class JuiIconComponent {
  /** A role from the kit's vocabulary, resolved through the provided icon set. */
  readonly name = input<JuiIconName | ''>('');
  /** A glyph supplied by the host. A plain string always renders as text. */
  readonly value = input<JuiIconValue | ''>('');
  /** Accessible name. Empty (the default) marks the icon decorative. */
  readonly label = input('');

  private readonly set = inject(JUI_ICONS);
  private readonly resolver = inject(JuiIconResolver);

  protected readonly resolved = computed<ResolvedIcon>(() => {
    const role = this.name();
    if (role) {
      const fromSet = this.set[role];
      if (fromSet === undefined) {
        warnOnce(role);
        return { kind: 'text', text: '' };
      }
      return this.resolver.resolve(fromSet);
    }

    const value = this.value();
    return value === '' ? { kind: 'text', text: '' } : this.resolver.resolve(value);
  });
}

const warned = new Set<string>();
function warnOnce(role: string): void {
  if (typeof ngDevMode === 'undefined' || !ngDevMode || warned.has(role)) return;
  warned.add(role);
  console.warn(`[jui-icon] unknown icon role "${role}". Provide it via provideJuiIcons().`);
}
