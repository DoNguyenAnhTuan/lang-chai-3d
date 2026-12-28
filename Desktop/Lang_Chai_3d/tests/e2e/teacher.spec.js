import { expect, test } from "@playwright/test";

test("chạy cả 3 phép thử giáo viên", async ({ page }) => {
  await page.goto("/?test=1");

  await page.getByRole("button", { name: "Chạy cả 3" }).click();

  await expect(page.locator("#teacher-results")).toContainText(
    "3 mẻ/ngày: thắng",
  );
  await expect(page.locator("#teacher-results")).toContainText(
    "4 mẻ/ngày: cạn ngày 10",
  );
  await expect(page.locator("#teacher-results")).toContainText(
    "6 mẻ/ngày: cạn ngày 5",
  );
});
