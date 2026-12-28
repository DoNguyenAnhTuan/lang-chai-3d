import { describe, expect, it } from "vitest";
import {
  addCatchToBasket,
  calculateSaleValue,
  getBasketCount,
  sellBasket,
} from "../src/game/inventory.js";

const commonCatch = {
  rarity: "common",
  speciesId: "beach-common",
};

const rareCatch = {
  rarity: "rare",
  speciesId: "lake-rare",
};

const legendaryCatch = {
  rarity: "legendary",
  speciesId: "river-legendary",
};

describe("giỏ cá và bán mẻ", () => {
  it("cộng mẻ vào giỏ theo loài", () => {
    const basket = addCatchToBasket({}, commonCatch);
    const nextBasket = addCatchToBasket(basket, commonCatch);

    expect(basket["beach-common"].count).toBe(1);
    expect(nextBasket["beach-common"].count).toBe(2);
    expect(getBasketCount(nextBasket)).toBe(2);
  });

  it("tính đúng giá bán 1 mẻ mỗi độ hiếm", () => {
    let basket = {};
    basket = addCatchToBasket(basket, commonCatch);
    basket = addCatchToBasket(basket, rareCatch);
    basket = addCatchToBasket(basket, legendaryCatch);

    expect(calculateSaleValue(basket)).toBe(285);
  });

  it("bán giỏ tạo kết quả mới và không sửa giỏ cũ", () => {
    let basket = {};
    basket = addCatchToBasket(basket, commonCatch);
    basket = addCatchToBasket(basket, rareCatch);

    const result = sellBasket(basket);

    expect(result).toEqual({
      basket: {},
      coinsEarned: 85,
    });
    expect(getBasketCount(basket)).toBe(2);
  });

  it("bán giỏ rỗng không nhận xu", () => {
    expect(sellBasket({})).toEqual({
      basket: {},
      coinsEarned: 0,
    });
  });

  it("không cho số mẻ âm", () => {
    expect(() =>
      calculateSaleValue({
        "beach-common": { rarity: "common", count: -1 },
      }),
    ).toThrow("Số mẻ phải là số nguyên không âm");
  });
});
