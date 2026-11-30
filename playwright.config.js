// Headless playthroughs of Little Life. Run: npm test   (first time: npm ci && npx playwright install chromium)
// Set PW_CHROME=/path/to/chrome to use an existing Chrome instead of Playwright's own Chromium.
const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: 'tests',
  timeout: 150_000,
  expect: { timeout: 30_000 },
  workers: 1,                      // the game is timing-sensitive; one at a time keeps runs stable
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    viewport: { width: 1280, height: 900 },
    launchOptions: {
      ...(process.env.PW_CHROME ? { executablePath: process.env.PW_CHROME } : {}),
      args: ['--autoplay-policy=no-user-gesture-required'],
    },
    trace: 'retain-on-failure',
  },
});
