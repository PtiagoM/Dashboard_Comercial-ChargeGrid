import { defineConfig, devices, expect as playwrightExpect } from '@playwright/test';

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:5173';

playwrightExpect.extend({
  async toMatchText(locator, expected) {
    const text = (await locator.textContent()) ?? '';
    const pass = expected instanceof RegExp ? expected.test(text) : text.includes(expected);

    return {
      pass,
      message: () => `esperado que "${text}" correspondesse a ${String(expected)}`
    };
  }
});

export default defineConfig({
  testDir: './tests/e2e',
  workers: 4,
  timeout: 30000,
  expect: {
    timeout: 5000
  },
  use: {
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure'
  },
  webServer: {
    command: 'npm run dev',
    url: baseURL,
    reuseExistingServer: !process.env.CI
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1744, height: 877 } }
    }
  ],
  reporter: [['html'], ['list']]
});
