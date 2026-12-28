import { LOCATIONS, RODS } from "./constants.js";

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
