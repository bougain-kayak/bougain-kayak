"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Container from "@/components/ui/Container";
import SafeImage from "@/components/ui/SafeImage";
import type { ExperienceDetail } from "@/data/experiences";
import {
  easePremium,
  fadeUp,
  maskedLine,
  staggerContainer,
  useReducedMotionSafe,
  viewportOnce,
} from "@/lib/animations";
import styles from "./ExperienceOverview.module.css";

const textContainer = staggerContainer(0.14, 0.1);

/**
 * Editorial opening: a tall sticky plate on the left under slow parallax,
 * the written overview on the right. The two images drift in opposite
 * directions so the column reads as one moving composition.
 */
export default function ExperienceOverview({ detail }: { detail: ExperienceDetail }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const { overview } = detail;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const plateY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);
  const insetY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["10%", "-10%"]);

  return (
    <section className={styles.section}>
      <Container>
        <div ref={sectionRef} className={styles.layout}>
          <div className={styles.media}>
            <div className={styles.mediaSticky}>
              <motion.div
                className={styles.frame}
                initial={reduce ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.06 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={viewportOnce}
                transition={reduce ? { duration: 0 } : { duration: 1.25, ease: easePremium }}
              >
                <motion.div className={styles.frameInner} style={{ y: plateY }}>
                  <SafeImage
                    src={overview.image.src}
                    alt={overview.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 46vw"
                    className={styles.image}
                  />
                </motion.div>
              </motion.div>

              <motion.div
                className={styles.inset}
                initial={reduce ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={viewportOnce}
                transition={
                  reduce ? { duration: 0 } : { duration: 1.1, ease: easePremium, delay: 0.45 }
                }
              >
                <motion.div className={styles.insetInner} style={{ y: insetY }}>
                  <SafeImage
                    src={overview.insetImage.src}
                    alt={overview.insetImage.alt}
                    fill
                    sizes="(max-width: 1024px) 45vw, 20vw"
                    className={styles.image}
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>

          <motion.div
            className={styles.text}
            variants={textContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.p className={styles.eyebrow} variants={fadeUp}>
              {overview.eyebrow}
            </motion.p>

            <h2 className={styles.heading}>
              <span className={styles.lineMask}>
                <motion.span className={styles.line} variants={maskedLine}>
                  {overview.title}
                </motion.span>
              </span>
              <span className={styles.lineMask}>
                <motion.span className={styles.line} variants={maskedLine}>
                  <em>{overview.accent}</em>
                </motion.span>
              </span>
            </h2>

            <motion.p className={styles.lead} variants={fadeUp}>
              {overview.lead}
            </motion.p>

            <motion.blockquote className={styles.quote} variants={fadeUp}>
              <motion.span
                className={styles.quoteRule}
                initial={reduce ? { scaleY: 1 } : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={viewportOnce}
                transition={
                  reduce ? { duration: 0 } : { duration: 1, ease: easePremium, delay: 0.3 }
                }
                aria-hidden
              />
              <p>{overview.pullQuote}</p>
            </motion.blockquote>

            {overview.paragraphs.map((paragraph) => (
              <motion.p key={paragraph.slice(0, 32)} className={styles.paragraph} variants={fadeUp}>
                {paragraph}
              </motion.p>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
