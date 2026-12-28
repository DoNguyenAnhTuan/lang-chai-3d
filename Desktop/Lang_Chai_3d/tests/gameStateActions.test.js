import { describe, expect, it } from "vitest";
import { resolveSuccessfulCatch } from "../src/game/fishing.js";
import {
  buyRod,
  createInitialState,
  registerSuccessfulCatch,
  sellBasket,
} from "../src/game/gameState.js";

describe("action state game", () => {
  it("mua cần chỉ khi đủ xu", () => {
    const state = createInitialState();

    expect(() => buyRod(state, "carbon")).toThrow(
      "Không đủ xu để mua cần câu",
    );

    const richState = {
      ...state,
      coins: 150,
    };
    const nextState = buyRod(richState, "carbon");

    expect(nextState.coins).toBe(0);
    expect(nextState.currentRod).toBe("carbon");
    expect(nextState.ownedRods).toContain("carbon");
    expect(richState.coins).toBe(150);
  });

  it("câu thành công cập nhật đàn cá, giỏ và bộ sưu tập", () => {
    const state = createInitialState();
    const catchResult = resolveSuccessfulCatch(state, 0);
    const nextState = registerSuccessfulCatch(state, catchResult);

    expect(nextState.fish).toBe(95);
    expect(nextState.castsToday).toBe(1);
    expect(nextState.basket["beach-common"].count).toBe(1);
    expect(nextState.collection["beach-common"]).toBe(true);
    expect(state.fish).toBe(100);
  });

  it("bán giỏ cộng xu và tạo state mới", () => {
    const state = createInitialState();
    const catchResult = resolveSuccessfulCatch(state, 0);
    const caughtState = registerSuccessfulCatch(state, catchResult);
    const soldState = sellBasket(caughtState);

    expect(soldState.coins).toBe(25);
    expect(soldState.basket).toEqual({});
    expect(caughtState.coins).toBe(0);
  });
});
