import { motion, type MotionStyle } from "motion/react";
import { SCENE_VIEWBOX, SUN, TIMELINE } from "./scene";
import styles from "./Hero.module.css";

interface HeroSunGlowProps {
  reduce: boolean;
  /** Must mirror the background plate's object-fit — see SCENE_FIT. */
  fit: string;
  style?: MotionStyle;
}

/**
 * Stage 01 — a soft radial lift centred on the real sun in the photograph.
 * Drawn in the photo's own coordinate space (and `slice`-scaled like the
 * plates) so the glow tracks the sun instead of drifting off it as the
 * viewport changes. Deliberately a gentle screen-blended wash, not a flare.
 */
export default function HeroSunGlow({ reduce, fit, style }: HeroSunGlowProps) {
  const peak = 0.42;

  return (
    <motion.svg
      className={styles.sunGlow}
      viewBox={`0 0 ${SCENE_VIEWBOX.width} ${SCENE_VIEWBOX.height}`}
      preserveAspectRatio={fit}
      aria-hidden
      focusable="false"
      style={style}
      initial={{ opacity: reduce ? peak : 0 }}
      animate={{ opacity: peak }}
      transition={reduce ? { duration: 0 } : { ...TIMELINE.sunGlow, ease: "easeOut" }}
    >
      <defs>
        <radialGradient id="heroSunGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff6e2" stopOpacity="0.85" />
          <stop offset="38%" stopColor="#ffd9a0" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#ffb870" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={SUN.x} cy={SUN.y} r={620} fill="url(#heroSunGlow)" />
    </motion.svg>
  );
}
