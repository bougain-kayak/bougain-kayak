"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";
import { easePremium } from "@/lib/animations";
import styles from "./Lightbox.module.css";

/**
 * The minimum a photograph needs to be shown here. Structural rather than
 * imported from one data source, so both the home page's curated
 * `GalleryImage[]` and the full gallery's `GalleryPhoto[]` can share this one
 * viewer without either depending on the other's shape.
 */
export interface LightboxImage {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** Slides toward/away from the direction the visitor navigated; a plain scale-fade on first open (`custom` 0). */
const stageVariants: Variants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir === 0 ? 0 : dir > 0 ? 60 : -60,
    scale: dir === 0 ? 0.96 : 1,
  }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir === 0 ? 0 : dir > 0 ? -60 : 60,
    scale: dir === 0 ? 0.96 : 1,
  }),
};

const subscribeNever = () => () => {};

interface LightboxProps {
  images: LightboxImage[];
  /** The photograph on show, or `null` while the viewer is closed. */
  index: number | null;
  /** Which way the visitor last stepped: 1, -1, or 0 for a fresh open. */
  direction: number;
  onClose: () => void;
  onStep: (direction: 1 | -1) => void;
}

/**
 * Fullscreen photograph viewer. Rendered at the document root, so no
 * ancestor's stacking context can trap it underneath the site header.
 */
export default function Lightbox({ images, index, direction, onClose, onStep }: LightboxProps) {
  // False on the server and for the first client render, then true: a portal
  // cannot be server-rendered.
  const mounted = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = index !== null;

  useEffect(() => {
    if (!isOpen) return;
    document.documentElement.classList.add("lightbox-open");
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onStep(1);
      if (event.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("lightbox-open");
    };
  }, [isOpen, onClose, onStep]);

  if (!mounted) return null;

  const active = index === null ? null : images[index];

  return createPortal(
    <AnimatePresence>
      {active && (
        <motion.div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <button
            ref={closeRef}
            type="button"
            className={`${styles.control} ${styles.close}`}
            aria-label="Close viewer"
            onClick={onClose}
          >
            <X size={24} aria-hidden />
          </button>
          <button
            type="button"
            className={`${styles.control} ${styles.prev}`}
            aria-label="Previous photograph"
            onClick={(event) => {
              event.stopPropagation();
              onStep(-1);
            }}
          >
            <ChevronLeft size={26} aria-hidden />
          </button>
          <button
            type="button"
            className={`${styles.control} ${styles.next}`}
            aria-label="Next photograph"
            onClick={(event) => {
              event.stopPropagation();
              onStep(1);
            }}
          >
            <ChevronRight size={26} aria-hidden />
          </button>

          <AnimatePresence custom={direction}>
            <motion.div
              key={active.id}
              custom={direction}
              className={styles.stage}
              variants={stageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: easePremium }}
              onClick={(event) => event.stopPropagation()}
            >
              <SafeImage
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                sizes="92vw"
                className={styles.lightboxImage}
                priority
              />
              <p className={styles.counter}>
                {(index ?? 0) + 1} / {images.length}
              </p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
