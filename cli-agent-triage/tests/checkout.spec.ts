import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("C1041 cart shows 3 items", async ({ page }) => {
  await expect(page.locator(".item")).toHaveCount(3);
});

test("C1042 SAVE10 takes 10% off the total", async ({ page }) => {
  await page.getByLabel("Discount code").fill("save10");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.locator("#discount-status")).toHaveText(
    "SAVE10 applied: 10% off",
  );
  await expect(page.locator("#total")).toHaveText("$206.55");
});

test("C1043 an invalid discount code shows an error", async ({ page }) => {
  await page.getByLabel("Discount code").fill("NOPE");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.locator("#discount-status")).toHaveText(
    "NOPE is not a valid code",
  );
});

test("C1044 cart badge counts gift wrap", async ({ page }) => {
  await expect(page.locator("#cart-badge")).toHaveText("3");
  await page.getByRole("button", { name: "Add gift wrap" }).click();
  await expect(page.locator("#cart-badge")).toHaveText("4");
});
