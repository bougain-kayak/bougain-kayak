"use client";

import { useMemo, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import type { StorySegment } from "@/data/story";
import { useReducedMotionSafe } from "@/lib/animations";

interface ScrubTextProps {
  segments: StorySegment[];
  className?: string;
  accentClassName?: string;
}

interface WordProps {
  word: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
  className?: string;
  reduce: boolean;
}

function Word({ word, progress, start, end, className, reduce }: WordProps) {
  const opacity = useTransform(progress, [start, end], [0.14, 1]);

  return (
    <>
      {/* `scrub-word` lets the no-script fallback in the layout show it. */}
      <motion.span
        className={`scrub-word ${className ?? ""}`}
        style={{ opacity: reduce ? 1 : opacity }}
      >
        {word}
      </motion.span>{" "}
    </>
  );
}

/**
 * A statement that is read at the pace it is scrolled: each word comes up to
 * full strength as the block travels through the viewport.
 */
export default function ScrubText({ segments, className, accentClassName }: ScrubTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.86", "end 0.52"],
  });

  const words = useMemo(
    () =>
      segments.flatMap((segment) =>
        segment.text
          .split(" ")
          .filter(Boolean)
          .map((word) => ({ word, accent: Boolean(segment.accent) })),
      ),
    [segments],
  );

  return (
    <p ref={ref} className={className}>
      {words.map((item, index) => (
        <Word
          key={index}
          word={item.word}
          progress={scrollYProgress}
          // A word starts to lift slightly before the one ahead has finished.
          start={Math.max(0, index / words.length - 0.03)}
          end={Math.min(1, (index + 1) / words.length + 0.02)}
          className={item.accent ? accentClassName : undefined}
          reduce={reduce}
        />
      ))}
    </p>
  );
}
