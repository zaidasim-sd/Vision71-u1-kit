import { test, expect } from "@playwright/test";

const DOCS_URL = "http://localhost:5173";
const DEMO_URL = "http://localhost:5174";

test.describe("Vision71 UI Kit E2E", () => {
  test("Docs app loads and interactive sections work", async ({ page }) => {
    await page.goto(DOCS_URL);
    await expect(page.getByRole("heading", { name: "Vision71 UI Kit" })).toBeVisible();

    // Components section
    await page.getByRole("button", { name: /5\. Components/i }).click();
    await expect(page.getByRole("heading", { name: "Buttons & Cards" })).toBeVisible();
    await page.getByRole("button", { name: "Toggle Loading" }).click();
    await expect(page.getByRole("button", { name: /Saving\.\.\./i })).toBeDisabled();

    // Forms validation
    await page.getByRole("button", { name: /6\. Forms/i }).click();
    await page.getByRole("button", { name: "Submit Form" }).click();
    await expect(page.getByText(/Full name must be at least 2 characters/i)).toBeVisible();

    // DataTable search, sort, pagination
    await page.getByRole("button", { name: /7\. Data Display/i }).click();
    const search = page.getByRole("searchbox");
    await search.fill("Amina");
    await expect(page.getByText("Amina Al-Mansoor")).toBeVisible();
    await search.fill("");

    // Overlays
    await page.getByRole("button", { name: /8\. Overlays/i }).click();
    await page.getByRole("button", { name: "Open Dialog" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).not.toBeVisible();

    // Notifications
    await page.getByRole("button", { name: /9\. Notifications/i }).click();
    await page.getByRole("button", { name: "Success Toast" }).click();
    await expect(page.getByText("Customer profile saved successfully.")).toBeVisible();
  });

  test("Integration demo dashboard CRUD works", async ({ page }) => {
    await page.goto(DEMO_URL);
    await expect(page.getByText("Vision71 CRM")).toBeVisible();

    // Create customer
    await page.getByRole("button", { name: /Add Customer/i }).click();
    await page.getByLabel(/Full Name/i).fill("Zayd Al-Kuwari");
    await page.getByLabel(/Email/i).fill("zayd@vision71.com");
    await page.getByLabel(/Company/i).fill("Vision71 Labs");
    await page.getByLabel(/Phone/i).fill("+971 50 111 2233");
    await page.getByRole("button", { name: "Create Customer" }).click();
    await expect(page.getByRole("cell", { name: "Zayd Al-Kuwari", exact: true })).toBeVisible();
    await expect(page.getByText("Added customer Zayd Al-Kuwari")).toBeVisible();

    // Edit customer
    await page.getByRole("button", { name: "Edit Zayd Al-Kuwari" }).click();
    await page.getByLabel(/Company/i).fill("Vision71 Enterprise");
    await page.getByRole("button", { name: "Save Changes" }).click();
    await expect(page.getByRole("cell", { name: "Vision71 Enterprise", exact: true })).toBeVisible();
    await expect(page.getByText("Updated customer Zayd Al-Kuwari")).toBeVisible();

    // Delete customer with ConfirmationDialog
    await page.getByRole("button", { name: "Delete Zayd Al-Kuwari" }).click();
    await expect(page.getByRole("alertdialog")).toBeVisible();
    await page.getByRole("button", { name: "Delete", exact: true }).click();
    await expect(page.getByRole("cell", { name: "Zayd Al-Kuwari", exact: true })).not.toBeVisible();
    await expect(page.getByText("Removed Zayd Al-Kuwari")).toBeVisible();
  });

  for (const width of [375, 390, 768, 1366, 1920]) {
    test(`No horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(DOCS_URL);
      const overflowDocs = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflowDocs).toBe(false);

      await page.goto(DEMO_URL);
      const overflowDemo = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflowDemo).toBe(false);
    });
  }
});
