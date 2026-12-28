import { expect, test } from "@playwright/test";

test("mở trang game", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("Làng chài 3D");
  await expect(page.locator("#intro-screen h1")).toBeVisible();
});
