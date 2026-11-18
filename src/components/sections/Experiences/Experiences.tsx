"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import AnchorLink from "@/components/ui/AnchorLink";
import Container from "@/components/ui/Container";
import SafeImage from "@/components/ui/SafeImage";
import SectionHeading from "@/components/ui/SectionHeading";
import { experienceHref, hasExperiencePage } from "@/data/experiences";
import {
  experienceCategories,
  experiences,
  experiencesContent,
  sectionIds,
} from "@/data/site-content";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";
import styles from "./Experiences.module.css";

const grid = staggerContainer(0.1, 0.15);
const legend = staggerContainer(0.08);

export default function Experiences() {
  return (
    <section id={sectionIds.experiences} className={styles.section}>
      <Container>
        <SectionHeading
          eyebrow={experiencesContent.eyebrow}
          title={experiencesContent.title}
          accent={experiencesContent.accent}
        />

        <motion.ul
          className={styles.legend}
          variants={legend}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {experienceCategories.map((category) => (
            <motion.li key={category.id} className={styles.legendItem} variants={fadeUp}>
              {category.label}
            </motion.li>
          ))}
        </motion.ul>

        <motion.ul
          className={styles.grid}
          variants={grid}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {experiences.map((experience, index) => (
            <motion.li
              key={experience.id}
              className={index === 0 ? `${styles.item} ${styles.feature}` : styles.item}
              variants={staggerItem}
            >
              <article className={styles.card}>
                <div className={styles.imageWrap}>
                  <SafeImage
                    src={experience.image.src}
                    alt={experience.image.alt}
                    fill
                    sizes={
                      index === 0
                        ? "(max-width: 700px) 100vw, (max-width: 1100px) 100vw, 820px"
                        : "(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 400px"
                    }
                    className={styles.image}
                    priority={index === 0}
                  />
                  <span className={styles.overlay} aria-hidden />
                </div>

                <span className={styles.category}>{experience.category}</span>

                <div className={styles.body}>
                  <h3 className={styles.title}>{experience.title}</h3>
                  <p className={styles.description}>{experience.description}</p>
                  <AnchorLink href={experienceHref(experience)} className={styles.link}>
                    {hasExperiencePage(experience) ? "Explore" : "Enquire"}
                    <ArrowUpRight size={18} aria-hidden />
                  </AnchorLink>
                </div>
              </article>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
