"use client";

import { useCallback, useMemo, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Maximize2 } from "lucide-react";
import Container from "@/components/ui/Container";
import SafeImage from "@/components/ui/SafeImage";
import Lightbox from "@/components/sections/Gallery/Lightbox";
import { galleryCategories, galleryPhotos } from "@/data/gallery";
import { easePremium, useReducedMotionSafe } from "@/lib/animations";
import styles from "./GalleryExplorer.module.css";

type FilterId = "all" | (typeof galleryCategories)[number]["id"];

const chips: { id: FilterId; label: string }[] = [
  { id: "all", label: "All" },
  ...galleryCategories.map((category) => ({ id: category.id as FilterId, label: category.label })),
];

/**
 * The full collection: category chips above a masonry wall of photographs.
 * Filtering swaps the set with a staggered reveal; opening a frame hands the
 * filtered list to the same fullscreen viewer the home page's wheel uses.
 */
export default function GalleryExplorer() {
  const reduce = useReducedMotionSafe();
  const [filter, setFilter] = useState<FilterId>("all");
  const [[viewing, direction], setViewer] = useState<[number | null, number]>([null, 0]);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? galleryPhotos : galleryPhotos.filter((photo) => photo.category === filter)),
    [filter],
  );

  const open = useCallback((index: number, event: MouseEvent<HTMLElement>) => {
    lastTrigger.current = event.currentTarget;
    setViewer([index, 0]);
  }, []);
  const close = useCallback(() => {
    setViewer([null, 0]);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setViewer(([index]) =>
        index === null ? [index, dir] : [(index + dir + visible.length) % visible.length, dir],
      ),
    [visible.length],
  );

  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.chips} role="tablist" aria-label="Filter by experience">
          {chips.map((chip) => {
            const isActive = chip.id === filter;
            return (
              <button
                key={chip.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.chip} ${isActive ? styles.chipActive : ""}`}
                onClick={() => setFilter(chip.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="gallery-chip-pill"
                    className={styles.chipPill}
                    transition={
                      reduce ? { duration: 0 } : { type: "spring", stiffness: 340, damping: 32 }
                    }
                    aria-hidden
                  />
                )}
                <span className={styles.chipLabel}>{chip.label}</span>
              </button>
            );
          })}
        </div>

        {/*
          No `layout` prop here or on the items. Motion's FLIP has to measure
          every participating element before and after each change, and this
          grid carries the whole collection — the measurement pass alone cost
          a visible hitch on every filter press. The enter/exit animation
          below reads the same without touching layout.
        */}
        <ul className={styles.grid}>
          <AnimatePresence initial={false}>
            {visible.map((photo, index) => (
              <motion.li
                key={photo.id}
                className={styles.item}
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                transition={{
                  duration: reduce ? 0 : 0.55,
                  ease: easePremium,
                  delay: reduce ? 0 : Math.min(index, 10) * 0.035,
                }}
              >
                <button
                  type="button"
                  className={styles.frame}
                  style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                  onClick={(event) => open(index, event)}
                  aria-label={`Open photograph: ${photo.alt}`}
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                    className={styles.image}
                  />
                  <span className={styles.overlay} aria-hidden />
                  <span className={styles.tag}>{photo.categoryLabel}</span>
                  <span className={styles.expand} aria-hidden>
                    <Maximize2 size={15} />
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {visible.length === 0 && <p className={styles.empty}>No photographs in this category yet.</p>}
      </Container>

      <Lightbox images={visible} index={viewing} direction={direction} onClose={close} onStep={step} />
    </section>
  );
}
