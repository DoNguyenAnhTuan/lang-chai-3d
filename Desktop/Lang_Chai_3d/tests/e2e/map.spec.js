import { expect, test } from "@playwright/test";

test("di chuyển giữa 3 địa điểm và câu đúng loài", async ({ page }) => {
  await page.goto("/?test=1");

  await page.getByRole("button", { name: "Hồ", exact: true }).click();
  await expect(page.getByText("Địa điểm: Hồ")).toBeVisible();

  await page.getByRole("button", { name: "Sông", exact: true }).click();
  await expect(page.getByText("Địa điểm: Sông")).toBeVisible();

  await page.getByRole("button", { name: "Bãi biển", exact: true }).click();
  await expect(page.getByText("Địa điểm: Bãi biển")).toBeVisible();

  await page.getByRole("button", { name: "Sông", exact: true }).click();
  await page.getByRole("button", { name: "Thả cần" }).click();
  await page.getByRole("button", { name: "Kéo" }).click();

  await expect(page.locator("#fish-value")).toHaveText("95");
  await expect(page.locator(".collection-cell.is-collected small")).toHaveText(
    "Cá lóc",
  );
});
