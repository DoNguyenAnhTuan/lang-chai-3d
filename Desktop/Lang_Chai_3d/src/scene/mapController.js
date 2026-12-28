export function createMapController(root, onSelect) {
  const buttons = Array.from(root.querySelectorAll(".location-button"));
  const handlers = new Map();

  for (const button of buttons) {
    const handler = () => {
      onSelect(button.dataset.location);
    };

    handlers.set(button, handler);
    button.addEventListener("click", handler);
  }

  return {
    dispose() {
      for (const [button, handler] of handlers) {
        button.removeEventListener("click", handler);
      }
      handlers.clear();
    },
  };
}
