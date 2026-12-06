import Reveal from "@/components/ui/Reveal";
import {
  destinationExperiences,
  destinationsIntro,
  destinationsStoryContent,
  sectionIds,
} from "@/data/site-content";
import { waterways } from "@/data/story";
import Blob from "./Blob";
import ChapterLabel from "./ChapterLabel";
import OrganicEdge from "./OrganicEdge";
import RoutePoint from "./RoutePoint";
import StoryImage from "./StoryImage";
import shared from "./story.module.css";
import styles from "./ChapterWaterways.module.css";

/**
 * Where the rail sits on small screens for a point inside a stop, which is
 * itself inset by the gutter.
 */
const RAIL = "calc(16px - var(--rail-pad))";

const last = destinationExperiences.length - 1;

/** Plain and distorted frames take turns down the page. */
const frames = [styles.plain, styles.organicA, styles.plain, styles.organicB];

/**
 * Chapter 03: the five waterways, as stops along the route.
 *
 * The line meanders down the middle and stops at each one. Between two stops
 * it tucks behind the corner of one photograph, sweeps across the gap and
 * comes out from behind the next, so it only ever crosses open page.
 */
export default function ChapterWaterways() {
  return (
    <section
      id={sectionIds.destinations}
      className={`${shared.chapter} ${styles.section}`}
      data-route-tone="dark"
    >
      <OrganicEdge variant={1} color="var(--white)" />

      <div className={shared.decor} aria-hidden>
        <Blob shape="b" className={styles.washA} />
        <Blob shape="c" className={styles.washB} morph={false} />
      </div>

      <RoutePoint x="50%" y="0px" />

      <header className={`${shared.shell} ${styles.header}`}>
        {/* Round the left of the heading rather than through it. */}
        <RoutePoint x="7%" y="12%" />
        <RoutePoint x="7%" y="88%" />

        <Reveal>
          <ChapterLabel number={waterways.number}>{waterways.label}</ChapterLabel>
        </Reveal>
        <Reveal index={1}>
          <h2 className={shared.title}>
            {destinationsStoryContent.title} <em>{destinationsStoryContent.accent}</em>
          </h2>
        </Reveal>
        <Reveal index={2}>
          <p className={`${shared.body} ${styles.intro}`}>{destinationsIntro.description}</p>
        </Reveal>
      </header>

      <ol className={`${shared.shell} ${styles.stops}`}>
        {destinationExperiences.map((stop, index) => {
          const flipped = index % 2 === 1;
          // The photograph's side of this row, then of the row below.
          const near = flipped ? "63%" : "37%";
          const far = flipped ? "37%" : "63%";

          return (
            <li key={stop.id} className={`${styles.stop} ${flipped ? styles.flipped : ""}`}>
              <RoutePoint x="50%" y="50%" mx={RAIL} my="1.2rem" node />
              {index < last && (
                <>
                  <RoutePoint x={near} y="calc(100% + var(--row-gap) * 0.24)" mx={RAIL} />
                  <RoutePoint x={far} y="calc(100% + var(--row-gap) * 0.76)" mx={RAIL} />
                </>
              )}

              <Reveal variant="imageReveal" className={styles.media}>
                <StoryImage
                  image={stop.image}
                  sizes="(max-width: 860px) 86vw, 40vw"
                  className={`${styles.frame} ${frames[index % frames.length]}`}
                />
              </Reveal>

              <div className={styles.text}>
                <Reveal>
                  <span className={styles.number} aria-hidden>
                    {stop.number}
                  </span>
                </Reveal>
                <Reveal index={1}>
                  <h3 className={styles.title}>{stop.title}</h3>
                </Reveal>
                {stop.locationLabels && (
                  <Reveal index={2}>
                    <p className={styles.locations}>{stop.locationLabels.join(" · ")}</p>
                  </Reveal>
                )}
                <Reveal index={2}>
                  <p className={shared.body}>{stop.description}</p>
                </Reveal>
                <Reveal index={3}>
                  <ul className={styles.tags}>
                    {stop.services.map((service) => (
                      <li key={service} className={styles.tag}>
                        {service}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </li>
          );
        })}
      </ol>

      <RoutePoint x="50%" y="100%" />
    </section>
  );
}
