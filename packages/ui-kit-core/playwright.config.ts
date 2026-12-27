import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  testMatch: ['tokens.spec.ts', 'theme-snippet.spec.ts', 'jui-js.spec.ts'],
  retries: 0,
  reporter: [['list']],
  outputDir: 'test-results/tokens-artifacts',
  use: { ...devices['Desktop Chrome'] },
});
