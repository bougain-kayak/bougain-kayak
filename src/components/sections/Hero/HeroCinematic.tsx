"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import ExperienceVideoModal from "@/components/ui/ExperienceVideoModal/ExperienceVideoModal";
import { heroScene, sectionIds } from "@/data/site-content";
import { useReducedMotionSafe } from "@/lib/animations";
import HeroActions from "./HeroActions";
import HeroBrandReveal from "./HeroBrandReveal";
import HeroIndicators from "./HeroIndicators";
import HeroLayer from "./HeroLayer";
import HeroLocationLabel from "./HeroLocationLabel";
import HeroScrollIndicator from "./HeroScrollIndicator";
import HeroSunGlow from "./HeroSunGlow";
import HeroWake from "./HeroWake";
import { BOW_SCALE, BOW_TIP, SCENE_VIEWBOX, TIMELINE } from "./scene";
import styles from "./Hero.module.css";

const ease = [0.22, 1, 0.36, 1] as const;

/** Kayak reveal origin, as a percentage of the stage box. */
const BOW_ORIGIN = `${((BOW_TIP.x / SCENE_VIEWBOX.width) * 100).toFixed(1)}% ${(
  (BOW_TIP.y / SCENE_VIEWBOX.height) *
  100
).toFixed(1)}%`;

/**
 * Desktop cinematic hero: a full-bleed sunset, the first-person kayak bow,
 * and a centred brand presentation with two calls to action.
 *
 * The opening stages are time-based, so the scroll track stays short
 * (180svh) and exists only to carry the scene out: restrained parallax, then
 * a soft dissolve into Experiences.
 *
 * Scroll-linked values are applied to each element's outer wrapper and the
 * load-time entrance to an inner one, so the two never contend for the same
 * property.
 */
export default function HeroCinematic() {
  const trackRef = useRef<HTMLElement>(null);
  const watchRef = useRef<HTMLButtonElement>(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const reduce = useReducedMotionSafe();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Background: farthest plate, barely drifts.
  const bgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "3%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1.02]);

  // Foreground bow: stays anchored to the water — only a whisper of travel.
  const bowY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "1.6%"]);
  const bowScale = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [BOW_SCALE, BOW_SCALE] : [BOW_SCALE, BOW_SCALE * 1.025],
  );

  // Sun glow and wake recede early, before the brand settles.
  const glowOpacity = useTransform(scrollYProgress, [0, 0.7], reduce ? [1, 1] : [1, 0.45]);
  const wakeOpacity = useTransform(scrollYProgress, [0, 0.45], reduce ? [1, 1] : [1, 0]);

  // Centre block and chrome release on their way out.
  const centreOpacity = useTransform(scrollYProgress, [0.2, 0.55], reduce ? [1, 1] : [1, 0]);
  const centreY = useTransform(
    scrollYProgress,
    [0, 0.55],
    reduce ? ["0px", "0px"] : ["0px", "-30px"],
  );
  const chromeOpacity = useTransform(scrollYProgress, [0, 0.22], reduce ? [1, 1] : [1, 0]);

  // Soft dissolve into the next section's white background.
  const veilOpacity = useTransform(scrollYProgress, [0.58, 1], reduce ? [0, 0] : [0, 1]);

  const closeVideo = useCallback(() => {
    setVideoOpen(false);
    // Return focus to the control that opened the dialog.
    window.setTimeout(() => watchRef.current?.focus(), 80);
  }, []);

  return (
    <>
      <section
        id={sectionIds.home}
        ref={trackRef}
        className={`${styles.track} ${reduce ? styles.trackStatic : ""}`}
      >
        <div className={styles.stage}>
          <div className={styles.layers} aria-hidden>
            {/* A — the sunset settles in. */}
            <HeroLayer
              src={heroScene.layers.background}
              alt=""
              className={styles.layerBackground}
              style={{ y: bgY, scale: bgScale }}
              enterFrom={{ opacity: reduce ? 1 : 0, scale: reduce ? 1 : 1.055 }}
              enterTo={{ opacity: 1, scale: 1 }}
              enterTransition={
                reduce
                  ? { duration: 0 }
                  : {
                      opacity: { ...TIMELINE.background, ease: "easeOut" },
                      scale: { delay: TIMELINE.background.delay, duration: 2.4, ease },
                    }
              }
              priority
            />

            <HeroSunGlow reduce={reduce} style={{ opacity: glowOpacity }} />

            {/* Sits beneath the hull so it never crosses its detail, and
                takes the hull's scale so the trails stay at its waterline. */}
            <HeroWake reduce={reduce} style={{ opacity: wakeOpacity, scale: BOW_SCALE }} />

            {/* B — the hull materialises outward from its own tip. */}
            <HeroLayer
              src={heroScene.layers.foregroundKayak}
              alt=""
              className={styles.layerBow}
              style={{ y: bowY, scale: bowScale }}
              enterFrom={{
                clipPath: reduce
                  ? `circle(150% at ${BOW_ORIGIN})`
                  : `circle(0% at ${BOW_ORIGIN})`,
                scale: reduce ? 1 : 1.035,
              }}
              enterTo={{ clipPath: `circle(150% at ${BOW_ORIGIN})`, scale: 1 }}
              enterTransition={reduce ? { duration: 0 } : { ...TIMELINE.kayak, ease }}
              priority
            />
          </div>

          <motion.div className={styles.veil} style={{ opacity: veilOpacity }} aria-hidden />

          {/* C + D — centred brand presentation. */}
          <motion.div
            className={styles.centre}
            style={{ opacity: centreOpacity, y: centreY }}
          >
            <HeroLocationLabel reduce={reduce} />
            <HeroBrandReveal reduce={reduce} />
            <HeroActions
              reduce={reduce}
              watchRef={watchRef}
              onWatch={() => setVideoOpen(true)}
            />
          </motion.div>

          <HeroIndicators reduce={reduce} style={{ opacity: chromeOpacity }} />
          <HeroScrollIndicator reduce={reduce} style={{ opacity: chromeOpacity }} />
        </div>
      </section>

      <ExperienceVideoModal open={videoOpen} onClose={closeVideo} />
    </>
  );
}
