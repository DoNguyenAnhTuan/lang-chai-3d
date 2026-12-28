import { describe, expect, it } from "vitest";
import {
  calculateCatch,
  resolveSuccessfulCatch,
  selectRarity,
  selectSpecies,
  validateCast,
} from "../src/game/fishing.js";
import { createInitialState } from "../src/game/gameState.js";

describe("logic câu cá", () => {
  it("chọn độ hiếm theo tỉ lệ cần tre", () => {
    expect(selectRarity("reed", 0)).toBe("common");
    expect(selectRarity("reed", 0.79)).toBe("common");
    expect(selectRarity("reed", 0.8)).toBe("rare");
    expect(selectRarity("reed", 0.98)).toBe("legendary");
  });

  it("chọn độ hiếm theo tỉ lệ cần carbon và vàng", () => {
    expect(selectRarity("carbon", 0.65)).toBe("rare");
    expect(selectRarity("carbon", 0.95)).toBe("legendary");
    expect(selectRarity("gold", 0.5)).toBe("rare");
    expect(selectRarity("gold", 0.88)).toBe("legendary");
  });

  it("chọn loài đúng theo địa điểm và độ hiếm", () => {
    expect(selectSpecies("beach", "common")).toBe("beach-common");
    expect(selectSpecies("lake", "rare")).toBe("lake-rare");
    expect(selectSpecies("river", "legendary")).toBe("river-legendary");
  });

  it("mẻ có 5 con hoặc ít hơn khi đàn còn dưới 5", () => {
    expect(calculateCatch(10)).toBe(5);
    expect(calculateCatch(5)).toBe(5);
    expect(calculateCatch(3)).toBe(3);
    expect(calculateCatch(0)).toBe(0);
  });

  it("tạo kết quả câu thành công không sửa state", () => {
    const state = createInitialState();
    const result = resolveSuccessfulCatch(state, 0.99);

    expect(result).toEqual({
      rarity: "legendary",
      locationId: "beach",
      speciesId: "beach-legendary",
      fishCaught: 5,
      fishRemaining: 95,
    });
    expect(state.fish).toBe(100);
  });

  it("không cho câu khi hết lượt hoặc đàn cá cạn", () => {
    const usedState = {
      ...createInitialState(),
      castsToday: 6,
    };
    const emptyState = {
      ...createInitialState(),
      fish: 0,
    };

    expect(() => validateCast(usedState)).toThrow("Đã dùng hết 6 lần");
    expect(() => validateCast(emptyState)).toThrow("Đàn cá đã cạn");
  });

  it("không cho random ngoài khoảng 0 đến nhỏ hơn 1", () => {
    expect(() => selectRarity("reed", -0.1)).toThrow(
      "Giá trị ngẫu nhiên",
    );
    expect(() => selectRarity("reed", 1)).toThrow("Giá trị ngẫu nhiên");
  });
});
