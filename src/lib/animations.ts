import { useSyncExternalStore } from "react";
import type { Variants } from "motion/react";

/** Shared easing – a soft "expo out" curve that feels premium, never bouncy. */
export const easePremium = [0.22, 1, 0.36, 1] as const;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(reducedMotionQuery).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

/**
 * SSR-safe `prefers-reduced-motion` check for raw scroll-linked motion values
 * (e.g. `style={{ y }}` parallax) that aren't covered by `MotionConfig`'s
 * automatic reduced-motion handling of `initial`/`animate`/`transition`.
 *
 * Uses `useSyncExternalStore` so the server snapshot (`false`) is reused for
 * the client's first hydration render too, avoiding the mismatch that
 * Motion's own `useReducedMotion()` can cause by reading `matchMedia`
 * synchronously on first client render.
 */
export function useReducedMotionSafe(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
}

const desktopHeroQuery = "(min-width: 1024px)";

function subscribeDesktopViewport(callback: () => void) {
  const query = window.matchMedia(desktopHeroQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getDesktopViewportSnapshot() {
  return window.matchMedia(desktopHeroQuery).matches;
}

function getDesktopViewportServerSnapshot() {
  return false;
}

/**
 * SSR-safe `(min-width: 1024px)` check, same pattern as `useReducedMotionSafe`.
 * Used to pick between a desktop-only composition and a lighter fallback
 * without risking a hydration mismatch.
 */
export function useIsDesktopViewport(): boolean {
  return useSyncExternalStore(
    subscribeDesktopViewport,
    getDesktopViewportSnapshot,
    getDesktopViewportServerSnapshot,
  );
}

/**
 * SSR-safe `matchMedia` check for an arbitrary query, same pattern as the two
 * hooks above: the server snapshot (`false`) is reused for the client's first
 * hydration render, so nothing can mismatch.
 *
 * The per-query store is memoised because `useSyncExternalStore` resubscribes
 * whenever the `subscribe` identity changes.
 */
const mediaStores = new Map<string, MediaStore>();

interface MediaStore {
  subscribe: (callback: () => void) => () => void;
  getSnapshot: () => boolean;
}

function mediaStore(query: string): MediaStore {
  let store = mediaStores.get(query);
  if (!store) {
    store = {
      subscribe: (callback) => {
        const list = window.matchMedia(query);
        list.addEventListener("change", callback);
        return () => list.removeEventListener("change", callback);
      },
      getSnapshot: () => window.matchMedia(query).matches,
    };
    mediaStores.set(query, store);
  }
  return store;
}

export function useMediaQuerySafe(query: string): boolean {
  const { subscribe, getSnapshot } = mediaStore(query);
  return useSyncExternalStore(subscribe, getSnapshot, getFalseServerSnapshot);
}

function getFalseServerSnapshot() {
  return false;
}

/** Default viewport config for scroll-triggered reveals (plays once). */
export const viewportOnce = { once: true, amount: 0.2 } as const;

/** Fade + slide up. Pass an index via `custom` to add a small stagger delay. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (index: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easePremium, delay: index * 0.12 },
  }),
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (index: number = 0) => ({
    opacity: 1,
    transition: { duration: 0.9, ease: easePremium, delay: index * 0.12 },
  }),
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: (index: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease: easePremium, delay: index * 0.12 },
  }),
};

/**
 * Image reveal: a soft scale-and-fade entrance.
 *
 * NOTE: deliberately transform/opacity-only, not `clipPath` – animating
 * `clipPath` as part of a variant used with `whileInView` silences that
 * element's own IntersectionObserver in the installed `motion` version (the
 * `onViewportEnter` callback never fires), leaving it stuck at its hidden
 * state. Confirmed by isolating the property in a live reproduction before
 * landing this fix.
 */
export const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 1.08 },
  visible: (index: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 1.1, ease: easePremium, delay: index * 0.1 },
  }),
};

/** Parent variant that staggers its children. */
export const staggerContainer = (
  staggerChildren = 0.12,
  delayChildren = 0,
): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

/** Child variant to be used inside `staggerContainer`. */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: easePremium },
  },
};

/** Line reveal for hero headings (text slides up from behind a mask). */
export const maskedLine: Variants = {
  hidden: { y: "110%" },
  visible: {
    y: "0%",
    transition: { duration: 1, ease: easePremium },
  },
};

export const variantMap = {
  fadeUp,
  fadeIn,
  scaleIn,
  imageReveal,
} as const;

export type RevealVariant = keyof typeof variantMap;

