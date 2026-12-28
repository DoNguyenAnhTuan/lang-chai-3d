import { expect, test } from "@playwright/test";

test("đồ thị cập nhật sau khi kết thúc ngày", async ({ page }) => {
  await page.goto("/?test=1");

  await expect(page.locator("#fish-chart svg")).toBeVisible();
  await expect(page.locator("#fish-chart circle")).toHaveCount(1);

  await page.locator("#cast-button").evaluate((button) => button.click());
  await expect(page.locator("#pull-button")).toBeEnabled();
  await page.locator("#pull-button").evaluate((button) => button.click());
  await page.getByRole("button", { name: "Kết thúc ngày" }).click();

  await expect(page.locator("#fish-chart circle")).toHaveCount(2);
  await expect(page.locator("#fish-chart circle").nth(1)).toHaveAttribute(
    "data-day",
    "1",
  );
  await expect(page.locator("#fish-chart circle").nth(1)).toHaveAttribute(
    "data-fish",
    "100",
  );
});
