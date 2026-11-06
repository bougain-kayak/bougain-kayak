"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { variantMap, viewportOnce, type RevealVariant } from "@/lib/animations";

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  /** Stagger index – multiplied by a small delay inside the variant. */
  index?: number;
  className?: string;
}

/** Scroll-triggered reveal wrapper that uses the shared variants. */
export default function Reveal({
  children,
  variant = "fadeUp",
  index = 0,
  className,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={variantMap[variant]}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </motion.div>
  );
}

