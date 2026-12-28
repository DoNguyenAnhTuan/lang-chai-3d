import { LOCATIONS, RODS } from "./constants.js";
import { claimCollectionReward, registerSpecies } from "./collection.js";
import { validateCast } from "./fishing.js";
import { endDay as endDayRules } from "./gameRules.js";
import {
  addCatchToBasket,
  calculateSaleValue,
} from "./inventory.js";

function deepFreeze(value) {
  if (value === null || typeof value !== "object" || Object.isFrozen(value)) {
    return value;
  }

  Object.freeze(value);
  for (const nestedValue of Object.values(value)) {
    deepFreeze(nestedValue);
  }

  return value;
}

export function createInitialState() {
  return deepFreeze({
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
}

export function resetGame() {
  return createInitialState();
}

export function selectRod(state, rodId) {
  if (!RODS[rodId]) {
    throw new Error(`Cần câu không tồn tại: ${rodId}`);
  }

  if (!state.ownedRods.includes(rodId)) {
    throw new Error(`Người chơi chưa sở hữu cần: ${rodId}`);
  }

  if (state.currentRod === rodId) {
    return state;
  }

  return deepFreeze({
    ...state,
    currentRod: rodId,
  });
}

export function moveTo(state, locationId) {
  if (!LOCATIONS[locationId]) {
    throw new Error(`Địa điểm không tồn tại: ${locationId}`);
  }

  if (state.currentLocation === locationId) {
    return state;
  }

  return deepFreeze({
    ...state,
    currentLocation: locationId,
  });
}

export function buyRod(state, rodId) {
  const rod = RODS[rodId];
  if (!rod) {
    throw new Error(`Cần câu không tồn tại: ${rodId}`);
  }

  if (state.ownedRods.includes(rodId)) {
    return selectRod(state, rodId);
  }

  if (state.coins < rod.price) {
    throw new Error("Không đủ xu để mua cần câu");
  }

  return deepFreeze({
    ...state,
    coins: state.coins - rod.price,
    currentRod: rodId,
    ownedRods: [...state.ownedRods, rodId],
  });
}

export function registerSuccessfulCatch(state, catchResult) {
  validateCast(state);

  if (
    !catchResult ||
    !Number.isInteger(catchResult.fishCaught) ||
    catchResult.fishCaught <= 0 ||
    catchResult.fishRemaining !== state.fish - catchResult.fishCaught
  ) {
    throw new Error("Kết quả câu không hợp lệ");
  }

  const collection = registerSpecies(
    state.collection,
    catchResult.speciesId,
  );
  const reward = claimCollectionReward(
    collection,
    state.collectionRewardClaimed,
  );

  return deepFreeze({
    ...state,
    fish: catchResult.fishRemaining,
    castsToday: state.castsToday + 1,
    coins: state.coins + reward.reward,
    basket: addCatchToBasket(state.basket, catchResult),
    collection,
    collectionRewardClaimed: reward.rewardClaimed,
    status: catchResult.fishRemaining === 0 ? "lost" : "playing",
  });
}

export function sellBasket(state) {
  const coinsEarned = calculateSaleValue(state.basket);
  if (coinsEarned === 0) {
    return state;
  }

  return deepFreeze({
    ...state,
    coins: state.coins + coinsEarned,
    basket: {},
  });
}

export function endDay(state) {
  return deepFreeze(endDayRules(state));
}
