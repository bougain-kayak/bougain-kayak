"use client";

import { ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import AnchorLink from "@/components/ui/AnchorLink";
import Container from "@/components/ui/Container";
import SafeImage from "@/components/ui/SafeImage";
import { experienceIndexContent } from "@/data/site-content";
import { easePremium, useReducedMotionSafe } from "@/lib/animations";
import styles from "./ExperienceIndexHero.module.css";

const { eyebrow, title, accent, lead, image } = experienceIndexContent;

/**
 * Opening plate for the experiences index.
 *
 * Deliberately shorter than a detail page's full-height hero: this is a
 * directory, so the first card should already be in reach when the page
 * settles rather than a screen below it.
 *
 * Carries `data-hero` so the Header keeps its dark glass surface while the
 * plate is behind it, the same handshake the detail pages use.
 */
export default function ExperienceIndexHero() {
  const reduce = useReducedMotionSafe();

  const enter = (delay: number) => ({
    initial: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: reduce ? { duration: 0 } : { duration: 0.8, ease: easePremium, delay },
  });

  return (
    <section className={styles.hero} data-hero>
      <motion.div
        className={styles.plate}
        initial={reduce ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={
          reduce
            ? { duration: 0 }
            : {
                opacity: { duration: 1.1, ease: "easeOut" },
                scale: { duration: 2.4, ease: easePremium },
              }
        }
        aria-hidden
      >
        <SafeImage
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          className={styles.plateImage}
          priority
        />
      </motion.div>

      <span className={styles.scrim} aria-hidden />

      <Container className={styles.inner}>
        <motion.nav className={styles.breadcrumb} aria-label="Breadcrumb" {...enter(0.1)}>
          <AnchorLink href="/" className={styles.crumb}>
            Home
          </AnchorLink>
          <ChevronRight size={13} className={styles.crumbIcon} aria-hidden />
          <span className={styles.crumbCurrent} aria-current="page">
            Experiences
          </span>
        </motion.nav>

        <motion.p className={styles.eyebrow} {...enter(0.2)}>
          {eyebrow}
        </motion.p>

        <h1 className={styles.title}>
          <span className={styles.lineMask}>
            <motion.span
              className={styles.line}
              initial={reduce ? { y: "0%" } : { y: "110%" }}
              animate={{ y: "0%" }}
              transition={reduce ? { duration: 0 } : { duration: 1, ease: easePremium, delay: 0.3 }}
            >
              {title}
            </motion.span>
          </span>
          <span className={styles.lineMask}>
            <motion.span
              className={styles.line}
              initial={reduce ? { y: "0%" } : { y: "110%" }}
              animate={{ y: "0%" }}
              transition={reduce ? { duration: 0 } : { duration: 1, ease: easePremium, delay: 0.42 }}
            >
              <em>{accent}</em>
            </motion.span>
          </span>
        </h1>

        <motion.p className={styles.lead} {...enter(0.55)}>
          {lead}
        </motion.p>
      </Container>
    </section>
  );
}
