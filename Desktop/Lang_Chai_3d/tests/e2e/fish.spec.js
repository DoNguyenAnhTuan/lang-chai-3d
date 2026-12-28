import { expect, test } from "@playwright/test";

test("đồng bộ số model cá với đàn cá", async ({ page }) => {
  await page.goto("/?test=1");
  await page.waitForFunction(() => window.__langChaiTestScene);

  await expect
    .poll(() =>
      page.evaluate(() =>
        window.__langChaiTestScene.fishManager.getVisibleCount(),
      ),
    )
    .toBe(20);

  await page.locator("#cast-button").evaluate((button) => button.click());
  await expect(page.locator("#pull-button")).toBeEnabled();
  await page.locator("#pull-button").evaluate((button) => button.click());

  await expect
    .poll(() =>
      page.evaluate(() =>
        window.__langChaiTestScene.fishManager.getVisibleCount(),
      ),
    )
    .toBe(19);
});
