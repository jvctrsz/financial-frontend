import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.ts";
import { TEST_API_URL, TEST_ORIGIN } from "./tests/constants.ts";

export default mergeConfig(viteConfig, defineConfig({
  envDir: false,
  define: { "import.meta.env.VITE_API_URL": JSON.stringify(TEST_API_URL) },
  test: {
    environment: "jsdom",
    environmentOptions: { jsdom: { url: TEST_ORIGIN } },
    include: ["tests/**/*.test.{ts,tsx}"],
    setupFiles: ["./tests/setup.ts"],
    restoreMocks: true,
    testTimeout: 10000,
  },
}));
