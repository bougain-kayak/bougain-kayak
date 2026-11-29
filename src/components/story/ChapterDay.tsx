"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import SafeImage from "@/components/ui/SafeImage";
import { dayOnWater } from "@/data/story";
import { useReducedMotionSafe } from "@/lib/animations";
import { WAVE_VIEWBOX, waves } from "@/lib/shapes";
import ChapterLabel from "./ChapterLabel";
import OrganicEdge from "./OrganicEdge";
import styles from "./ChapterDay.module.css";

const scenes = dayOnWater.scenes;
const COUNT = scenes.length;
const SPAN = 1 / COUNT;
/** How much of the scroll a scene spends arriving or leaving. */
const FADE = 0.06;
/** Distance between arc samples, in px — see `paintSun`. */
const ARC_SAMPLE = 8;

type Scene = (typeof scenes)[number];

function ScenePlate({
  scene,
  index,
  progress,
}: {
  scene: Scene;
  index: number;
  progress: MotionValue<number>;
}) {
  // Ranges stay inside 0–1: scroll-linked styles are handed to the browser's
  // own scroll timeline, which rejects offsets outside it.
  const start = index * SPAN;
  const arrive = Math.max(0, start - FADE);
  const leave = Math.min(1, start + SPAN + FADE);
  // The first plate is simply there; the rest fade up over the one before.
  const opacity = useTransform(progress, [arrive, start + FADE], [index === 0 ? 1 : 0, 1]);
  // Every plate keeps settling for as long as it is on screen.
  const scale = useTransform(progress, [arrive, leave], [1.16, 1.02]);

  return (
    <motion.div className={styles.plate} style={{ opacity, scale }}>
      <SafeImage src={scene.image.src} alt={scene.image.alt} fill sizes="100vw" className={styles.plateImage} />
    </motion.div>
  );
}

