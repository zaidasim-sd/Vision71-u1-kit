import { test } from "@playwright/test";

test("Capture Project Component Mapping screenshot", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 800 });
  await page.goto("http://localhost:5173");
  await page.getByRole("button", { name: /12\. Project Component Mapping/i }).click();
  await page.screenshot({
    path: "evidence/02_existing_project_component_mapping.png",
    fullPage: true,
  });
});
