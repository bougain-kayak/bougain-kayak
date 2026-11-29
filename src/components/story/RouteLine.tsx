"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { useMotionValue, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useReducedMotionSafe } from "@/lib/animations";
import styles from "./RouteLine.module.css";

/** How far down the viewport the tip of the line rides, as a fraction. */
const FOCUS = 0.62;
/** Distance between lookup samples along the path, in px. */
const SAMPLE = 8;
/** Radius of a flourish loop, in px. */
const LOOP_RADIUS = 34;

type Tone = "dark" | "light";

interface Point {
  x: number;
  y: number;
  node: boolean;
  /** 1 loops to the right of the point, -1 to the left, 0 not at all. */
  loop: number;
}

interface Geometry {
  width: number;
  height: number;
  d: string;
  nodes: { x: number; y: number }[];
  stops: { offset: number; tone: Tone }[];
}

/**
 * The path, pre-walked once per layout.
 *
 * `getPointAtLength` costs the browser a walk over every segment of the
 * path, and this one spans the whole page. Calling it while scrolling —
 * twice a frame, to place and angle the kayak — was the single most
 * expensive thing on the landing page. Sampling up front turns that into
 * two array lookups.
 */
interface Lookup {
  total: number;
  /** Running maximum of y along the path: non-decreasing, so searchable. */
  keys: Float32Array;
  lengths: Float32Array;
  /** Sampled points, one every `SAMPLE` px, so index = length / SAMPLE. */
  xs: Float32Array;
  ys: Float32Array;
  nodeLengths: number[];
}

/** Point `length` px along the path, interpolated between two samples. */
function sampleAt(lookup: Lookup, length: number) {
  const { xs, ys } = lookup;
  const last = xs.length - 1;
  const position = Math.max(0, Math.min(last, length / SAMPLE));
  const index = Math.min(last - 1, Math.floor(position));
  const mix = position - index;
  return {
    x: xs[index] + (xs[index + 1] - xs[index]) * mix,
    y: ys[index] + (ys[index + 1] - ys[index]) * mix,
  };
}

const round = (value: number) => Math.round(value * 10) / 10;

/**
 * Layout position of an element inside the container. Walks `offsetParent`
 * rather than reading a bounding box, so reveal transforms on the way up do
 * not move the line.
 */
