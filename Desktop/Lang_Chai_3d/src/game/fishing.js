import {
  CATCH_SIZE,
  LOCATIONS,
  MAX_CASTS_PER_DAY,
  RARITY,
  RODS,
  SPECIES,
} from "./constants.js";

function assertRandom(randomValue) {
  if (
    typeof randomValue !== "number" ||
    !Number.isFinite(randomValue) ||
    randomValue < 0 ||
    randomValue >= 1
  ) {
    throw new Error("Giá trị ngẫu nhiên phải từ 0 đến nhỏ hơn 1");
  }
}

export function selectRarity(rodId, randomValue) {
  const rod = RODS[rodId];
  if (!rod) {
    throw new Error(`Cần câu không tồn tại: ${rodId}`);
  }

  assertRandom(randomValue);

  const roll = randomValue * 100;
  let cumulative = 0;

  for (const rarity of [RARITY.COMMON, RARITY.RARE, RARITY.LEGENDARY]) {
    cumulative += rod.rarityWeights[rarity];
    if (roll < cumulative) {
      return rarity;
    }
  }

  throw new Error("Không thể chọn độ hiếm");
}

export function selectSpecies(locationId, rarity) {
  const location = LOCATIONS[locationId];
  if (!location) {
    throw new Error(`Địa điểm không tồn tại: ${locationId}`);
  }

  const speciesId = location.species[rarity];
  if (!speciesId || !SPECIES[speciesId]) {
    throw new Error(`Không có loài cho độ hiếm: ${rarity}`);
  }

  return speciesId;
}

export function calculateCatch(fish) {
  if (!Number.isInteger(fish) || fish < 0) {
    throw new Error("Số cá phải là số nguyên không âm");
  }

  return Math.min(CATCH_SIZE, fish);
}

export function validateCast(state) {
  if (state.status !== "playing") {
    throw new Error("Trò chơi đã kết thúc");
  }

  if (state.castsToday >= MAX_CASTS_PER_DAY) {
    throw new Error("Đã dùng hết 6 lần thả trong ngày");
  }

  if (state.fish <= 0) {
    throw new Error("Đàn cá đã cạn");
  }
}

export function resolveSuccessfulCatch(state, randomValue = Math.random()) {
  validateCast(state);
  assertRandom(randomValue);

  const rarity = selectRarity(state.currentRod, randomValue);
  const speciesId = selectSpecies(state.currentLocation, rarity);
  const fishCaught = calculateCatch(state.fish);

  return {
    rarity,
    locationId: state.currentLocation,
    speciesId,
    fishCaught,
    fishRemaining: state.fish - fishCaught,
  };
}
