import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export interface StoryEntry {
  id: string;
  title: string;
  name: string;
  type: 'story' | 'docs';
  tags?: string[];
}

// Same file the static Storybook serves, so the test list always matches the build.
const index = JSON.parse(readFileSync(resolve(__dirname, '../storybook-static/index.json'), 'utf8')) as {
  entries: Record<string, StoryEntry>;
};

const allStories: StoryEntry[] = Object.values(index.entries).filter((e) => e.type === 'story');

// Stories that render nothing; smoke does not expect content from them.
export const EXPECT_EMPTY = ['ui-kit-overlay-modal--closed'];

// `tags: ['no-screenshot']` on a story or meta keeps it out of the visual suite.
export const NO_SCREENSHOT_TAG = 'no-screenshot';

// Smoke + axe: every story.
export const stories: StoryEntry[] = allStories;

// Visual suite: every story except opt-outs and empty ones.
export const screenshotStories: StoryEntry[] = allStories.filter(
  (e) => !EXPECT_EMPTY.includes(e.id) && !e.tags?.includes(NO_SCREENSHOT_TAG),
);

// Theme matrix (matrix.spec.ts): stories tagged `matrix`. Each is shot 14 times: keep it small.
export const MATRIX_TAG = 'matrix';
// UIKIT_MATRIX_IDS=id1,id2 picks stories by id instead.
const MATRIX_IDS = process.env['UIKIT_MATRIX_IDS']?.split(',').filter(Boolean);
export const matrixStories: StoryEntry[] = allStories.filter((e) =>
  MATRIX_IDS ? MATRIX_IDS.includes(e.id) : e.tags?.includes(MATRIX_TAG),
);