function SceneText({
  scene,
  index,
  progress,
}: {
  scene: Scene;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index * SPAN;
  const end = start + SPAN;
  const first = index === 0;
  const final = index === COUNT - 1;
  const range = [start, start + FADE, end - FADE, end];
  const opacity = useTransform(progress, range, [first ? 1 : 0, 1, 1, final ? 1 : 0]);
  const y = useTransform(progress, range, [first ? 0 : 48, 0, 0, final ? 0 : -48]);

  return (
    <motion.div className={styles.sceneText} style={{ opacity, y }}>
      <p className={styles.marker}>
        <span>{scene.marker}</span>
        <span className={styles.markerRule} aria-hidden />
        <span>
          {String(index + 1).padStart(2, "0")} / {String(COUNT).padStart(2, "0")}
        </span>
      </p>
      <h3 className={styles.sceneTitle}>{scene.title}</h3>
      <p className={styles.sceneDescription}>{scene.description}</p>
    </motion.div>
  );
}

/** The next chapter's colour, rising over the bottom of the scene as it leaves. */
function ExitEdge() {
  return (
    <svg
      className={styles.exitEdge}
      viewBox={WAVE_VIEWBOX}
      preserveAspectRatio="none"
      aria-hidden
      focusable="false"
    >
      <path d={waves[0]} fill="currentColor" />
    </svg>
  );
}

function PinnedDay() {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const arcRef = useRef<SVGPathElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(() => {
      setSize({ width: stage.offsetWidth, height: stage.offsetHeight });
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  /*
   * The sun rides the tip of its own arc, so the line is drawn by the day.
   *
   * The arc only changes when the stage is resized, so it is walked once
   * there and sampled into a table. Measuring it per scroll event —
   * `getTotalLength` plus `getPointAtLength`, both of which make the
   * browser walk the curve — put SVG geometry work on every frame of the
   * pinned scene.
   */
  const samplesRef = useRef<{ total: number; xs: Float32Array; ys: Float32Array } | null>(null);

  const paintSun = useCallback((progress: number) => {
    const arc = arcRef.current;
    const sun = sunRef.current;
    const samples = samplesRef.current;
    if (!arc || !sun || !samples) return;

    const { total, xs, ys } = samples;
    const along = total * (0.05 + 0.9 * progress);
    const last = xs.length - 1;
    const position = Math.max(0, Math.min(last, along / ARC_SAMPLE));
    const index = Math.min(last - 1, Math.floor(position));
    const mix = position - index;
    const x = xs[index] + (xs[index + 1] - xs[index]) * mix;
    const y = ys[index] + (ys[index + 1] - ys[index]) * mix;

    arc.style.strokeDashoffset = String(total - along);
    sun.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  }, []);

  useMotionValueEvent(scrollYProgress, "change", paintSun);

  useLayoutEffect(() => {
    const arc = arcRef.current;
    const total = arc?.getTotalLength() ?? 0;
    if (!arc || !total) {
      samplesRef.current = null;
      return;
    }

    const count = Math.max(2, Math.ceil(total / ARC_SAMPLE) + 1);
    const xs = new Float32Array(count);
    const ys = new Float32Array(count);
    for (let index = 0; index < count; index += 1) {
      const point = arc.getPointAtLength(Math.min(total, index * ARC_SAMPLE));
      xs[index] = point.x;
      ys[index] = point.y;
    }

    samplesRef.current = { total, xs, ys };
    // Static for the life of this arc, so it is set here and not per frame.
    arc.style.strokeDasharray = `${total} ${total}`;
    paintSun(scrollYProgress.get());
  }, [size, paintSun, scrollYProgress]);

  // Letterbox bars close in as the scene takes the screen, and open to leave.
  const barScale = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);
  const sunColor = useTransform(scrollYProgress, [0, 0.5, 1], ["#ffc98a", "#fff3d6", "#ff9a5c"]);
  const meterScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Low at both ends, high in the middle. Narrow screens get a flatter arc so
  // it clears the chapter heading.
  const { width, height } = size;
  const narrow = width < 700;
  const ends = height * (narrow ? 0.56 : 0.52);
  const peak = height * (narrow ? 0.34 : 0.24);
  const arc = width
    ? `M${width * 0.04},${ends} Q${width * 0.5},${2 * peak - ends} ${width * 0.96},${ends}`
    : "";

  return (
    <section ref={trackRef} className={styles.track} style={{ height: `${(COUNT + 1) * 100}svh` }}>
      <OrganicEdge variant={2} color="var(--burgundy-deep)" />

      <div ref={stageRef} className={styles.stage}>
        {scenes.map((scene, index) => (
          <ScenePlate key={scene.id} scene={scene} index={index} progress={scrollYProgress} />
        ))}
        <div className={styles.shade} aria-hidden />
        <div className={styles.grain} aria-hidden />

        <svg className={styles.arc} aria-hidden focusable="false">
          <path className={styles.arcTrail} d={arc} />
          <path ref={arcRef} className={styles.arcLine} d={arc} />
        </svg>
        <motion.div ref={sunRef} className={styles.sun} style={{ color: sunColor }} aria-hidden />

        <motion.div
          className={`${styles.bar} ${styles.barTop}`}
          style={{ scaleY: barScale }}
          aria-hidden
        />
        <motion.div
          className={`${styles.bar} ${styles.barBottom}`}
          style={{ scaleY: barScale }}
          aria-hidden
        />

        <div className={styles.head}>
          <ChapterLabel number={dayOnWater.number} light>
            {dayOnWater.label}
          </ChapterLabel>
          <h2 className={styles.headTitle}>
            {dayOnWater.title} <em>{dayOnWater.accent}</em>
          </h2>
        </div>

        <div className={styles.texts}>
          {scenes.map((scene, index) => (
            <SceneText key={scene.id} scene={scene} index={index} progress={scrollYProgress} />
          ))}
        </div>

        <div className={styles.meter} aria-hidden>
          <motion.span className={styles.meterFill} style={{ scaleY: meterScale }} />
        </div>
      </div>

      <ExitEdge />
    </section>
  );
}

/** Reduced motion: the same three scenes, laid out to be read rather than played. */
function StaticDay() {
  return (
    <section className={`${styles.track} ${styles.trackStatic}`}>
      <OrganicEdge variant={2} color="var(--burgundy-deep)" />

      <div className={styles.staticInner}>
        <div className={styles.staticHead}>
          <ChapterLabel number={dayOnWater.number} light>
            {dayOnWater.label}
          </ChapterLabel>
          <h2 className={styles.headTitle}>
            {dayOnWater.title} <em>{dayOnWater.accent}</em>
          </h2>
        </div>

        <ol className={styles.staticList}>
          {scenes.map((scene) => (
            <li key={scene.id} className={styles.staticScene}>
              <div className={styles.staticMedia}>
                <SafeImage
                  src={scene.image.src}
                  alt={scene.image.alt}
                  fill
                  sizes="(max-width: 860px) 100vw, 33vw"
                  className={styles.plateImage}
                />
              </div>
              <p className={styles.marker}>{scene.marker}</p>
              <h3 className={styles.staticTitle}>{scene.title}</h3>
              <p className={styles.sceneDescription}>{scene.description}</p>
            </li>
          ))}
        </ol>
      </div>

      <ExitEdge />
    </section>
  );
}

/**
 * Chapter 04: a day on the water, played as a pinned scene. Scrolling moves
 * the sun along its arc from first light to golden hour, and the photograph
 * and the words change with it.
 */
export default function ChapterDay() {
  const reduce = useReducedMotionSafe();
  return reduce ? <StaticDay /> : <PinnedDay />;
}
