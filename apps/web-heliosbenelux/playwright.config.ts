import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || "http://localhost:3103",
    browserName: "chromium",
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined },
    trace: "retain-on-failure",
  },
  webServer: process.env.PLAYWRIGHT_EXTERNAL_SERVER === "true" ? undefined : {
    command: "pnpm exec next start --hostname localhost --port 3103",
    url: "http://localhost:3103",
    reuseExistingServer: !process.env.CI,
    env: { NEXT_DIST_DIR: process.env.NEXT_DIST_DIR || ".next-verify", NEXT_TELEMETRY_DISABLED: "1" },
  },
});
