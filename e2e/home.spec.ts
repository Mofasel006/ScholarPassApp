import { test, expect } from "@playwright/test";

test.describe("Home page", () => {
  test("loads and shows landing content", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/ScholarPass/i);
    await expect(page.getByRole("heading", { name: /ScholarPass/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /get started/i })).toBeVisible();
  });

  test("can navigate to login via Get Started", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /get started/i }).click();
    await expect(page).toHaveURL(/\/login/);
  });
});
