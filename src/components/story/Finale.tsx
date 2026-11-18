import Contact from "@/components/sections/Contact/Contact";
import Reveal from "@/components/ui/Reveal";
import { finale } from "@/data/story";
import { WAVE_VIEWBOX, waves } from "@/lib/shapes";
import Blob from "./Blob";
import ChapterLabel from "./ChapterLabel";
import Drift from "./Drift";
import OrganicEdge from "./OrganicEdge";
import RoutePoint from "./RoutePoint";
import shared from "./story.module.css";
import styles from "./Finale.module.css";

/**
 * The last chapter: the logo pink again, the route line coming in to land,
 * and the enquiry form at the end of it.
 */
export default function Finale() {
  return (
    <section
      className={`${shared.chapter} ${shared.onRose} ${styles.section}`}
      data-route-tone="light"
    >
      <OrganicEdge variant={0} color="var(--burgundy)" mirror />

      <div className={shared.decor} aria-hidden>
        <Drift className={styles.shapeA} distance={-60} turn={6}>
          <Blob shape="b" className={styles.shape} />
        </Drift>
        <Drift className={styles.shapeB} distance={-120} turn={-12}>
          <Blob shape="d" className={styles.shape} morph={false} />
        </Drift>
        <Drift className={styles.shapeC} distance={-40} turn={8}>
          <Blob shape="e" className={styles.shape} morph={false} />
        </Drift>
      </div>

      <RoutePoint x="2.6%" y="0px" />

      <div className={`${shared.shell} ${styles.lead}`}>
        {/* Down the left of the closing line, then in to the middle. */}
        <RoutePoint x="5%" y="96%" />

        <Reveal>
          <ChapterLabel number={finale.number} light>
            {finale.label}
          </ChapterLabel>
        </Reveal>
        <Reveal index={1}>
          <h2 className={shared.title}>
            {finale.title} <em>{finale.accent}</em>
          </h2>
        </Reveal>
        <Reveal index={2}>
          <p className={`${shared.lead} ${styles.leadText}`}>{finale.lead}</p>
        </Reveal>
      </div>

      {/* Where the route comes in to land: one last turn, then the form. */}
      <div className={styles.dock}>
        <RoutePoint x="50%" y="48%" loop="right" />
        <RoutePoint x="50%" y="100%" node />
      </div>

      <div className={shared.content}>
        <Contact tone="rose" />
      </div>

      <svg
        className={styles.footerEdge}
        viewBox={WAVE_VIEWBOX}
        preserveAspectRatio="none"
        aria-hidden
        focusable="false"
      >
        <path d={waves[1]} fill="currentColor" />
      </svg>
    </section>
  );
}
