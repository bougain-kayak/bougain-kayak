"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Clock, Info, MapPin, Phone } from "lucide-react";
import BrandGlyph from "@/components/ui/BrandGlyph";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  bookingChannels,
  bookingMessage,
  contactContent,
  contactDetails,
  experiences,
  instagramBookingHref,
  sectionIds,
  whatsappBookingHref,
} from "@/data/site-content";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { onPreselectedExperience } from "@/lib/experiencePreselect";
import BookingChannel from "./BookingChannel";
import styles from "./Contact.module.css";

interface ContactProps {
  /**
   * Offering to preselect. Used by experience pages, where the visitor has
   * already chosen before reaching this section.
   */
  preselectExperience?: string;
  /**
   * `rose` drops the section's own background and lightens the type, for
   * when the booking block sits on the logo-pink finale of the landing page.
   */
  tone?: "default" | "rose";
}

const icons = {
  phone: Phone,
  location: MapPin,
} as const;

const container = staggerContainer(0.12, 0.1);

/**
 * Booking, as it actually works here: there is no enquiry endpoint, so the
 * section's job is to hand the visitor a chat window that already has the
 * right message in it.
 *
 * Choosing an experience rewrites that message rather than filling a field,
 * which is why the chooser is a row of chips and not a `<select>` — the
 * whole block is two taps from a sent booking.
 */
export default function Contact({ preselectExperience, tone = "default" }: ContactProps) {
  const rose = tone === "rose";
  const [selected, setSelected] = useState(preselectExperience ?? "");

  useEffect(() => onPreselectedExperience(setSelected), []);

  const choices = [...experiences.map((item) => item.title), contactContent.otherOption];
  const message = bookingMessage(selected);
  const whatsappHref = whatsappBookingHref(selected);
  const instagramHref = instagramBookingHref();
  const unconfigured = !whatsappHref && !instagramHref;

  return (
    <section
      id={sectionIds.contact}
      className={`${styles.section} ${rose ? styles.rose : ""}`}
    >
      <Container>
        <div className={styles.layout}>
          <motion.div
            className={styles.info}
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <SectionHeading
              eyebrow={contactContent.eyebrow}
              title={contactContent.title}
              accent={contactContent.accent}
              description={contactContent.description}
              align="left"
              light={rose}
            />

            <motion.ol className={styles.steps} variants={container}>
              {contactContent.steps.map((step, index) => (
                <motion.li key={step.id} className={styles.step} variants={fadeUp}>
                  <span className={styles.stepNumber} aria-hidden>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.stepBody}>
                    <span className={styles.stepTitle}>{step.title}</span>
                    <span className={styles.stepText}>{step.description}</span>
                  </span>
                </motion.li>
              ))}
            </motion.ol>

            <motion.ul className={styles.details} variants={container}>
              {contactDetails.map((item) => {
                const Icon = icons[item.id as keyof typeof icons] ?? Info;
                const inner = (
                  <>
                    <span className={styles.detailIcon}>
                      <Icon size={20} aria-hidden />
                    </span>
                    <span>
                      <span className={styles.detailLabel}>{item.label}</span>
                      <span className={styles.detailValue}>{item.value}</span>
                    </span>
                  </>
                );
                return (
                  <motion.li key={item.id} className={styles.detail} variants={fadeUp}>
                    {item.href ? (
                      <a
                        href={item.href}
                        className={styles.detailLink}
                        {...(item.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {inner}
                      </a>
                    ) : (
                      inner
                    )}
                  </motion.li>
                );
              })}
            </motion.ul>
          </motion.div>

          <motion.div
            className={styles.card}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <div className={styles.cardHead}>
              <h3 className={styles.prompt}>{contactContent.prompt}</h3>
              <p className={styles.promptNote}>
                Pick one and we will write the message for you.
              </p>
            </div>

            <ul className={styles.chips}>
              {choices.map((title) => {
                const active = selected === title;
                return (
                  <li key={title}>
                    <button
                      type="button"
                      className={`${styles.chip} ${active ? styles.chipActive : ""}`}
                      aria-pressed={active}
                      onClick={() => setSelected(active ? "" : title)}
                    >
                      {title}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className={styles.preview}>
              <span className={styles.previewLabel}>Your message</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={message}
                  className={styles.previewText}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  {message}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className={styles.channels}>
              <BookingChannel
                variant="primary"
                icon={<BrandGlyph mark="whatsapp" size={21} />}
                label="Book on WhatsApp"
                hint="Opens a chat with your message ready"
                href={whatsappHref}
              />
              <BookingChannel
                variant="secondary"
                icon={<BrandGlyph mark="instagram" size={20} />}
                label="Message on Instagram"
                hint={
                  bookingChannels.instagramHandle
                    ? `@${bookingChannels.instagramHandle}`
                    : "Direct message us"
                }
                href={instagramHref}
              />
            </div>

            {unconfigured ? (
              <p className={styles.notice}>
                <Info size={16} aria-hidden />
                <span>{contactContent.pendingNotice}</span>
              </p>
            ) : (
              <p className={styles.reply}>
                <Clock size={15} aria-hidden />
                <span>{contactContent.replyNote}</span>
              </p>
            )}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
