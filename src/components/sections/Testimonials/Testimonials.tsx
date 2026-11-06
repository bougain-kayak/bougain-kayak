"use client";

import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  sectionIds,
  testimonials,
  testimonialsContent,
} from "@/data/site-content";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";
import styles from "./Testimonials.module.css";

const grid = staggerContainer(0.18, 0.15);

export default function Testimonials() {
  return (
    <section id={sectionIds.testimonials} className={styles.section}>
      <Container>
        <SectionHeading
          eyebrow={testimonialsContent.eyebrow}
          title={testimonialsContent.title}
          accent={testimonialsContent.accent}
        />

        <motion.ul
          className={styles.grid}
          variants={grid}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {testimonials.map((item) => (
            <motion.li key={item.id} variants={staggerItem}>
              <figure className={styles.card}>
                <div className={styles.top}>
                  <Quote className={styles.quote} size={34} aria-hidden />
                  <span className={styles.badge}>Sample review</span>
                </div>
                <div
                  className={styles.stars}
                  role="img"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      size={18}
                      aria-hidden
                      className={i < item.rating ? styles.starOn : styles.starOff}
                    />
                  ))}
                </div>
                <blockquote className={styles.text}>{item.text}</blockquote>
                <figcaption className={styles.author}>
                  <span className={styles.name}>{item.name}</span>
                  {item.location && <span className={styles.location}>{item.location}</span>}
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </motion.ul>

        <p className={styles.note}>{testimonialsContent.note}</p>
      </Container>
    </section>
  );
}

