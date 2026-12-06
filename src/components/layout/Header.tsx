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

  /*
   * Both pieces of state are observed rather than polled.
   *
   * This used to run on every scroll frame, and each pass re-queried the DOM
   * and read `getBoundingClientRect()` once for the hero plus once per spied
   * section — seven forced layouts a frame, on every page, for the whole
   * length of the document. IntersectionObserver reaches the same answers
   * off the main thread and costs nothing between crossings.
   */

  // Dark glass while the hero is still behind the bar, light once it is not.
  useEffect(() => {
    const hero = document.querySelector("[data-hero]") ?? document.getElementById("home");

    if (!hero) {
      // No opening plate on this route: fall back to a plain offset. Reading
      // `scrollY` is free — unlike a rect, it forces no layout.
      const onScroll = () => setScrolled(window.scrollY > 40);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    const headerLine =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--header-height"),
      ) || 76;

    // Shrinking the root by the bar's height puts the trigger exactly where
    // the old `bottom <= headerLine` test did.
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { rootMargin: `-${headerLine}px 0px 0px 0px`, threshold: 0 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  // Scroll-spy: the active section is the last one to have crossed 40% of
  // the viewport, which is a 0px-tall band once the root is clipped to it.
  useEffect(() => {
    const spied = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (spied.length === 0) return;

    const intersecting = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersecting.add(entry.target.id);
          else intersecting.delete(entry.target.id);
        }
        // Last in document order wins, matching the old loop. When the band
        // falls between sections nothing intersects — hold the previous
        // answer rather than flickering back to Home.
        const current = sectionIds.filter((id) => intersecting.has(id)).pop();
        if (current) setActiveId(current);
      },
      { rootMargin: "-40% 0px -60% 0px", threshold: 0 },
    );

    for (const element of spied) observer.observe(element);
    return () => observer.disconnect();
  }, [pathname]);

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

