"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import AnchorLink from "@/components/ui/AnchorLink";
import { experienceHref } from "@/data/experiences";
import {
  contactDetails,
  experiences,
  navLinks,
  siteConfig,
  socialLinks,
  type SocialLink,
} from "@/data/site-content";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";
import styles from "./Footer.module.css";

const grid = staggerContainer(0.12, 0.05);

const socialPaths: Record<SocialLink["id"], string> = {
  instagram:
    "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm5.25-3.25a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1Z",
  facebook:
    "M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.95.4-1.7 1.8-1.7h1.6V3.8A19 19 0 0 0 14.6 3.7c-2.5 0-4.1 1.5-4.1 4.2v2.6H7.7v3.3h2.8V22h3Z",
};

const contactIcons = { phone: Phone, email: Mail, location: MapPin } as const;

export default function Footer() {
  const year = new Date().getFullYear();
  const footerContact = contactDetails.filter(
    (item): item is (typeof contactDetails)[number] & { id: keyof typeof contactIcons } =>
      item.id in contactIcons,
  );

  return (
    <footer className={styles.footer}>
      <Container>
        <motion.div
          className={styles.grid}
          variants={grid}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div className={styles.brand} variants={staggerItem}>
            <Image
              src={siteConfig.logo.src}
              alt={siteConfig.name}
              width={siteConfig.logo.width}
              height={siteConfig.logo.height}
              className={styles.logo}
            />
            <p className={styles.description}>{siteConfig.description}</p>
            <ul className={styles.socials}>
              {socialLinks.map((social) => {
                const configured = Boolean(social.href);
                const icon = (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
                    <path d={socialPaths[social.id]} />
                  </svg>
                );
                return (
                  <li key={social.id}>
                    {configured ? (
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.social}
                        aria-label={social.label}
                      >
                        {icon}
                      </a>
                    ) : (
                      <span
                        className={`${styles.social} ${styles.socialDisabled}`}
                        aria-hidden="true"
                        title={`${social.label} (coming soon)`}
                      >
                        {icon}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.div>

          <motion.nav aria-label="Quick links" variants={staggerItem}>
            <h3 className={styles.heading}>Quick Links</h3>
            <ul className={styles.links}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <AnchorLink href={link.href} className={styles.link}>
                    {link.label}
                    <ArrowUpRight size={14} className={styles.linkArrow} aria-hidden />
                  </AnchorLink>
                </li>
              ))}
            </ul>
          </motion.nav>

          <motion.nav aria-label="Experiences" variants={staggerItem}>
            <h3 className={styles.heading}>Experiences</h3>
            <ul className={styles.links}>
              {experiences.map((experience) => (
                <li key={experience.id}>
                  <AnchorLink href={experienceHref(experience)} className={styles.link}>
                    {experience.title}
                    <ArrowUpRight size={14} className={styles.linkArrow} aria-hidden />
                  </AnchorLink>
                </li>
              ))}
            </ul>
          </motion.nav>

          <motion.div variants={staggerItem}>
            <h3 className={styles.heading}>Contact</h3>
            <ul className={styles.contactList}>
              {footerContact.map((item) => {
                const Icon = contactIcons[item.id];
                return (
                  <li key={item.id} className={styles.contactItem}>
                    <Icon size={18} aria-hidden />
                    <span>{item.value}</span>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>

        <div className={styles.bottom}>
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}

