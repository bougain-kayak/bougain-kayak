"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { registerLenis } from "@/lib/scroll";

interface SmoothScrollProps {
  children: ReactNode;
}

/**
 * Wraps the app with Lenis smooth scrolling and Motion's reduced-motion
 * handling. Lenis is skipped entirely when the user prefers reduced motion,
 * in which case anchors fall back to native scrolling.
 */
export default function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let frame = 0;

    const raf = (time: number) => {
      lenis?.raf(time);
      frame = requestAnimationFrame(raf);
    };

    const start = () => {
      if (lenis) return;
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      registerLenis(lenis);
      frame = requestAnimationFrame(raf);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = null;
      registerLenis(null);
    };

    const sync = () => (query.matches ? stop() : start());
    sync();
    query.addEventListener("change", sync);

    return () => {
      query.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

