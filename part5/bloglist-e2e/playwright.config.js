const { defineConfig } = require('@playwright/test')

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:5199',
    headless: true
  },
  webServer: [
    {
      command: 'npm run start:test',
      cwd: '../../part4/bloglist-backend',
      port: 3003,
      reuseExistingServer: false,
      timeout: 60000
    },
    {
      command: 'npm run dev -- --port 5199 --strictPort',
      cwd: '../bloglist-frontend',
      url: 'http://localhost:5199',
      reuseExistingServer: false,
      timeout: 60000
    }
  ]
})
