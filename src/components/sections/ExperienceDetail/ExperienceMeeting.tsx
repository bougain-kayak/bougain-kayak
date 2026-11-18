"use client";

import { motion } from "motion/react";
import { CalendarCheck2, CarFront, MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ExperienceDetail } from "@/data/experiences";
import {
  easePremium,
  fadeUp,
  staggerContainer,
  useReducedMotionSafe,
  viewportOnce,
} from "@/lib/animations";
import styles from "./ExperienceMeeting.module.css";

const infoList = staggerContainer(0.07, 0.2);

/** Three expanding rings behind the pin – the only looping motion on the page. */
const RIPPLES = [0, 1, 2];

/** Where the paddle starts, how pick-up works, and the small print. */
export default function ExperienceMeeting({ detail }: { detail: ExperienceDetail }) {
  const reduce = useReducedMotionSafe();
  const { meeting } = detail;

  return (
    <section className={styles.section}>
      <Container>
        <SectionHeading eyebrow={meeting.eyebrow} title={meeting.title} accent={meeting.accent} />

        <div className={styles.layout}>
          <motion.div
            className={styles.location}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.9, ease: easePremium }}
          >
            <div className={styles.pinStage} aria-hidden>
              {!reduce &&
                RIPPLES.map((ripple) => (
                  <motion.span
                    key={ripple}
                    className={styles.ripple}
                    initial={{ scale: 0.4, opacity: 0.55 }}
                    animate={{ scale: 1.9, opacity: 0 }}
                    transition={{
                      duration: 3.4,
                      ease: "easeOut",
                      repeat: Infinity,
                      delay: ripple * 1.1,
                    }}
                  />
                ))}
              <span className={styles.pin}>
                <MapPin size={22} aria-hidden />
              </span>
            </div>

            <p className={styles.locationLabel}>{meeting.addressLabel}</p>
            <p className={styles.address}>{meeting.address}</p>

            <div className={styles.pickup}>
              <CarFront size={18} className={styles.pickupIcon} aria-hidden />
              <div>
                <p className={styles.pickupLabel}>{meeting.pickupLabel}</p>
                <p className={styles.pickupText}>{meeting.pickup}</p>
              </div>
            </div>
          </motion.div>

          <div className={styles.aside}>
            <motion.div
              className={styles.infoCard}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.9, ease: easePremium, delay: 0.12 }}
            >
              <p className={styles.infoLabel}>{meeting.infoLabel}</p>
              <motion.ul
                className={styles.infoList}
                variants={infoList}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
              >
                {meeting.info.map((item) => (
                  <motion.li key={item} className={styles.infoItem} variants={fadeUp}>
                    <span className={styles.infoDot} aria-hidden />
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            <motion.div
              className={styles.cancellation}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.9, ease: easePremium, delay: 0.24 }}
            >
              <CalendarCheck2 size={20} className={styles.cancellationIcon} aria-hidden />
              <div>
                <p className={styles.cancellationLabel}>{meeting.cancellationLabel}</p>
                <ul className={styles.cancellationList}>
                  {meeting.cancellation.map((clause) => (
                    <li key={clause} className={styles.cancellationText}>
                      {clause}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
