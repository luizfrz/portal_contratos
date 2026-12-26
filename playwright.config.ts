import { defineConfig, devices } from '@playwright/test'

const PORT = 3210

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: 4,
  use: { baseURL: `http://localhost:${PORT}`, locale: 'pt-BR', trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: { command: `npm run start -- --port ${PORT}`, port: PORT, reuseExistingServer: true },
})
