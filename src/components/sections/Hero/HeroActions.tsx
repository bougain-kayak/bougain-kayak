import { motion, type MotionStyle } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import AnchorLink from "@/components/ui/AnchorLink";
import { heroScene } from "@/data/site-content";
import { setPreselectedExperience } from "@/lib/experiencePreselect";
import { TIMELINE } from "./scene";
import styles from "./Hero.module.css";

interface HeroActionsProps {
  reduce: boolean;
  style?: MotionStyle;
  onWatch: () => void;
  watchRef: React.RefObject<HTMLButtonElement | null>;
}

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The hero's two calls to action. They surface together after the brand has
 * resolved — opacity and a whisper of scale, never a slide.
 */
export default function HeroActions({ reduce, style, onWatch, watchRef }: HeroActionsProps) {
  return (
    <motion.div
      className={styles.actions}
      style={style}
      initial={{ opacity: reduce ? 1 : 0, scale: reduce ? 1 : 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={reduce ? { duration: 0 } : { ...TIMELINE.ctas, ease }}
    >
      <AnchorLink
        href={heroScene.primaryCta.href}
        className={styles.actionPrimary}
        onClick={() => setPreselectedExperience(heroScene.preselectExperience)}
      >
        {heroScene.primaryCta.label}
        <ArrowRight className={styles.actionArrow} size={18} aria-hidden />
      </AnchorLink>

      <button ref={watchRef} type="button" className={styles.actionSecondary} onClick={onWatch}>
        <span className={styles.actionPlay}>
          <Play size={12} aria-hidden />
        </span>
        {heroScene.secondaryCta.label}
      </button>
    </motion.div>
  );
}
