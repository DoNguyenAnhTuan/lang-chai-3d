export const INITIAL_FISH = 100;
export const MAX_FISH = 100;
export const MAX_DAYS = 10;
export const MAX_CASTS_PER_DAY = 6;
export const CATCH_SIZE = 5;
export const GROWTH_RATE = 0.2;

export const MIN_BITE_DELAY_MS = 2000;
export const MAX_BITE_DELAY_MS = 5000;
export const PULL_WINDOW_MS = 1500;

export const RARITY = {
  COMMON: "common",
  RARE: "rare",
  LEGENDARY: "legendary",
};

export const RODS = {
  reed: {
    id: "reed",
    name: "Cần tre",
    price: 0,
    rarityWeights: {
      [RARITY.COMMON]: 80,
      [RARITY.RARE]: 18,
      [RARITY.LEGENDARY]: 2,
    },
  },
  carbon: {
    id: "carbon",
    name: "Cần carbon",
    price: 150,
    rarityWeights: {
      [RARITY.COMMON]: 65,
      [RARITY.RARE]: 30,
      [RARITY.LEGENDARY]: 5,
    },
  },
  gold: {
    id: "gold",
    name: "Cần vàng",
    price: 400,
    rarityWeights: {
      [RARITY.COMMON]: 50,
      [RARITY.RARE]: 38,
      [RARITY.LEGENDARY]: 12,
    },
  },
};

export const SALE_PRICES = {
  [RARITY.COMMON]: 25,
  [RARITY.RARE]: 60,
  [RARITY.LEGENDARY]: 200,
};

export const COLLECTION_REWARD = 200;

export const LOCATIONS = {
  beach: {
    id: "beach",
    name: "Bãi biển",
    species: {
      [RARITY.COMMON]: "beach-common",
      [RARITY.RARE]: "beach-rare",
      [RARITY.LEGENDARY]: "beach-legendary",
    },
  },
  lake: {
    id: "lake",
    name: "Hồ",
    species: {
      [RARITY.COMMON]: "lake-common",
      [RARITY.RARE]: "lake-rare",
      [RARITY.LEGENDARY]: "lake-legendary",
    },
  },
  river: {
    id: "river",
    name: "Sông",
    species: {
      [RARITY.COMMON]: "river-common",
      [RARITY.RARE]: "river-rare",
      [RARITY.LEGENDARY]: "river-legendary",
    },
  },
};

export const SPECIES = {
  "beach-common": {
    id: "beach-common",
    name: "Cá mú",
    locationId: "beach",
    rarity: RARITY.COMMON,
  },
  "beach-rare": {
    id: "beach-rare",
    name: "Cá chim",
    locationId: "beach",
    rarity: RARITY.RARE,
  },
  "beach-legendary": {
    id: "beach-legendary",
    name: "Cá ngừ",
    locationId: "beach",
    rarity: RARITY.LEGENDARY,
  },
  "lake-common": {
    id: "lake-common",
    name: "Cá rô",
    locationId: "lake",
    rarity: RARITY.COMMON,
  },
  "lake-rare": {
    id: "lake-rare",
    name: "Cá trắm",
    locationId: "lake",
    rarity: RARITY.RARE,
  },
  "lake-legendary": {
    id: "lake-legendary",
    name: "Cá chép đỏ",
    locationId: "lake",
    rarity: RARITY.LEGENDARY,
  },
  "river-common": {
    id: "river-common",
    name: "Cá lóc",
    locationId: "river",
    rarity: RARITY.COMMON,
  },
  "river-rare": {
    id: "river-rare",
    name: "Cá tra",
    locationId: "river",
    rarity: RARITY.RARE,
  },
  "river-legendary": {
    id: "river-legendary",
    name: "Cá hô",
    locationId: "river",
    rarity: RARITY.LEGENDARY,
  },
};
