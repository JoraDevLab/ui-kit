import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiThemeControlsComponent } from '../theme-controls.component';
import { JuiButtonComponent } from '../../../atoms/button/button.component';
import { JuiBadgeComponent } from '../../../atoms/badge/badge.component';
import { JuiThemeContrast, JuiThemeMode, JuiThemePalette, JuiThemeVariant } from '../../../../models/theme.types';

@Component({
  selector: 'jui-demo-theme-controls-scoped',
  standalone: true,
  imports: [JuiThemeControlsComponent, JuiButtonComponent, JuiBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jui-theme-controls
      [mode]="mode()"
      [palette]="palette()"
      [variant]="variant()"
      [contrast]="contrast()"
      (modeChange)="mode.set($event)"
      (paletteChange)="palette.set($event)"
      (variantChange)="variant.set($event)"
      (contrastChange)="contrast.set($event)"
    />
    <div
      [attr.data-mode]="mode()"
      [attr.data-palette]="palette()"
      [attr.data-variant]="variant()"
      [attr.data-contrast]="contrast() === 'high' ? 'high' : null"
      style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px; padding: 16px; background: var(--jui-c-bg); color: var(--jui-c-text-primary)"
    >
      <button juiButton size="sm">Primary</button>
      <button juiButton size="sm" variant="support">Support</button>
      <jui-badge>Preview</jui-badge>
    </div>
  `,
})
export class JuiDemoThemeControlsScopedComponent {
  readonly mode = signal<JuiThemeMode>('light');
  readonly palette = signal<JuiThemePalette>('ocean');
  readonly variant = signal<JuiThemeVariant>('standard');
  readonly contrast = signal<JuiThemeContrast>('normal');
}
