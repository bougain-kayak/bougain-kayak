"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { useReducedMotionSafe } from "@/lib/animations";
import { BLOB_VIEWBOX, blobs, type BlobShape } from "@/lib/shapes";

interface BlobProps {
  shape: BlobShape;
  /** Sizes, positions and colours (`color`) the shape. */
  className?: string;
  /** Slowly breathes between two outlines while on screen. */
  morph?: boolean;
  /** Seconds for one full breath. */
  duration?: number;
}

/**
 * A distorted, hand-drawn shape. Filled with `currentColor`, stretched to
 * whatever box its class gives it.
 */
export default function Blob({ shape, className, morph = true, duration = 18 }: BlobProps) {
  const ref = useRef<SVGSVGElement>(null);
  const reduce = useReducedMotionSafe();
  const inView = useInView(ref, { margin: "25% 0px" });
  const [rest, stretched] = blobs[shape];
  const breathing = morph && !reduce && inView;

  return (
    <svg
      ref={ref}
      className={className}
      viewBox={BLOB_VIEWBOX}
      preserveAspectRatio="none"
      aria-hidden
      focusable="false"
    >
      <motion.path
        d={rest}
        fill="currentColor"
        initial={false}
        animate={{ d: breathing ? [rest, stretched, rest] : rest }}
        transition={
          breathing
            ? { duration, ease: "easeInOut", repeat: Infinity }
            : { duration: 0.6, ease: "easeOut" }
        }
      />
    </svg>
  );
}
