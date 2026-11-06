"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform, type MotionValue } from "motion/react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SafeImage from "@/components/ui/SafeImage";
import {
  houseboatExperiences,
  luxuryContent,
  sectionIds,
  type HouseboatExperience,
} from "@/data/site-content";
import {
  easePremium,
  fadeUp,
  maskedLine,
  staggerContainer,
  useReducedMotionSafe,
  viewportOnce,
} from "@/lib/animations";
import { setPreselectedExperience } from "@/lib/experiencePreselect";
import styles from "./Luxury.module.css";

const introText = staggerContainer(0.16, 0.1);

/** Vertical scroll-parallax amplitude, in percent. Kept small per the brief's "restrained movement". */
const PARALLAX_RANGE = 6;

/** Disables parallax under reduced motion or on small screens, where it mostly just causes jitter. */
function useParallaxEnabled(reduce: boolean) {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 680px)");
    const update = () => setEnabled(!reduce && !query.matches);
    update();
    if (reduce) return;
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [reduce]);

  return enabled;
}

interface ExperiencePanelProps {
  experience: HouseboatExperience;
  reduce: boolean;
  inView: boolean;
  revealFrom: "left" | "right";
  parallaxY: MotionValue<string>;
  delay: number;
}

function ExperiencePanel({
  experience,
  reduce,
  inView,
  revealFrom,
  parallaxY,
  delay,
}: ExperiencePanelProps) {
  const fromLeft = revealFrom === "left";
  const restState = {
    clipPath: fromLeft ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)",
    x: fromLeft ? "-4%" : "4%",
    scale: 1.06,
  };
  const activeState = { clipPath: "inset(0% 0% 0% 0%)", x: "0%", scale: 1 };
  const showActive = reduce || inView;

  return (
    <article className={`${styles.panel} ${fromLeft ? "" : styles.panelRight}`}>
      <div className={`${styles.frame} ${fromLeft ? styles.frameDay : styles.frameOvernight}`}>
        <motion.div className={styles.parallaxLayer} style={reduce ? undefined : { y: parallaxY }}>
          <motion.div
            className={styles.revealLayer}
            initial={reduce ? activeState : restState}
            animate={showActive ? activeState : restState}
            transition={{ duration: reduce ? 0 : 1.3, ease: easePremium, delay: reduce ? 0 : delay }}
          >
            <SafeImage
              src={experience.image.src}
              alt={experience.image.alt}
              fill
              sizes="(max-width: 680px) 100vw, (max-width: 1024px) 50vw, 640px"
              className={`${styles.image} ${fromLeft ? styles.imageDay : styles.imageOvernight}`}
            />
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className={styles.body}
        initial={{ opacity: 0, x: fromLeft ? -28 : 28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={viewportOnce}
        transition={{ duration: reduce ? 0 : 0.8, ease: easePremium, delay: reduce ? 0 : 0.15 }}
      >
        <p className={styles.label}>
          {experience.number} — {experience.label}
        </p>
        <h3 className={styles.panelHeading}>{experience.heading}</h3>
        <p className={styles.panelDescription}>{experience.description}</p>
        <motion.div
          className={styles.ctaWrap}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: reduce ? 0 : 0.6, ease: easePremium, delay: reduce ? 0 : 0.3 }}
          onClick={() => setPreselectedExperience(experience.experienceTitle)}
        >
          <Button href={experience.href} variant="outline">
            {experience.ctaLabel}
          </Button>
        </motion.div>
      </motion.div>
    </article>
  );
}

export default function Luxury() {
  const reduce = useReducedMotionSafe();
  const parallaxEnabled = useParallaxEnabled(reduce);
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.25 });

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });
  const dayY = useTransform(
    scrollYProgress,
    [0, 1],
    parallaxEnabled ? [`-${PARALLAX_RANGE}%`, `${PARALLAX_RANGE}%`] : ["0%", "0%"],
  );
  const overnightY = useTransform(
    scrollYProgress,
    [0, 1],
    parallaxEnabled ? [`${PARALLAX_RANGE + 2}%`, `-${PARALLAX_RANGE + 2}%`] : ["0%", "0%"],
  );

  const [day, overnight] = houseboatExperiences;
  const showRiverline = reduce || inView;

  return (
    <section id={sectionIds.luxury} className={styles.section}>
      <Container>
        <motion.div
          className={styles.intro}
          variants={introText}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.p className={styles.eyebrow} variants={fadeUp}>
            {luxuryContent.eyebrow}
          </motion.p>
          <h2 className={styles.introHeading}>
            <span className={styles.lineMask}>
              <motion.span className={styles.line} variants={maskedLine}>
                {luxuryContent.title} <em>{luxuryContent.accent}</em>
              </motion.span>
            </span>
          </h2>
          <motion.p className={styles.supporting} variants={fadeUp}>
            {luxuryContent.supportingHeading}
          </motion.p>
          <motion.p className={styles.description} variants={fadeUp}>
            {luxuryContent.description}
          </motion.p>
        </motion.div>

        <div ref={stageRef} className={styles.diptych}>
          <svg
            className={styles.riverline}
            viewBox="0 0 1200 260"
            preserveAspectRatio="none"
            aria-hidden
          >
            <motion.path
              className={styles.riverlinePath}
              d="M40,180 C 260,40 420,240 620,130 C 820,20 980,210 1160,90"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={showRiverline ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: reduce ? 0 : 1.8, ease: easePremium, delay: reduce ? 0 : 0.2 }}
            />
          </svg>

          <ExperiencePanel
            experience={day}
            reduce={reduce}
            inView={inView}
            revealFrom="left"
            parallaxY={dayY}
            delay={0}
          />
          <ExperiencePanel
            experience={overnight}
            reduce={reduce}
            inView={inView}
            revealFrom="right"
            parallaxY={overnightY}
            delay={0.15}
          />
        </div>
      </Container>
    </section>
  );
}
