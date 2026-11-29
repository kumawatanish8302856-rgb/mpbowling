import { defineConfig, devices } from '@playwright/test'

process.env.VITE_WEB3FORMS_KEY = 'playwright-test-key'
process.env.PORT = '4173'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  timeout: 60000,
  workers: process.env.CI ? 2 : 4,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], browserName: 'chromium' } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], browserName: 'firefox' } },
    { name: 'webkit', use: { ...devices['Desktop Safari'], browserName: 'webkit' } },
    { name: 'pixel-5', use: { ...devices['Pixel 5'], browserName: 'chromium' } },
    { name: 'iphone-12', use: { ...devices['iPhone 12'], browserName: 'webkit' } },
  ],
  webServer: {
    command: 'npm run build && npm start',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: false,
    timeout: 120000,
  },
})
