import { defineConfig, devices } from '@playwright/test';

/**
 * Configuration des tests E2E de TechGear.
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* L'API sur Render peut mettre du temps à se réveiller : on laisse 30 s aux vérifications */
  expect: { timeout: 30_000 },
  timeout: 60_000,
  use: {
    /* Permet d'écrire page.goto('/') au lieu de l'URL complète */
    baseURL: 'http://localhost:5173',
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  /* Lance le front (Vite) avant les tests, depuis le dossier front/ */
  webServer: {
    command: 'npm run dev',
    cwd: '..',
    url: 'http://localhost:5173',
    /* En local, réutilise le serveur s'il tourne déjà (npm run dev) */
    reuseExistingServer: !process.env.CI,
  },
});
