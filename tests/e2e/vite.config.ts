import { defineConfig, mergeConfig } from "vite";
import viteConfig from "../../vite.config.ts";
import { TEST_API_URL } from "../constants.ts";

export default mergeConfig(viteConfig, defineConfig({
  envDir: false,
  define: { "import.meta.env.VITE_API_URL": JSON.stringify(TEST_API_URL) },
  server: {
    host: "127.0.0.1",
    port: 4174,
    strictPort: true,
    watch: { ignored: ["**/test-results/**", "**/playwright-report/**", "**/.agents/**"] },
  },
}));
