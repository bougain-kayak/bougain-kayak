"use client";

import { motion } from "motion/react";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import styles from "./SectionHeading.module.css";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  /** Rendered in burgundy italic serif after the title. */
  accent?: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
  as?: "h1" | "h2";
}

const container = staggerContainer(0.12);

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "center",
  light = false,
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <motion.div
      className={`${styles.wrapper} ${align === "left" ? styles.left : ""} ${light ? styles.light : ""}`}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {eyebrow && (
        <motion.p className={styles.eyebrow} variants={fadeUp}>
          {eyebrow}
        </motion.p>
      )}
      <motion.div variants={fadeUp}>
        <Tag className={styles.title}>
          {title} {accent && <em>{accent}</em>}
        </Tag>
      </motion.div>
      {description && (
        <motion.p className={styles.description} variants={fadeUp}>
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}

