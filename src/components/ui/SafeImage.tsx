"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import styles from "./SafeImage.module.css";

/**
 * `next/image` wrapper that shows a clearly labelled placeholder (instead of a
 * broken image or an unrelated photo) when an asset fails to load.
 */
export default function SafeImage({ className, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const label = typeof props.src === "string" ? props.src : "unknown asset";
    return (
      <div
        role="img"
        aria-label={`${props.alt} (image missing)`}
        className={`${styles.fallback} ${props.fill ? styles.fill : ""} ${className ?? ""}`}
      >
        <span>Missing image: {label}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line jsx-a11y/alt-text -- alt is forwarded from props
    <Image {...props} className={className} onError={() => setFailed(true)} />
  );
}

