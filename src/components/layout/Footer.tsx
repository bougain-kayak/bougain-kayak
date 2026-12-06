"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import AnchorLink from "@/components/ui/AnchorLink";
import BrandGlyph from "@/components/ui/BrandGlyph";
import { experienceHref } from "@/data/experiences";
import {
  contactDetails,
  experiences,
  navLinks,
  siteConfig,
  socialLinks,
} from "@/data/site-content";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";
import styles from "./Footer.module.css";

const grid = staggerContainer(0.12, 0.05);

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
                const icon = <BrandGlyph mark={social.id} />;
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
            <h2 className={styles.heading}>Quick Links</h2>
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
            <h2 className={styles.heading}>Experiences</h2>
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
            <h2 className={styles.heading}>Contact</h2>
            <ul className={styles.contactList}>
              {footerContact.map((item) => {
                const Icon = contactIcons[item.id];
                return (
                  <li key={item.id} className={styles.contactItem}>
                    <Icon size={18} aria-hidden />
                    {item.href ? (
                      <a
                        href={item.href}
                        className={styles.contactLink}
                        {...(item.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span>{item.value}</span>
                    )}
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

