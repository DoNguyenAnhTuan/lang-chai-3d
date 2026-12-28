import {
  LOCATIONS,
  MAX_CASTS_PER_DAY,
  RODS,
} from "../game/constants.js";
import {
  buyRod,
  createInitialState,
  endDay,
  moveTo,
  registerSuccessfulCatch,
  resetGame,
  sellBasket,
} from "../game/gameState.js";
import { resolveSuccessfulCatch } from "../game/fishing.js";
import { createMapController } from "../scene/mapController.js";
import { createFishingAnimation } from "../scene/fishingAnimation.js";
import { createCollectionView } from "./collectionView.js";
import { createFishChart } from "./fishChart.js";
import {
  runAllTeacherTests,
  runTeacherTest,
} from "../game/teacherMode.js";

function getBasketCount(basket) {
  return Object.values(basket).reduce(
    (total, entry) => total + entry.count,
    0,
  );
}

export function createUIController(root, options = {}) {
  const testMode = options.testMode === true;
  const random = options.random ?? Math.random;
  let state = options.initialState ?? createInitialState();
  let isCasting = false;
  let canPull = false;

  const elements = {
    day: root.querySelector("#day-value"),
    fish: root.querySelector("#fish-value"),
    coins: root.querySelector("#coins-value"),
    casts: root.querySelector("#casts-value"),
    location: root.querySelector("#current-location"),
    rod: root.querySelector("#current-rod"),
    message: root.querySelector("#game-message"),
    castButton: root.querySelector("#cast-button"),
    pullButton: root.querySelector("#pull-button"),
    endDayButton: root.querySelector("#end-day-button"),
    sellButton: root.querySelector("#sell-button"),
    restartButton: root.querySelector("#restart-button"),
    dialogRestartButton: root.querySelector("#dialog-restart-button"),
    basketEmpty: root.querySelector("#basket-empty"),
    dialog: root.querySelector("#end-dialog"),
    dialogMessage: root.querySelector("#end-dialog-message"),
    teacherResults: root.querySelector("#teacher-results"),
  };
  const collectionView = createCollectionView(root);
  const fishChart = createFishChart(root.querySelector("#fish-chart"));

  const fishingAnimation = createFishingAnimation({
    testMode,
    random,
    pullWindowMs: options.pullWindowMs,
    onBite() {
      canPull = true;
      setMessage("Phao đã chìm. Hãy bấm Kéo!");
      render();
    },
    onMiss() {
      isCasting = false;
      canPull = false;
      setMessage("Cá đã thoát vì kéo quá trễ.");
      options.onMiss?.();
      render();
    },
  });

  function setMessage(message) {
    elements.message.textContent = message;
  }

  function render() {
    elements.day.textContent = `${state.day} / 10`;
    elements.fish.textContent = String(state.fish);
    elements.coins.textContent = String(state.coins);
    elements.casts.textContent = String(
      MAX_CASTS_PER_DAY - state.castsToday,
    );
    elements.location.textContent =
      `Địa điểm: ${LOCATIONS[state.currentLocation].name}`;
    elements.rod.textContent =
      `Cần đang chọn: ${RODS[state.currentRod].name}`;

    const basketCount = getBasketCount(state.basket);
    elements.basketEmpty.textContent = basketCount === 0
      ? "Giỏ đang trống."
      : `Giỏ có ${basketCount} mẻ cá.`;

    root.querySelectorAll(".location-button").forEach((button) => {
      button.classList.toggle(
        "is-active",
        button.dataset.location === state.currentLocation,
      );
    });

    root.querySelectorAll(".shop-button").forEach((button) => {
      button.classList.toggle(
        "is-selected",
        button.dataset.rod === state.currentRod,
      );
    });

    const canCast =
      state.status === "playing" &&
      state.castsToday < MAX_CASTS_PER_DAY &&
      state.fish > 0 &&
      !isCasting;

    elements.castButton.disabled = !canCast;
    elements.pullButton.disabled = !canPull;
    elements.sellButton.disabled = basketCount === 0;
    elements.endDayButton.disabled =
      state.status !== "playing" || state.fish <= 0;

    collectionView.render(state.collection);
    fishChart.render(state.history);

    if (state.status === "won" || state.status === "lost") {
      elements.dialogMessage.textContent =
        state.status === "won"
          ? `Chúc mừng! Bạn thắng với ${state.coins} xu.`
          : "Hồ đã hết cá. Bạn thua.";

      if (!elements.dialog.open) {
        elements.dialog.showModal();
      }
    }
  }

  function updateState(nextState) {
    state = nextState;
    options.onStateChange?.(state);
    render();
  }

  function handleLocation(locationId) {
    try {
      updateState(moveTo(state, locationId));
      setMessage(`Đã di chuyển tới ${LOCATIONS[locationId].name}.`);
    } catch (error) {
      setMessage(error.message);
    }
  }

  function handleRod(event) {
    const rodId = event.currentTarget.dataset.rod;
    try {
      updateState(buyRod(state, rodId));
      setMessage(`Đã chọn ${RODS[rodId].name}.`);
    } catch (error) {
      setMessage(error.message);
    }
  }

  function handleCast() {
    if (isCasting) {
      return;
    }

    try {
      if (state.status !== "playing") {
        throw new Error("Trò chơi đã kết thúc");
      }

      if (state.castsToday >= MAX_CASTS_PER_DAY) {
        throw new Error("Đã dùng hết 6 lần thả trong ngày");
      }

      if (state.fish <= 0) {
        throw new Error("Đàn cá đã cạn");
      }

      if (options.canCast && !options.canCast()) {
        throw new Error(
          "Hãy đứng ở mép nước hoặc cầu và quay mặt ra nước.",
        );
      }

      isCasting = true;
      canPull = false;
      setMessage("Đang chờ phao chìm...");
      options.onCast?.();
      fishingAnimation.start();
      render();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function handlePull() {
    if (!isCasting || !fishingAnimation.pull()) {
      return;
    }

    try {
      const catchResult = resolveSuccessfulCatch(
        state,
        testMode ? 0 : random(),
      );
      updateState(registerSuccessfulCatch(state, catchResult));
      options.onPull?.();
      isCasting = false;
      canPull = false;
      setMessage(`Câu được ${catchResult.fishCaught} con cá.`);
      render();
    } catch (error) {
      isCasting = false;
      canPull = false;
      options.onMiss?.();
      setMessage(error.message);
      render();
    }
  }

  function handleEndDay() {
    try {
      updateState(endDay(state));
      setMessage("Đã kết thúc ngày.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  function handleSell() {
    try {
      const nextState = sellBasket(state);
      updateState(nextState);
      setMessage(
        nextState === state
          ? "Giỏ cá đang trống."
          : "Đã bán cá và nhận xu.",
      );
    } catch (error) {
      setMessage(error.message);
    }
  }

  function handleRestart() {
    isCasting = false;
    canPull = false;
    fishingAnimation.cancel();
    updateState(resetGame());
    setMessage("Đã bắt đầu lượt chơi mới.");

    if (elements.dialog.open) {
      elements.dialog.close();
    }
  }

  function handleTeacherTest(event) {
    const value = event.currentTarget.dataset.teacherCatches;

    try {
      const results =
        value === "all"
          ? runAllTeacherTests()
          : [runTeacherTest(Number(value))];

      elements.teacherResults.textContent = results
        .map((result) => {
          if (result.status === "won") {
            return `${result.catchesPerDay} mẻ/ngày: thắng`;
          }

          return `${result.catchesPerDay} mẻ/ngày: cạn ngày ${result.lostAtDay}`;
        })
        .join("\n");
      setMessage("Đã chạy xong chế độ giáo viên.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  const mapController = createMapController(root, handleLocation);
  root.querySelectorAll(".shop-button").forEach((button) => {
    button.addEventListener("click", handleRod);
  });
  root.querySelectorAll("[data-teacher-catches]").forEach((button) => {
    button.addEventListener("click", handleTeacherTest);
  });

  elements.castButton.addEventListener("click", handleCast);
  elements.pullButton.addEventListener("click", handlePull);
  elements.endDayButton.addEventListener("click", handleEndDay);
  elements.sellButton.addEventListener("click", handleSell);
  elements.restartButton.addEventListener("click", handleRestart);
  elements.dialogRestartButton.addEventListener("click", handleRestart);

  render();

  return {
    getState: () => state,
    render,
    dispose() {
      mapController.dispose();
      fishingAnimation.cancel();
    },
  };
}
