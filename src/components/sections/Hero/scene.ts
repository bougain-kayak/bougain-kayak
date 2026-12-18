/** Shared drawing coordinates for the 16:9 kayak and its overlays. */
export const SCENE_VIEWBOX = { width: 2560, height: 1440 } as const;

/** Tip of the red kayak bow, where the hull meets the water. */
export const BOW_TIP = { x: 1261, y: 612 } as const;

/**
 * The hull is rendered slightly smaller than its source plate, so the bow
 * reads as a little further from camera.
 *
 * Scaled from `transform-origin: bottom center` (see Hero.module.css) so the
 * hull stays welded to the bottom edge throughout the scroll.
 */
export const BOW_SCALE = 0.7;

/**
 * Alpha bounding box of the hull inside the foreground plate, as fractions
 * of the plate. Measured from the PNG itself, not eyeballed — the phone
 * layout below is derived from it.
 */
export const BOW_BOX = { left: 0.2527, right: 0.7484, top: 0.4174 } as const;

/**
 * Tablet-width hull scale. Still a `cover` fit: at 641-900px the crop is
 * gentle enough that the whole hull stays in frame, it just arrives too
 * close to camera at the desktop factor.
 */
export const BOW_SCALE_TABLET = 0.66;

/**
 * Phone-portrait hull scale.
 *
 * NOT comparable to the two factors above: at this width the bow plate
 * switches from `cover` to `contain` (see Hero.module.css), so the plate is
 * fitted to the viewport's *width* and sat on its bottom edge. `cover` was
 * matching the 16:9 plate to the screen's height instead, which on a phone
 * blew it up to ~4x the screen width and sliced both gunwales off — the
 * kayak is the subject, so it is the thing that must stay whole.
 *
 * Once contained, the hull is `BOW_BOX` wide (49.6%) of the viewport, which
 * is too small to read. This factor opens it back out to ~90% of the screen:
 * 0.9 / 0.4957. Being width-derived it holds at every phone aspect ratio,
 * where a single `cover` factor could not.
 */
export const BOW_SCALE_PHONE = 1.82;

/**
 * Must stay in step with the `max-width` blocks in Hero.module.css: the
 * object-fit lives in CSS and the matching scale in JS, so the two queries
 * have to agree. The orientation guard keeps a landscape phone — which is
 * wider than it is tall, and so crops nothing — on the tablet treatment.
 */
export const TABLET_QUERY = "(max-width: 900px), (orientation: portrait)";
export const PHONE_QUERY = "(max-width: 640px) and (orientation: portrait)";

/** Desktop sun at 23% across, 47% down, matching the CSS crop anchor. */
export const SUN = { x: 589, y: 677 } as const;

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
  /** C — location label, then the waterline opening the wordmark. */
  label: { delay: 1.9, duration: 0.8 },
  waterline: { delay: 2.1, duration: 0.7 },
  logo: { delay: 2.45, duration: 0.9 },
  waterlineExit: { delay: 3.1, duration: 0.5 },
  /** D — the two calls to action, then the surrounding chrome. */
  ctas: { delay: 3.25, duration: 0.8 },
  chrome: { delay: 3.6, duration: 0.8 },
} as const satisfies Record<string, StageTiming>;
