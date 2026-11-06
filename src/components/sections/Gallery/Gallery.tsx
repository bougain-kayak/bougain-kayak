"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Container from "@/components/ui/Container";
import SafeImage from "@/components/ui/SafeImage";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  galleryContent,
  galleryImages,
  sectionIds,
} from "@/data/site-content";
import { easePremium, imageReveal, viewportOnce } from "@/lib/animations";
import styles from "./Gallery.module.css";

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

export default function Gallery() {
  const [[activeIndex, direction], setActive] = useState<[number | null, number]>([null, 0]);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = activeIndex !== null;
  const total = galleryImages.length;

  const open = useCallback((index: number) => setActive([index, 0]), []);
  const close = useCallback(() => {
    setActive([null, 0]);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setActive(([index]) =>
        index === null ? [index, dir] : [(index + dir + total) % total, dir],
      ),
    [total],
  );

  useEffect(() => {
    if (!isOpen) return;
    document.documentElement.classList.add("lightbox-open");
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("lightbox-open");
    };
  }, [isOpen, close, step]);

  const active = activeIndex === null ? null : galleryImages[activeIndex];

  return (
    <section id={sectionIds.gallery} className={styles.section}>
      <Container>
        <SectionHeading
          eyebrow={galleryContent.eyebrow}
          title={galleryContent.title}
          accent={galleryContent.accent}
        />

        <ul className={styles.masonry}>
          {galleryImages.map((image, index) => (
            <motion.li
              key={image.id}
              className={styles.item}
              variants={imageReveal}
              custom={index % 3}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <button
                type="button"
                className={`${styles.tile} ${styles[image.size]}`}
                aria-label={`Open photograph ${index + 1} of ${total} fullscreen`}
                onClick={(event) => {
                  lastTrigger.current = event.currentTarget;
                  open(index);
                }}
              >
                <SafeImage
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 400px"
                  className={styles.image}
                />
                <span className={styles.zoomIcon} aria-hidden>
                  <Maximize2 size={18} />
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </Container>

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
            onClick={close}
          >
            <button
              ref={closeRef}
              type="button"
              className={`${styles.control} ${styles.close}`}
              aria-label="Close viewer"
              onClick={close}
            >
              <X size={24} aria-hidden />
            </button>
            <button
              type="button"
              className={`${styles.control} ${styles.prev}`}
              aria-label="Previous photograph"
              onClick={(event) => {
                event.stopPropagation();
                step(-1);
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
                step(1);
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
                  {(activeIndex ?? 0) + 1} / {total}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

