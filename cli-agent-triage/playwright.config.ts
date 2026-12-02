import { defineConfig, devices } from "@playwright/test";
import { currentsReporter } from "@currents/playwright";

const port = Number(process.env.PORT ?? 4198);

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  retries: 0,
  expect: { timeout: 3_000 },
  reporter: [["list"], currentsReporter()],
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: "retain-on-failure",
    video: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "node server.mjs",
    url: `http://127.0.0.1:${port}/`,
    reuseExistingServer: !process.env.CI,
    env: { PORT: String(port) },
  },
});
