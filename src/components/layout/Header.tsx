"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import AnchorLink from "@/components/ui/AnchorLink";
import { bookNowLink, navLinks, siteConfig } from "@/data/site-content";
import { easePremium } from "@/lib/animations";
import styles from "./Header.module.css";

const sectionIds = navLinks.map((link) => link.href.slice(1));

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState(sectionIds[0]);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;

      // Stay on the dark glass surface for as long as the hero is behind the
      // bar, then switch to the light one. Falls back to a simple offset if
      // the hero isn't on the page. Sub-pages mark their own opening plate
      // with [data-hero] rather than reusing the home section id.
      const hero = document.querySelector("[data-hero]") ?? document.getElementById("home");
      const headerLine =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue("--header-height"),
        ) || 76;
      setScrolled(
        hero ? hero.getBoundingClientRect().bottom <= headerLine : window.scrollY > 40,
      );

      // The active section is the last one whose top has passed 40% of the viewport.
      const line = window.innerHeight * 0.4;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) {
          current = id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", menuOpen);
    if (!menuOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 960) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.documentElement.classList.remove("menu-open");
    };
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const solid = scrolled || menuOpen;

  return (
    <header className={`${styles.header} ${solid ? styles.solid : ""}`}>
      <div className={styles.inner}>
        <AnchorLink
          href="/"
          className={styles.logo}
          aria-label={`${siteConfig.name} – back to top`}
          onClick={closeMenu}
        >
          <Image
            src={siteConfig.logo.src}
            alt={siteConfig.name}
            width={siteConfig.logo.width}
            height={siteConfig.logo.height}
            className={styles.logoImage}
            priority
          />
        </AnchorLink>

        <nav className={styles.desktopNav} aria-label="Primary">
          <ul className={styles.list}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <AnchorLink
                  href={link.href}
                  className={`${styles.link} ${activeId === link.href.slice(1) ? styles.active : ""}`}
                  aria-current={activeId === link.href.slice(1) ? "true" : undefined}
                >
                  {link.label}
                </AnchorLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.navEnd}>
          <AnchorLink href={bookNowLink.href} className={styles.cta}>
            {bookNowLink.label}
            <ArrowRight className={styles.ctaArrow} size={17} aria-hidden />
          </AnchorLink>

          <button
            type="button"
            className={styles.toggle}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            className={styles.mobileNav}
            aria-label="Mobile"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: easePremium }}
          >
            <ul className={styles.mobileList}>
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: easePremium, delay: 0.08 + index * 0.05 }}
                >
                  <AnchorLink
                    href={link.href}
                    className={`${styles.mobileLink} ${activeId === link.href.slice(1) ? styles.active : ""}`}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </AnchorLink>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: easePremium, delay: 0.4 }}
            >
              <AnchorLink href={bookNowLink.href} className={styles.mobileCta} onClick={closeMenu}>
                {bookNowLink.label}
              </AnchorLink>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

