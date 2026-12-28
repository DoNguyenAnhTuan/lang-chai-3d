import { describe, expect, it } from "vitest";
import {
  calculateEndOfDay,
  calculateGrowth,
  endDay,
  isWinOrLoss,
} from "../src/game/gameRules.js";
import { createInitialState } from "../src/game/gameState.js";

describe("luật kết thúc ngày", () => {
  it("tăng 20% làm tròn xuống", () => {
    expect(calculateGrowth(30)).toBe(6);
    expect(calculateGrowth(1)).toBe(0);
    expect(calculateGrowth(100)).toBe(20);
  });

  it("cap đàn cá ở 100", () => {
    expect(calculateEndOfDay(30)).toBe(36);
    expect(calculateEndOfDay(100)).toBe(100);
    expect(calculateEndOfDay(95)).toBe(100);
  });

  it("kết thúc ngày tạo state mới và reset lượt thả", () => {
    const oldState = {
      ...createInitialState(),
      fish: 30,
      castsToday: 4,
    };

    const nextState = endDay(oldState);

    expect(nextState).not.toBe(oldState);
    expect(nextState.day).toBe(1);
    expect(nextState.fish).toBe(36);
    expect(nextState.castsToday).toBe(0);
    expect(nextState.history).toEqual([
      { day: 0, fish: 100 },
      { day: 1, fish: 36 },
    ]);
    expect(oldState.day).toBe(0);
    expect(oldState.castsToday).toBe(4);
  });

  it("thắng khi hoàn thành ngày 10 và còn cá", () => {
    const state = {
      ...createInitialState(),
      day: 9,
      fish: 10,
      history: [
        { day: 0, fish: 100 },
        { day: 9, fish: 10 },
      ],
    };

    const nextState = endDay(state);

    expect(nextState.day).toBe(10);
    expect(nextState.status).toBe("won");
  });

  it("thua khi đàn cá bằng 0", () => {
    const state = {
      ...createInitialState(),
      fish: 0,
    };

    expect(isWinOrLoss(state)).toBe("lost");
    expect(endDay(state).status).toBe("lost");
  });

  it("không kết thúc ngày khi trò chơi đã kết thúc", () => {
    const state = {
      ...createInitialState(),
      status: "won",
    };

    expect(() => endDay(state)).toThrow("Trò chơi đã kết thúc");
  });
});
