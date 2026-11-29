"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import AnchorLink from "@/components/ui/AnchorLink";
import { bookNowLink, navLinks, siteConfig } from "@/data/site-content";
import { easePremium } from "@/lib/animations";
import styles from "./Header.module.css";

/** Only the `#hash` links take part in scroll-spying. */
const sectionIds = navLinks
  .filter((link) => link.href.startsWith("#"))
  .map((link) => link.href.slice(1));

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // "" while the page is above the first spied section — that is Home.
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    let ticking = false;
    // Resolving a custom property means resolving the element's whole
    // computed style. It only changes with the stylesheet, so it is read
    // once per resize rather than on every scroll frame.
    let cachedHeaderLine = 0;
    const headerLine = () => {
      if (!cachedHeaderLine) {
        cachedHeaderLine =
          parseFloat(
            getComputedStyle(document.documentElement).getPropertyValue("--header-height"),
          ) || 76;
      }
      return cachedHeaderLine;
    };

    const update = () => {
      ticking = false;

      // Stay on the dark glass surface for as long as the hero is behind the
      // bar, then switch to the light one. Falls back to a simple offset if
      // the hero isn't on the page. Sub-pages mark their own opening plate
      // with [data-hero] rather than reusing the home section id.
      const hero = document.querySelector("[data-hero]") ?? document.getElementById("home");
      setScrolled(
        hero ? hero.getBoundingClientRect().bottom <= headerLine() : window.scrollY > 40,
      );

      // The active section is the last one whose top has passed 40% of the viewport.
      const line = window.innerHeight * 0.4;
      let current = "";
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

    const onResize = () => {
      cachedHeaderLine = 0;
      onScroll();
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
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

  /*
   * A link to a route is current while that route — or anything beneath it —
   * is open, which is what keeps "Experiences" lit on a detail page. The
   * scroll-spied section links only count on the landing page: everywhere
   * else they resolve to `/#section` and navigate away, so lighting one up
   * beside the section you happen to be looking at would be a lie.
   */
  const isCurrent = (href: string) =>
    href.startsWith("#")
      ? pathname === "/" && activeId === href.slice(1)
      : href === "/"
        ? pathname === "/" && activeId === ""
        : pathname === href || pathname.startsWith(`${href}/`);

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
            {navLinks.map((link) => {
              const current = isCurrent(link.href);
              return (
                <li key={link.href}>
                  <AnchorLink
                    href={link.href}
                    className={`${styles.link} ${current ? styles.active : ""}`}
                    aria-current={current ? "true" : undefined}
                  >
                    {link.label}
                  </AnchorLink>
                </li>
              );
            })}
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
                    className={`${styles.mobileLink} ${isCurrent(link.href) ? styles.active : ""}`}
                    aria-current={isCurrent(link.href) ? "true" : undefined}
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

