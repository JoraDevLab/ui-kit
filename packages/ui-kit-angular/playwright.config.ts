import { defineConfig, devices } from '@playwright/test';

// Story tests against the static Storybook build (run build-storybook first).
const PORT = Number(process.env['JUI_SB_PORT'] ?? 6007);

// The browser runs in Docker; JUI_SB_LOCAL_BROWSER=1 uses a local one. Baselines are per render OS.
const LOCAL_BROWSER = process.env['JUI_SB_LOCAL_BROWSER'] === '1';
const RENDER_OS = LOCAL_BROWSER ? process.platform : 'linux';
const SHOTS_DIR = ({ linux: 'lin', win32: 'win', darwin: 'mac' } as Record<string, string>)[RENDER_OS] ?? RENDER_OS;
const wsEndpoint = process.env['JUI_PW_WS'];
if (!LOCAL_BROWSER && !wsEndpoint && process.env['TEST_WORKER_INDEX'] !== undefined) {
  // A worker without the endpoint would silently fall back to a local browser.
  throw new Error('JUI_PW_WS is not set: e2e/docker/global-setup.ts did not start the browser container');
}

// Makes the pixels independent of the machine and of timing.
const RENDER_ARGS = [
  '--disable-skia-runtime-opts', // gradients differ by one level between CPUs
  '--disable-partial-raster', // element edges depended on how many frames a transition took
];

// lin/ is compared exactly; win/ and mac/ keep a margin for anti-aliasing noise.
const TOLERANCE = SHOTS_DIR === 'lin' ? { threshold: 0, maxDiffPixels: 0 } : { maxDiffPixelRatio: 0.02 };

export default defineConfig({
  testDir: './e2e',
  // Token, theme-snippet and jui.js suites belong to @joradev/ui-kit-core: packages/ui-kit-core/playwright.config.ts.
  fullyParallel: true,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'test-results/playwright-report' }]],
  outputDir: 'test-results/playwright-artifacts',
  globalSetup: LOCAL_BROWSER ? undefined : './e2e/docker/global-setup.ts',

  // One folder per OS the browser renders on (SHOTS_DIR above), not Playwright's {platform}:
  // in Docker mode the runner may be on Windows while the browser renders on Linux.
  snapshotPathTemplate: `{testDir}/__screenshots__/${SHOTS_DIR}/{arg}{ext}`,
  expect: { toHaveScreenshot: { ...TOLERANCE, animations: 'disabled' } },

  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    ...devices['Desktop Chrome'],
    reducedMotion: 'reduce',
    launchOptions: { args: RENDER_ARGS },
    // '<loopback>': the container browser opens 127.0.0.1 / localhost through this machine.
    connectOptions: wsEndpoint && !LOCAL_BROWSER ? { wsEndpoint, exposeNetwork: '<loopback>' } : undefined,
  },

  webServer: {
    command: `npx --no-install http-server storybook-static --port ${PORT} --silent`,
    url: `http://127.0.0.1:${PORT}/index.json`,
    reuseExistingServer: true,
    timeout: 30_000,
  },
});
