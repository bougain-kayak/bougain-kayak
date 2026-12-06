import Reveal from "@/components/ui/Reveal";
import { waterRoads } from "@/data/story";
import Blob from "./Blob";
import ChapterLabel from "./ChapterLabel";
import RoutePoint from "./RoutePoint";
import StoryImage from "./StoryImage";
import shared from "./story.module.css";
import styles from "./ChapterWaterRoads.module.css";

/** Chapter 01: the place. Alappuzha, and why its roads are water. */
export default function ChapterWaterRoads() {
  return (
    <section className={`${shared.chapter} ${styles.section}`} data-route-tone="dark">
      <div className={shared.decor} aria-hidden>
        <Blob shape="e" className={styles.wash} />
      </div>

      {/* Down the gap between the words and the photograph. */}
      <RoutePoint x="47%" y="3%" />
      <RoutePoint x="44%" y="24%" node />
      <RoutePoint x="48.5%" y="58%" />
      <RoutePoint x="45%" y="96%" />

      <div className={`${shared.shell} ${styles.grid}`}>
        <div className={styles.text}>
          <Reveal>
            <ChapterLabel number={waterRoads.number}>{waterRoads.label}</ChapterLabel>
          </Reveal>
          <Reveal index={1}>
            <h2 className={shared.title}>
              {waterRoads.title} <em>{waterRoads.accent}</em>
            </h2>
          </Reveal>
          <Reveal index={2}>
            <p className={shared.lead}>{waterRoads.lead}</p>
          </Reveal>
          {waterRoads.paragraphs.map((paragraph) => (
            <Reveal key={paragraph} index={3}>
              <p className={shared.body}>{paragraph}</p>
            </Reveal>
          ))}

          <dl className={styles.facts}>
            {waterRoads.facts.map((fact, index) => (
              <Reveal key={fact.id} index={index} className={styles.fact}>
                <dt className={styles.factName}>{fact.name}</dt>
                <dd className={styles.factDetail}>{fact.detail}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <div className={styles.media}>
          <Reveal variant="imageReveal">
            <StoryImage
              image={waterRoads.image}
              sizes="(max-width: 860px) 90vw, 46vw"
              className={styles.main}
            />
          </Reveal>
          <Reveal variant="imageReveal" index={2} className={styles.insetWrap}>
            {/* A white rim, so the small photograph reads as its own picture
                rather than merging into the one behind it. */}
            <Blob shape="d" className={styles.insetPlate} morph={false} />
            <StoryImage
              image={waterRoads.inset}
              sizes="(max-width: 860px) 44vw, 20vw"
              shape="d"
              className={styles.inset}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
