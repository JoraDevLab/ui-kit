import { Component, ChangeDetectionStrategy, computed, input, output } from '@angular/core';
import { JuiIconComponent } from '../../../icons/icon.component';
import { JuiThemeMode, JuiThemePalette, JuiThemeVariant, JuiThemeContrast } from '../../../models/theme.types';

export interface JuiPaletteOption {
  /** Value written to `data-palette`. */
  value: JuiThemePalette;
  /** Swatch tooltip and the start of its accessible name. */
  label: string;
}

/** Every user-visible string of the widget, so the host can translate it. */
export interface JuiThemeControlsLabels {
  /** Caption and group name of the mode buttons. */
  mode: string;
  /** Caption and group name of the swatches. */
  palette: string;
  /** Caption and group name of the variant buttons. */
  variant: string;
  /** Caption and group name of the contrast button. */
  contrast: string;
  /** Light mode button. */
  light: string;
  /** Dark mode button. */
  dark: string;
  /** Standard variant button. */
  standard: string;
  /** Accented variant button. */
  accented: string;
  /** High contrast button. */
  high: string;
  /** Appended to a palette label to build its aria-label: `Ocean palette`. */
  paletteSuffix: string;
  /** Appended to the state read-out while contrast is `high`. */
  highContrastSuffix: string;
}

export const JUI_DEFAULT_PALETTES: readonly JuiPaletteOption[] = [
  { value: 'violet', label: 'Violet' },
  { value: 'ocean', label: 'Ocean' },
  { value: 'forest', label: 'Forest' },
  { value: 'ember', label: 'Ember' },
];

export const JUI_DEFAULT_THEME_CONTROLS_LABELS: Readonly<JuiThemeControlsLabels> = Object.freeze({
  mode: 'Mode',
  palette: 'Palette',
  variant: 'Variant',
  contrast: 'Contrast',
  light: 'Light',
  dark: 'Dark',
  standard: 'Standard',
  accented: 'Accented',
  high: 'High',
  paletteSuffix: 'palette',
  highContrastSuffix: 'high-contrast',
});

@Component({
  selector: 'jui-theme-controls',
  standalone: true,
  imports: [JuiIconComponent],
  templateUrl: './theme-controls.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // data-jui-theme* attributes are for jui.js in plain markup; this component does not read them.
  host: { class: 'jui-theme-controls' },
})
export class JuiThemeControlsComponent {
  /** Mode shown as pressed. */
  readonly mode = input<JuiThemeMode>('dark');
  /** Palette shown as pressed. */
  readonly palette = input<JuiThemePalette>('forest');
  /** Variant shown as pressed. */
  readonly variant = input<JuiThemeVariant>('standard');
  /** State of the contrast button. */
  readonly contrast = input<JuiThemeContrast>('normal');

  /** Swatches to offer. */
  readonly palettes = input<readonly JuiPaletteOption[]>(JUI_DEFAULT_PALETTES);
  /** Translations of the visible strings. Unset keys stay English. */
  readonly labels = input<Partial<JuiThemeControlsLabels>>({});
  /** State read-out on the right; pass `''` to hide it, `null` to keep the computed one. */
  readonly stateLabel = input<string | null>(null);

  /** A mode button was pressed. */
  readonly modeChange = output<JuiThemeMode>();
  /** A swatch was pressed. */
  readonly paletteChange = output<JuiThemePalette>();
  /** A variant button was pressed. */
  readonly variantChange = output<JuiThemeVariant>();
  /** The contrast button was pressed; carries the opposite of `contrast`. */
  readonly contrastChange = output<JuiThemeContrast>();

  readonly l = computed<JuiThemeControlsLabels>(() => ({
    ...JUI_DEFAULT_THEME_CONTROLS_LABELS,
    ...this.labels(),
  }));

  readonly resolvedStateLabel = computed(() => {
    const explicit = this.stateLabel();
    if (explicit !== null) return explicit;
    const base = `${this.mode()} / ${this.palette()} / ${this.variant()}`;
    return this.contrast() === 'high' ? `${base} / ${this.l().highContrastSuffix}` : base;
  });

  toggleContrast(): void {
    this.contrastChange.emit(this.contrast() === 'high' ? 'normal' : 'high');
  }
}
