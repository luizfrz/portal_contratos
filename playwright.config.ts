import { defineConfig, devices } from '@playwright/test'

const PORT = 3210

export default defineConfig({
  testDir: 'tests/e2e',
  // Os testes dividem um banco, que volta ao início antes de cada um.
  workers: 1,
  use: { baseURL: `http://localhost:${PORT}`, locale: 'pt-BR', trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      command: 'node --env-file=.env tests/server/e2e-server.ts',
      cwd: '../portal-virgente-api',
      url: 'http://127.0.0.1:3335/health',
      gracefulShutdown: { signal: 'SIGTERM', timeout: 5_000 },
    },
    { command: `npm run start -- --port ${PORT}`, port: PORT },
  ],
})
