import { Meta, StoryObj } from '@storybook/angular';
import { JuiThemeControlsComponent, JUI_DEFAULT_PALETTES, JuiPaletteOption } from './theme-controls.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoThemeControlsScopedComponent } from './demo/scoped';
import { JuiDemoThemeControlsLocalizedComponent } from './demo/localized';

/** A custom set: the kit knows neither how many palettes a consumer has nor what they are called. */
const CUSTOM_PALETTES: readonly JuiPaletteOption[] = [
  { value: 'ocean', label: 'Azure' },
  { value: 'ember', label: 'Charcoal' },
];

const meta: Meta<JuiThemeControlsComponent> = {
  title: 'UI Kit/Layout/ThemeControls',
  component: JuiThemeControlsComponent,
  tags: ['autodocs'],
  argTypes: {
    mode: { control: 'radio', options: ['light', 'dark'] },
    palette: { control: 'radio', options: ['violet', 'ocean', 'forest', 'ember'] },
    variant: { control: 'radio', options: ['standard', 'accented'] },
    contrast: { control: 'radio', options: ['normal', 'high'] },
    stateLabel: { control: 'text', description: 'Right-hand caption; null computes it from the current theme' },
  },
  args: {
    mode: 'dark',
    palette: 'forest',
    variant: 'standard',
    contrast: 'normal',
    palettes: JUI_DEFAULT_PALETTES,
  },
};

export default meta;
type Story = StoryObj<JuiThemeControlsComponent>;

/** The component is dumb: a click only reports intent, it does not change state. */
export const Default: Story = {};

export const CustomPalettes: Story = {
  args: {
    palettes: CUSTOM_PALETTES,
    palette: 'ocean',
  },
};

export const HighContrast: Story = {
  args: {
    mode: 'light',
    palette: 'violet',
    variant: 'accented',
    contrast: 'high',
  },
};

/** Every caption comes from the `labels` input; a non-Latin script shows nothing assumes English. */
export const Localized: Story = {
  args: {
    labels: {
      mode: 'Режим',
      palette: 'Палитра',
      variant: 'Вариант',
      contrast: 'Контраст',
      light: 'Светлый',
      dark: 'Тёмный',
      standard: 'Обычный',
      accented: 'Акцентный',
      high: 'Высокий',
      paletteSuffix: 'палитра',
      highContrastSuffix: 'высокий контраст',
    },
  },
};

export const DocsScoped: Story = {
  ...demoStory(JuiDemoThemeControlsScopedComponent),
  name: 'Docs: Theming one block',
  tags: ['no-screenshot'],
};

export const DocsLocalized: Story = {
  ...demoStory(JuiDemoThemeControlsLocalizedComponent),
  name: 'Docs: Translated labels',
  tags: ['no-screenshot'],
};
