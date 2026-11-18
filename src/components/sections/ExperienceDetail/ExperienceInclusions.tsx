"use client";

import { motion } from "motion/react";
import { Check, X } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { experienceIncludedId, type ExperienceDetail } from "@/data/experiences";
import { easePremium, fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import styles from "./ExperienceInclusions.module.css";

const list = staggerContainer(0.07, 0.15);

/** The two columns a traveller scans before enquiring: what they get, what they don't. */
export default function ExperienceInclusions({ detail }: { detail: ExperienceDetail }) {
  const { inclusions } = detail;

  return (
    <section id={experienceIncludedId} className={styles.section}>
      <Container>
        <SectionHeading
          eyebrow={inclusions.eyebrow}
          title={inclusions.title}
          accent={inclusions.accent}
        />

        <div className={styles.columns}>
          <motion.div
            className={`${styles.panel} ${styles.included}`}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.9, ease: easePremium }}
          >
            <p className={styles.panelLabel}>{inclusions.includedLabel}</p>
            <motion.ul
              className={styles.list}
              variants={list}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {inclusions.included.map((item) => (
                <motion.li key={item} className={styles.row} variants={fadeUp}>
                  <span className={`${styles.marker} ${styles.markerYes}`} aria-hidden>
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            className={`${styles.panel} ${styles.excluded}`}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.9, ease: easePremium, delay: 0.12 }}
          >
            <p className={`${styles.panelLabel} ${styles.panelLabelLight}`}>
              {inclusions.excludedLabel}
            </p>
            <motion.ul
              className={styles.list}
              variants={list}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {inclusions.excluded.map((item) => (
                <motion.li key={item} className={`${styles.row} ${styles.rowLight}`} variants={fadeUp}>
                  <span className={`${styles.marker} ${styles.markerNo}`} aria-hidden>
                    <X size={14} strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
