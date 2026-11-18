import {
  motion,
  type MotionStyle,
  type TargetAndTransition,
  type Transition,
} from "motion/react";
import SafeImage from "@/components/ui/SafeImage";
import styles from "./Hero.module.css";

interface HeroLayerProps {
  src: string;
  alt: string;
  className: string;
  /** Scroll-linked transforms, applied to the outer wrapper. */
  style?: MotionStyle;
  /** Load-time entrance, applied to an inner wrapper so it never collides
   *  with the scroll-linked values above. */
  enterFrom?: TargetAndTransition;
  enterTo?: TargetAndTransition;
  enterTransition?: Transition;
  priority?: boolean;
}

/**
 * One full-bleed photographic plate inside the cinematic stage. Each plate
 * is rendered into an identical `fill` + `cover` box, so they stay
 * pixel-registered with one another at rest — only the transforms passed in
 * by `HeroCinematic` pull them apart for depth.
 */
export default function HeroLayer({
  src,
  alt,
  className,
  style,
  enterFrom,
  enterTo,
  enterTransition,
  priority,
}: HeroLayerProps) {
  return (
    <motion.div className={`${styles.layer} ${className}`} style={style}>
      <motion.div
        className={styles.layerInner}
        initial={enterFrom}
        animate={enterTo}
        transition={enterTransition}
      >
        <SafeImage
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          priority={priority}
          className={styles.layerImage}
        />
      </motion.div>
    </motion.div>
  );
}
