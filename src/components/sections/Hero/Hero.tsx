"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Button from "@/components/ui/Button";
import SafeImage from "@/components/ui/SafeImage";
import { heroContent, sectionIds } from "@/data/site-content";
import {
  easePremium,
  fadeUp,
  maskedLine,
  staggerContainer,
  useReducedMotionSafe,
} from "@/lib/animations";
import { handleAnchorClick } from "@/lib/scroll";
import styles from "./Hero.module.css";

const textContainer = staggerContainer(0.14, 0.25);
const lines = [...heroContent.headingLines, heroContent.headingAccent];

export default function Hero() {
  const [showVideo, setShowVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotionSafe();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], reduce ? [1, 1] : [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "12%"]);
  const bgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "18%"]);

  // Only load the background video on larger screens without reduced-motion.
  useEffect(() => {
    const query = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
    );
    const update = () => setShowVideo(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <section id={sectionIds.home} ref={heroRef} className={styles.hero}>
      <motion.div
        className={styles.media}
        initial={{ scale: 1.14 }}
        animate={{ scale: 1 }}
        transition={{ duration: 7, ease: easePremium }}
        style={{ y: bgY }}
      >
        <SafeImage
          src={heroContent.image.src}
          alt={heroContent.image.alt}
          fill
          priority
          sizes="100vw"
          className={styles.image}
        />
        {showVideo && (
          <video
            className={`${styles.video} ${videoReady ? styles.videoReady : ""}`}
            src={heroContent.video}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
            onCanPlay={() => setVideoReady(true)}
          />
        )}
      </motion.div>
      <div className={styles.overlay} aria-hidden />

      <motion.div
        className={styles.content}
        variants={textContainer}
        initial="hidden"
        animate="visible"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <motion.p className={styles.eyebrow} variants={fadeUp}>
          {heroContent.eyebrow}
        </motion.p>

        <h1 className={styles.title}>
          {lines.map((line, index) => {
            const isAccent = index === lines.length - 1;
            return (
              <span key={line} className={styles.lineMask}>
                <motion.span className={styles.line} variants={maskedLine}>
                  {isAccent ? <em>{line}</em> : line}
                </motion.span>
              </span>
            );
          })}
        </h1>

        <motion.p className={styles.description} variants={fadeUp}>
          {heroContent.description}
        </motion.p>

        <motion.div className={styles.actions} variants={textContainer}>
          <motion.div variants={fadeUp}>
            <Button href={heroContent.primaryCta.href} variant="primary">
              {heroContent.primaryCta.label}
            </Button>
          </motion.div>
          <motion.div variants={fadeUp}>
            <Button href={heroContent.secondaryCta.href} variant="outlineLight">
              {heroContent.secondaryCta.label}
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.a
        href={`#${sectionIds.experiences}`}
        className={styles.scroll}
        aria-label="Scroll to experiences"
        onClick={(event) => handleAnchorClick(event, `#${sectionIds.experiences}`)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
      >
        <span className={styles.scrollText}>Scroll</span>
        <span className={styles.scrollTrack}>
          <span className={styles.scrollDot} />
        </span>
      </motion.a>
    </section>
  );
}
