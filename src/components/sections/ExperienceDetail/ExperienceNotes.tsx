"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ExperienceDetail } from "@/data/experiences";
import { easePremium, useReducedMotionSafe, viewportOnce } from "@/lib/animations";
import styles from "./ExperienceNotes.module.css";

/**
 * Accordion of practical questions. One row open at a time, so the section
 * never grows tall enough to lose the reader's place.
 */
export default function ExperienceNotes({ detail }: { detail: ExperienceDetail }) {
  const reduce = useReducedMotionSafe();
  const groupId = useId();
  const [openId, setOpenId] = useState<string | null>(detail.notes[0]?.id ?? null);

  return (
    <section className={styles.section}>
      <Container>
        <SectionHeading
          eyebrow={detail.notesIntro.eyebrow}
          title={detail.notesIntro.title}
          accent={detail.notesIntro.accent}
        />

        <ul className={styles.list}>
          {detail.notes.map((note, index) => {
            const isOpen = note.id === openId;
            return (
              <motion.li
                key={note.id}
                className={`${styles.row} ${isOpen ? styles.rowOpen : ""}`}
                initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { duration: 0.65, ease: easePremium, delay: index * 0.06 }
                }
              >
                <h3 className={styles.questionHeading}>
                  <button
                    type="button"
                    className={styles.question}
                    aria-expanded={isOpen}
                    aria-controls={`${groupId}-answer-${note.id}`}
                    id={`${groupId}-question-${note.id}`}
                    onClick={() => setOpenId(isOpen ? null : note.id)}
                  >
                    <span>{note.question}</span>
                    <motion.span
                      className={styles.toggle}
                      animate={{ rotate: isOpen ? 135 : 0 }}
                      transition={reduce ? { duration: 0 } : { duration: 0.45, ease: easePremium }}
                      aria-hidden
                    >
                      <Plus size={18} strokeWidth={2.2} />
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      id={`${groupId}-answer-${note.id}`}
                      role="region"
                      aria-labelledby={`${groupId}-question-${note.id}`}
                      className={styles.answerWrap}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : {
                              height: { duration: 0.5, ease: easePremium },
                              opacity: { duration: 0.35, ease: "easeOut" },
                            }
                      }
                    >
                      <p className={styles.answer}>{note.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
