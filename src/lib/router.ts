import { useSyncExternalStore } from "react";
import { crossfade, prefersReducedMotion } from "./motion";

// Short codes own every single-segment path, so the links page sits one level
// deeper where no code or alias can ever collide with it
const PATHS = { home: "/", links: "/your/links" } as const;

const isAppPath = (path: string) =>
  path === PATHS.home || path === PATHS.links;

const listeners = new Set<() => void>();
let current = window.location.pathname;
let navigated = false;

// Going back lands mid-page: what is on screen there has been seen already, so
// it shows with the page instead of fading in after it
const showOnScreen = () => {
  document.querySelectorAll<HTMLElement>("[data-fade=wait]").forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) {
      delete el.dataset.fade;
    }
  });
};

const show = (path: string, scrollY: number) => {
  navigated = true;
  crossfade(
    () => {
      current = path;
      window.scrollTo({ top: 0, behavior: "instant" });
      listeners.forEach((notify) => notify());
    },
    () => {
      window.scrollTo({ top: scrollY, behavior: "instant" });
      showOnScreen();
      document.querySelector<HTMLElement>("main")?.focus({ preventScroll: true });
    },
  );
};

const navigate = (path: string) => {
  if (path === current) {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "instant" : "smooth",
    });
    return;
  }
  window.history.replaceState({ scrollY: window.scrollY }, "");
  window.history.pushState(null, "", path);
  show(path, 0);
};

window.addEventListener("popstate", (event) => {
  const path = window.location.pathname;
  if (path === current) return;
  // Short links are resolved once, at boot
  if (!isAppPath(path)) {
    window.location.reload();
    return;
  }
  show(path, event.state?.scrollY ?? 0);
});

const usePath = () =>
  useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => current,
  );

// The entrance only plays on a real page load, not when moving between pages
const isFirstPage = () => !navigated;

export { PATHS, isAppPath, isFirstPage, navigate, usePath };
