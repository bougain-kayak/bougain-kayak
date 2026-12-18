import type { ReactNode } from "react";
import {
  motion,
  type MotionStyle,
  type TargetAndTransition,
  type Transition,
} from "motion/react";
import styles from "./Hero.module.css";

interface HeroLayerProps {
  children: ReactNode;
  className: string;
  /** Scroll-linked transforms, applied to the outer wrapper. */
  style?: MotionStyle;
  /** Load-time entrance, applied to an inner wrapper so it never collides
   *  with the scroll-linked values above. */
  enterFrom?: TargetAndTransition;
  enterTo?: TargetAndTransition;
  enterTransition?: Transition;
}

/** Independent scroll and entrance transforms for either photographic layer. */
export default function HeroLayer({
  children,
  className,
  style,
  enterFrom,
  enterTo,
  enterTransition,
}: HeroLayerProps) {
  return (
    <motion.div className={`${styles.layer} ${className}`} style={style}>
      <motion.div
        className={styles.layerInner}
        initial={enterFrom}
        animate={enterTo}
        transition={enterTransition}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
