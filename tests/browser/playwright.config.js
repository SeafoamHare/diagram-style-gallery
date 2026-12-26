import { join } from "node:path";
import { defineConfig } from "playwright/test";

const ROOT = join(__dirname, "../..");
const PORT = 8123;
const CI = Boolean(process.env.CI);

export default defineConfig({
  testDir: __dirname,
  outputDir: join(ROOT, "test-results"),
  fullyParallel: true,
  forbidOnly: CI,
  retries: CI ? 1 : 0,
  reporter: CI ? [["list"], ["github"]] : "list",
  use: {
    baseURL: `http://127.0.0.1:${PORT}/`,
    locale: "zh-TW",
    viewport: { width: 1440, height: 900 },
    permissions: ["clipboard-read", "clipboard-write"],
    actionTimeout: 8000,
    trace: CI ? "on-first-retry" : "off",
    launchOptions: { env: { ...process.env, LC_ALL: "C.UTF-8" } },
  },
  webServer: {
    command: `python3 -m http.server ${PORT} --bind 127.0.0.1`,
    cwd: ROOT,
    port: PORT,
    stderr: "ignore",
  },
});
