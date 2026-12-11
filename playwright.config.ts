import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: 'line',
  use: { ...devices['Desktop Chrome'] },
  projects: [
    { name: 'bos', use: { baseURL: 'http://localhost:4321' }, grepInvert: /@fikstur/ },
    { name: 'fikstur', use: { baseURL: 'http://localhost:4322' }, grep: /@fikstur/ },
  ],
  webServer: [
    {
      command: 'npx astro build && node scripts/onizleme.mjs dist 4321',
      url: 'http://localhost:4321/',
      reuseExistingServer: false,
      timeout: 180_000,
    },
    {
      command: 'GUNLUK_KAYNAK=tests/fixtures/gunluk npx astro build --outDir dist-fikstur && node scripts/onizleme.mjs dist-fikstur 4322',
      url: 'http://localhost:4322/',
      reuseExistingServer: false,
      timeout: 180_000,
    },
  ],
});
