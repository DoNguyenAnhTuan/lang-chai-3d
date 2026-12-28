import { describe, expect, it } from "vitest";
import {
  claimCollectionReward,
  getCollectionProgress,
  isCollectionComplete,
  registerSpecies,
} from "../src/game/collection.js";
import { SPECIES } from "../src/game/constants.js";

describe("bộ sưu tập", () => {
  it("ghi nhận loài lần đầu và không sửa collection cũ", () => {
    const oldCollection = {};
    const nextCollection = registerSpecies(oldCollection, "beach-common");

    expect(nextCollection).not.toBe(oldCollection);
    expect(nextCollection["beach-common"]).toBe(true);
    expect(oldCollection["beach-common"]).toBeUndefined();
  });

  it("câu lại loài đã có không tạo collection mới", () => {
    const collection = registerSpecies({}, "beach-common");

    expect(registerSpecies(collection, "beach-common")).toBe(collection);
  });

  it("hoàn thành đúng 9 loài", () => {
    let collection = {};

    for (const speciesId of Object.keys(SPECIES)) {
      collection = registerSpecies(collection, speciesId);
    }

    expect(getCollectionProgress(collection)).toBe(9);
    expect(isCollectionComplete(collection)).toBe(true);
  });

  it("thưởng 200 xu một lần khi đủ 9 loài", () => {
    let collection = {};

    for (const speciesId of Object.keys(SPECIES)) {
      collection = registerSpecies(collection, speciesId);
    }

    expect(claimCollectionReward(collection, false)).toEqual({
      reward: 200,
      rewardClaimed: true,
    });
    expect(claimCollectionReward(collection, true)).toEqual({
      reward: 0,
      rewardClaimed: true,
    });
  });

  it("không thưởng khi chưa đủ 9 loài", () => {
    const collection = registerSpecies({}, "beach-common");

    expect(claimCollectionReward(collection, false)).toEqual({
      reward: 0,
      rewardClaimed: false,
    });
  });

  it("không cho loài không tồn tại", () => {
    expect(() => registerSpecies({}, "unknown")).toThrow(
      "Loài không tồn tại",
    );
  });
});
