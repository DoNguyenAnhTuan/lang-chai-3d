import { describe, expect, it } from "vitest";
import {
  createInitialState,
  moveTo,
  resetGame,
  selectRod,
} from "../src/game/gameState.js";

describe("state game", () => {
  it("tạo state ban đầu đúng", () => {
    expect(createInitialState()).toEqual({
      day: 0,
      fish: 100,
      coins: 0,
      castsToday: 0,
      currentRod: "reed",
      ownedRods: ["reed"],
      currentLocation: "beach",
      basket: {},
      collection: {},
      collectionRewardClaimed: false,
      history: [{ day: 0, fish: 100 }],
      status: "playing",
    });
  });

  it("reset tạo state mới và không giữ dữ liệu cũ", () => {
    const oldState = {
      ...createInitialState(),
      day: 4,
      fish: 45,
      coins: 300,
      castsToday: 2,
    };

    const resetState = resetGame();

    expect(resetState).not.toBe(oldState);
    expect(resetState.day).toBe(0);
    expect(resetState.fish).toBe(100);
    expect(resetState.coins).toBe(0);
    expect(resetState.castsToday).toBe(0);
  });

  it("chọn cần đã sở hữu tạo state mới", () => {
    const oldState = {
      ...createInitialState(),
      ownedRods: ["reed", "carbon"],
    };

    const nextState = selectRod(oldState, "carbon");

    expect(nextState).not.toBe(oldState);
    expect(nextState.currentRod).toBe("carbon");
    expect(oldState.currentRod).toBe("reed");
  });

  it("không cho chọn cần chưa sở hữu", () => {
    const oldState = createInitialState();

    expect(() => selectRod(oldState, "carbon")).toThrow(
      "Người chơi chưa sở hữu cần",
    );
    expect(oldState.currentRod).toBe("reed");
  });

  it("di chuyển tạo state mới và không sửa state cũ", () => {
    const oldState = createInitialState();
    const nextState = moveTo(oldState, "river");

    expect(nextState).not.toBe(oldState);
    expect(nextState.currentLocation).toBe("river");
    expect(oldState.currentLocation).toBe("beach");
  });

  it("không cho di chuyển tới địa điểm không tồn tại", () => {
    const oldState = createInitialState();

    expect(() => moveTo(oldState, "unknown")).toThrow(
      "Địa điểm không tồn tại",
    );
    expect(oldState.currentLocation).toBe("beach");
  });
});
