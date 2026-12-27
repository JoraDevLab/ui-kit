import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  stories: ['../src/lib/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  // Markup the prose story renders as-is (src/lib/prose/fixtures/*.html).
  staticDirs: [{ from: '../src/lib/prose/fixtures', to: '/prose-fixtures' }],
  framework: '@storybook/angular',
};
export default config;
