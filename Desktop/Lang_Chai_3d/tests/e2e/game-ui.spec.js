import { expect, test } from "@playwright/test";

test("đổi địa điểm, mua cần và bán cá", async ({ page }) => {
  await page.goto("/?test=1");

  await page.getByRole("button", { name: "Hồ", exact: true }).click();
  await expect(page.getByText("Địa điểm: Hồ")).toBeVisible();

  await page.getByRole("button", { name: /Cần carbon/ }).click();
  await expect(page.getByText("Không đủ xu để mua cần câu")).toBeVisible();

  for (let cast = 0; cast < 6; cast += 1) {
    await page.getByRole("button", { name: "Thả cần" }).click();
    await page.getByRole("button", { name: "Kéo" }).click();
  }

  await expect(page.locator("#fish-value")).toHaveText("70");
  await expect(page.locator("#casts-value")).toHaveText("0");
  await expect(page.locator(".collection-cell.is-collected")).toHaveCount(1);

  await page.getByRole("button", { name: "Bán cá" }).click();
  await expect(page.locator("#coins-value")).toHaveText("150");

  await page.getByRole("button", { name: /Cần carbon/ }).click();
  await expect(page.getByText("Cần đang chọn: Cần carbon")).toBeVisible();
});

test("bấm liên tục và bán giỏ rỗng không làm đổi state", async ({ page }) => {
  await page.goto("/?test=1");

  await page.locator("#cast-button").evaluate((button) => {
    button.click();
    button.click();
  });
  await page.getByRole("button", { name: "Kéo" }).click();

  await expect(page.locator("#casts-value")).toHaveText("5");
  await expect(page.locator("#fish-value")).toHaveText("95");

  await page.getByRole("button", { name: "Bán cá" }).click();
  await expect(page.locator("#coins-value")).toHaveText("25");

  await page.locator("#sell-button").dispatchEvent("click");
  await expect(page.locator("#coins-value")).toHaveText("25");
  await expect(page.locator("#basket-empty")).toHaveText("Giỏ đang trống.");
});
