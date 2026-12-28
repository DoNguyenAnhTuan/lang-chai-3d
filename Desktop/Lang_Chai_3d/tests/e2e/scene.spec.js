import { expect, test } from "@playwright/test";

test("render cảnh 3D và không có lỗi trang", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.goto("/");
  await expect(page.locator("#game-canvas")).toBeVisible();
  await expect(page.locator(".scene-placeholder")).toHaveCount(0);
  await expect(page.locator("#topbar")).toBeVisible();
  await expect(page.locator(".actions-panel")).toBeVisible();
  await page.waitForTimeout(800);

  const canvasSize = await page.locator("#game-canvas").evaluate((canvas) => ({
    width: canvas.clientWidth,
    height: canvas.clientHeight,
  }));

  expect(canvasSize.width).toBeGreaterThan(0);
  expect(canvasSize.height).toBeGreaterThan(0);
  expect(pageErrors).toEqual([]);

  await page.screenshot({
    path: "test-results/lang-chai-3d.png",
    fullPage: true,
  });
});
