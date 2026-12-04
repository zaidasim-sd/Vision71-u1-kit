import { test } from "@playwright/test";

const DOCS_URL = "http://localhost:5173";
const DEMO_URL = "http://localhost:5174";
const OUT = "evidence/screenshots";

test("Capture submission screenshots", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 800 });

  // 1. Docs homepage
  await page.goto(DOCS_URL);
  await page.screenshot({ path: `${OUT}/01-docs-homepage.png`, fullPage: true });

  // 2. Component library overview (tokens)
  await page.getByRole("button", { name: /4\. Design Tokens/i }).click();
  await page.screenshot({ path: `${OUT}/02-design-tokens.png`, fullPage: true });

  // 3. Button variants
  await page.getByRole("button", { name: /5\. Components/i }).click();
  await page.screenshot({ path: `${OUT}/03-button-variants.png`, fullPage: true });

  // 4. Form controls
  await page.getByRole("button", { name: /6\. Forms/i }).click();
  await page.screenshot({ path: `${OUT}/04-form-controls.png`, fullPage: true });

  // 5. DataTable
  await page.getByRole("button", { name: /7\. Data Display/i }).click();
  await page.screenshot({ path: `${OUT}/05-datatable.png`, fullPage: true });

  // 6. Dialog & ConfirmationDialog
  await page.getByRole("button", { name: /8\. Overlays/i }).click();
  await page.getByRole("button", { name: "Open Dialog" }).click();
  await page.screenshot({ path: `${OUT}/06-dialog-overlay.png` });
  await page.keyboard.press("Escape");

  // 7. Integration demo dashboard
  await page.goto(DEMO_URL);
  await page.screenshot({ path: `${OUT}/07-integration-dashboard.png`, fullPage: true });

  // 8. Customer creation form
  await page.getByRole("button", { name: /Add Customer/i }).click();
  await page.screenshot({ path: `${OUT}/08-customer-create-form.png` });
  await page.keyboard.press("Escape");

  // 9. Mobile docs (390px)
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(DOCS_URL);
  await page.screenshot({ path: `${OUT}/09-mobile-docs-390px.png`, fullPage: true });

  // 10. Mobile integration demo (390px)
  await page.goto(DEMO_URL);
  await page.screenshot({ path: `${OUT}/10-mobile-demo-390px.png`, fullPage: true });

  // 11. Tablet integration demo (768px)
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto(DEMO_URL);
  await page.screenshot({ path: `${OUT}/11-tablet-demo-768px.png`, fullPage: true });
});
