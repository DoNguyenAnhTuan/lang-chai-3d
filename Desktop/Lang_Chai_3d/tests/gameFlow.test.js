import { describe, expect, it } from "vitest";
import { resolveSuccessfulCatch } from "../src/game/fishing.js";
import { endDay } from "../src/game/gameRules.js";
import { createInitialState } from "../src/game/gameState.js";

function applyCatch(state) {
  const result = resolveSuccessfulCatch(state, 0);

  return {
    ...state,
    fish: result.fishRemaining,
    castsToday: state.castsToday + 1,
    status: result.fishRemaining === 0 ? "lost" : "playing",
  };
}

function runCatchesPerDay(catchesPerDay) {
  let state = createInitialState();

  while (state.status === "playing" && state.day < 10) {
    for (let cast = 0; cast < catchesPerDay; cast += 1) {
      state = applyCatch(state);

      if (state.status === "lost") {
        break;
      }
    }

    if (state.status === "lost") {
      break;
    }

    state = endDay(state);
  }

  return state;
}

describe("phép thử luật chơi theo mẻ", () => {
  it("3 mẻ/ngày thắng sau 10 ngày", () => {
    const state = runCatchesPerDay(3);

    expect(state.status).toBe("won");
    expect(state.day).toBe(10);
    expect(state.fish).toBe(100);
  });

  it("4 mẻ/ngày cạn cá ở ngày 10", () => {
    const state = runCatchesPerDay(4);

    expect(state.status).toBe("lost");
    expect(state.day + 1).toBe(10);
    expect(state.fish).toBe(0);
  });

  it("6 mẻ/ngày cạn cá ở ngày 5", () => {
    const state = runCatchesPerDay(6);

    expect(state.status).toBe("lost");
    expect(state.day + 1).toBe(5);
    expect(state.fish).toBe(0);
  });
});
