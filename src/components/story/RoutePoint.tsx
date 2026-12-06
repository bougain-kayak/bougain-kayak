import type { CSSProperties } from "react";
import styles from "./RouteLine.module.css";

interface RoutePointProps {
  /** Position inside the nearest positioned ancestor, as any CSS length. */
  x: string;
  y: string;
  /** Position below 860px. Defaults to the left-hand rail and the same y. */
  mx?: string;
  my?: string;
  /** Draws a stop on the line here, which fills in as the line reaches it. */
  node?: boolean;
  /** Adds a flourish loop at this point, to the right or the left. */
  loop?: "right" | "left";
}

/** Where the route line runs on small screens: a rail down the left gutter. */
export const MOBILE_RAIL = "16px";

/**
 * An invisible marker the route line passes through. Chapters drop these into
 * their own layout; `RouteLine` joins them up in document order.
 */
export default function RoutePoint({ x, y, mx = MOBILE_RAIL, my, node, loop }: RoutePointProps) {
  const style = { "--x": x, "--y": y, "--mx": mx, "--my": my ?? y } as CSSProperties;

  return (
    <span
      className={styles.point}
      style={style}
      data-route-point=""
      data-node={node ? "" : undefined}
      data-loop={loop ? (loop === "right" ? 1 : -1) : undefined}
      aria-hidden
    />
  );
}
