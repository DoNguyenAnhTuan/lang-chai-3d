import { RARITY, SALE_PRICES } from "./constants.js";

function assertBasketEntry(entry) {
  if (!entry || !SALE_PRICES[entry.rarity]) {
    throw new Error("Mẻ cá có độ hiếm không hợp lệ");
  }

  if (!Number.isInteger(entry.count) || entry.count < 0) {
    throw new Error("Số mẻ phải là số nguyên không âm");
  }
}

export function addCatchToBasket(basket, catchResult) {
  if (!catchResult?.speciesId || !SALE_PRICES[catchResult.rarity]) {
    throw new Error("Kết quả câu không hợp lệ");
  }

  const existingEntry = basket[catchResult.speciesId];
  const count = existingEntry ? existingEntry.count + 1 : 1;

  return {
    ...basket,
    [catchResult.speciesId]: {
      rarity: catchResult.rarity,
      count,
    },
  };
}

export function calculateSaleValue(basket) {
  let total = 0;

  for (const entry of Object.values(basket)) {
    assertBasketEntry(entry);
    total += entry.count * SALE_PRICES[entry.rarity];
  }

  return total;
}

export function sellBasket(basket) {
  const coinsEarned = calculateSaleValue(basket);

  return {
    basket: {},
    coinsEarned,
  };
}

export function getBasketCount(basket) {
  return Object.values(basket).reduce((total, entry) => {
    assertBasketEntry(entry);
    return total + entry.count;
  }, 0);
}

export function hasRarity(basket, rarity) {
  if (!Object.values(RARITY).includes(rarity)) {
    throw new Error(`Độ hiếm không tồn tại: ${rarity}`);
  }

  return Object.values(basket).some(
    (entry) => entry.rarity === rarity && entry.count > 0,
  );
}
