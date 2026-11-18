import Gallery from "@/components/sections/Gallery/Gallery";
import Blob from "./Blob";
import RoutePoint from "./RoutePoint";
import shared from "./story.module.css";
import styles from "./ChapterFrames.module.css";

/**
 * The photographs: the gallery's photo wheel, set into the story with a
 * distorted pink shape behind it and the route line running down the
 * left-hand margin.
 */
export default function ChapterFrames() {
  return (
    <section className={`${shared.chapter} ${styles.section}`} data-route-tone="dark">
      <div className={shared.decor} aria-hidden>
        <Blob shape="b" className={styles.wash} />
      </div>

      <RoutePoint x="50%" y="0px" />
      <RoutePoint x="2.6%" y="20%" my="8%" />
      <RoutePoint x="2.6%" y="84%" />
      <RoutePoint x="2.6%" y="100%" />

      <div className={`${shared.content} ${styles.inner}`}>
        <Gallery />
      </div>
    </section>
  );
}
