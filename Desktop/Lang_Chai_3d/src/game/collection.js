import { COLLECTION_REWARD, SPECIES } from "./constants.js";

export function registerSpecies(collection, speciesId) {
  if (!SPECIES[speciesId]) {
    throw new Error(`Loài không tồn tại: ${speciesId}`);
  }

  if (collection[speciesId]) {
    return collection;
  }

  return {
    ...collection,
    [speciesId]: true,
  };
}

export function isCollectionComplete(collection) {
  const speciesIds = Object.keys(SPECIES);

  return speciesIds.every((speciesId) => collection[speciesId] === true);
}

export function getCollectionProgress(collection) {
  return Object.keys(SPECIES).filter(
    (speciesId) => collection[speciesId] === true,
  ).length;
}

export function claimCollectionReward(collection, rewardClaimed) {
  if (rewardClaimed) {
    return {
      reward: 0,
      rewardClaimed: true,
    };
  }

  if (!isCollectionComplete(collection)) {
    return {
      reward: 0,
      rewardClaimed: false,
    };
  }

  return {
    reward: COLLECTION_REWARD,
    rewardClaimed: true,
  };
}
