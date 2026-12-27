import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';

export type JuiCardVariant = 'default' | 'sm' | 'glass' | 'tinted' | 'hero' | 'ghost' | 'primary';

/** Surface container. */
@Component({
  selector: 'jui-card',
  standalone: true,
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'classes()',
  },
})
export class JuiCardComponent {
  /** Surface treatment. Emits `jui-card jui-card--<variant>` on the host (`default` adds no modifier). */
  readonly variant = input<JuiCardVariant>('default');

  protected readonly classes = computed(() => {
    const v = this.variant();
    return v === 'default' ? 'jui-card' : `jui-card jui-card--${v}`;
  });
}
