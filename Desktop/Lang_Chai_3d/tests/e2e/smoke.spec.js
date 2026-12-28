import { expect, test } from "@playwright/test";

test("mở trang game", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("Làng chài 3D");
  await expect(page.getByRole("heading", { name: "Làng chài 3D" })).toBeVisible();
});
