import { describe, expect, it, vi } from "vitest";
import {
  runAllTeacherTests,
  runFourCatchesPerDay,
  runSixCatchesPerDay,
  runThreeCatchesPerDay,
} from "../src/game/teacherMode.js";

describe("chế độ giáo viên", () => {
  it("3 mẻ/ngày thắng sau 10 ngày", () => {
    const result = runThreeCatchesPerDay();

    expect(result.status).toBe("won");
    expect(result.finalFish).toBe(100);
    expect(result.log).toHaveLength(10);
  });

  it("4 mẻ/ngày cạn cá ở ngày 10", () => {
    const result = runFourCatchesPerDay();

    expect(result.status).toBe("lost");
    expect(result.lostAtDay).toBe(10);
  });

  it("6 mẻ/ngày cạn cá ở ngày 5", () => {
    const result = runSixCatchesPerDay();

    expect(result.status).toBe("lost");
    expect(result.lostAtDay).toBe(5);
  });

  it("chạy cả 3 phép thử không phụ thuộc timer", () => {
    const setTimeoutSpy = vi.spyOn(globalThis, "setTimeout");
    const results = runAllTeacherTests();

    expect(results.map((result) => result.status)).toEqual([
      "won",
      "lost",
      "lost",
    ]);
    expect(results.map((result) => result.lostAtDay)).toEqual([
      null,
      10,
      5,
    ]);
    expect(setTimeoutSpy).not.toHaveBeenCalled();
    setTimeoutSpy.mockRestore();
  });

  it("ghi log đúng số ngày và số mẻ", () => {
    const threeResult = runThreeCatchesPerDay();
    const fourResult = runFourCatchesPerDay();
    const sixResult = runSixCatchesPerDay();

    expect(threeResult.log).toHaveLength(10);
    expect(threeResult.log.every((entry) => entry.catches === 3)).toBe(true);
    expect(threeResult.log.at(-1).day).toBe(10);

    expect(fourResult.log.at(-1).day).toBe(10);
    expect(fourResult.log.at(-1).catches).toBe(3);
    expect(sixResult.log.at(-1).day).toBe(5);
    expect(sixResult.log.at(-1).catches).toBe(3);
  });
});
