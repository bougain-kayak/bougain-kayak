"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SafeImage from "@/components/ui/SafeImage";
import { sectionIds, storyContent } from "@/data/site-content";
import {
  fadeUp,
  staggerContainer,
  useReducedMotionSafe,
  viewportOnce,
} from "@/lib/animations";
import styles from "./OurStory.module.css";

const introText = staggerContainer(0.15, 0.1);
const bodyText = staggerContainer(0.12);

export default function OurStory() {
  const introRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({
    target: introRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const { intro } = storyContent;

  return (
    <section id={sectionIds.story} className={styles.section}>
      <div ref={introRef} className={styles.intro}>
        <motion.div className={styles.introMedia} style={reduce ? undefined : { y }}>
          <SafeImage
            src={intro.image.src}
            alt={intro.image.alt}
            fill
            sizes="100vw"
            className={styles.introImage}
          />
        </motion.div>
        <div className={styles.introOverlay} aria-hidden />
        <Container>
          <motion.div
            className={styles.introContent}
            variants={introText}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.h2 className={styles.introTitle} variants={fadeUp}>
              {intro.title} <em>{intro.accent}</em>
            </motion.h2>
            <motion.p className={styles.introDescription} variants={fadeUp}>
              {intro.description}
            </motion.p>
          </motion.div>
        </Container>
      </div>

      <Container>
        <div className={styles.split}>
          <Reveal variant="imageReveal" className={styles.imageCol}>
            <div className={styles.imageFrame}>
              <SafeImage
                src={storyContent.image.src}
                alt={storyContent.image.alt}
                fill
                sizes="(max-width: 900px) 100vw, 600px"
                className={styles.image}
              />
            </div>
            <span className={styles.imageAccent} aria-hidden />
          </Reveal>

          <motion.div
            className={styles.text}
            variants={bodyText}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.p className={styles.eyebrow} variants={fadeUp}>
              {storyContent.eyebrow}
            </motion.p>
            <motion.h3 className={styles.title} variants={fadeUp}>
              {storyContent.title} <em>{storyContent.accent}</em>
            </motion.h3>
            <motion.p className={styles.paragraph} variants={fadeUp}>
              {storyContent.paragraph}
            </motion.p>
            <motion.p className={styles.support} variants={fadeUp}>
              {storyContent.support}
            </motion.p>
            <motion.div variants={fadeUp}>
              <Button href={storyContent.cta.href}>{storyContent.cta.label}</Button>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

