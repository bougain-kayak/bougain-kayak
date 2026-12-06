"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  BedDouble,
  CarFront,
  ChevronRight,
  Clock3,
  Compass,
  IndianRupee,
  Languages,
  LogIn,
  LogOut,
  Route,
  Sunrise,
  Users,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import AnchorLink from "@/components/ui/AnchorLink";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SafeImage from "@/components/ui/SafeImage";
import {
  experiencesBasePath,
  type ExperienceDetail,
  type ExperienceFactIcon,
} from "@/data/experiences";
import type { Experience } from "@/data/site-content";
import { easePremium, useReducedMotionSafe } from "@/lib/animations";
import { setPreselectedExperience } from "@/lib/experiencePreselect";
import styles from "./ExperienceHero.module.css";

const FACT_ICONS: Record<ExperienceFactIcon, LucideIcon> = {
  duration: Clock3,
  time: Sunrise,
  pickup: CarFront,
  languages: Languages,
  price: IndianRupee,
  checkIn: LogIn,
  checkOut: LogOut,
  route: Route,
  guests: Users,
  meals: UtensilsCrossed,
  stay: BedDouble,
  guide: Compass,
};

/** Load-time choreography, in seconds. The plate settles first, then the type. */
const CUE = {
  plate: 0,
  breadcrumb: 0.5,
  eyebrow: 0.62,
  heading: 0.74,
  tagline: 1.02,
  actions: 1.16,
  facts: 1.3,
  scroll: 1.55,
} as const;

interface ExperienceHeroProps {
  detail: ExperienceDetail;
  experience?: Experience;
}

/**
 * Full-bleed opening plate for an experience page: a single photographic
 * layer under restrained scroll parallax, a masked-line title, and the
 * practical facts a traveller wants before reading anything else.
 */
export default function ExperienceHero({ detail, experience }: ExperienceHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotionSafe();
  const { hero, facts } = detail;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const plateY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "12%"]);
  const plateScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], reduce ? ["0px", "0px"] : ["0px", "-60px"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], reduce ? [1, 1] : [1, 0]);

  const enter = (delay: number, y = 20) => ({
    initial: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: reduce ? { duration: 0 } : { duration: 0.85, ease: easePremium, delay },
  });

  return (
    <section ref={sectionRef} className={styles.hero} data-hero>
      <motion.div className={styles.plate} style={{ y: plateY, scale: plateScale }} aria-hidden>
        <motion.div
          className={styles.plateInner}
          initial={reduce ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={
            reduce
              ? { duration: 0 }
              : {
                  opacity: { duration: 1.2, ease: "easeOut", delay: CUE.plate },
                  scale: { duration: 2.6, ease: easePremium, delay: CUE.plate },
                }
          }
        >
          <SafeImage
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            sizes="100vw"
            className={styles.plateImage}
            priority
          />
        </motion.div>
      </motion.div>

      <span className={styles.scrim} aria-hidden />
      <span className={styles.vignette} aria-hidden />

      <motion.div className={styles.body} style={{ y: contentY, opacity: contentOpacity }}>
        <Container className={styles.inner}>
          <motion.nav className={styles.breadcrumb} aria-label="Breadcrumb" {...enter(CUE.breadcrumb, 12)}>
            <AnchorLink href="/" className={styles.crumb}>
              Home
            </AnchorLink>
            <ChevronRight size={13} className={styles.crumbIcon} aria-hidden />
            <AnchorLink href={experiencesBasePath} className={styles.crumb}>
              Experiences
            </AnchorLink>
            <ChevronRight size={13} className={styles.crumbIcon} aria-hidden />
            <span className={styles.crumbCurrent} aria-current="page">
              {experience?.title ?? hero.headingAccent}
            </span>
          </motion.nav>

          <motion.p className={styles.eyebrow} {...enter(CUE.eyebrow, 14)}>
            {hero.eyebrow}
          </motion.p>

          <h1 className={styles.title}>
            {hero.headingLines.map((line, index) => (
              <span key={line} className={styles.lineMask}>
                <motion.span
                  className={styles.line}
                  initial={reduce ? { y: "0%" } : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { duration: 1.05, ease: easePremium, delay: CUE.heading + index * 0.12 }
                  }
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <span className={styles.lineMask}>
              <motion.span
                className={styles.line}
                initial={reduce ? { y: "0%" } : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : {
                        duration: 1.05,
                        ease: easePremium,
                        delay: CUE.heading + hero.headingLines.length * 0.12,
                      }
                }
              >
                <em>{hero.headingAccent}</em>
              </motion.span>
            </span>
          </h1>

          <motion.p className={styles.tagline} {...enter(CUE.tagline)}>
            {hero.tagline}
          </motion.p>

          <motion.div className={styles.actions} {...enter(CUE.actions)}>
            <div
              className={styles.ctaWrap}
              onClick={() => experience && setPreselectedExperience(experience.title)}
            >
              <Button href={hero.primaryCta.href} variant="light">
                {hero.primaryCta.label}
              </Button>
            </div>
            <Button href={hero.secondaryCta.href} variant="outlineLight" arrow={false}>
              {hero.secondaryCta.label}
            </Button>
          </motion.div>
        </Container>

        <Container>
          <motion.div
            className={styles.factRule}
            initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={reduce ? { duration: 0 } : { duration: 1.3, ease: easePremium, delay: CUE.facts }}
            aria-hidden
          />
          <ul className={styles.facts}>
            {facts.map((fact, index) => {
              const Icon = FACT_ICONS[fact.icon];
              return (
                <motion.li
                  key={fact.id}
                  className={styles.fact}
                  {...enter(CUE.facts + 0.1 + index * 0.09, 16)}
                >
                  <Icon size={18} className={styles.factIcon} aria-hidden />
                  <div>
                    <p className={styles.factLabel}>{fact.label}</p>
                    {fact.values.map((value) => (
                      <p key={value} className={styles.factValue}>
                        {value}
                      </p>
                    ))}
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </Container>
      </motion.div>

      <motion.div className={styles.scrollCue} {...enter(CUE.scroll, 10)}>
        <span className={styles.scrollLabel}>{hero.scrollLabel}</span>
        <span className={styles.scrollTrack} aria-hidden>
          <motion.span
            className={styles.scrollDot}
            animate={reduce ? undefined : { y: ["-100%", "320%"] }}
            transition={
              reduce ? undefined : { duration: 2.2, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.5 }
            }
          />
        </span>
      </motion.div>
    </section>
  );
}
