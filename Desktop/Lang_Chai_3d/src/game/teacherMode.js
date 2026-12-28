import { resolveSuccessfulCatch } from "./fishing.js";
import { endDay } from "./gameRules.js";
import {
  createInitialState,
  registerSuccessfulCatch,
} from "./gameState.js";

const ALLOWED_CATCHES = [3, 4, 6];

export function runTeacherTest(catchesPerDay) {
  if (!ALLOWED_CATCHES.includes(catchesPerDay)) {
    throw new Error("Phép thử chỉ hỗ trợ 3, 4 hoặc 6 mẻ/ngày");
  }

  let state = createInitialState();
  const log = [];

  while (state.status === "playing" && state.day < 10) {
    const dayNumber = state.day + 1;
    const fishBefore = state.fish;
    let catches = 0;

    for (let cast = 0; cast < catchesPerDay; cast += 1) {
      const catchResult = resolveSuccessfulCatch(state, 0);
      state = registerSuccessfulCatch(state, catchResult);
      catches += 1;

      if (state.status === "lost") {
        break;
      }
    }

    if (state.status === "lost") {
      log.push({
        day: dayNumber,
        fishBefore,
        fishAfter: state.fish,
        catches,
        status: "lost",
      });
      break;
    }

    state = endDay(state);
    log.push({
      day: dayNumber,
      fishBefore,
      fishAfter: state.fish,
      catches,
      status: state.status,
    });
  }

  return {
    catchesPerDay,
    status: state.status,
    lostAtDay: state.status === "lost" ? state.day + 1 : null,
    finalFish: state.fish,
    finalCoins: state.coins,
    log,
  };
}

export function runThreeCatchesPerDay() {
  return runTeacherTest(3);
}

export function runFourCatchesPerDay() {
  return runTeacherTest(4);
}

export function runSixCatchesPerDay() {
  return runTeacherTest(6);
}

export function runAllTeacherTests() {
  return [
    runThreeCatchesPerDay(),
    runFourCatchesPerDay(),
    runSixCatchesPerDay(),
  ];
}
