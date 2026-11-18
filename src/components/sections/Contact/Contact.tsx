"use client";

import { useEffect, useState, type ChangeEvent, type FocusEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Clock, Info, Mail, MapPin, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  contactContent,
  contactDetails,
  experiences,
  sectionIds,
} from "@/data/site-content";
import {
  fadeUp,
  staggerContainer,
  viewportOnce,
} from "@/lib/animations";
import { onPreselectedExperience } from "@/lib/experiencePreselect";
import styles from "./Contact.module.css";

export interface EnquiryValues {
  name: string;
  email: string;
  phone: string;
  experience: string;
  date: string;
  guests: string;
  message: string;
}

type FieldName = keyof EnquiryValues;
type Errors = Partial<Record<FieldName, string>>;

interface ContactProps {
  /**
   * Hook for a future integration (API route, email service, WhatsApp, ...).
   * When omitted the form only validates and shows a demo confirmation.
   */
  onSubmitEnquiry?: (values: EnquiryValues) => Promise<void>;
  /**
   * Offering to preselect in the Experience field. Used by experience pages,
   * where the visitor has already chosen before reaching the form.
   */
  preselectExperience?: string;
  /**
   * `rose` drops the section's own background and lightens the type, for
   * when the form sits on the logo-pink finale of the landing page.
   */
  tone?: "default" | "rose";
}

const initialValues: EnquiryValues = {
  name: "",
  email: "",
  phone: "",
  experience: "",
  date: "",
  guests: "2",
  message: "",
};

const icons = {
  phone: Phone,
  email: Mail,
  location: MapPin,
  hours: Clock,
} as const;

const container = staggerContainer(0.12, 0.1);

function todayISO() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

function validate(values: EnquiryValues): Errors {
  const errors: Errors = {};

  if (values.name.trim().length < 2) errors.name = "Please enter your full name.";

  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";

  const digits = values.phone.replace(/\D/g, "");
  if (!values.phone.trim()) errors.phone = "Please enter your phone number.";
  else if (!/^[+\d\s()-]+$/.test(values.phone) || digits.length < 7 || digits.length > 15)
    errors.phone = "Please enter a valid phone number.";

  if (!values.experience) errors.experience = "Please choose an experience.";

  if (!values.date) errors.date = "Please choose a travel date.";
  else if (values.date < todayISO()) errors.date = "Travel date cannot be in the past.";

  const guests = Number(values.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > contactContent.maxGuests)
    errors.guests = `Guests must be between 1 and ${contactContent.maxGuests}.`;

  if (values.message.length > 500) errors.message = "Message must be 500 characters or fewer.";

  return errors;
}

