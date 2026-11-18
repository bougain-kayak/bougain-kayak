"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform } from "motion/react";
import { siteConfig } from "@/data/site-content";
import { easePremium } from "@/lib/animations";
import { markBootComplete } from "@/lib/boot";
import { setScrollLocked } from "@/lib/scroll";
import styles from "./BootLoader.module.css";

/**
 * The emblem. `logo.png` already ships white with transparent negative space
 * (the paddles are holes, not fills), so it needs no filter — and the same
 * alpha is reused as a mask for the submerged tint.
 */
const MARK = { src: "/brand/logo.png", width: 379, height: 412 };

/**
 * Timings, in milliseconds.
 *
 * `MIN_HOLD` keeps the pour long enough to read as deliberate on a warm
 * cache, and short enough that it hands over to the hero's own opening
 * before that choreography gets going. `CAP` is the safety net: if `load`
 * never fires, the site is revealed anyway.
 */
const MIN_HOLD = 1400;
const MIN_HOLD_REDUCED = 320;
const CAP = 5000;

/** Level the creep is allowed to reach on its own, per second, before `load`. */
const CREEP_CEILING = 0.92;
const CREEP_PER_SECOND = 0.16;

/**
 * Rate of the exponential approach to the target level, per second. Low
 * enough that the surface glides rather than snaps — this is what makes the
 * rise read as a liquid finding its level instead of a bar being set.
 */
const EASE_RATE = 2.4;
const EASE_RATE_REDUCED = 14;

/** Longest frame the integrator will trust, so a backgrounded tab cannot jump. */
const MAX_STEP = 0.05;

/** Bubbles rising through the body. Fixed, so the server and client agree. */
const BUBBLES = [
  { left: 12, size: 7, duration: 7.5, delay: 0, drift: 9 },
  { left: 23, size: 4, duration: 5.8, delay: 1.9, drift: -7 },
  { left: 35, size: 9, duration: 9.2, delay: 0.8, drift: 12 },
  { left: 46, size: 5, duration: 6.4, delay: 3.1, drift: -5 },
  { left: 58, size: 11, duration: 10.4, delay: 1.2, drift: 8 },
  { left: 68, size: 6, duration: 7, delay: 2.6, drift: -10 },
  { left: 79, size: 8, duration: 8.6, delay: 0.4, drift: 6 },
  { left: 90, size: 5, duration: 6.1, delay: 3.6, drift: -8 },
];

type Phase = "loading" | "exiting" | "done";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/**
 * First-load and refresh sequence: the whole screen floods with water from
 * the bottom up as the site loads, the emblem holding still as the surface
 * climbs past it, until the last of the dark is gone.
 *
 * The water level is the progress indicator — there is no bar, only the
 * percentage under the mark.
 *
 * Rendered in the server HTML so there is no flash of unstyled page behind
 * it, and removed from the tree entirely once it has opened.
 */
