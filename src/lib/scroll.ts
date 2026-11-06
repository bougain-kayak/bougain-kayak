import type Lenis from "lenis";
import type { MouseEvent } from "react";

let lenisInstance: Lenis | null = null;

/** Called by `SmoothScroll` so anchor links can use the Lenis instance. */
export function registerLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

/** Scrolls to a section by id, using Lenis when active and native scrolling otherwise. */
export function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset: 0, duration: 1.4 });
    return;
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

/** Scrolls to an absolute document Y position, using Lenis when active. */
export function scrollToY(y: number) {
  if (lenisInstance) {
    lenisInstance.scrollTo(y, { duration: 1.2 });
    return;
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
}

/** Click handler for in-page anchors. Leaves non-hash links untouched. */
export function handleAnchorClick(
  event: MouseEvent<HTMLElement>,
  href: string,
) {
  if (!href.startsWith("#")) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) {
    return;
  }

  const id = href.slice(1);
  if (!document.getElementById(id)) return;

  event.preventDefault();
  scrollToId(id);
  window.history.replaceState(null, "", href);
}

