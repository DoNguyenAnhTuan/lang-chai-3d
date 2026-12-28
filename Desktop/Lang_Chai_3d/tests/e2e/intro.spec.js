import { expect, test } from "@playwright/test";

test("mở đầu bật âm, hội thoại qua trang và hiện nhiệm vụ", async ({
  page,
}) => {
  await page.goto("/?test=1&intro=1");
  await page.waitForFunction(() => window.__langChaiTestScene);

  await expect(page.locator("#intro-screen")).toBeVisible();
  await expect(page.locator("#intro-screen h1")).toBeVisible();
  await page.screenshot({
    path: "test-results/intro-start.png",
    fullPage: true,
  });

  await page.getByRole("button", { name: "Bắt đầu" }).click();
  await expect(page.locator("#elder-dialogue")).toBeVisible();
  await expect(page.locator("#elder-dialogue-text")).toContainText(
    "Ngày xưa",
  );

  await page.getByRole("button", { name: "Tiếp" }).click();
  await expect(page.locator("#elder-dialogue-text")).toContainText(
    "Ai cũng câu",
  );
  await page.getByRole("button", { name: "Tiếp" }).click();
  await expect(page.locator("#elder-dialogue-text")).toContainText(
    "10 ngày",
  );
  await page.getByRole("button", { name: "Bắt đầu nhiệm vụ" }).click();

  await expect(page.locator("#elder-dialogue")).toBeHidden();
  await expect(page.locator("#mission-arrow")).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(() => window.__langChaiTestAudio?.getAudioState()),
    )
    .toBe("running");

  await expect
    .poll(() =>
      page.evaluate(() =>
        window.__langChaiTestScene.getIntroState().boatPosition.x,
      ),
    )
    .toBeCloseTo(8, 0);

  await page.screenshot({
    path: "test-results/intro-complete.png",
    fullPage: true,
  });
});
