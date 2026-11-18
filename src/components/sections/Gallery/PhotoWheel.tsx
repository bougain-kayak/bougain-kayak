"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";
import type { GalleryImage } from "@/data/site-content";
import { easePremium, useReducedMotionSafe } from "@/lib/animations";
import styles from "./PhotoWheel.module.css";

/** Always-positive remainder, so angles and indexes wrap in both directions. */
const wrap = (value: number, size: number) => ((value % size) + size) % size;

/** The stretch of the wheel's pass up the screen over which scrolling turns it. */
const SCROLL_FROM = 0.28;
const SCROLL_TO = 0.72;
/** Pointer travel, in px, before a press counts as a drag rather than a tap. */
const DRAG_THRESHOLD = 6;

const pad = (value: number) => String(value).padStart(2, "0");

interface PhotoWheelProps {
  images: GalleryImage[];
  /**
   * The photograph the fullscreen viewer is showing, if it is open. The wheel
   * follows it, so closing the viewer returns to the same photograph.
   */
  syncIndex: number | null;
  onOpen: (index: number) => void;
}

/**
 * A wheel of photographs: the frames ride a ring around a large centre image,
 * and whichever frame is at the top is the one shown in the middle.
 *
 * It turns four ways. Scrolling the page clicks it round one frame at a time;
 * it can be dragged; a frame can be tapped to bring it to the top; and the
 * arrow buttons step it for keyboard users. The centre opens the photograph
 * fullscreen.
 */
