"use client";

import { useEffect, useRef } from "react";
import { useInView } from "motion/react";
import type { AnimationItem } from "lottie-web";
import { useReducedMotionSafe } from "@/lib/animations";
import buoy from "@/assets/lottie/buoy.json";
import calendar from "@/assets/lottie/calendar.json";
import kayak from "@/assets/lottie/kayak.json";
import tea from "@/assets/lottie/tea.json";

const animations = { calendar, jacket: buoy, route: kayak, tea } as const;

export type StepAnimationName = keyof typeof animations;

/** A frame partway through each loop that reads well as a still. */
const STILL_FRAME = 40;

interface StepAnimationProps {
  name: StepAnimationName;
  className?: string;
}

/**
 * One of the looping Lottie illustrations for the "With Bougain" steps.
 *
 * The player is loaded on demand and only runs while the illustration is on
 * screen. Under reduced motion it shows a single still frame instead.
 */
export default function StepAnimation({ name, className }: StepAnimationProps) {
  const ref = useRef<HTMLDivElement>(null);
  const itemRef = useRef<AnimationItem | null>(null);
  const reduce = useReducedMotionSafe();
  const inView = useInView(ref, { margin: "15% 0px" });

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    let cancelled = false;

    // The SVG-only build: a fraction of the size of the full player.
    import("lottie-web/build/player/lottie_light").then(({ default: lottie }) => {
      if (cancelled) return;
      itemRef.current = lottie.loadAnimation({
        container,
        renderer: "svg",
        loop: true,
        autoplay: false,
        // The player annotates the data it is given, so hand it a copy.
        animationData: structuredClone(animations[name]),
      });
      itemRef.current.goToAndStop(STILL_FRAME, true);
      container.dispatchEvent(new Event("lottie-ready"));
    });

    return () => {
      cancelled = true;
      itemRef.current?.destroy();
      itemRef.current = null;
    };
  }, [name]);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const sync = () => {
      const item = itemRef.current;
      if (!item) return;
      if (reduce) item.goToAndStop(STILL_FRAME, true);
      else if (inView) item.play();
      else item.pause();
    };

    sync();
    // The player may finish loading after this effect has already run.
    container.addEventListener("lottie-ready", sync);
    return () => container.removeEventListener("lottie-ready", sync);
  }, [inView, reduce]);

  return <div ref={ref} className={className} aria-hidden />;
}
