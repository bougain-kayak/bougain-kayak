import { motion, type MotionStyle } from "motion/react";
import { Flower2, Palmtree, Waves, type LucideIcon } from "lucide-react";
import { heroScene } from "@/data/site-content";
import { TIMELINE } from "./scene";
import styles from "./Hero.module.css";

interface HeroIndicatorsProps {
  reduce: boolean;
  style?: MotionStyle;
}

const ICONS: Record<string, LucideIcon> = {
  waves: Waves,
  lotus: Flower2,
  palm: Palmtree,
};

/**
 * Compact editorial strip in the bottom-left corner of the scene: icon
 * above label, each item separated by a thin vertical rule.
 */
export default function HeroIndicators({ reduce, style }: HeroIndicatorsProps) {
  return (
    <motion.ul
      className={styles.indicators}
      style={style}
      initial={{ opacity: reduce ? 1 : 0 }}
      animate={{ opacity: 1 }}
      transition={reduce ? { duration: 0 } : { ...TIMELINE.chrome, ease: "easeOut" }}
    >
      {heroScene.indicators.map((item) => {
        const Icon = ICONS[item.icon] ?? Waves;
        return (
          <li key={item.id} className={styles.indicator}>
            <Icon size={17} aria-hidden className={styles.indicatorIcon} />
            <span className={styles.indicatorLabel}>{item.label}</span>
          </li>
        );
      })}
    </motion.ul>
  );
}
