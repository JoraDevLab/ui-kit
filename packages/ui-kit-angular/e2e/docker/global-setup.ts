import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { GenericContainer, Wait } from 'testcontainers';

// Starts only the browser in a Linux container, so screenshots match on every machine; the
// runner, report and baselines stay on the host.

// eslint-disable-next-line @typescript-eslint/no-require-imports -- the config runs as CommonJS
const PW_VERSION: string = require('@playwright/test/package.json').version;
const IMAGE = `jui-playwright-server:${PW_VERSION}`;
const PORT = 3000;
const BASELINES = join(__dirname, '..', '__screenshots__', 'lin');
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

// Without git-lfs the baselines are text pointers: fail with the fix, not a decode error.
function assertBaselinesArePng(): void {
  if (!existsSync(BASELINES)) return;
  const files = readdirSync(BASELINES, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.png'));
  const broken = files.filter((f) => !readFileSync(join(BASELINES, f)).subarray(0, 8).equals(PNG_SIGNATURE));
  if (broken.length > 0) {
    throw new Error(
      `${broken.length} of ${files.length} baselines in e2e/__screenshots__/lin are not PNG images ` +
        `(Git LFS pointers?), e.g. ${broken[0]}. Install git-lfs, then run: git lfs install && git lfs pull`,
    );
  }
}

export default async function globalSetup(): Promise<() => Promise<void>> {
  assertBaselinesArePng();
  const started = Date.now();
  // The image is kept between runs (deleteOnExit: false) and rebuilt from the layer cache,
  // so only the first run, or a Playwright upgrade, pays for the download.
  const image = await GenericContainer.fromDockerfile(__dirname)
    .withBuildArgs({ PW_VERSION })
    .build(IMAGE, { deleteOnExit: false });

  const container = await image
    .withExposedPorts(PORT)
    // Docker's default 64 MB /dev/shm makes Chromium crash on large pages.
    .withSharedMemorySize(1024 ** 3)
    .withWaitStrategy(Wait.forLogMessage(/Listening on/))
    .withStartupTimeout(120_000)
    .start();

  // Workers load the config after global setup and inherit this env (playwright.config.ts).
  process.env['JUI_PW_WS'] = `ws://${container.getHost()}:${container.getMappedPort(PORT)}/`;
  console.log(`[docker] ${IMAGE} ready in ${((Date.now() - started) / 1000).toFixed(1)}s`);

  return async () => {
    await container.stop();
  };
}