function offsetWithin(element: HTMLElement, container: HTMLElement) {
  let x = 0;
  let y = 0;
  let current: HTMLElement | null = element;
  while (current && current !== container) {
    x += current.offsetLeft;
    y += current.offsetTop;
    current = current.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

/**
 * A smooth path through the points. Every point is passed heading straight
 * down, so consecutive points at different x values join with an S-curve and
 * the line as a whole reads as a meander.
 */
function buildPath(points: Point[]): string {
  if (points.length < 2) return "";

  let d = `M${round(points[0].x)},${round(points[0].y)}`;
  for (let index = 1; index < points.length; index += 1) {
    const from = points[index - 1];
    const to = points[index];
    const handle = (to.y - from.y) / 2;
    d += ` C${round(from.x)},${round(from.y + handle)} ${round(to.x)},${round(to.y - handle)} ${round(to.x)},${round(to.y)}`;

    if (to.loop !== 0) {
      const sweep = to.loop > 0 ? 0 : 1;
      const span = 2 * LOOP_RADIUS * Math.sign(to.loop);
      d += ` a${LOOP_RADIUS},${LOOP_RADIUS} 0 1 ${sweep} ${span},0 a${LOOP_RADIUS},${LOOP_RADIUS} 0 1 ${sweep} ${-span},0`;
    }
  }
  return d;
}

function measure(container: HTMLElement): Geometry {
  const width = container.offsetWidth;
  const height = container.offsetHeight;

  const points: Point[] = [];
  for (const element of container.querySelectorAll<HTMLElement>("[data-route-point]")) {
    // `display: none` points belong to another breakpoint.
    if (element.offsetParent === null) continue;
    const { x, y } = offsetWithin(element, container);
    points.push({
      x,
      y,
      node: element.dataset.node !== undefined,
      loop: Number(element.dataset.loop) || 0,
    });
  }

  // The line changes colour where the background does. Each section says
  // which tone the line needs; the change is spread across that section's
  // wavy top edge, so the line is never the same colour as what is under it.
  const stops: Geometry["stops"] = [];
  let previous: Tone | null = null;
  for (const section of container.querySelectorAll<HTMLElement>("[data-route-tone]")) {
    const tone: Tone = section.dataset.routeTone === "light" ? "light" : "dark";
    if (previous === null) {
      stops.push({ offset: 0, tone });
    } else if (tone !== previous) {
      const top = offsetWithin(section, container).y;
      const edge = section.querySelector<SVGElement>(":scope > [data-route-edge]");
      const edgeHeight = edge ? edge.getBoundingClientRect().height : 0;
      stops.push(
        { offset: Math.max(0, (top - edgeHeight) / height), tone: previous },
        { offset: Math.min(1, top / height), tone },
      );
    }
    previous = tone;
  }
  if (stops.length === 0) stops.push({ offset: 0, tone: "dark" });

  return {
    width,
    height,
    d: buildPath(points),
    nodes: points.filter((point) => point.node).map(({ x, y }) => ({ x, y })),
    stops,
  };
}

function sameGeometry(a: Geometry | null, b: Geometry) {
  return (
    a !== null &&
    a.width === b.width &&
    a.height === b.height &&
    a.d === b.d &&
    JSON.stringify(a.stops) === JSON.stringify(b.stops)
  );
}

interface RouteLineProps {
  /** The element the line is drawn across. Must be `position: relative`. */
  containerRef: RefObject<HTMLElement | null>;
}

/**
 * The route: one continuous line that draws itself down the page as it is
 * scrolled, with a small kayak riding its tip.
 *
 * Chapters place invisible `RoutePoint` markers in their own layout, and the
 * line is rebuilt from wherever those end up, so it follows the content at
 * every width without a hand-tuned path per breakpoint. It sits above section
 * backgrounds and below section content, which is why chapters keep their
 * content in an explicit `z-index: 2` layer.
 */
export default function RouteLine({ containerRef }: RouteLineProps) {
  const gradientId = `route-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const reduce = useReducedMotionSafe();
  const [geometry, setGeometry] = useState<Geometry | null>(null);

  const pathRef = useRef<SVGPathElement>(null);
  const markerRef = useRef<SVGGElement>(null);
  const nodesRef = useRef<SVGGElement>(null);
  const lookupRef = useRef<Lookup | null>(null);
  /** Last painted states, so `paint` can skip writes that change nothing. */
  const shownRef = useRef(false);
  const markerShownRef = useRef(false);
  const passedRef = useRef(0);
  /** Container top in document space — see `follow`. */
  const topRef = useRef(0);

  const { scrollY } = useScroll();
  const target = useMotionValue(0);
  // A little lag behind the scroll: the line follows the reader rather than
  // being welded to the scrollbar, and loops play out as a quick flourish.
  const drawn = useSpring(target, { stiffness: 170, damping: 30, mass: 0.6 });

  const paint = useCallback(
    (length: number) => {
      const path = pathRef.current;
      const lookup = lookupRef.current;
      if (!path || !lookup) return;

      const value = Math.max(0, Math.min(lookup.total, length));
      path.style.strokeDashoffset = String(lookup.total - value);

      // Style writes are only cheap when they actually change something:
      // reassigning the same value still dirties the element for the next
      // style recalculation, every frame.
      const lineShown = value > 1;
      if (lineShown !== shownRef.current) {
        shownRef.current = lineShown;
        path.style.opacity = lineShown ? "1" : "0";
      }

      const marker = markerRef.current;
      if (marker) {
        const visible = !reduce && value > 6;
        if (visible !== markerShownRef.current) {
          markerShownRef.current = visible;
          marker.style.opacity = visible ? "1" : "0";
        }
        if (visible) {
          const head = sampleAt(lookup, value);
          const tail = sampleAt(lookup, Math.max(0, value - 4));
          const angle = (Math.atan2(head.y - tail.y, head.x - tail.x) * 180) / Math.PI;
          marker.setAttribute(
            "transform",
            `translate(${head.x.toFixed(1)} ${head.y.toFixed(1)}) rotate(${angle.toFixed(1)})`,
          );
        }
      }

      // The tip only ever moves past one node at a time, so touching every
      // node on every frame was eight DOM writes to say nothing.
      const nodes = nodesRef.current?.children;
      if (nodes) {
        let passed = 0;
        while (passed < nodes.length && value >= lookup.nodeLengths[passed] - 2) passed += 1;
        if (passed !== passedRef.current) {
          const from = Math.min(passed, passedRef.current);
          const to = Math.max(passed, passedRef.current);
          for (let index = from; index < to; index += 1) {
            nodes[index].toggleAttribute("data-passed", index < passed);
          }
          passedRef.current = passed;
        }
      }
    },
    [reduce],
  );

  /** Path length at which the line first reaches a given y in the container. */
  const lengthAt = useCallback((y: number) => {
    const lookup = lookupRef.current;
    if (!lookup) return 0;
    const { keys, lengths, total } = lookup;
    const last = keys.length - 1;
    if (y <= keys[0]) return 0;
    if (y >= keys[last]) return total;

    let low = 0;
    let high = last;
    while (low < high) {
      const middle = (low + high) >> 1;
      if (keys[middle] < y) low = middle + 1;
      else high = middle;
    }
    const before = keys[low - 1];
    const after = keys[low];
    const mix = after > before ? (y - before) / (after - before) : 1;
    return lengths[low - 1] + (lengths[low] - lengths[low - 1]) * mix;
  }, []);

  const follow = useCallback(
    (jump = false) => {
      const container = containerRef.current;
      const lookup = lookupRef.current;
      if (!container || !lookup) return;

      // `getBoundingClientRect()` here forced a full layout on every scroll
      // event, immediately after `paint` had dirtied the SVG — the classic
      // read-after-write thrash. The container's position in the document
      // only changes when the layout does, so it is cached by `measure`.
      const next = reduce
        ? lookup.total
        : lengthAt(window.innerHeight * FOCUS - (topRef.current - scrollY.get()));
      target.set(next);
      if (jump || reduce) {
        drawn.jump(next);
        paint(next);
      }
    },
    [containerRef, drawn, lengthAt, paint, reduce, scrollY, target],
  );

  // Rebuild the line whenever the layout it is drawn across changes.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        topRef.current = container.getBoundingClientRect().top + window.scrollY;
        const next = measure(container);
        setGeometry((current) => (sameGeometry(current, next) ? current : next));
      });
    };

    const observer = new ResizeObserver(schedule);
    observer.observe(container);
    window.addEventListener("resize", schedule);
    document.fonts?.ready.then(schedule).catch(() => {});
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [containerRef]);

  // Sample the new path once, so scrolling only ever does a binary search.
  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path || !geometry || !geometry.d) {
      lookupRef.current = null;
      return;
    }

    const total = path.getTotalLength();
    const count = Math.max(2, Math.ceil(total / SAMPLE) + 1);
    const keys = new Float32Array(count);
    const lengths = new Float32Array(count);
    const xs = new Float32Array(count);
    const ys = new Float32Array(count);
    const nearest = geometry.nodes.map(() => ({ distance: Infinity, length: 0 }));

    let deepest = -Infinity;
    for (let index = 0; index < count; index += 1) {
      const length = Math.min(total, index * SAMPLE);
      const point = path.getPointAtLength(length);
      deepest = Math.max(deepest, point.y);
      keys[index] = deepest;
      lengths[index] = length;
      xs[index] = point.x;
      ys[index] = point.y;

      for (let node = 0; node < nearest.length; node += 1) {
        const dx = point.x - geometry.nodes[node].x;
        const dy = point.y - geometry.nodes[node].y;
        const distance = dx * dx + dy * dy;
        if (distance < nearest[node].distance) nearest[node] = { distance, length };
      }
    }

    lookupRef.current = {
      total,
      keys,
      lengths,
      xs,
      ys,
      nodeLengths: nearest.map((entry) => entry.length),
    };
    path.style.strokeDasharray = `${total} ${total}`;

    // The nodes are re-rendered with the new geometry, and `data-passed` is
    // ours rather than React's, so the diff in `paint` has to start level.
    const nodes = nodesRef.current?.children;
    if (nodes) {
      for (let index = 0; index < nodes.length; index += 1) {
        nodes[index].removeAttribute("data-passed");
      }
    }
    passedRef.current = 0;

    follow(true);
  }, [geometry, follow]);

  useMotionValueEvent(scrollY, "change", () => follow());
  useMotionValueEvent(drawn, "change", paint);

  if (!geometry || !geometry.d) return null;

  const stroke = `url(#${gradientId})`;

  return (
    <svg
      className={styles.svg}
      width={geometry.width}
      height={geometry.height}
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      aria-hidden
      focusable="false"
    >
      <defs>
        <linearGradient
          id={gradientId}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="0"
          y2={geometry.height}
        >
          {geometry.stops.map((stop, index) => (
            <stop
              key={index}
              offset={stop.offset}
              className={stop.tone === "light" ? styles.stopLight : styles.stopDark}
            />
          ))}
        </linearGradient>
      </defs>

      {/* The route still ahead, as a dotted trail. */}
      <path className={styles.trail} d={geometry.d} stroke={stroke} />
      {/* The route already paddled. */}
      <path ref={pathRef} className={styles.line} d={geometry.d} stroke={stroke} />

      <g ref={nodesRef}>
        {geometry.nodes.map((node, index) => (
          <g key={index} className={styles.node} transform={`translate(${node.x} ${node.y})`}>
            <circle className={styles.nodeRing} r="9" />
            <circle className={styles.nodeDot} r="3.5" />
          </g>
        ))}
      </g>

      <g ref={markerRef} className={styles.marker}>
        <g className={styles.markerBody}>
          <circle className={styles.markerPulse} r="17" />
          <circle className={styles.markerDisc} r="17" />
          <path className={styles.kayakHull} d="M-13,0 C-7,-5 7,-5 13,0 C7,5 -7,5 -13,0 Z" />
          <ellipse className={styles.kayakSeat} rx="3.4" ry="2.1" />
          <g className={styles.kayakPaddle}>
            <line x1="0" y1="-10" x2="0" y2="10" />
            <ellipse cx="0" cy="-10.5" rx="1.8" ry="2.9" />
            <ellipse cx="0" cy="10.5" rx="1.8" ry="2.9" />
          </g>
        </g>
      </g>
    </svg>
  );
}
