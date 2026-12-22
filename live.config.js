import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './live-check',
  timeout: 90_000,
  use: {
    baseURL: 'https://samuelenigro97-prog.github.io/Tavolo-Dei-Dadi/',
    viewport: { width: 1470, height: 982 },
  },
});
