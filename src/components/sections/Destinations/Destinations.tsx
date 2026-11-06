"use client";

import { useId, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import AnchorLink from "@/components/ui/AnchorLink";
import Container from "@/components/ui/Container";
import SafeImage from "@/components/ui/SafeImage";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  destinationExperiences,
  destinationsIntro,
  destinationsStoryContent,
  sectionIds,
  type DestinationExperience,
} from "@/data/site-content";
import {
  easePremium,
  fadeUp,
  maskedLine,
  staggerContainer,
  staggerItem,
  useReducedMotionSafe,
  viewportOnce,
} from "@/lib/animations";
import { scrollToY } from "@/lib/scroll";
import styles from "./Destinations.module.css";

const introTextContainer = staggerContainer(0.16, 0.3);
const mobileGrid = staggerContainer(0.14, 0.1);
const total = destinationExperiences.length;
const STORY_ANCHOR_ID = "destinations-story";

function DestinationVisual({
  active,
  reduce,
  frameClassName,
}: {
  active: DestinationExperience;
  reduce: boolean;
  frameClassName: string;
}) {
  return (
    <div className={frameClassName}>
      <AnimatePresence>
        <motion.div
          key={active.id}
          className={styles.displayImageWrap}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.7, ease: easePremium }}
        >
          <SafeImage
            src={active.image.src}
            alt={active.image.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 640px"
            className={styles.displayImage}
          />
        </motion.div>
      </AnimatePresence>
      <span className={styles.displayOverlay} aria-hidden />
      <span className={styles.displayProgress}>
        {active.number}
        <span className={styles.displayProgressTotal}>
          {" "}
          / {String(total).padStart(2, "0")}
        </span>
      </span>
    </div>
  );
}

function DestinationDetails({
  active,
  reduce,
}: {
  active: DestinationExperience;
  reduce: boolean;
}) {
  return (
    <AnimatePresence>
      <motion.div
        key={active.id}
        className={styles.displayText}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -14 }}
        transition={{ duration: reduce ? 0 : 0.5, ease: easePremium }}
      >
        <h3 className={styles.displayTitle}>{active.title}</h3>
        {active.locationLabels && (
          <p className={styles.displayLocations}>{active.locationLabels.join(" · ")}</p>
        )}
        <p className={styles.displayDescription}>{active.description}</p>
        <ul className={styles.tags}>
          {active.services.map((service) => (
            <li key={service} className={styles.tag}>
              {service}
            </li>
          ))}
        </ul>
      </motion.div>
    </AnimatePresence>
  );
}

