"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotionSafe } from "@/lib/animations";

interface DriftProps {
  children: ReactNode;
  className?: string;
  /**
   * Vertical travel in px across the element's pass through the viewport.
   * Negative values rise against the scroll, so the element reads as nearer.
   */
  distance?: number;
  /** Degrees of rotation picked up over the same pass. */
  turn?: number;
}

/** Moves decoration at its own pace as the page scrolls, for depth. */
export default function Drift({ children, className, distance = -80, turn = 0 }: DriftProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-turn, turn]);

  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y, rotate }}>
      {children}
    </motion.div>
  );
}
