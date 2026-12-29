import { flushSync } from "react-dom";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Cross-fades the page between two states. Swaps instantly where view
// transitions are missing or the user asked for less motion. `settle` runs on
// the new DOM before it is shown: the place to set scroll and focus.
const crossfade = (update: () => void, settle?: () => void) => {
  const apply = () => {
    flushSync(update);
    settle?.();
  };
  if (!document.startViewTransition || prefersReducedMotion()) apply();
  else document.startViewTransition(apply);
};

// Scrolls only as far as needed, and not at all if `el` is already in full view
const bringIntoView = (el: Element | null | undefined) =>
  el?.scrollIntoView({
    block: "nearest",
    behavior: prefersReducedMotion() ? "instant" : "smooth",
  });

export { bringIntoView, crossfade, prefersReducedMotion };