export default function PhotoWheel({ images, syncIndex, onOpen }: PhotoWheelProps) {
  const wheelRef = useRef<HTMLDivElement>(null);
  /** Set by a drag, so the click that ends it is not also read as a tap. */
  const draggedRef = useRef(false);
  const reduce = useReducedMotionSafe();
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);

  const count = images.length;
  const step = 360 / count;

  const { scrollYProgress } = useScroll({
    target: wheelRef,
    offset: ["start end", "end start"],
  });
  // Whole frames only: the wheel always comes to rest with one at the top.
  const scrolled = useTransform(scrollYProgress, (progress) => {
    const through = (progress - SCROLL_FROM) / (SCROLL_TO - SCROLL_FROM);
    return Math.round(Math.min(1, Math.max(0, through)) * (count - 1));
  });
  // 1 while the page turns the wheel; 0 under reduced motion, when it only
  // moves if asked to.
  const scrollGain = useMotionValue(1);
  useEffect(() => {
    scrollGain.set(reduce ? 0 : 1);
  }, [reduce, scrollGain]);
  // Extra turn from dragging, tapping a frame or the arrow buttons, in degrees.
  const nudge = useMotionValue(0);

  const target = useTransform(
    [scrolled, scrollGain, nudge],
    ([frames, gain, extra]: number[]) => -frames * step * gain + extra,
  );
  // A little overshoot, so each frame lands like a ratchet catching.
  const eased = useSpring(target, { stiffness: 90, damping: 15, mass: 0.8 });
  // The frames counter-turn, so the photographs stay upright as they travel.
  const uprightEased = useTransform(eased, (value) => -value);
  const uprightTarget = useTransform(target, (value) => -value);
  const turn = reduce ? target : eased;
  const upright = reduce ? uprightTarget : uprightEased;

  // Follow the target, not the eased motion: the centre changes the moment
  // the wheel is asked to turn, and the ring catches up.
  useMotionValueEvent(target, "change", (value) => {
    const index = wrap(Math.round(-value / step), count);
    setActive((current) => (current === index ? current : index));
  });

  const rotateTo = useCallback(
    (index: number) => {
      // The short way round from wherever the wheel is heading now.
      const delta = wrap(-index * step - target.get() + 180, 360) - 180;
      nudge.set(nudge.get() + delta);
    },
    [nudge, step, target],
  );

  useEffect(() => {
    if (syncIndex !== null) rotateTo(syncIndex);
  }, [syncIndex, rotateTo]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const wheel = wheelRef.current;
    if (!wheel) return;

    const box = wheel.getBoundingClientRect();
    const centreX = box.left + box.width / 2;
    const centreY = box.top + box.height / 2;
    const angleAt = (x: number, y: number) =>
      (Math.atan2(y - centreY, x - centreX) * 180) / Math.PI;

    const startX = event.clientX;
    const startY = event.clientY;
    let last = 0;
    let moved = false;
    draggedRef.current = false;

    const handleMove = (move: PointerEvent) => {
      if (!moved) {
        if (Math.hypot(move.clientX - startX, move.clientY - startY) < DRAG_THRESHOLD) return;
        moved = true;
        draggedRef.current = true;
        setDragging(true);
        last = angleAt(move.clientX, move.clientY);
        return;
      }
      const now = angleAt(move.clientX, move.clientY);
      nudge.set(nudge.get() + wrap(now - last + 180, 360) - 180);
      last = now;
    };

    const handleEnd = () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleEnd);
      window.removeEventListener("pointercancel", handleEnd);
      if (!moved) return;
      setDragging(false);
      // Let go between two frames and the wheel settles on the nearer one.
      const current = target.get();
      nudge.set(nudge.get() + Math.round(current / step) * step - current);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleEnd);
    window.addEventListener("pointercancel", handleEnd);
  };

  /** Runs a tap action, unless the press it belongs to was really a drag. */
  const onTap = (action: () => void) => () => {
    if (draggedRef.current) {
      draggedRef.current = false;
      return;
    }
    action();
  };

  const current = images[active];

  return (
    <div className={styles.root}>
      <div
        ref={wheelRef}
        className={`${styles.wheel} ${dragging ? styles.wheelDragging : ""}`}
        onPointerDown={handlePointerDown}
        onDragStart={(event) => event.preventDefault()}
      >
        {/* The rim: a dotted orbit, and a line drawn round it frame by frame. */}
        <svg className={styles.rim} viewBox="0 0 100 100" aria-hidden focusable="false">
          <circle className={styles.orbit} cx="50" cy="50" r="40" />
          <circle
            className={styles.progress}
            cx="50"
            cy="50"
            r="40"
            pathLength={1}
            transform="rotate(-90 50 50)"
            style={{ strokeDashoffset: 1 - (active + 1) / count }}
          />
        </svg>

        <motion.div className={styles.rotor} style={{ rotate: turn }}>
          <svg className={styles.spokes} viewBox="0 0 100 100" aria-hidden focusable="false">
            {images.map((image, index) => (
              <line
                key={image.id}
                x1="50"
                y1="23.6"
                x2="50"
                y2="29.6"
                transform={`rotate(${index * step} 50 50)`}
              />
            ))}
          </svg>

          {images.map((image, index) => (
            <div
              key={image.id}
              className={styles.seat}
              style={{ "--at": `${index * step}deg` } as CSSProperties}
            >
              <motion.button
                type="button"
                className={`${styles.frame} ${index === active ? styles.frameActive : ""}`}
                style={{ rotate: upright }}
                aria-label={`Show photograph ${index + 1} of ${count}`}
                aria-pressed={index === active}
                onClick={onTap(() => rotateTo(index))}
              >
                <span className={styles.frameFace}>
                  <SafeImage
                    src={image.src}
                    alt=""
                    fill
                    sizes="(max-width: 860px) 20vw, 140px"
                    className={styles.image}
                    draggable={false}
                  />
                </span>
              </motion.button>
            </div>
          ))}
        </motion.div>

        <button
          type="button"
          className={styles.hub}
          aria-label={`Open photograph ${active + 1} of ${count} fullscreen`}
          onClick={onTap(() => onOpen(active))}
        >
          <AnimatePresence initial={false}>
            <motion.span
              key={current.id}
              className={styles.hubPhoto}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.6, ease: easePremium }}
            >
              <SafeImage
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 860px) 46vw, 340px"
                className={styles.image}
                draggable={false}
              />
            </motion.span>
          </AnimatePresence>
          <span className={styles.hubIcon} aria-hidden>
            <Maximize2 size={18} />
          </span>
        </button>
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.arrow}
          aria-label="Previous photograph"
          onClick={() => rotateTo(wrap(active - 1, count))}
        >
          <ChevronLeft size={22} aria-hidden />
        </button>
        <p className={styles.counter}>
          <span className={styles.counterNow}>{pad(active + 1)}</span> / {pad(count)}
        </p>
        <button
          type="button"
          className={styles.arrow}
          aria-label="Next photograph"
          onClick={() => rotateTo(wrap(active + 1, count))}
        >
          <ChevronRight size={22} aria-hidden />
        </button>
      </div>
    </div>
  );
}
