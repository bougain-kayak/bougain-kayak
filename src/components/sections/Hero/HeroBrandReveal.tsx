import { motion } from "motion/react";
import SafeImage from "@/components/ui/SafeImage";
import { siteConfig } from "@/data/site-content";
import { TIMELINE } from "./scene";
import styles from "./Hero.module.css";

interface HeroBrandRevealProps {
  reduce: boolean;
}

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The centrepiece, built from the real wordmark asset rather than
 * re-typeset in HTML.
 *
 * A thin waterline draws outward from the centre, the logo then opens
 * symmetrically from that line toward its top and bottom edges, and the
 * line recedes once the mark has surfaced. No horizontal slide anywhere.
 */
export default function HeroBrandReveal({ reduce }: HeroBrandRevealProps) {
  return (
    <div className={styles.brandStack}>
      <motion.h1
        className={styles.brandLogo}
        initial={{
          clipPath: reduce ? "inset(0% 0% 0% 0%)" : "inset(50% 0% 50% 0%)",
          opacity: reduce ? 1 : 0,
        }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
        transition={reduce ? { duration: 0 } : { ...TIMELINE.logo, ease }}
      >
        <SafeImage
          src={siteConfig.logo.src}
          alt={`${siteConfig.name} — ${siteConfig.tagline}`}
          width={siteConfig.logo.width}
          height={siteConfig.logo.height}
          priority
          className={styles.brandLogoImage}
        />
      </motion.h1>

      <motion.span
        className={styles.brandWaterline}
        aria-hidden
        initial={{ scaleX: reduce ? 1 : 0, opacity: 0 }}
        animate={reduce ? { scaleX: 1, opacity: 0 } : { scaleX: [0, 1, 1], opacity: [0, 1, 0] }}
        transition={
          reduce
            ? { duration: 0 }
            : {
                duration:
                  TIMELINE.waterlineExit.delay +
                  TIMELINE.waterlineExit.duration -
                  TIMELINE.waterline.delay,
                delay: TIMELINE.waterline.delay,
                ease,
                times: [0, 0.42, 1],
              }
        }
      />
    </div>
  );
}
