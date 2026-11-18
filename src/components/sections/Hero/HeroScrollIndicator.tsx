import { motion, type MotionStyle } from "motion/react";
import { heroScene, sectionIds } from "@/data/site-content";
import { handleAnchorClick } from "@/lib/scroll";
import { TIMELINE } from "./scene";
import styles from "./Hero.module.css";

interface HeroScrollIndicatorProps {
  reduce: boolean;
  style?: MotionStyle;
}

/**
 * Bottom-right scroll cue. The track carries a soft highlight that seeps
 * downward like water finding its level, rather than a hard dot.
 */
export default function HeroScrollIndicator({ reduce, style }: HeroScrollIndicatorProps) {
  return (
    <motion.a
      href={`#${sectionIds.experiences}`}
      className={styles.scrollCue}
      aria-label="Scroll to explore the experiences"
      onClick={(event) => handleAnchorClick(event, `#${sectionIds.experiences}`)}
      style={style}
      initial={{ opacity: reduce ? 1 : 0 }}
      animate={{ opacity: 1 }}
      transition={reduce ? { duration: 0 } : { ...TIMELINE.chrome, ease: "easeOut" }}
    >
      <span className={styles.scrollCueText}>{heroScene.scrollLabel}</span>
      <span className={styles.scrollCueTrack}>
        <span className={styles.scrollCueFlow} />
      </span>
    </motion.a>
  );
}
