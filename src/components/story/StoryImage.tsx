"use client";

import { useRef, type CSSProperties } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import SafeImage from "@/components/ui/SafeImage";
import type { ImageAsset } from "@/data/site-content";
import { useReducedMotionSafe } from "@/lib/animations";
import { blobMask, type BlobShape } from "@/lib/shapes";
import styles from "./StoryImage.module.css";

interface StoryImageProps {
  image: ImageAsset;
  sizes: string;
  /** Sizes and shapes the frame (aspect ratio, radius). */
  className?: string;
  /** Crops the photograph to one of the distorted shapes. */
  shape?: BlobShape;
  priority?: boolean;
}

/**
 * A photograph that drifts inside its frame as the page moves past it, so
 * the frame feels like a window rather than a print.
 */
export default function StoryImage({
  image,
  sizes,
  className = "",
  shape,
  priority,
}: StoryImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  const mask = shape ? blobMask(shape) : undefined;
  const maskStyle: CSSProperties | undefined = mask
    ? { WebkitMaskImage: mask, maskImage: mask }
    : undefined;

  return (
    <div ref={ref} className={`${styles.frame} ${className}`} style={maskStyle}>
      <motion.div className={styles.drift} style={reduce ? undefined : { y }}>
        <SafeImage
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          className={styles.image}
          priority={priority}
        />
      </motion.div>
    </div>
  );
}
