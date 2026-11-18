/**
 * "The Wake Signature" — art-direction constants for the desktop hero.
 *
 * Every coordinate below lives in the photograph's own 2560x1440 space.
 * The SVG overlays reuse that as their `viewBox` and render with
 * `preserveAspectRatio="xMidYMid slice"`, which is the SVG equivalent of
 * `object-fit: cover` — so the drawn effects stay locked to the kayak and
 * the sun at every viewport width, exactly like the photo plates do.
 */

export const SCENE_VIEWBOX = { width: 2560, height: 1440 } as const;

/** Tip of the red kayak bow, where the hull meets the water. */
export const BOW_TIP = { x: 1261, y: 612 } as const;

/**
 * The hull is rendered slightly smaller than its source plate, so the bow
 * reads as a little further from camera.
 *
 * Scaled from `transform-origin: bottom center` (see Hero.module.css) so the
 * hull stays welded to the bottom edge instead of lifting off it — and the
 * wake layer takes the same factor, or its trails would detach from the
 * smaller bow and float on open water.
 */
export const BOW_SCALE = 0.92;

/** Centre of the setting sun in the background plate. */
export const SUN = { x: 402, y: 249 } as const;

/**
 * The two wake trails. Each leaves the water beside the bow and sweeps out
 * toward the camera on a long arc that flattens as it recedes — echoing the
 * ripple curvature already in the photograph. Deliberately arced rather
 * than straight: a straight stroke reads as wire, not water.
 */
export const WAKE_PATHS = {
  left: "M 1238 650 C 1120 736, 880 838, 556 922 C 360 974, 176 1042, 36 1124",
  right: "M 1288 650 C 1408 736, 1652 840, 1984 926 C 2162 974, 2340 1044, 2520 1126",
} as const;

/** Endpoints of each trail, so the stroke gradients can span them exactly. */
export const WAKE_GRADIENTS = {
  left: { x1: 1238, y1: 650, x2: 36, y2: 1124 },
  right: { x1: 1288, y1: 650, x2: 2520, y2: 1126 },
} as const;

export interface StageTiming {
  delay: number;
  duration: number;
}

/**
 * Load-time choreography. Each stage overlaps the one before it so the
 * opening reads as a single continuous move rather than five queued steps.
 */
export const TIMELINE = {
  /** A — the sunset settles into place. */
  background: { delay: 0, duration: 1.4 },
  sunGlow: { delay: 0.4, duration: 1.8 },
  /** B — the hull materialises outward from its tip. */
  kayak: { delay: 0.6, duration: 1.5 },
  /** The wake trails draw across the water, beneath the hull. */
  wake: { delay: 1.4, duration: 1.9 },
  /** C — location label, then the waterline opening the wordmark. */
  label: { delay: 1.9, duration: 0.8 },
  waterline: { delay: 2.1, duration: 0.7 },
  logo: { delay: 2.45, duration: 0.9 },
  waterlineExit: { delay: 3.1, duration: 0.5 },
  /** D — the two calls to action, then the surrounding chrome. */
  ctas: { delay: 3.25, duration: 0.8 },
  chrome: { delay: 3.6, duration: 0.8 },
} as const satisfies Record<string, StageTiming>;
