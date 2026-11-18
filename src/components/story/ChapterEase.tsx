import { Check } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { madeEasy } from "@/data/story";
import type { BlobShape } from "@/lib/shapes";
import Blob from "./Blob";
import ChapterLabel from "./ChapterLabel";
import PreselectButton from "./PreselectButton";
import RoutePoint from "./RoutePoint";
import StepAnimation from "./StepAnimation";
import shared from "./story.module.css";
import styles from "./ChapterEase.module.css";

/** The distorted shape behind each card, and the one behind its animation. */
const halos: BlobShape[] = ["e", "b", "a", "c"];
const pads: BlobShape[] = ["a", "d", "c", "b"];

/**
 * Chapter 05: how Bougain makes it easy. Four steps, each a plain card with
 * a looping illustration, joined by the route line running from one numbered
 * badge to the next. The distorted shapes sit behind the cards, never under
 * the words, so the text always has a clean edge to sit inside.
 */
export default function ChapterEase() {
  return (
    <section className={`${shared.chapter} ${styles.section}`} data-route-tone="dark">
      <RoutePoint x="50%" y="0px" />

      <header className={`${shared.shell} ${styles.header}`}>
        {/* Round the right of the heading this time. */}
        <RoutePoint x="93%" y="10%" />
        <RoutePoint x="93%" y="90%" />

        <Reveal>
          <ChapterLabel number={madeEasy.number}>{madeEasy.label}</ChapterLabel>
        </Reveal>
        <Reveal index={1}>
          <h2 className={shared.title}>
            {madeEasy.title} <em>{madeEasy.accent}</em>
          </h2>
        </Reveal>
        <Reveal index={2}>
          <p className={`${shared.body} ${styles.lead}`}>{madeEasy.lead}</p>
        </Reveal>
      </header>

      <ol className={`${shared.gutter} ${styles.steps}`}>
        {madeEasy.steps.map((step, index) => {
          const right = index % 2 === 1;

          return (
            <li
              key={step.id}
              className={`${styles.step} ${right ? styles.stepRight : ""}`}
              style={{ gridRow: index + 1 }}
            >
              {/* Under the route line, so the line crosses the shape. */}
              <Reveal variant="scaleIn" className={styles.haloWrap}>
                <Blob shape={halos[index % halos.length]} className={styles.halo} morph={false} />
              </Reveal>

              <span className={styles.badgeAnchor}>
                <RoutePoint x="50%" y="50%" mx="50%" />
                <span className={styles.badge}>{String(index + 1).padStart(2, "0")}</span>
              </span>

              <Reveal index={1} className={styles.card}>
                <div className={styles.art}>
                  <Blob shape={pads[index % pads.length]} className={styles.artPad} duration={16} />
                  <StepAnimation name={step.icon} className={styles.artPlayer} />
                </div>
                <div className={styles.head}>
                  <p className={styles.kicker}>{step.kicker}</p>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                </div>
                <p className={styles.stepDetail}>{step.detail}</p>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <div className={`${shared.shell} ${styles.close}`}>
        {/* Back to the middle, and straight through the call to action. */}
        <RoutePoint x="50%" y="-3.5rem" />

        <Reveal>
          <ul className={styles.assurances}>
            {madeEasy.assurances.map((item) => (
              <li key={item} className={styles.assurance}>
                <Check size={16} aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal index={1}>
          <PreselectButton href={madeEasy.cta.href} experience={madeEasy.preselectExperience}>
            {madeEasy.cta.label}
          </PreselectButton>
        </Reveal>
      </div>

      <RoutePoint x="50%" y="100%" />
    </section>
  );
}
