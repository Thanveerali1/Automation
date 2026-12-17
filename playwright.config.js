const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: '.',
  timeout: 60000,
  reporter: 'list',
  use: { channel: 'msedge', headless: true },
});
