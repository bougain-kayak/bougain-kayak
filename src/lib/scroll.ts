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

/* ---------- The #section in the address bar ----------
 *
 * Following a link writes its `#section`, which is what makes the URL worth
 * copying at that moment. It stops being true the instant the visitor
 * scrolls on, though: the page is a single continuous story, so a stale
 * hash would survive a reload and drop the next reader somewhere the URL no
 * longer describes. So the hash is written on the click and dropped again
 * on the first scroll the visitor makes for themselves.
 */

/**
 * Only a person produces these. A programmatic smooth scroll fires `scroll`
 * continuously for well over a second, so watching that alone would clear
 * the hash before the page had even arrived — but it fires none of these,
 * which also means they catch someone scrolling away mid-animation.
 */
const SCROLL_INTENT_EVENTS = ["wheel", "touchmove", "keydown"] as const;

/** Keys that move the page. Tab, Escape and typing are not scrolling. */
const SCROLL_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  " ",
]);

/** Roughly the longest `scrollToId` animation, plus room to come to rest. */
const SCROLL_SETTLE_MS = 1700;

let releaseHashWatch: (() => void) | null = null;

/** Drops the hash without touching the history stack or the scroll position. */
function stripHash() {
  if (!window.location.hash) return;
  const { pathname, search } = window.location;
  window.history.replaceState(null, "", `${pathname}${search}`);
}

/**
 * Arms the URL to drop its `#section` the next time the visitor scrolls.
 *
 * A plain `scroll` listener joins the intent events once the animation has
 * had time to settle, which is what catches a scrollbar drag — no wheel, no
 * touch, no key.
 */
export function dropHashOnScroll(settleMs = SCROLL_SETTLE_MS) {
  releaseHashWatch?.();

  let settleTimer = 0;

  const release = () => {
    window.clearTimeout(settleTimer);
    for (const type of SCROLL_INTENT_EVENTS) {
      window.removeEventListener(type, onScrolled);
    }
    window.removeEventListener("scroll", onScrolled);
    if (releaseHashWatch === release) releaseHashWatch = null;
  };

  function onScrolled(event: Event) {
    if (event instanceof KeyboardEvent && !SCROLL_KEYS.has(event.key)) return;
    release();
    stripHash();
  }

  for (const type of SCROLL_INTENT_EVENTS) {
    window.addEventListener(type, onScrolled, { passive: true });
  }
  settleTimer = window.setTimeout(() => {
    window.addEventListener("scroll", onScrolled, { passive: true });
  }, settleMs);

  releaseHashWatch = release;
  return release;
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
  dropHashOnScroll();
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