export default function BootLoader() {
  const [phase, setPhase] = useState<Phase>("loading");
  const countRef = useRef<HTMLSpanElement>(null);
  const markRef = useRef<HTMLDivElement>(null);

  /**
   * Driven by motion values rather than state: these move every frame, and
   * re-rendering the tree 60 times a second to raise the water would be
   * wasteful.
   */
  const progress = useMotionValue(0);
  const waterTop = useTransform(progress, (value) => `${(1 - value) * 100}%`);

  /**
   * How hard the water is moving, 0–1. Drives the chop at the surface, so
   * the water is lively while filling and settles when it is not.
   */
  const energy = useMotionValue(0);
  const surfaceScale = useTransform(energy, [0, 1], [0.72, 1.55]);

  /**
   * Where the surface currently crosses the emblem, as a clip on the tinted
   * copy of it. Measured rather than assumed, because the mark is centred in
   * a column whose height depends on the type below it.
   */
  const markBox = useRef({ top: 0, height: 1, viewport: 1 });
  const submergedClip = useTransform(progress, (value) => {
    const { top, height, viewport } = markBox.current;
    const surfaceY = (1 - value) * viewport;
    const crossing = ((surfaceY - top) / height) * 100;
    return `inset(${clamp(crossing, 0, 100)}% 0% 0% 0%)`;
  });

  useEffect(() => {
    const measure = () => {
      const element = markRef.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      markBox.current = {
        top: rect.top,
        height: rect.height || 1,
        viewport: window.innerHeight || 1,
      };
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minHold = reduce ? MIN_HOLD_REDUCED : MIN_HOLD;
    const easeRate = reduce ? EASE_RATE_REDUCED : EASE_RATE;
    const started = performance.now();

    // `target` is where the real signals say we are; `shown` chases it, so a
    // sudden jump to 1 still reads as the water rising to meet it.
    let target = 0.12;
    let shown = 0;
    let smoothedEnergy = 0;
    let last = started;
    let frame = 0;

    const bump = (value: number) => {
      target = Math.max(target, value);
    };

    if (document.readyState !== "loading") bump(0.42);
    if (document.readyState === "complete") bump(1);

    const onLoad = () => bump(1);
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(() => bump(0.78)).catch(() => bump(0.78));

    const tick = (now: number) => {
      // Time-based rather than per-frame, so the pour takes the same time on
      // a 60Hz panel and a 144Hz one.
      const step = Math.min((now - last) / 1000, MAX_STEP);
      last = now;
      const elapsed = now - started;

      if (elapsed >= CAP) bump(1);
      if (target < CREEP_CEILING) {
        target = Math.min(CREEP_CEILING, target + CREEP_PER_SECOND * step);
      }

      const before = shown;
      shown += (target - shown) * (1 - Math.exp(-easeRate * step));
      progress.set(shown);

      // Chop follows the rate of rise, smoothed so it swells and falls away
      // rather than flickering frame to frame.
      const rate = step > 0 ? (shown - before) / step : 0;
      const wanted = clamp(rate * 2.6, 0, 1);
      smoothedEnergy += (wanted - smoothedEnergy) * (1 - Math.exp(-3.5 * step));
      energy.set(smoothedEnergy);

      if (countRef.current) {
        countRef.current.textContent = String(Math.round(shown * 100));
      }

      if (target >= 1 && shown > 0.995 && elapsed >= minHold) {
        progress.set(1);
        if (countRef.current) countRef.current.textContent = "100";
        setPhase("exiting");
        return;
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("load", onLoad);
    };
  }, [progress, energy]);

  // Hold the page still underneath, including Lenis, until the water clears.
  useEffect(() => {
    setScrollLocked(phase !== "done");
    return () => setScrollLocked(false);
  }, [phase]);

  // Release the page the moment the overlay starts to clear, so the hero
  // opens into the reveal rather than having played out behind it.
  useEffect(() => {
    if (phase !== "loading") markBootComplete();
  }, [phase]);

  if (phase === "done") return null;

  const exiting = phase === "exiting";

  return (
    <motion.div
      className={`boot-overlay ${styles.overlay}`}
      role="status"
      aria-label={`Loading ${siteConfig.name}`}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: 0.9, ease: easePremium, delay: exiting ? 0.3 : 0 }}
      onAnimationComplete={() => exiting && setPhase("done")}
    >
      {/*
        Layers are siblings with explicit z-indexes rather than nested, so the
        body can sit behind the emblem while the surface passes in front of
        it — no animated wrapper trapping either in its own stacking context.
      */}
      <span className={styles.backdrop} aria-hidden />

      {/* z1 — the body, behind the mark so the mark stays legible. */}
      <motion.div className={styles.water} style={{ top: waterTop }} aria-hidden>
        <span className={styles.waterBody} />
        <motion.span
          className={styles.caustic}
          animate={{ x: ["-14%", "14%", "-14%"], opacity: [0.22, 0.4, 0.22] }}
          transition={{ duration: 13, ease: "easeInOut", repeat: Infinity }}
        />
        <motion.span
          className={styles.causticLow}
          animate={{ x: ["12%", "-12%", "12%"] }}
          transition={{ duration: 17, ease: "easeInOut", repeat: Infinity }}
        />
        {BUBBLES.map((bubble) => (
          <motion.span
            key={bubble.left}
            className={styles.bubble}
            style={{ left: `${bubble.left}%`, width: bubble.size, height: bubble.size }}
            animate={{ bottom: ["-4%", "104%"], x: [0, bubble.drift, 0], opacity: [0, 0.5, 0] }}
            transition={{
              duration: bubble.duration,
              ease: "easeInOut",
              repeat: Infinity,
              delay: bubble.delay,
            }}
          />
        ))}
      </motion.div>

      {/* z2 — the emblem. */}
      <div className={styles.stack}>
        <span className={styles.halo} aria-hidden />

        <div ref={markRef} className={styles.markWrap}>
          <Image
            src={MARK.src}
            alt=""
            width={MARK.width}
            height={MARK.height}
            className={styles.mark}
            priority
          />
          {/*
            z3 — the part of the emblem under the surface, tinted. The logo's
            own alpha masks a pink wash, so this needs no second asset.
          */}
          <motion.span
            className={styles.submerged}
            style={{ clipPath: submergedClip }}
            animate={{ x: [0, 1.6, 0, -1.6, 0] }}
            transition={{ duration: 6.5, ease: "easeInOut", repeat: Infinity }}
            aria-hidden
          />
        </div>

        <motion.div
          className={styles.readout}
          animate={exiting ? { opacity: 0, y: -22 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: easePremium }}
        >
          <p className={styles.tagline}>{siteConfig.tagline}</p>
          {/* The only readout — the rising water is the progress bar. */}
          <p className={styles.count} aria-hidden>
            <span ref={countRef}>0</span>
            <span className={styles.percent}>%</span>
          </p>
        </motion.div>
      </div>

      {/*
        z4 — the surface itself, drawn over the emblem so the waterline is
        seen to cross it. Wider than the viewport so the slow roll never
        exposes an edge.
      */}
      <motion.div
        className={styles.surface}
        style={{ top: waterTop, y: "-50%", scaleY: surfaceScale }}
        animate={{ rotate: [-0.32, 0.32, -0.32] }}
        transition={{ duration: 8.5, ease: "easeInOut", repeat: Infinity }}
        aria-hidden
      >
        <div className={styles.waveLayer}>
          <motion.div
            className={styles.waveTrack}
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 11, ease: "linear", repeat: Infinity }}
          >
            <WaveShape className={styles.waveBack} />
          </motion.div>
        </div>
        <div className={styles.waveLayer}>
          <motion.div
            className={styles.waveTrack}
            animate={{ x: ["-50%", "0%"] }}
            transition={{ duration: 6.5, ease: "linear", repeat: Infinity }}
          >
            <WaveShape className={styles.waveFront} />
          </motion.div>
        </div>
        <span className={styles.meniscus} />
      </motion.div>
    </motion.div>
  );
}

/** Two identical wave periods across a double-width box, for a seamless loop. */
function WaveShape({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 480 40" preserveAspectRatio="none" aria-hidden>
      <path d="M0,20 C60,4 60,4 120,20 C180,36 180,36 240,20 C300,4 300,4 360,20 C420,36 420,36 480,20 L480,40 L0,40 Z" />
    </svg>
  );
}
