import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: 'line',
  use: { ...devices['Desktop Chrome'] },
  projects: [
    { name: 'bos', use: { baseURL: 'http://localhost:4321' }, grepInvert: /@fikstur/ },
  ],
  webServer: [
    {
      command: 'npx astro build && node scripts/onizleme.mjs dist 4321',
      url: 'http://localhost:4321/',
      reuseExistingServer: false,
      timeout: 180_000,
    },
  ],
});
