import { test, expect } from "@playwright/test";

const AI_URL = "http://localhost:5175";

test.describe("Vision71 AI Review Patterns E2E", () => {
  test("Dashboard metrics and navigation work", async ({ page }) => {
    await page.goto(AI_URL);
    await expect(page.getByRole("heading", { name: "AI Review Patterns" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "128" })).toBeVisible();
  });

  test("Contact Classification: Accept, Edit, Reject, Slow & Unavailable states", async ({ page }) => {
    await page.goto(AI_URL);
    await page.getByRole("button", { name: "Contact Classification" }).click();
    await expect(page.getByText("Ahmed Khan")).toBeVisible();

    // Accept then Reset & Reject: verify toast replaces previous success notification
    await page.getByRole("button", { name: "Accept Suggestion" }).click();
    await expect(page.getByText("Reviewed and accepted by the user")).toBeVisible();
    await expect(page.getByText("Classification reviewed and accepted.")).toBeVisible();

    await page.getByRole("button", { name: "Reset" }).click();
    await page.getByRole("button", { name: "Reject Suggestion" }).click();
    await expect(page.getByText("AI classification rejected and not applied.")).toBeVisible();
    await expect(page.getByText("Classification reviewed and accepted.")).not.toBeVisible();

    // Reset & Edit
    await page.getByRole("button", { name: "Reset" }).click();
    await page.getByRole("button", { name: "Edit Suggestion" }).click();
    await page.getByLabel("Category").fill("Existing Customer");
    await page.getByRole("button", { name: "Save Edited Classification" }).click();
    await expect(page.getByText("Existing Customer")).toBeVisible();

    // Simulate Slow Response & AI Unavailable
    await page.getByRole("button", { name: "Simulate Slow Response" }).click();
    await expect(page.getByText(/Still working on your suggestion/i)).toBeVisible();
    await page.getByRole("button", { name: "Simulate AI Unavailable" }).click();
    await expect(page.getByText(/AI suggestions are temporarily unavailable/i)).toBeVisible();

    // Decision History updated
    await page.getByRole("button", { name: "Decision History" }).click();
    await expect(page.getByRole("cell", { name: "Existing Customer" })).toBeVisible();
  });

  test("Message Draft and Category Suggestion scenarios work", async ({ page }) => {
    await page.goto(AI_URL);
    await page.getByRole("button", { name: "Message Draft" }).click();
    await page.getByRole("button", { name: "Accept Draft" }).click();
    await expect(page.getByText("Draft marked as Human Approved (not sent).")).toBeVisible();

    await page.getByRole("button", { name: "Category Suggestions" }).click();
    await page.getByRole("button", { name: "Reject Suggestion" }).click();
    await expect(page.getByText("Category rejected.")).toBeVisible();
  });

  for (const width of [375, 390, 768, 1024, 1366, 1920]) {
    test(`No horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(AI_URL);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow).toBe(false);
    });
  }
});
