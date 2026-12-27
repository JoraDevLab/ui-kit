export type JuiThemeMode = 'light' | 'dark';
export type JuiThemePalette = 'violet' | 'ocean' | 'forest' | 'ember';
export type JuiThemeVariant = 'standard' | 'accented';
export type JuiThemeContrast = 'normal' | 'high';

export interface JuiThemeState {
  mode: JuiThemeMode;
  palette: JuiThemePalette;
  variant: JuiThemeVariant;
  contrast: JuiThemeContrast;
}
