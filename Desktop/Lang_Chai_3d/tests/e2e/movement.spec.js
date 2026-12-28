import { expect, test } from "@playwright/test";

test("di chuyển hợp lý, va chạm và câu ở mép nước", async ({ page }) => {
  await page.goto("/?test=1");
  await page.waitForFunction(() => window.__langChaiTestScene);

  const initial = await page.evaluate(() =>
    window.__langChaiTestScene.movement.getPosition(),
  );

  await page.keyboard.down("ArrowUp");
  await page.waitForTimeout(350);
  await page.keyboard.up("ArrowUp");

  const moved = await page.evaluate(() =>
    window.__langChaiTestScene.movement.getPosition(),
  );
  expect(moved.z).toBeLessThan(initial.z);

  await page.evaluate(() =>
    window.__langChaiTestScene.movement.setPosition(4, -3),
  );
  const blocked = await page.evaluate(() =>
    window.__langChaiTestScene.movement.getPosition(),
  );
  expect(blocked.x).not.toBe(4);

  await page.evaluate(() =>
    window.__langChaiTestScene.movement.setPosition(0, 9),
  );
  await page.waitForTimeout(500);
  await expect
    .poll(() =>
      page.evaluate(() =>
        window.__langChaiTestScene.movement.canFish(),
      ),
    )
    .toBe(true);

  await page.screenshot({
    path: "test-results/movement.png",
    fullPage: true,
  });
});
