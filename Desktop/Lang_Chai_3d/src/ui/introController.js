import {
  playStartChime,
  unlockAudio,
} from "../audio/audioEngine.js";

const DIALOGUE_PAGES = [
  "Ngày xưa, hồ làng đầy cá.",
  "Ai cũng câu thật nhiều, rồi cá vắng dần.",
  "Cháu có 10 ngày để kiếm sống mà vẫn giữ được đàn cá.",
];

export function createIntroController(root, options = {}) {
  const testMode = options.testMode === true;
  const introScreen = root.querySelector("#intro-screen");
  const startButton = root.querySelector("#start-button");
  const dialogue = root.querySelector("#elder-dialogue");
  const dialogueText = root.querySelector("#elder-dialogue-text");
  const dialogueNext = root.querySelector("#dialogue-next");
  const dialogueSkip = root.querySelector("#dialogue-skip");
  const missionArrow = root.querySelector("#mission-arrow");

  let pageIndex = 0;
  let finished = false;

  function showMission() {
    missionArrow.hidden = false;
    missionArrow.classList.add("is-visible");
  }

  function finishIntro() {
    if (finished) {
      return;
    }

    finished = true;
    dialogue.hidden = true;
    introScreen.hidden = true;
    options.sceneController?.skipIntro();
    options.onFinish?.();
    showMission();
  }

  function showPage() {
    dialogueText.textContent = DIALOGUE_PAGES[pageIndex];
    dialogueNext.textContent =
      pageIndex === DIALOGUE_PAGES.length - 1
        ? "Bắt đầu nhiệm vụ"
        : "Tiếp";
  }

  async function handleStart() {
    startButton.disabled = true;

    try {
      await unlockAudio();
      playStartChime();
    } catch (error) {
      console.warn("Không thể bật âm thanh.", error);
    }

    introScreen.classList.add("is-leaving");
    dialogue.hidden = false;
    pageIndex = 0;
    showPage();
    options.sceneController?.startIntro();
  }

  function handleNext() {
    if (pageIndex < DIALOGUE_PAGES.length - 1) {
      pageIndex += 1;
      showPage();
      return;
    }

    finishIntro();
  }

  startButton.addEventListener("click", handleStart);
  dialogueNext.addEventListener("click", handleNext);
  dialogueSkip.addEventListener("click", finishIntro);

  if (testMode && options.showIntro !== true) {
    introScreen.hidden = true;
    dialogue.hidden = true;
    showMission();
  }

  return {
    finish: finishIntro,
    dispose() {
      startButton.removeEventListener("click", handleStart);
      dialogueNext.removeEventListener("click", handleNext);
      dialogueSkip.removeEventListener("click", finishIntro);
    },
  };
}
