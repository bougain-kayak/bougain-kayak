"use client";

import { motion } from "motion/react";
import { Compass, MapPin, Sailboat, Waves, type LucideIcon } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  sectionIds,
  valueHighlights,
  valueHighlightsContent,
} from "@/data/site-content";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";
import styles from "./Stats.module.css";

const icons: Record<string, LucideIcon> = {
  backwaters: Waves,
  kettuvallam: Sailboat,
  kayaking: Compass,
  local: MapPin,
};

const list = staggerContainer(0.14);

export default function Stats() {
  return (
    <section id={sectionIds.stats} className={styles.section}>
      <Container>
        <SectionHeading
          eyebrow={valueHighlightsContent.eyebrow}
          title={valueHighlightsContent.title}
          accent={valueHighlightsContent.accent}
        />

        <motion.ul
          className={styles.grid}
          variants={list}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {valueHighlights.map((item) => {
            const Icon = icons[item.id] ?? Waves;
            return (
              <motion.li key={item.id} className={styles.item} variants={staggerItem}>
                <span className={styles.icon}>
                  <Icon size={26} aria-hidden />
                </span>
                <h3 className={styles.label}>{item.label}</h3>
                <p className={styles.description}>{item.description}</p>
              </motion.li>
            );
          })}
        </motion.ul>
      </Container>
    </section>
  );
}
