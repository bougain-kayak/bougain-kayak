import { motion, type MotionStyle } from "motion/react";
import { SCENE_VIEWBOX, TIMELINE, WAKE_GRADIENTS, WAKE_PATHS } from "./scene";
import styles from "./Hero.module.css";

interface HeroWakeProps {
  reduce: boolean;
  /** Must mirror the bow plate's object-fit — see SCENE_FIT. */
  fit: string;
  style?: MotionStyle;
}

const strokeTransition = { ...TIMELINE.wake, ease: [0.33, 0.8, 0.3, 1] as const };

/**
 * Stage 03 — the signature. Two trails leave the water beside the bow and
 * draw outward along the surface, each stroke fading into nothing as it
 * widens. Rendered in the photo's 2560x1440 space and `slice`-scaled like
 * the plates, so the trails stay anchored to the hull at every width, and
 * stacked beneath the bow plate so they never cross the kayak's detail.
 */
export default function HeroWake({ reduce, fit, style }: HeroWakeProps) {
  const draw = {
    initial: { pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 },
    animate: { pathLength: 1, opacity: 1 },
  };

  return (
    <motion.svg
      className={styles.wake}
      viewBox={`0 0 ${SCENE_VIEWBOX.width} ${SCENE_VIEWBOX.height}`}
      preserveAspectRatio={fit}
      aria-hidden
      focusable="false"
      style={style}
    >
      <defs>
        {/* Both ends fade to nothing: the trail surfaces out of the hull's
            shadow rather than being pinned to it like a wire. */}
        <linearGradient id="heroWakeLeft" gradientUnits="userSpaceOnUse" {...WAKE_GRADIENTS.left}>
          <stop offset="0%" stopColor="#fff4e6" stopOpacity="0" />
          <stop offset="14%" stopColor="#fff4e6" stopOpacity="0.26" />
          <stop offset="46%" stopColor="#ffd9ad" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#fcb2c5" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="heroWakeRight" gradientUnits="userSpaceOnUse" {...WAKE_GRADIENTS.right}>
          <stop offset="0%" stopColor="#fff4e6" stopOpacity="0" />
          <stop offset="14%" stopColor="#fff4e6" stopOpacity="0.23" />
          <stop offset="46%" stopColor="#ffd9ad" stopOpacity="0.13" />
          <stop offset="100%" stopColor="#fcb2c5" stopOpacity="0" />
        </linearGradient>
        {/* Softens the stroke into a sheen on the water instead of a drawn
            line. Static geometry — only pathLength/opacity animate, and the
            filter region is a thin sliver, so the cost stays bounded. */}
        <filter id="heroWakeSoften" x="-5%" y="-10%" width="110%" height="120%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      <g filter="url(#heroWakeSoften)">
        <motion.path
          d={WAKE_PATHS.left}
          fill="none"
          stroke="url(#heroWakeLeft)"
          strokeWidth={15}
          strokeLinecap="round"
          initial={draw.initial}
          animate={draw.animate}
          transition={reduce ? { duration: 0 } : strokeTransition}
        />
        <motion.path
          d={WAKE_PATHS.right}
          fill="none"
          stroke="url(#heroWakeRight)"
          strokeWidth={15}
          strokeLinecap="round"
          initial={draw.initial}
          animate={draw.animate}
          transition={
            reduce ? { duration: 0 } : { ...strokeTransition, delay: TIMELINE.wake.delay + 0.18 }
          }
        />
      </g>
    </motion.svg>
  );
}
