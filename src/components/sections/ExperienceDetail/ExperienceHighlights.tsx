"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import SafeImage from "@/components/ui/SafeImage";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ExperienceDetail } from "@/data/experiences";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";
import styles from "./ExperienceHighlights.module.css";

const grid = staggerContainer(0.12, 0.1);

/**
 * Four reasons to get in the boat, as tall plates with the number set over
 * the image. The copy sits on a dark wash so it stays readable whatever the
 * photograph underneath is doing.
 */
export default function ExperienceHighlights({ detail }: { detail: ExperienceDetail }) {
  return (
    <section className={styles.section}>
      <Container>
        <SectionHeading
          eyebrow={detail.highlightsIntro.eyebrow}
          title={detail.highlightsIntro.title}
          accent={detail.highlightsIntro.accent}
          light
        />

        <motion.ul
          className={styles.grid}
          variants={grid}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {detail.highlights.map((highlight) => (
            <motion.li key={highlight.id} className={styles.item} variants={staggerItem}>
              <article className={styles.card}>
                <div className={styles.media}>
                  <SafeImage
                    src={highlight.image.src}
                    alt={highlight.image.alt}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1200px) 50vw, 340px"
                    className={styles.image}
                  />
                  <span className={styles.overlay} aria-hidden />
                </div>

                <span className={styles.number} aria-hidden>
                  {highlight.number}
                </span>

                <div className={styles.body}>
                  <h3 className={styles.title}>{highlight.title}</h3>
                  <p className={styles.description}>{highlight.description}</p>
                </div>
              </article>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
