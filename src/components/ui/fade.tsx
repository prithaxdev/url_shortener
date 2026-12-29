import type { ComponentProps, CSSProperties, ElementType } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { isFirstPage } from "@/lib/router";

// The mark comes off once the entrance is over, so characters that change later
// don't replay it.
const play = (el: HTMLElement) => {
  el.dataset.fade = "in";
  const running = el.getAnimations({ subtree: true }).map((a) => a.finished);
  Promise.allSettled(running).then(() => delete el.dataset.fade);
};

// Marks an element for the entrance in index.css: content on screen at load
// fades in at once, content further down waits until it is scrolled to.
const watch = (el: HTMLElement | null) => {
  if (!el || el.dataset.fade || prefersReducedMotion()) return;

  if (el.getBoundingClientRect().top < window.innerHeight) {
    if (isFirstPage()) play(el);
    return;
  }

  el.dataset.fade = "wait";
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      // Unmarked meanwhile by showOnScreen
      if (el.dataset.fade === "wait") play(el);
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  observer.observe(el);
  return () => {
    observer.disconnect();
    delete el.dataset.fade;
  };
};

type FadeProps<T extends ElementType> = {
  as?: T;
  /** Place in the sequence; each step waits a little longer */
  step?: number;
} & Omit<ComponentProps<T>, "as" | "step" | "ref">;

/** Wrap the contents of a cell, never the cell: its frame would show through. */
const Fade = <T extends ElementType = "div">({
  as,
  step = 0,
  style,
  ...props
}: FadeProps<T>) => {
  const Tag: ElementType = as ?? "div";
  return (
    <Tag
      ref={watch}
      style={{ "--step": step, ...style } as CSSProperties}
      {...props}
    />
  );
};

export { Fade };
