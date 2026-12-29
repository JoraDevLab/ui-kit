import type { Preview } from '@storybook/angular';
import { applicationConfig } from '@storybook/angular';
import { setCompodocJson } from '@storybook/addon-docs/angular';
import docJson from '../documentation.json';
import { JUI_ICONS, JUI_DEFAULT_ICONS } from '../src/lib/icons/icon.tokens';
import { juiIconSet, JuiIconSetOverride } from '../src/lib/icons/icon.types';
import * as ionicons from 'ionicons/icons';
setCompodocJson(docJson);

// The "Icons" toolbar switches between the emoji defaults and Ionicons via `provideJuiIcons`.
// Ionicons outlines need the rules <ion-icon> keeps in its shadow root; without them a standalone
// SVG is a solid blob. Any app using Ionicons needs this shim.
const IONICON_STYLE =
  '<style>.ionicon{fill:#000;stroke:#000}' +
  '.ionicon-fill-none{fill:none}' +
  '.ionicon-stroke-width{stroke-width:32px}</style>';

const ionicon = (dataUri: string): string =>
  dataUri.slice(dataUri.indexOf(',') + 1).replace(/(<svg\b[^>]*>)/i, `$1${IONICON_STYLE}`);

const ICON_SETS: Record<string, JuiIconSetOverride> = {
  emoji: {},
  ionicons: juiIconSet({
    success: ionicon(ionicons.checkmarkCircleOutline),
    warning: ionicon(ionicons.warningOutline),
    error: ionicon(ionicons.closeCircleOutline),
    info: ionicon(ionicons.informationCircleOutline),
    back: ionicon(ionicons.arrowBack),
    edit: ionicon(ionicons.createOutline),
    delete: ionicon(ionicons.trashOutline),
    light: ionicon(ionicons.sunny),
    dark: ionicon(ionicons.moon),
  }),
};

// Storybook does not re-create bootstrap providers when a global changes, so the
// provider reads a variable that the decorator below sets before each render.
let currentIconSet: JuiIconSetOverride = ICON_SETS['emoji'];

const applyTheme = (mode: string, palette: string, variant: string, textScale: string, contrast: string) => {
  const html = document.documentElement;
  // 'auto' leaves data-mode off: the kit follows prefers-color-scheme.
  if (mode === 'auto') html.removeAttribute('data-mode');
  else html.setAttribute('data-mode', mode);
  html.setAttribute('data-palette', palette);
  html.setAttribute('data-variant', variant);
  html.setAttribute('data-text-scale', textScale);
  // JuiThemeService removes the attribute rather than writing 'normal'; mirror that.
  if (contrast === 'high') html.setAttribute('data-contrast', 'high');
  else html.removeAttribute('data-contrast');
};

// Apply defaults immediately so the first render is correct. 'm' is the default
// text scale of the `:root` ramp.
applyTheme('light', 'violet', 'standard', 'm', 'normal');

// Story links lead nowhere: iframe.html has <base target="_parent">, so even "#" would leave the story.
// Bubble phase, so components that handle the click themselves run first.
document.addEventListener('click', (event) => {
  if ((event.target as Element).closest?.('#storybook-root a[href], .docs-story a[href]')) event.preventDefault();
});

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Color mode',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
          { value: 'auto', title: 'Auto (OS)', icon: 'mirror' },
        ],
        dynamicTitle: true,
      },
    },
    palette: {
      description: 'Color palette',
      defaultValue: 'violet',
      toolbar: {
        title: 'Palette',
        icon: 'paintbrush',
        items: [
          { value: 'violet', title: 'Violet' },
          { value: 'forest', title: 'Forest' },
          { value: 'ocean', title: 'Ocean' },
          { value: 'ember', title: 'Ember' },
        ],
        dynamicTitle: true,
      },
    },
    variant: {
      description: 'Gradient role mapping',
      defaultValue: 'standard',
      toolbar: {
        title: 'Variant',
        icon: 'mirror',
        items: [
          { value: 'standard', title: 'Standard' },
          { value: 'accented', title: 'Accented' },
        ],
        dynamicTitle: true,
      },
    },
    textScale: {
      description: 'Type scale ramp (data-text-scale on <html>)',
      defaultValue: 'm',
      toolbar: {
        title: 'Text',
        icon: 'paragraph',
        items: [
          { value: 's', title: 'S · 14px' },
          { value: 'm', title: 'M · 16px' },
          { value: 'l', title: 'L · 18px' },
          { value: 'xl', title: 'XL · 20px' },
        ],
        dynamicTitle: true,
      },
    },
    contrast: {
      description: 'High-contrast / outdoor mode (data-contrast on <html>)',
      defaultValue: 'normal',
      toolbar: {
        title: 'Contrast',
        icon: 'contrast',
        items: [
          { value: 'normal', title: 'Normal' },
          { value: 'high', title: 'High contrast' },
        ],
        dynamicTitle: true,
      },
    },
    iconSet: {
      description: 'Icon set provided via provideJuiIcons()',
      defaultValue: 'emoji',
      toolbar: {
        title: 'Icons',
        icon: 'star',
        items: [
          { value: 'emoji', title: 'Emoji (kit default)' },
          { value: 'ionicons', title: 'Ionicons' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    applicationConfig({
      providers: [{ provide: JUI_ICONS, useFactory: () => ({ ...JUI_DEFAULT_ICONS, ...currentIconSet }) }],
    }),
    // Listed after applicationConfig: Storybook applies decorators outside-in.
    (storyFn, context) => {
      const theme = context.globals['theme'] ?? 'light';
      const palette = context.globals['palette'] ?? 'violet';
      const variant = context.globals['variant'] ?? 'standard';
      const textScale = context.globals['textScale'] ?? 'm';
      const contrast = context.globals['contrast'] ?? 'normal';
      applyTheme(theme, palette, variant, textScale, contrast);
      currentIconSet = ICON_SETS[context.globals['iconSet'] ?? 'emoji'] ?? ICON_SETS['emoji'];
      return storyFn();
    },
  ],
  parameters: {
    // Stated explicitly so the contrast rule keeps running if axe defaults change.
    a11y: {
      config: {
        rules: [{ id: 'color-contrast', enabled: true }],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'surface',
      values: [
        { name: 'surface', value: 'var(--jui-c-surface, #ffffff)' },
        { name: 'canvas', value: 'var(--jui-c-bg, #f5f4fa)' },
        { name: 'dark', value: '#1a1a2e' },
      ],
    },
    options: {
      storySort: {
        order: [
          'UI Kit',
          ['Overview', 'General', 'Forms', 'Data Display', 'Feedback', 'Overlay', 'Navigation', 'Layout'],
        ],
      },
    },
  },
};

export default preview;
