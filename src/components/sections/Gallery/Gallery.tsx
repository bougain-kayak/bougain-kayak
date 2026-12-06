"use client";

import { useCallback, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { galleryContent, galleryImages, sectionIds } from "@/data/site-content";
import Lightbox from "./Lightbox";
import PhotoWheel from "./PhotoWheel";
import styles from "./Gallery.module.css";

const total = galleryImages.length;

/**
 * The gallery: a wheel of photographs beside its heading, with a fullscreen
 * viewer behind the centre photograph.
 */
export default function Gallery() {
  const [[viewing, direction], setViewer] = useState<[number | null, number]>([null, 0]);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const open = useCallback((index: number) => {
    lastTrigger.current = document.activeElement as HTMLElement | null;
    setViewer([index, 0]);
  }, []);
  const close = useCallback(() => {
    setViewer([null, 0]);
    // Return focus to the control that opened the viewer.
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setViewer(([index]) =>
        index === null ? [index, dir] : [(index + dir + total) % total, dir],
      ),
    [],
  );

  return (
    <section id={sectionIds.gallery} className={styles.section}>
      <Container className={styles.layout}>
        <div className={styles.intro}>
          <SectionHeading
            eyebrow={galleryContent.eyebrow}
            title={galleryContent.title}
            accent={galleryContent.accent}
            description={galleryContent.description}
            align="left"
          />
          <Button href={galleryContent.viewAllHref} variant="outline" className={styles.viewAll}>
            {galleryContent.viewAllLabel}
          </Button>
        </div>

        <PhotoWheel images={galleryImages} syncIndex={viewing} onOpen={open} />
      </Container>

      <Lightbox
        images={galleryImages}
        index={viewing}
        direction={direction}
        onClose={close}
        onStep={step}
      />
    </section>
  );
}
