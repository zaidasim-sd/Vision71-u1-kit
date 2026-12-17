import { test } from "@playwright/test";

const AI_URL = "http://localhost:5175";
const OUT = "evidence/ai-review-screenshots";

test("Capture AI Review Patterns screenshots", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 800 });

  await page.goto(AI_URL);
  await page.screenshot({ path: `${OUT}/01-dashboard.png`, fullPage: true });

  await page.getByRole("button", { name: "Contact Classification" }).click();
  await page.screenshot({ path: `${OUT}/02-contact-awaiting-review.png`, fullPage: true });

  await page.getByRole("button", { name: "Accept Suggestion" }).click();
  await page.screenshot({ path: `${OUT}/03-contact-accepted.png`, fullPage: true });

  await page.getByRole("button", { name: "Reset" }).click();
  await page.getByRole("button", { name: "Edit Suggestion" }).click();
  await page.getByLabel("Category").fill("Existing Customer");
  await page.getByRole("button", { name: "Save Edited Classification" }).click();
  await page.screenshot({ path: `${OUT}/04-contact-edited.png`, fullPage: true });

  await page.getByRole("button", { name: "Reset" }).click();
  await page.getByRole("button", { name: "Reject Suggestion" }).click();
  await page.screenshot({ path: `${OUT}/05-contact-rejected.png`, fullPage: true });

  await page.getByRole("button", { name: "Simulate AI Unavailable" }).click();
  await page.screenshot({ path: `${OUT}/06-ai-unavailable.png`, fullPage: true });

  await page.getByRole("button", { name: "Simulate Slow Response" }).click();
  await page.screenshot({ path: `${OUT}/07-slow-response.png`, fullPage: true });

  await page.getByRole("button", { name: "Message Draft" }).click();
  await page.screenshot({ path: `${OUT}/08-message-draft.png`, fullPage: true });

  await page.getByRole("button", { name: "Category Suggestions" }).click();
  await page.screenshot({ path: `${OUT}/09-category-suggestion.png`, fullPage: true });

  await page.getByRole("button", { name: "Decision History" }).click();
  await page.screenshot({ path: `${OUT}/10-decision-history.png`, fullPage: true });

  await page.getByRole("button", { name: "Component Library" }).click();
  await page.screenshot({ path: `${OUT}/11-component-library.png`, fullPage: true });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(AI_URL);
  await page.screenshot({ path: `${OUT}/12-mobile-390px.png`, fullPage: true });
});
