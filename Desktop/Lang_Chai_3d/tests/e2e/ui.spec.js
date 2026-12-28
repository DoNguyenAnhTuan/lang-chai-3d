import { expect, test } from "@playwright/test";

test("hiển thị giao diện tiếng Việt đầy đủ", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Làng chài 3D" })).toBeVisible();
  await expect(
    page.locator(".status-card").getByText("Ngày", { exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Cá còn", { exact: true })).toBeVisible();
  await expect(page.getByText("Xu", { exact: true })).toBeVisible();
  await expect(page.getByText("Lượt thả còn", { exact: true })).toBeVisible();

  await expect(page.getByRole("button", { name: "Thả cần" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Kéo" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Kết thúc ngày" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Bán cá" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Chơi lại" })).toBeVisible();

  await expect(page.getByRole("button", { name: /Cần tre/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Cần carbon/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Cần vàng/ })).toBeVisible();

  await expect(page.locator(".collection-cell")).toHaveCount(9);
});
