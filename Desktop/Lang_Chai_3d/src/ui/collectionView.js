import { SPECIES } from "../game/constants.js";

export function createCollectionView(root) {
  const cells = Array.from(root.querySelectorAll(".collection-cell"));
  const speciesIds = Object.keys(SPECIES);

  function render(collection) {
    cells.forEach((cell, index) => {
      const speciesId = speciesIds[index];
      const species = SPECIES[speciesId];
      const isCollected = collection[speciesId] === true;

      cell.classList.toggle("is-collected", isCollected);
      cell.querySelector("span").textContent = isCollected ? "✓" : "?";
      cell.querySelector("small").textContent = isCollected
        ? species.name
        : "Chưa câu";
    });
  }

  return { render };
}
