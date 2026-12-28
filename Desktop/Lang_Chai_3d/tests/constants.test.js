import { describe, expect, it } from "vitest";
import {
  CATCH_SIZE,
  COLLECTION_REWARD,
  GROWTH_RATE,
  INITIAL_FISH,
  LOCATIONS,
  MAX_CASTS_PER_DAY,
  MAX_DAYS,
  MAX_FISH,
  RODS,
  SALE_PRICES,
  SPECIES,
} from "../src/game/constants.js";

describe("cấu hình game", () => {
  it("đặt đúng giới hạn đàn cá, ngày và lượt thả", () => {
    expect(INITIAL_FISH).toBe(100);
    expect(MAX_FISH).toBe(100);
    expect(MAX_DAYS).toBe(10);
    expect(MAX_CASTS_PER_DAY).toBe(6);
    expect(CATCH_SIZE).toBe(5);
    expect(GROWTH_RATE).toBe(0.2);
  });

  it("đặt đúng tỉ lệ của ba cần câu", () => {
    expect(RODS.reed.rarityWeights).toEqual({
      common: 80,
      rare: 18,
      legendary: 2,
    });
    expect(RODS.carbon.rarityWeights).toEqual({
      common: 65,
      rare: 30,
      legendary: 5,
    });
    expect(RODS.gold.rarityWeights).toEqual({
      common: 50,
      rare: 38,
      legendary: 12,
    });

    for (const rod of Object.values(RODS)) {
      expect(
        Object.values(rod.rarityWeights).reduce((sum, value) => sum + value, 0),
      ).toBe(100);
    }
  });

  it("có đúng 3 địa điểm và 9 loài", () => {
    expect(Object.keys(LOCATIONS)).toHaveLength(3);
    expect(Object.keys(SPECIES)).toHaveLength(9);

    for (const location of Object.values(LOCATIONS)) {
      expect(Object.keys(location.species)).toHaveLength(3);
    }
  });

  it("đặt đúng giá bán và phần thưởng bộ sưu tập", () => {
    expect(SALE_PRICES).toEqual({
      common: 25,
      rare: 60,
      legendary: 200,
    });
    expect(COLLECTION_REWARD).toBe(200);
  });
});
