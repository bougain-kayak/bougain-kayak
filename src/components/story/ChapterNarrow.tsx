import Reveal from "@/components/ui/Reveal";
import { narrowWater } from "@/data/story";
import Blob from "./Blob";
import ChapterLabel from "./ChapterLabel";
import Drift from "./Drift";
import OrganicEdge from "./OrganicEdge";
import RoutePoint from "./RoutePoint";
import StoryImage from "./StoryImage";
import shared from "./story.module.css";
import styles from "./ChapterNarrow.module.css";

/**
 * Chapter 02: why a kayak. A full screen of the logo pink, with distorted
 * white shapes carrying the photography.
 */
export default function ChapterNarrow() {
  return (
    <section
      className={`${shared.chapter} ${shared.onRose} ${styles.section}`}
      data-route-tone="light"
    >
      <OrganicEdge variant={0} color="var(--burgundy)" />

      <div className={shared.decor} aria-hidden>
        <Drift className={styles.floatA} distance={-70} turn={8}>
          <Blob shape="c" className={styles.shape} />
        </Drift>
        <Drift className={styles.floatB} distance={-130} turn={-14}>
          <Blob shape="d" className={styles.shape} morph={false} />
        </Drift>
        <Drift className={styles.floatC} distance={-40} turn={10}>
          <Blob shape="e" className={styles.shape} morph={false} />
        </Drift>
      </div>

      {/* Down the gap between the photograph and the words. */}
      <RoutePoint x="51%" y="3%" />
      <RoutePoint x="54.5%" y="27%" node />
      <RoutePoint x="50%" y="62%" />
      <RoutePoint x="53%" y="97%" />

      <div className={`${shared.shell} ${styles.grid}`}>
        <div className={styles.media}>
          <Blob shape="b" className={styles.plate} duration={14} />
          <Reveal variant="imageReveal" className={styles.mainWrap}>
            <StoryImage
              image={narrowWater.image}
              sizes="(max-width: 860px) 86vw, 42vw"
              shape="b"
              className={styles.main}
            />
          </Reveal>
          {/* A plain print beside the distorted one. */}
          <Reveal variant="imageReveal" index={2} className={styles.insetWrap}>
            <StoryImage
              image={narrowWater.inset}
              sizes="(max-width: 860px) 40vw, 17vw"
              className={styles.inset}
            />
          </Reveal>
        </div>

        <div className={styles.text}>
          <Reveal>
            <ChapterLabel number={narrowWater.number} light>
              {narrowWater.label}
            </ChapterLabel>
          </Reveal>
          <Reveal index={1}>
            <h2 className={shared.title}>
              {narrowWater.title} <em>{narrowWater.accent}</em>
            </h2>
          </Reveal>
          <Reveal index={2}>
            <p className={shared.lead}>{narrowWater.lead}</p>
          </Reveal>
          <Reveal index={3}>
            <blockquote className={styles.quote}>{narrowWater.quote}</blockquote>
          </Reveal>

          <div className={styles.points}>
            {narrowWater.points.map((point, index) => (
              <Reveal key={point.id} index={index} className={styles.point}>
                <h3 className={styles.pointTitle}>{point.title}</h3>
                <p className={styles.pointDetail}>{point.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
