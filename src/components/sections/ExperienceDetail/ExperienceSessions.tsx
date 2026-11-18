"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Route, Sunrise, Sunset, type LucideIcon } from "lucide-react";
import Container from "@/components/ui/Container";
import SafeImage from "@/components/ui/SafeImage";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ExperienceDetail } from "@/data/experiences";
import { easePremium, useReducedMotionSafe, viewportOnce } from "@/lib/animations";
import styles from "./ExperienceSessions.module.css";

/** Tab icons, keyed by session id. Anything unmatched falls back to a route mark. */
const SESSION_ICONS: Record<string, LucideIcon> = { sunrise: Sunrise, sunset: Sunset };

/**
 * The ways an offering can be taken, side by side. Switching tabs crossfades
 * the plate, re-draws the timeline rail and re-staggers the moments, so the
 * change reads as a change of mood rather than a content swap.
 *
 * Offerings with a single shape render the same panel without a tab bar, and
 * offerings with no `sessions` at all render nothing.
 */
export default function ExperienceSessions({ detail }: { detail: ExperienceDetail }) {
  const reduce = useReducedMotionSafe();
  const groupId = useId();
  const sessions = detail.sessions ?? [];
  const [activeId, setActiveId] = useState(sessions[0]?.id);

  if (sessions.length === 0 || !detail.sessionsIntro) return null;

  const active = sessions.find((session) => session.id === activeId) ?? sessions[0];
  const showTabs = sessions.length > 1;

  return (
    <section className={styles.section} data-session={active.id}>
      <span className={styles.wash} aria-hidden />

      <Container>
        <SectionHeading
          eyebrow={detail.sessionsIntro.eyebrow}
          title={detail.sessionsIntro.title}
          accent={detail.sessionsIntro.accent}
        />

        {showTabs && (
        <motion.div
          className={styles.tabs}
          role="tablist"
          aria-label="Ways to take this experience"
          initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={reduce ? { duration: 0 } : { duration: 0.7, ease: easePremium }}
        >
          {sessions.map((session) => {
            const Icon = SESSION_ICONS[session.id] ?? Route;
            const isActive = session.id === active.id;
            return (
              <button
                key={session.id}
                type="button"
                role="tab"
                id={`${groupId}-tab-${session.id}`}
                aria-selected={isActive}
                aria-controls={`${groupId}-panel`}
                className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
                onClick={() => setActiveId(session.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId={`${groupId}-tab-pill`}
                    className={styles.tabPill}
                    transition={
                      reduce ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 32 }
                    }
                    aria-hidden
                  />
                )}
                <Icon size={17} className={styles.tabIcon} aria-hidden />
                <span className={styles.tabLabel}>{session.label}</span>
                <span className={styles.tabTime}>{session.time}</span>
              </button>
            );
          })}
        </motion.div>
        )}

        <div
          className={styles.panel}
          id={`${groupId}-panel`}
          role={showTabs ? "tabpanel" : undefined}
          aria-labelledby={showTabs ? `${groupId}-tab-${active.id}` : undefined}
        >
          <motion.div
            className={styles.frame}
            initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={reduce ? { duration: 0 } : { duration: 1.1, ease: easePremium }}
          >
            <AnimatePresence>
              <motion.div
                key={active.id}
                className={styles.frameLayer}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={reduce ? { duration: 0 } : { duration: 0.9, ease: easePremium }}
              >
                <SafeImage
                  src={active.image.src}
                  alt={active.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  className={styles.image}
                />
              </motion.div>
            </AnimatePresence>

            <span className={styles.frameTint} aria-hidden />

            <div className={styles.frameBadge}>
              <span className={styles.frameBadgeLabel}>{active.label}</span>
              <span className={styles.frameBadgeTime}>{active.time}</span>
            </div>
          </motion.div>

          <div className={styles.copy}>
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 1 } : { opacity: 0, y: -14 }}
                transition={reduce ? { duration: 0 } : { duration: 0.5, ease: easePremium }}
              >
                <h3 className={styles.copyHeading}>{active.heading}</h3>
                <p className={styles.copyText}>{active.description}</p>

                <ol className={styles.timeline}>
                  <motion.span
                    className={styles.timelineRail}
                    initial={reduce ? { scaleY: 1 } : { scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={
                      reduce ? { duration: 0 } : { duration: 1.1, ease: easePremium, delay: 0.15 }
                    }
                    aria-hidden
                  />
                  {active.moments.map((moment, index) => (
                    <motion.li
                      key={moment.id}
                      className={styles.moment}
                      initial={reduce ? { opacity: 1, x: 0 } : { opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { duration: 0.6, ease: easePremium, delay: 0.2 + index * 0.12 }
                      }
                    >
                      <span className={styles.momentDot} aria-hidden />
                      <span className={styles.momentMarker}>{moment.marker}</span>
                      <span className={styles.momentBody}>
                        <span className={styles.momentTitle}>{moment.title}</span>
                        <span className={styles.momentText}>{moment.description}</span>
                      </span>
                    </motion.li>
                  ))}
                </ol>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
