import { WAVE_VIEWBOX, waves } from "@/lib/shapes";
import styles from "./story.module.css";

interface OrganicEdgeProps {
  /** Which of the hand-drawn curves to use. */
  variant?: 0 | 1 | 2;
  /** Fill colour: the colour of the section this edge belongs to. */
  color: string;
  mirror?: boolean;
  className?: string;
}

/**
 * The uneven top edge of a section. It sits just above the section it belongs
 * to, in that section's colour, so the boundary between two backgrounds is a
 * hand-drawn curve rather than a straight rule.
 *
 * `data-route-edge` lets the route line measure it and change colour across
 * it, rather than at a hard line.
 */
export default function OrganicEdge({
  variant = 0,
  color,
  mirror = false,
  className = "",
}: OrganicEdgeProps) {
  return (
    <svg
      className={`${styles.edge} ${mirror ? styles.edgeMirror : ""} ${className}`}
      viewBox={WAVE_VIEWBOX}
      preserveAspectRatio="none"
      style={{ color }}
      data-route-edge=""
      aria-hidden
      focusable="false"
    >
      <path d={waves[variant]} fill="currentColor" />
    </svg>
  );
}
