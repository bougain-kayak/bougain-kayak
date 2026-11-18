import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { heroScene } from "@/data/site-content";
import { TIMELINE } from "./scene";
import styles from "./Hero.module.css";

interface HeroLocationLabelProps {
  reduce: boolean;
}

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Sits directly above the centred wordmark. Rises from behind its own mask
 * and settles its tracking inward — vertical only, nothing slides in.
 */
export default function HeroLocationLabel({ reduce }: HeroLocationLabelProps) {
  return (
    <p className={styles.locationLabel}>
      <span className={styles.locationMask}>
        <motion.span
          className={styles.locationText}
          initial={{
            y: reduce ? "0%" : "115%",
            letterSpacing: reduce ? "0.3em" : "0.54em",
          }}
          animate={{ y: "0%", letterSpacing: "0.3em" }}
          transition={reduce ? { duration: 0 } : { ...TIMELINE.label, ease }}
        >
          <MapPin size={13} aria-hidden className={styles.locationPin} />
          {heroScene.location}
        </motion.span>
      </span>
    </p>
  );
}
