import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiPaletteOption, JuiThemeControlsComponent, JuiThemeControlsLabels } from '../theme-controls.component';
import { JuiThemeContrast, JuiThemeMode, JuiThemePalette, JuiThemeVariant } from '../../../../models/theme.types';

@Component({
  selector: 'jui-demo-theme-controls-localized',
  standalone: true,
  imports: [JuiThemeControlsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jui-theme-controls
      [labels]="labels"
      [palettes]="palettes"
      stateLabel=""
      [mode]="mode()"
      [palette]="palette()"
      [variant]="variant()"
      [contrast]="contrast()"
      (modeChange)="mode.set($event)"
      (paletteChange)="palette.set($event)"
      (variantChange)="variant.set($event)"
      (contrastChange)="contrast.set($event)"
    />
  `,
})
export class JuiDemoThemeControlsLocalizedComponent {
  readonly labels: Partial<JuiThemeControlsLabels> = {
    mode: 'Modus',
    palette: 'Palette',
    variant: 'Variante',
    contrast: 'Kontrast',
    light: 'Hell',
    dark: 'Dunkel',
    standard: 'Standard',
    accented: 'Akzent',
    high: 'Hoch',
    paletteSuffix: 'Farbpalette',
  };
  readonly palettes: JuiPaletteOption[] = [
    { value: 'ocean', label: 'Ozean' },
    { value: 'forest', label: 'Wald' },
  ];
  readonly mode = signal<JuiThemeMode>('dark');
  readonly palette = signal<JuiThemePalette>('ocean');
  readonly variant = signal<JuiThemeVariant>('standard');
  readonly contrast = signal<JuiThemeContrast>('normal');
}
