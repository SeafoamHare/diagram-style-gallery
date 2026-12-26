import { defineConfig } from "playwright/test";
import { SITE } from "../../core/project.js";

const PORT = 8123;
const baseURL = `http://127.0.0.1:${PORT}${new URL(SITE).pathname}`;
const CI = Boolean(process.env.CI);

export default defineConfig({
  outputDir: "../test-results",
  fullyParallel: true,
  forbidOnly: CI,
  retries: CI ? 1 : 0,
  reporter: CI ? [["list"], ["github"]] : "list",
  use: {
    baseURL,
    locale: "zh-TW",
    viewport: { width: 1440, height: 900 },
    permissions: ["clipboard-read", "clipboard-write"],
    actionTimeout: 8000,
    launchOptions: { env: { ...process.env, LC_ALL: "C.UTF-8" } },
  },
  webServer: { command: `npm run preview -- --ignore-lock --host 127.0.0.1 --port ${PORT}`, cwd: "..", url: baseURL },
});
