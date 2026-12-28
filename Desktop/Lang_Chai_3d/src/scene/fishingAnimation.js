import {
  MAX_BITE_DELAY_MS,
  MIN_BITE_DELAY_MS,
  PULL_WINDOW_MS,
} from "../game/constants.js";

export function getBiteDelay(randomValue) {
  if (
    typeof randomValue !== "number" ||
    !Number.isFinite(randomValue) ||
    randomValue < 0 ||
    randomValue >= 1
  ) {
    throw new Error("Giá trị ngẫu nhiên phải từ 0 đến nhỏ hơn 1");
  }

  return (
    MIN_BITE_DELAY_MS +
    Math.floor(randomValue * (MAX_BITE_DELAY_MS - MIN_BITE_DELAY_MS))
  );
}

export function createFishingAnimation(options = {}) {
  const random = options.random ?? Math.random;
  const testMode = options.testMode === true;
  const onBite = options.onBite ?? (() => {});
  const onMiss = options.onMiss ?? (() => {});
  const pullWindowMs =
    options.pullWindowMs ??
    (testMode ? 30000 : PULL_WINDOW_MS);

  let phase = "idle";
  let biteTimer = null;
  let pullTimer = null;

  function clearTimers() {
    if (biteTimer !== null) {
      clearTimeout(biteTimer);
      biteTimer = null;
    }

    if (pullTimer !== null) {
      clearTimeout(pullTimer);
      pullTimer = null;
    }
  }

  function start() {
    if (phase !== "idle") {
      return false;
    }

    phase = "waiting";
    if (testMode) {
      phase = "bite";
      onBite();
      pullTimer = setTimeout(() => {
        pullTimer = null;
        phase = "idle";
        onMiss();
      }, pullWindowMs);
      return true;
    }

    const delay = getBiteDelay(random());

    biteTimer = setTimeout(() => {
      biteTimer = null;
      phase = "bite";
      onBite();

      pullTimer = setTimeout(() => {
        pullTimer = null;
        phase = "idle";
        onMiss();
      }, pullWindowMs);
    }, delay);

    return true;
  }

  function pull() {
    if (phase !== "bite") {
      return false;
    }

    if (pullTimer !== null) {
      clearTimeout(pullTimer);
      pullTimer = null;
    }

    phase = "idle";
    return true;
  }

  function cancel() {
    clearTimers();
    phase = "idle";
  }

  return {
    start,
    pull,
    cancel,
    getPhase: () => phase,
  };
}
