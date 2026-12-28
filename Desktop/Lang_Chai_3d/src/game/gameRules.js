import {
  GROWTH_RATE,
  MAX_DAYS,
  MAX_FISH,
} from "./constants.js";

export function calculateGrowth(fish) {
  if (!Number.isInteger(fish) || fish < 0) {
    throw new Error("Số cá phải là số nguyên không âm");
  }

  return Math.floor(fish * GROWTH_RATE);
}

export function calculateEndOfDay(fish) {
  const growth = calculateGrowth(fish);
  return Math.min(MAX_FISH, fish + growth);
}

export function isWinOrLoss(state) {
  if (state.fish <= 0) {
    return "lost";
  }

  if (state.day >= MAX_DAYS) {
    return "won";
  }

  return "playing";
}

export function endDay(state) {
  if (state.status !== "playing") {
    throw new Error("Trò chơi đã kết thúc");
  }

  if (state.day >= MAX_DAYS) {
    throw new Error("Đã hoàn thành 10 ngày");
  }

  const fishAfter = calculateEndOfDay(state.fish);
  const dayAfter = state.day + 1;
  const status = isWinOrLoss({
    ...state,
    day: dayAfter,
    fish: fishAfter,
  });

  return {
    ...state,
    day: dayAfter,
    fish: fishAfter,
    castsToday: 0,
    history: [
      ...state.history,
      { day: dayAfter, fish: fishAfter },
    ],
    status,
  };
}
