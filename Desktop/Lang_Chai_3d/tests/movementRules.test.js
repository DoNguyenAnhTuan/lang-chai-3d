import { describe, expect, it } from "vitest";
import {
  clampToWalkable,
  getGroundHeight,
  isBlocked,
  isFishingPosition,
} from "../src/scene/movementRules.js";

describe("luật di chuyển", () => {
  it("địa hình cát dốc dần xuống biển", () => {
    expect(getGroundHeight(0, 0)).toBe(0.78);
    expect(getGroundHeight(0, 9)).toBeLessThan(0.78);
    expect(getGroundHeight(0, 11)).toBe(-0.1);
  });

  it("không đi xuyên nhà hoặc quầy", () => {
    expect(isBlocked(4, -3)).toBe(true);
    expect(isBlocked(8, 2)).toBe(true);
    expect(isBlocked(0, 0)).toBe(false);
  });

  it("giữ nhân vật trong vùng đi bộ", () => {
    const clamped = clampToWalkable(20, 20);

    expect(Math.hypot(clamped.x, clamped.z)).toBeLessThanOrEqual(10.3);
  });

  it("chỉ cho câu ở mép nước khi quay ra biển", () => {
    expect(isFishingPosition(0, 9, 0)).toBe(true);
    expect(isFishingPosition(0, 9, Math.PI)).toBe(false);
    expect(isFishingPosition(0, 0, 0)).toBe(false);
  });
});
