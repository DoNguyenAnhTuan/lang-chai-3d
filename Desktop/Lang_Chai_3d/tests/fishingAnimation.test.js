import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  createFishingAnimation,
  getBiteDelay,
} from "../src/scene/fishingAnimation.js";

describe("animation câu cá", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("chờ ngẫu nhiên từ 2 đến dưới 5 giây", () => {
    expect(getBiteDelay(0)).toBe(2000);
    expect(getBiteDelay(0.5)).toBe(3500);
    expect(getBiteDelay(0.999)).toBe(4997);
  });

  it("phao chìm sau thời gian chờ", () => {
    const onBite = vi.fn();
    const animation = createFishingAnimation({
      random: () => 0,
      onBite,
    });

    animation.start();
    vi.advanceTimersByTime(1999);
    expect(onBite).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(onBite).toHaveBeenCalledOnce();
    expect(animation.getPhase()).toBe("bite");
  });

  it("kéo kịp trong 1,5 giây thành công", () => {
    const animation = createFishingAnimation({
      testMode: true,
    });

    animation.start();
    vi.advanceTimersByTime(0);

    expect(animation.pull()).toBe(true);
    expect(animation.getPhase()).toBe("idle");
  });

  it("kéo quá trễ làm cá thoát", () => {
    const onMiss = vi.fn();
    const animation = createFishingAnimation({
      testMode: true,
      onMiss,
      pullWindowMs: 1500,
    });

    animation.start();
    vi.advanceTimersByTime(0);
    vi.advanceTimersByTime(1500);

    expect(onMiss).toHaveBeenCalledOnce();
    expect(animation.pull()).toBe(false);
  });

  it("cancel dừng mọi timer", () => {
    const onBite = vi.fn();
    const animation = createFishingAnimation({
      random: () => 0,
      onBite,
    });

    animation.start();
    animation.cancel();
    vi.advanceTimersByTime(2000);

    expect(onBite).not.toHaveBeenCalled();
    expect(animation.getPhase()).toBe("idle");
  });
});
