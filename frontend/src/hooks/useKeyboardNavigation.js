import { useEffect } from "react";

export function useKeyboardNavigation(options = {}) {
  const {
    onEscape,
    onEnter,
    onArrowUp,
    onArrowDown,
    onArrowLeft,
    onArrowRight,
    onTab,
    enabledKeys = [],
  } = options;

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Escape key
      if (e.key === "Escape" && onEscape) {
        onEscape(e);
      }

      // Enter key
      if (e.key === "Enter" && onEnter) {
        onEnter(e);
      }

      // Arrow keys
      if (e.key === "ArrowUp" && onArrowUp) {
        e.preventDefault();
        onArrowUp(e);
      }

      if (e.key === "ArrowDown" && onArrowDown) {
        e.preventDefault();
        onArrowDown(e);
      }

      if (e.key === "ArrowLeft" && onArrowLeft) {
        e.preventDefault();
        onArrowLeft(e);
      }

      if (e.key === "ArrowRight" && onArrowRight) {
        e.preventDefault();
        onArrowRight(e);
      }

      // Tab key
      if (e.key === "Tab" && onTab) {
        onTab(e);
      }

      // Custom keys
      if (enabledKeys.includes(e.key)) {
        const handler = options[`on${e.key}`];
        if (handler) handler(e);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [options, enabledKeys]);
}
