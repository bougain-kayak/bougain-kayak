"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import AnchorLink from "@/components/ui/AnchorLink";
import Button from "@/components/ui/Button";
import SafeImage from "@/components/ui/SafeImage";
import { experienceHref, hasExperiencePage } from "@/data/experiences";
import { experiences, sectionIds } from "@/data/site-content";
import { chooseWater } from "@/data/story";
import { useIsDesktopViewport, useReducedMotionSafe } from "@/lib/animations";
import { WAVE_VIEWBOX, waves } from "@/lib/shapes";
import Blob from "./Blob";
import ChapterLabel from "./ChapterLabel";
import OrganicEdge from "./OrganicEdge";
import styles from "./ChapterExperiences.module.css";

/** How far the thread runs above and below the cards, in px. */
const THREAD_MARGIN = 40;
/** Radius of the turn the thread makes into and out of a gap, in px. */
const THREAD_TURN = 34;
/** How far the thread runs on before the first card and after the last. */
const THREAD_LEAD = 260;
/** Where across the screen the tip of the thread rides, as a fraction. */
const THREAD_FOCUS = 0.74;

interface Layout {
  /** How far the strip has to travel to bring its end on screen. */
  distance: number;
  width: number;
  height: number;
  /** The thread woven over and under the cards. */
  d: string;
}

const emptyLayout: Layout = { distance: 0, width: 0, height: 0, d: "" };

/**
 * A line threaded through the strip: over one card, down through the gap,
 * under the next. Cards sit above it, so it shows only where it is in the
 * open.
 */
function buildThread(strip: HTMLElement): string {
  const cards = Array.from(strip.querySelectorAll<HTMLElement>("[data-thread-card]"));
  if (cards.length === 0) return "";

  const first = cards[0];
  const over = first.offsetTop - THREAD_MARGIN;
  const under = first.offsetTop + first.offsetHeight + THREAD_MARGIN;
  const gap = cards.length > 1 ? cards[1].offsetLeft - (first.offsetLeft + first.offsetWidth) : 48;

  // The middle of the gap before each card, and of the one after the last.
  const crossings = cards.map((card) => card.offsetLeft - gap / 2);
  const lastCard = cards[cards.length - 1];
  crossings.push(lastCard.offsetLeft + lastCard.offsetWidth + gap / 2);

  // Each crossing runs straight down the middle of a gap, where it can be
  // seen, with a rounded turn on to the level above or below the cards.
  const turn = Math.min(THREAD_TURN, THREAD_MARGIN);
  let level = under;
  let d = `M${Math.round(crossings[0] - THREAD_LEAD)},${level}`;
  for (const crossing of crossings) {
    const x = Math.round(crossing);
    const next = level === under ? over : under;
    const toward = next < level ? -1 : 1;
    d +=
      ` L${x - turn},${level} Q${x},${level} ${x},${level + toward * turn}` +
      ` L${x},${next - toward * turn} Q${x},${next} ${x + turn},${next}`;
    level = next;
  }
  // A shorter run-out, so the thread is fully drawn when the strip comes to rest.
  d += ` L${Math.round(crossings[crossings.length - 1] + THREAD_LEAD * 0.55)},${level}`;
  return d;
}

/**
 * Chapter 06: every way onto the water. On wide screens the chapter pins and
 * vertical scrolling drifts the cards sideways; elsewhere it is an ordinary
 * swipeable row.
 */