export default function Contact({
  onSubmitEnquiry,
  preselectExperience,
  tone = "default",
}: ContactProps) {
  const rose = tone === "rose";
  // Also the state the form returns to after a successful send.
  const baseValues: EnquiryValues = preselectExperience
    ? { ...initialValues, experience: preselectExperience }
    : initialValues;
  const [values, setValues] = useState<EnquiryValues>(baseValues);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");

  useEffect(
    () =>
      onPreselectedExperience((title) => {
        setValues((current) => ({ ...current, experience: title }));
      }),
    [],
  );

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const name = event.target.name as FieldName;
    const next = { ...values, [name]: event.target.value };
    setValues(next);
    if (status === "done") setStatus("idle");
    if (touched[name]) setErrors(validate(next));
  };

  const handleBlur = (
    event: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const name = event.target.name as FieldName;
    setTouched((current) => ({ ...current, [name]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({
      name: true, email: true, phone: true, experience: true,
      date: true, guests: true, message: true,
    });

    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      event.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    if (!onSubmitEnquiry) {
      // Demo mode: nothing is sent anywhere.
      setStatus("done");
      return;
    }

    try {
      setStatus("submitting");
      await onSubmitEnquiry(values);
      setValues(baseValues);
      setTouched({});
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  const fieldProps = (name: FieldName) => ({
    id: `enquiry-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    "aria-invalid": touched[name] && errors[name] ? true : undefined,
    "aria-describedby": touched[name] && errors[name] ? `enquiry-${name}-error` : undefined,
    className: styles.control,
  });

  const error = (name: FieldName) =>
    touched[name] && errors[name] ? (
      <span id={`enquiry-${name}-error`} className={styles.error} role="alert">
        {errors[name]}
      </span>
    ) : null;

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
            <motion.ul className={styles.details} variants={container}>
              {contactDetails.map((item) => {
                const Icon = icons[item.id as keyof typeof icons] ?? Info;
                return (
                  <motion.li key={item.id} className={styles.detail} variants={fadeUp}>
                    <span className={styles.detailIcon}>
                      <Icon size={20} aria-hidden />
                    </span>
                    <span>
                      <span className={styles.detailLabel}>{item.label}</span>
                      <span className={styles.detailValue}>{item.value}</span>
                    </span>
                  </motion.li>
                );
              })}
            </motion.ul>
          </motion.div>

          <motion.form
            className={styles.form}
            onSubmit={handleSubmit}
            noValidate
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <p className={styles.demo}>
              <Info size={16} aria-hidden />
              <span>{contactContent.demoNotice}</span>
            </p>

            <div className={styles.grid}>
              <div className={styles.field}>
                <label htmlFor="enquiry-name">Full name</label>
                <input {...fieldProps("name")} type="text" autoComplete="name" placeholder="Your full name" />
                {error("name")}
              </div>

              <div className={styles.field}>
                <label htmlFor="enquiry-email">Email</label>
                <input {...fieldProps("email")} type="email" autoComplete="email" placeholder="you@example.com" />
                {error("email")}
              </div>

              <div className={styles.field}>
                <label htmlFor="enquiry-phone">Phone</label>
                <input {...fieldProps("phone")} type="tel" autoComplete="tel" placeholder="+91 00000 00000" />
                {error("phone")}
              </div>

              <div className={styles.field}>
                <label htmlFor="enquiry-experience">Experience</label>
                <select {...fieldProps("experience")}>
                  <option value="">Select an experience</option>
                  {experiences.map((experience) => (
                    <option key={experience.id} value={experience.title}>
                      {experience.title}
                    </option>
                  ))}
                  <option value={contactContent.otherOption}>{contactContent.otherOption}</option>
                </select>
                {error("experience")}
              </div>

              <div className={styles.field}>
                <label htmlFor="enquiry-date">Travel date</label>
                <input {...fieldProps("date")} type="date" min={todayISO()} />
                {error("date")}
              </div>

              <div className={styles.field}>
                <label htmlFor="enquiry-guests">Number of guests</label>
                <input
                  {...fieldProps("guests")}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={contactContent.maxGuests}
                />
                {error("guests")}
              </div>

              <div className={`${styles.field} ${styles.full}`}>
                <label htmlFor="enquiry-message">Message (optional)</label>
                <textarea
                  {...fieldProps("message")}
                  rows={4}
                  maxLength={500}
                  placeholder="Tell us about your plans, preferences or questions"
                />
                {error("message")}
              </div>
            </div>

            <Button type="submit" disabled={status === "submitting"} className={styles.submit}>
              {status === "submitting" ? "Sending…" : "Send Enquiry"}
            </Button>

            <div aria-live="polite">
              <AnimatePresence>
                {status === "done" && (
                  <motion.p
                    className={styles.success}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <CheckCircle2 size={18} aria-hidden />
                    {onSubmitEnquiry
                      ? "Thank you! Your enquiry has been sent."
                      : "Demo only: your details passed validation but were not sent. An enquiry endpoint has not been configured yet."}
                  </motion.p>
                )}
                {status === "error" && (
                  <motion.p
                    className={styles.failure}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    Something went wrong. Please try again later.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.form>
        </div>
      </Container>
    </section>
  );
}

