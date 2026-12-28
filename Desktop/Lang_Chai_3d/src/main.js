import "./style.css";
import { createGameTemplate } from "./ui/templates.js";
import { createUIController } from "./ui/uiController.js";

const app = document.querySelector("#app");
app.innerHTML = createGameTemplate();

const params = new URLSearchParams(window.location.search);
const testMode = params.get("test") === "1";

createUIController(app, {
  testMode,
  random: testMode ? () => 0 : Math.random,
});
