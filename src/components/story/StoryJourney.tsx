"use client";

import { useRef, type ReactNode } from "react";
import RouteLine from "./RouteLine";
import styles from "./story.module.css";

/**
 * The scroll story between the hero and the footer. Holds the chapters and
 * the route line that is drawn through all of them.
 */
export default function StoryJourney({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div ref={ref} className={styles.journey}>
      <RouteLine containerRef={ref} />
      {children}
    </div>
  );
}
