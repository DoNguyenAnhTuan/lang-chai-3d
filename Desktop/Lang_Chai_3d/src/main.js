import "./style.css";
import { createGameTemplate } from "./ui/templates.js";
import { createUIController } from "./ui/uiController.js";
import { createScene } from "./scene/createScene.js";
import { createIntroController } from "./ui/introController.js";
import { getAudioState } from "./audio/audioEngine.js";

const app = document.querySelector("#app");
app.innerHTML = createGameTemplate();

const params = new URLSearchParams(window.location.search);
const testMode = params.get("test") === "1";
const showIntro = params.get("intro") === "1";
const pullWindowParam = params.get("pullWindow");
const pullWindowMs = pullWindowParam
  ? Number(pullWindowParam)
  : testMode
    ? 30000
    : undefined;

let sceneController;

createUIController(app, {
  testMode,
  random: testMode ? () => 0 : Math.random,
  pullWindowMs,
  canCast: () => testMode || sceneController?.movement.canFish(),
  onCast: () => sceneController?.movement.dropBobber(),
  onPull: () => sceneController?.movement.hideBobber(),
  onMiss: () => sceneController?.movement.hideBobber(),
  onStateChange(state) {
    sceneController?.fishManager.setFishCount(state.fish);
  },
});

createScene(app.querySelector("#scene-container"))
  .then((controller) => {
    sceneController = controller;
    controller.fishManager.setFishCount(100);
    controller.movement.setEnabled(false);

    if (testMode) {
      window.__langChaiTestScene = controller;
      window.__langChaiTestAudio = { getAudioState };
    }

    const introController = createIntroController(app, {
      testMode,
      showIntro,
      sceneController: controller,
      onFinish: () => controller.movement.setEnabled(true),
    });

    if (testMode && !showIntro) {
      introController.finish();
    }
  })
  .catch((error) => {
    console.error("Không thể tạo cảnh 3D.", error);
  });
