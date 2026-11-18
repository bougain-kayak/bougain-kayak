"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "@/data/site-content";
import { easePremium } from "@/lib/animations";
import { onRouteTransition } from "@/lib/routeTransition";
import styles from "./RouteLoader.module.css";

/** Milliseconds the sheet stays down even if the next page is already cached. */
const MIN_COVER = 420;
/** Safety net: uncover regardless, in case a navigation never resolves. */
const CAP = 4000;

/**
 * Page-to-page loader: a dark sheet wipes up over the current page, holds
 * while the next route resolves, then lifts away.
 *
 * Driven by real navigation rather than a timer — `AnchorLink` announces the
 * click, and the sheet lifts once `usePathname` reports the new route.
 */
export default function RouteLoader() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const fromPath = useRef<string | null>(null);
  const coveredAt = useRef(0);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  useEffect(
    () =>
      onRouteTransition((from) => {
        clearTimers();
        fromPath.current = from;
        coveredAt.current = performance.now();
        setActive(true);
        // If the route never lands, do not trap the visitor behind the sheet.
        timers.current.push(window.setTimeout(() => setActive(false), CAP));
      }),
    [],
  );

  // The navigation has landed once the path is no longer the one we left.
  useEffect(() => {
    if (!active || fromPath.current === null || pathname === fromPath.current) return;

    const held = performance.now() - coveredAt.current;
    const wait = Math.max(0, MIN_COVER - held);
    clearTimers();
    timers.current.push(
      window.setTimeout(() => {
        fromPath.current = null;
        setActive(false);
      }, wait),
    );
  }, [pathname, active]);

  useEffect(() => clearTimers, []);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className={styles.sheet}
          role="status"
          aria-label="Loading page"
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.62, ease: easePremium }}
        >
          <motion.div
            className={styles.content}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: easePremium, delay: 0.16 }}
          >
            <Image
              src={siteConfig.logo.src}
              alt={siteConfig.name}
              width={siteConfig.logo.width}
              height={siteConfig.logo.height}
              className={styles.wordmark}
              priority
            />

            {/* A short wake, drawn left to right under the wordmark. */}
            <span className={styles.wake} aria-hidden>
              <motion.span
                className={styles.wakeFill}
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.25, ease: "easeInOut", repeat: Infinity }}
              />
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
