import { defineConfig, devices } from '@playwright/test'

// UI tests: they open the real built site in a browser.
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4173',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    // A small phone screen (Pixel 5, using Chromium)
    { name: 'mobile', use: { ...devices['Pixel 5'] } },
  ],
  // Builds the site and serves it before the tests run
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173',
    // Always build and serve fresh, so tests never run against an old build
    reuseExistingServer: false,
    timeout: 120_000,
  },
})
