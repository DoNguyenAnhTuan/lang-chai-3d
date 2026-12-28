import { describe, expect, it } from "vitest";
import { getFishModelCount } from "../src/scene/fishManager.js";

describe("fish manager", () => {
  it("1 model tương ứng với 5 con cá", () => {
    expect(getFishModelCount(100)).toBe(20);
    expect(getFishModelCount(99)).toBe(20);
    expect(getFishModelCount(5)).toBe(1);
    expect(getFishModelCount(1)).toBe(1);
    expect(getFishModelCount(0)).toBe(0);
  });

  it("không cho số cá ngoài phạm vi", () => {
    expect(() => getFishModelCount(-1)).toThrow(
      "Số cá phải là số nguyên",
    );
    expect(() => getFishModelCount(101)).toThrow(
      "Số cá phải là số nguyên",
    );
  });
});
