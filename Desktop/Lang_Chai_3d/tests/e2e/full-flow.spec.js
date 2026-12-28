import { expect, test } from "@playwright/test";

test("luồng hoàn chỉnh câu, bán, mua cần, kết thúc ngày và chơi lại", async ({
  page,
}) => {
  await page.goto("/?test=1");

  await page.getByRole("button", { name: "Hồ", exact: true }).click();

  for (let cast = 0; cast < 6; cast += 1) {
    await page.locator("#cast-button").evaluate((button) => button.click());
    await expect(page.locator("#pull-button")).toBeEnabled();
    await page.locator("#pull-button").evaluate((button) => button.click());
  }

  await page.getByRole("button", { name: "Bán cá" }).click();
  await expect(page.locator("#coins-value")).toHaveText("150");

  await page.getByRole("button", { name: /Cần carbon/ }).click();
  await expect(page.getByText("Cần đang chọn: Cần carbon")).toBeVisible();

  await page.getByRole("button", { name: "Kết thúc ngày" }).click();
  await expect(page.locator("#day-value")).toHaveText("1 / 10");
  await expect(page.locator("#fish-value")).toHaveText("84");
  await expect(page.locator("#casts-value")).toHaveText("6");

  await page.getByRole("button", { name: "Chơi lại" }).click();

  await expect(page.locator("#day-value")).toHaveText("0 / 10");
  await expect(page.locator("#fish-value")).toHaveText("100");
  await expect(page.locator("#coins-value")).toHaveText("0");
  await expect(page.locator("#casts-value")).toHaveText("6");
  await expect(page.getByText("Cần đang chọn: Cần tre")).toBeVisible();
  await expect(page.locator(".collection-cell.is-collected")).toHaveCount(0);
});