function PinnedStory({ reduce }: { reduce: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const displayId = useId();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const progressScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(total - 1, Math.max(0, Math.floor(latest * total)));
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  const active = destinationExperiences[activeIndex];

  const jumpTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const headerHeight = parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue("--header-height"),
    ) || 0;
    const stageHeight = window.innerHeight - headerHeight;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const pinnedDistance = Math.max(track.offsetHeight - stageHeight, 1);
    const targetY = trackTop + (index / total) * pinnedDistance + 2;
    scrollToY(targetY);
  };

  return (
    <div
      ref={trackRef}
      className={styles.pinnedTrack}
      style={{ height: `calc(${total + 1} * (100svh - var(--header-height)))` }}
    >
      <div className={styles.pinnedStage}>
        <Container className={styles.pinnedInner}>
          <p className={styles.pinnedEyebrow}>{destinationsStoryContent.eyebrow}</p>
          <h2 className={styles.pinnedTitle}>
            {destinationsStoryContent.title} <em>{destinationsStoryContent.accent}</em>
          </h2>

          <div className={styles.pinnedMain}>
            <div className={styles.progressCol}>
              <div className={styles.progressTrack} aria-hidden>
                <motion.div className={styles.progressFill} style={{ scaleY: progressScaleY }} />
              </div>
              <ul
                className={styles.progressList}
                role="tablist"
                aria-label="Destination experiences"
              >
                {destinationExperiences.map((item, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        role="tab"
                        id={`${displayId}-tab-${item.id}`}
                        aria-selected={isActive}
                        aria-controls={`${displayId}-panel`}
                        className={`${styles.progressItem} ${isActive ? styles.progressItemActive : ""}`}
                        onClick={() => jumpTo(index)}
                      >
                        <span className={styles.progressNumber}>{item.number}</span>
                        <span className={styles.progressLabel}>{item.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className={styles.progressCounter}>
                {active.number}
                <span className={styles.progressCounterTotal}>
                  {" "}
                  / {String(total).padStart(2, "0")}
                </span>
              </p>
            </div>

            <div
              className={styles.pinnedImageCol}
              id={`${displayId}-panel`}
              role="tabpanel"
              aria-labelledby={`${displayId}-tab-${active.id}`}
            >
              <DestinationVisual active={active} reduce={reduce} frameClassName={styles.pinnedFrame} />
            </div>

            <div className={styles.pinnedTextCol}>
              <DestinationDetails active={active} reduce={reduce} />
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}

function StaticStory({ reduce }: { reduce: boolean }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const displayId = useId();
  const active = destinationExperiences[activeIndex];

  return (
    <div className={styles.interactive}>
      <ul className={styles.selectors} role="tablist" aria-label="Destination experiences">
        <motion.span
          className={styles.selectorIndicator}
          aria-hidden
          animate={{ top: `${(activeIndex / total) * 100}%` }}
          transition={{ duration: reduce ? 0 : 0.5, ease: easePremium }}
          style={{ height: `${100 / total}%` }}
        />
        {destinationExperiences.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <li key={item.id}>
              <button
                type="button"
                role="tab"
                id={`${displayId}-tab-${item.id}`}
                aria-selected={isActive}
                aria-controls={`${displayId}-panel`}
                className={`${styles.selector} ${isActive ? styles.selectorActive : ""}`}
                onClick={() => setActiveIndex(index)}
              >
                <span className={styles.selectorNumber}>{item.number}</span>
                <span className={styles.selectorTitle}>{item.title}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div
        className={styles.display}
        id={`${displayId}-panel`}
        role="tabpanel"
        aria-labelledby={`${displayId}-tab-${active.id}`}
      >
        <DestinationVisual active={active} reduce={reduce} frameClassName={styles.displayFrame} />
        <div className={styles.displayBody}>
          <DestinationDetails active={active} reduce={reduce} />
        </div>
      </div>
    </div>
  );
}

export default function Destinations() {
  const reduce = useReducedMotionSafe();

  return (
    <section id={sectionIds.destinations} className={styles.section}>
      <div className={styles.intro}>
        <motion.div
          className={styles.introMedia}
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 2.4, ease: easePremium }}
        >
          <SafeImage
            src={destinationsIntro.image.src}
            alt={destinationsIntro.image.alt}
            fill
            sizes="100vw"
            className={styles.introImage}
          />
        </motion.div>
        <div className={styles.introOverlay} aria-hidden />

        <Container className={styles.introInner}>
          <motion.div
            className={styles.introContent}
            variants={introTextContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.p className={styles.introEyebrow} variants={fadeUp}>
              {destinationsIntro.eyebrow}
            </motion.p>
            <h2 className={styles.introTitle}>
              <span className={styles.introLineMask}>
                <motion.span className={styles.introLine} variants={maskedLine}>
                  {destinationsIntro.title}
                </motion.span>
              </span>
              <span className={styles.introLineMask}>
                <motion.span className={styles.introLine} variants={maskedLine} custom={1}>
                  <em>{destinationsIntro.accent}</em>
                </motion.span>
              </span>
            </h2>
            <motion.p className={styles.introDescription} variants={fadeUp}>
              {destinationsIntro.description}
            </motion.p>
          </motion.div>
        </Container>

        <AnchorLink href={`#${STORY_ANCHOR_ID}`} className={styles.introScroll}>
          <span className={styles.introScrollText}>{destinationsIntro.scrollLabel}</span>
          <span className={styles.introScrollTrack}>
            <span className={styles.introScrollDot} />
          </span>
        </AnchorLink>
      </div>

      <div id={STORY_ANCHOR_ID} className={styles.story}>
        <div className={styles.pinnedOnly}>
          <PinnedStory reduce={reduce} />
        </div>

        <Container className={styles.staticOnly}>
          <SectionHeading
            eyebrow={destinationsStoryContent.eyebrow}
            title={destinationsStoryContent.title}
            accent={destinationsStoryContent.accent}
          />
          <StaticStory reduce={reduce} />
        </Container>

        <Container className={styles.mobileOnly}>
          <SectionHeading
            eyebrow={destinationsStoryContent.eyebrow}
            title={destinationsStoryContent.title}
            accent={destinationsStoryContent.accent}
          />
          <motion.ul
            className={styles.mobileCards}
            variants={mobileGrid}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {destinationExperiences.map((item) => (
              <motion.li key={item.id} className={styles.mobileCard} variants={staggerItem}>
                <div className={styles.mobileImageWrap}>
                  <SafeImage
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="100vw"
                    className={styles.mobileImage}
                  />
                  <span className={styles.mobileOverlay} aria-hidden />
                  <span className={styles.mobileNumber}>{item.number}</span>
                </div>
                <div className={styles.mobileBody}>
                  <h3 className={styles.mobileTitle}>{item.title}</h3>
                  {item.locationLabels && (
                    <p className={styles.mobileLocations}>{item.locationLabels.join(" · ")}</p>
                  )}
                  <p className={styles.mobileDescription}>{item.description}</p>
                  <ul className={styles.tags}>
                    {item.services.map((service) => (
                      <li key={service} className={styles.tag}>
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </Container>
      </div>
    </section>
  );
}