export default function ChapterExperiences() {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<SVGPathElement>(null);
  /** Stage width, refreshed by the measurement pass — see `paintThread`. */
  const stageWidthRef = useRef(0);
  const samplesRef = useRef<{ total: number; xs: Float32Array; lengths: Float32Array } | null>(
    null,
  );

  const reduce = useReducedMotionSafe();
  const desktop = useIsDesktopViewport();
  const pinned = desktop && !reduce;
  const [measured, setLayout] = useState<Layout>(emptyLayout);
  // A measurement taken while pinned means nothing once the row is swipeable.
  const layout = pinned ? measured : emptyLayout;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  // Zero whenever the chapter is not pinned, which also keeps the strip still.
  const distance = useMotionValue(0);
  const x = useTransform(
    [scrollYProgress, distance],
    ([progress, travel]: number[]) => -progress * travel,
  );
  // The shapes behind drift the same way, far more slowly.
  const backdropX = useTransform(x, (value) => value * 0.12);

  // Measure the strip, and weave the thread through wherever the cards are.
  useEffect(() => {
    const stage = stageRef.current;
    const strip = stripRef.current;
    if (!stage || !strip || !pinned) return;

    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        stageWidthRef.current = stage.clientWidth;
        const next: Layout = {
          distance: Math.max(0, strip.scrollWidth - stageWidthRef.current),
          width: strip.scrollWidth,
          height: strip.offsetHeight,
          d: buildThread(strip),
        };
        setLayout((current) =>
          current.distance === next.distance &&
          current.width === next.width &&
          current.height === next.height &&
          current.d === next.d
            ? current
            : next,
        );
      });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(strip);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [pinned]);

  const paintThread = useCallback(() => {
    const path = threadRef.current;
    const samples = samplesRef.current;
    if (!path || !samples) return;

    // The tip stays at a fixed place on screen while the strip slides under
    // it. The stage width comes from the measurement pass rather than being
    // read here: a `clientWidth` in a scroll painter forces a layout on
    // every frame the strip moves.
    const tip = -x.get() + stageWidthRef.current * THREAD_FOCUS;
    const { xs, lengths, total } = samples;
    let low = 0;
    let high = xs.length - 1;
    while (low < high) {
      const middle = (low + high) >> 1;
      if (xs[middle] < tip) low = middle + 1;
      else high = middle;
    }
    const length = tip <= xs[0] ? 0 : tip >= xs[xs.length - 1] ? total : lengths[low];
    path.style.strokeDashoffset = String(total - length);
  }, [x]);

  useLayoutEffect(() => {
    distance.set(layout.distance);

    const path = threadRef.current;
    if (!path || !layout.d) {
      samplesRef.current = null;
      return;
    }
    const total = path.getTotalLength();
    const count = Math.max(2, Math.ceil(total / 10) + 1);
    const xs = new Float32Array(count);
    const lengths = new Float32Array(count);
    for (let index = 0; index < count; index += 1) {
      const length = Math.min(total, index * 10);
      xs[index] = path.getPointAtLength(length).x;
      lengths[index] = length;
    }
    samplesRef.current = { total, xs, lengths };
    path.style.strokeDasharray = `${total} ${total}`;
    paintThread();
  }, [layout, distance, paintThread]);

  useMotionValueEvent(x, "change", paintThread);

  const trackStyle = { "--distance": `${layout.distance}px` } as CSSProperties;

  return (
    <section
      id={sectionIds.experiences}
      ref={trackRef}
      className={styles.track}
      style={layout.distance ? trackStyle : undefined}
    >
      <OrganicEdge variant={1} color="var(--burgundy)" mirror />

      <div ref={stageRef} className={styles.stage}>
        <motion.div className={styles.backdrop} style={{ x: backdropX }} aria-hidden>
          <Blob shape="a" className={styles.backdropA} morph={false} />
          <Blob shape="d" className={styles.backdropB} morph={false} />
          <Blob shape="c" className={styles.backdropC} morph={false} />
        </motion.div>

        <motion.div ref={stripRef} className={styles.strip} style={{ x }}>
          {layout.d && (
            <svg
              className={styles.thread}
              width={layout.width}
              height={layout.height}
              aria-hidden
              focusable="false"
            >
              <path className={styles.threadTrail} d={layout.d} />
              <path ref={threadRef} className={styles.threadLine} d={layout.d} />
            </svg>
          )}

          <div className={styles.intro}>
            <ChapterLabel number={chooseWater.number} light>
              {chooseWater.label}
            </ChapterLabel>
            <h2 className={styles.title}>
              {chooseWater.title} <em>{chooseWater.accent}</em>
            </h2>
            <p className={styles.lead}>{chooseWater.lead}</p>
            <p className={styles.hint}>
              {chooseWater.hint}
              <ArrowRight size={16} aria-hidden />
            </p>
          </div>

          <ul className={styles.cards}>
            {experiences.map((experience, index) => (
              <li key={experience.id} className={styles.card} data-thread-card="">
                <AnchorLink href={experienceHref(experience)} className={styles.cardLink}>
                  <SafeImage
                    src={experience.image.src}
                    alt={experience.image.alt}
                    fill
                    sizes="(max-width: 1023px) 78vw, 30vw"
                    className={styles.cardImage}
                  />
                  <span className={styles.cardShade} aria-hidden />
                  <span className={styles.cardTop}>
                    <span className={styles.category}>{experience.category}</span>
                    <span className={styles.count} aria-hidden>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className={styles.cardBody}>
                    <span className={styles.cardTitle}>{experience.title}</span>
                    <span className={styles.cardDescription}>{experience.description}</span>
                    <span className={styles.cardCta}>
                      {hasExperiencePage(experience) ? "Explore" : "Enquire"}
                      <ArrowUpRight size={17} aria-hidden />
                    </span>
                  </span>
                </AnchorLink>
              </li>
            ))}
          </ul>

          <div className={styles.outro}>
            <h3 className={styles.outroTitle}>{chooseWater.outro.title}</h3>
            <p className={styles.outroDetail}>{chooseWater.outro.detail}</p>
            <Button href={chooseWater.outro.cta.href} variant="light">
              {chooseWater.outro.cta.label}
            </Button>
          </div>
        </motion.div>
      </div>

      <svg
        className={styles.exitEdge}
        viewBox={WAVE_VIEWBOX}
        preserveAspectRatio="none"
        aria-hidden
        focusable="false"
      >
        <path d={waves[2]} fill="currentColor" />
      </svg>
    </section>
  );
}
