"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import SafeImage from "@/components/ui/SafeImage";
import { easePremium, useReducedMotionSafe } from "@/lib/animations";
import styles from "./GalleryHero.module.css";

const PLATE = {
  src: "/images/kayaking/kayaking-05.jpg",
  alt: "A kayaker watching the sun set over the Alappuzha backwaters",
};

interface GalleryHeroProps {
  total: number;
}

/**
 * A short, full-bleed opening for the gallery page — the same photographic
 * plate + masked-line title language as an experience page's hero, but
 * without the fact rail: this page has nothing to book, only to look at.
 */
export default function GalleryHero({ total }: GalleryHeroProps) {
  const reduce = useReducedMotionSafe();

  const line = (index: number) => ({
    initial: reduce ? { y: "0%" } : { y: "110%" },
    animate: { y: "0%" },
    transition: reduce
      ? { duration: 0 }
      : { duration: 1, ease: easePremium, delay: 0.3 + index * 0.1 },
  });

  return (
    <section className={styles.hero} data-hero>
      <div className={styles.plate}>
        <SafeImage src={PLATE.src} alt={PLATE.alt} fill sizes="100vw" priority className={styles.plateImage} />
        <span className={styles.scrim} aria-hidden />
      </div>

      <Container className={styles.inner}>
        <motion.p
          className={styles.eyebrow}
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduce ? { duration: 0 } : { duration: 0.8, ease: easePremium, delay: 0.1 }}
        >
          The Gallery
        </motion.p>

        <h1 className={styles.title}>
          <span className={styles.lineMask}>
            <motion.span className={styles.line} {...line(0)}>
              Every Moment
            </motion.span>
          </span>
          <span className={styles.lineMask}>
            <motion.span className={styles.line} {...line(1)}>
              on the <em>Water</em>
            </motion.span>
          </span>
        </h1>

        <motion.p
          className={styles.description}
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduce ? { duration: 0 } : { duration: 0.8, ease: easePremium, delay: 0.6 }}
        >
          {total} photographs from real mornings, sunsets and stays in Alappuzha — kayaking,
          shikara and country boat rides, houseboat cruises, canoe evenings, and the places guests
          come back to between them.
        </motion.p>
      </Container>
    </section>
  );
}
