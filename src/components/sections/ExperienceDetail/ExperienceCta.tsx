"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import type { ExperienceDetail } from "@/data/experiences";
import type { Experience } from "@/data/site-content";
import {
  easePremium,
  fadeUp,
  maskedLine,
  staggerContainer,
  useReducedMotionSafe,
  viewportOnce,
} from "@/lib/animations";
import { setPreselectedExperience } from "@/lib/experiencePreselect";
import styles from "./ExperienceCta.module.css";

const content = staggerContainer(0.14, 0.15);

interface ExperienceCtaProps {
  detail: ExperienceDetail;
  experience?: Experience;
}

/** Closing invitation, over a drawn waterline. */
export default function ExperienceCta({ detail, experience }: ExperienceCtaProps) {
  const bandRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const inView = useInView(bandRef, { once: true, amount: 0.4 });
  const { cta } = detail;

  return (
    <section className={styles.section}>
      <Container>
        <div ref={bandRef} className={styles.band}>
          <svg className={styles.waterline} viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden>
            <motion.path
              className={styles.waterlinePath}
              d="M-20,150 C 180,60 340,210 560,130 C 780,50 940,190 1220,100"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                reduce || inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }
              }
              transition={reduce ? { duration: 0 } : { duration: 2, ease: easePremium, delay: 0.2 }}
            />
            <motion.path
              className={styles.waterlinePathSoft}
              d="M-20,186 C 200,110 360,244 580,170 C 800,96 960,226 1220,142"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                reduce || inView ? { pathLength: 1, opacity: 0.45 } : { pathLength: 0, opacity: 0 }
              }
              transition={reduce ? { duration: 0 } : { duration: 2.2, ease: easePremium, delay: 0.4 }}
            />
          </svg>

          <motion.div
            className={styles.content}
            variants={content}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <h2 className={styles.heading}>
              <span className={styles.lineMask}>
                <motion.span className={styles.line} variants={maskedLine}>
                  {cta.title}
                </motion.span>
              </span>
              <span className={styles.lineMask}>
                <motion.span className={styles.line} variants={maskedLine}>
                  <em>{cta.accent}</em>
                </motion.span>
              </span>
            </h2>

            <motion.p className={styles.description} variants={fadeUp}>
              {cta.description}
            </motion.p>

            <motion.div className={styles.actions} variants={fadeUp}>
              <div
                className={styles.ctaWrap}
                onClick={() => experience && setPreselectedExperience(experience.title)}
              >
                <Button href={cta.primaryCta.href} variant="light">
                  {cta.primaryCta.label}
                </Button>
              </div>
              <Button href={cta.secondaryCta.href} variant="outlineLight" arrow={false}>
                {cta.secondaryCta.label}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
