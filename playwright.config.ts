import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 30_000,
  retries: 0,
  use: {
    headless: true,
    screenshot: "only-on-failure",
  },
  webServer: [
    {
      command: "npm run dev --workspace=@vision71/docs -- --port 5173",
      port: 5173,
      reuseExistingServer: true,
      timeout: 60_000,
    },
    {
      command: "npm run dev --workspace=@vision71/integration-demo -- --port 5174",
      port: 5174,
      reuseExistingServer: true,
      timeout: 60_000,
    },
    {
      command: "npm run dev --workspace=@vision71/ai-review-demo -- --port 5175",
      port: 5175,
      reuseExistingServer: true,
      timeout: 60_000,
    },
  ],
});
