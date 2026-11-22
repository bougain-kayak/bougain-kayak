"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import AnchorLink from "@/components/ui/AnchorLink";
import Container from "@/components/ui/Container";
import SafeImage from "@/components/ui/SafeImage";
import SectionHeading from "@/components/ui/SectionHeading";
import { experienceHref, hasExperiencePage } from "@/data/experiences";
import { experienceIndexContent, experiences } from "@/data/site-content";
import { easePremium, viewportOnce } from "@/lib/animations";
import styles from "./ExperienceList.module.css";

const { listEyebrow, listTitle, listAccent, detailCta, enquiryCta } = experienceIndexContent;

/** Each row enters from the side its photograph sits on. */
const row = (fromLeft: boolean) => ({
  hidden: { opacity: 0, x: fromLeft ? -28 : 28 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: easePremium } },
});

/**
 * Every offering as a full-width row: photograph on one side, the pitch and
 * its call to action on the other, alternating down the page.
 *
 * A grid rather than a card deck because the list is the whole point of
 * this page — eight equal-weight rows read as a menu, where a grid of
 * tiles would ask the visitor to compare thumbnails.
 */
export default function ExperienceList() {
  return (
    <section className={styles.section}>
      <Container>
        <SectionHeading eyebrow={listEyebrow} title={listTitle} accent={listAccent} />

        <ul className={styles.list}>
          {experiences.map((experience, index) => {
            const mirrored = index % 2 === 1;
            const hasPage = hasExperiencePage(experience);

            return (
              <motion.li
                key={experience.id}
                className={`${styles.row} ${mirrored ? styles.mirrored : ""}`}
                variants={row(!mirrored)}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
              >
                <div className={styles.frame}>
                  <SafeImage
                    src={experience.image.src}
                    alt={experience.image.alt}
                    fill
                    sizes="(max-width: 860px) 100vw, 46vw"
                    className={styles.image}
                    priority={index === 0}
                  />
                  <span className={styles.frameTint} aria-hidden />
                  <span className={styles.index} aria-hidden>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className={styles.body}>
                  <p className={styles.category}>{experience.category}</p>
                  <h3 className={styles.title}>{experience.title}</h3>
                  <p className={styles.description}>{experience.description}</p>
                  <AnchorLink href={experienceHref(experience)} className={styles.cta}>
                    {hasPage ? detailCta : enquiryCta}
                    <ArrowRight size={17} className={styles.ctaArrow} aria-hidden />
                  </AnchorLink>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
