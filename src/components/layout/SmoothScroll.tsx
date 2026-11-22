"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { dropHashOnScroll, registerLenis } from "@/lib/scroll";

interface SmoothScrollProps {
  children: ReactNode;
}

/**
 * Wraps the app with Lenis smooth scrolling and Motion's reduced-motion
 * handling. Lenis is skipped entirely when the user prefers reduced motion,
 * in which case anchors fall back to native scrolling.
 */
export default function SmoothScroll({ children }: SmoothScrollProps) {
  const pathname = usePathname();

  /*
   * A `#section` can also arrive without anyone clicking an in-page anchor:
   * a shared link, or a header link followed from a sub-page, which routes
   * to `/#contact` and lands here already scrolled. Those deserve the same
   * treatment as a click — see `dropHashOnScroll`. Keyed on the route, since
   * a client navigation never remounts this wrapper.
   */
  useEffect(() => {
    if (!window.location.hash) return;
    return dropHashOnScroll();
  }, [pathname]);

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

