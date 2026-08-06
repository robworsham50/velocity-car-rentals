import { defineConfig, devices } from '@playwright/test';

/**
 * CI-aware config. Key choices:
 *  - JUnit reporter: ADO's PublishTestResults task consumes this natively, which
 *    is what makes results show up in the Tests tab rather than buried in a log.
 *  - retries only in CI: masks flake in the pipeline without hiding it locally.
 *  - forbidOnly in CI: a stray test.only would otherwise silently skip the suite
 *    and still report green.
 */
const isCI = !!process.env.CI;

// When BASE_URL is set we are smoking a deployed host (GitHub Pages), so the
// local server must NOT start — otherwise a passing local run could mask a
// broken deployment.
const usingLocalServer = !process.env.BASE_URL;
const LOCAL_PORT = 4173;
const LOCAL_BASE = `http://localhost:${LOCAL_PORT}/velocity-car-rentals`;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : 3,
  timeout: 45000,
  expect: { timeout: 15000 },

  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'reports/html' }],
    ['junit', { outputFile: 'reports/junit-results.xml' }],
    ['json', { outputFile: 'reports/results.json' }],
  ],

  use: {
    baseURL: process.env.BASE_URL || LOCAL_BASE,
    screenshot: 'only-on-failure',
    video: isCI ? 'retain-on-failure' : 'off',
    trace: 'on-first-retry',
    actionTimeout: 15000,
    navigationTimeout: 45000,
    ignoreHTTPSErrors: true,
  },

  /**
   * Serve the static site locally so the suite runs with no deploy dependency.
   *
   * Mounted at /velocity-car-rentals to match the GitHub Pages PROJECT path.
   * A bare "/" mount would let root-absolute asset paths pass locally and 404
   * on Pages — the suite would be green against a URL shape that never ships.
   */
  webServer: usingLocalServer
    ? {
        command: `node scripts/static-server.js ${LOCAL_PORT}`,
        url: LOCAL_BASE + '/index.html',
        reuseExistingServer: !isCI,
        timeout: 30000,
        stdout: 'ignore',
        stderr: 'pipe',
      }
    : undefined,

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit',   use: { ...devices['Desktop Safari'] } },
    { name: 'mobile',   use: { ...devices['iPhone 13'] } },
  ],
});
