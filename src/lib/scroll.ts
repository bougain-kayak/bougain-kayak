import type Lenis from "lenis";
import type { MouseEvent } from "react";
import { sectionIds } from "@/data/site-content";

let lenisInstance: Lenis | null = null;
let scrollLocked = false;

/** Called by `SmoothScroll` so anchor links can use the Lenis instance. */
export function registerLenis(instance: Lenis | null) {
  lenisInstance = instance;
  // The boot loader locks scrolling from a child effect, which runs before
  // Lenis is created — so a late instance has to inherit the lock.
  if (instance && scrollLocked) instance.stop();
}

/**
 * Freezes the page behind a full-screen overlay. Holds both native
 * scrolling (via a class on <html>) and Lenis, which ignores `overflow`.
 */
export function setScrollLocked(locked: boolean) {
  scrollLocked = locked;
  document.documentElement.classList.toggle("scroll-locked", locked);
  if (locked) lenisInstance?.stop();
  else lenisInstance?.start();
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

const homeSectionIds = new Set<string>(Object.values(sectionIds));

/**
 * Resolves a landing-page `#section` link for the page it is rendered on.
 *
 * Those sections only exist on the home route, so on a sub-page the link has
 * to become `/#section` and leave the scrolling to the router. Anchors that
 * aren't home sections (a sub-page's own `#enquiry`, say) are left alone so
 * they keep scrolling in place.
 */
export function resolveSectionHref(href: string, pathname: string): string {
  if (!href.startsWith("#") || pathname === "/") return href;
  return homeSectionIds.has(href.slice(1)) ? `/${href}` : href;
}
