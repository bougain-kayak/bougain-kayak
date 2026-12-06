import { prologue } from "@/data/story";
import { sectionIds } from "@/data/site-content";
import Blob from "./Blob";
import RoutePoint from "./RoutePoint";
import ScrubText from "./ScrubText";
import shared from "./story.module.css";
import styles from "./Prologue.module.css";

/**
 * The opening statement, read at scroll pace. The route line starts here,
 * directly under the bow of the kayak in the hero.
 */
export default function Prologue() {
  return (
    <section
      id={sectionIds.story}
      className={`${shared.chapter} ${styles.section}`}
      data-route-tone="dark"
    >
      <div className={shared.decor} aria-hidden>
        <Blob shape="c" className={styles.blob} />
      </div>

      <RoutePoint x="50%" y="0px" mx="50%" />
      <RoutePoint x="50%" y="11%" mx="50%" my="7%" node />
      <RoutePoint x="6.5%" y="46%" my="26%" />
      <RoutePoint x="6.5%" y="84%" my="92%" />

      <div className={`${shared.content} ${shared.railPad} ${styles.inner}`}>
        <p className={styles.kicker}>
          <span>{prologue.kicker}</span>
          <span className={styles.kickerDot} aria-hidden />
          <span>{prologue.coordinates}</span>
        </p>
        <ScrubText
          segments={prologue.statement}
          className={styles.statement}
          accentClassName={styles.accent}
        />
        <p className={styles.note}>{prologue.note}</p>
      </div>
    </section>
  );
}
