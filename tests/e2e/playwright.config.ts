import { fileURLToPath } from "node:url";
import { defineConfig } from "@playwright/test";
import { TEST_ORIGIN } from "../constants";

export default defineConfig({
  testDir: ".",
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  workers: 2,
  reporter: "list",
  outputDir: "../../test-results",
  use: {
    baseURL: TEST_ORIGIN,
    browserName: "chromium",
    locale: "pt-BR",
    timezoneId: "America/Cuiaba",
    serviceWorkers: "block",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "mobile-narrow", use: { viewport: { width: 320, height: 800 }, isMobile: true, hasTouch: true } },
    { name: "mobile", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    { name: "tablet", use: { viewport: { width: 768, height: 1024 } } },
    { name: "desktop", use: { viewport: { width: 1024, height: 768 } } },
    { name: "desktop-wide", use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    command: "npx vite --config tests/e2e/vite.config.ts",
    cwd: fileURLToPath(new URL("../../", import.meta.url)),
    url: TEST_ORIGIN,
    reuseExistingServer: false,
  },
});
