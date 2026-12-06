/**
 * Shape of an experience detail page.
 *
 * One file per offering lives beside this one, and `index.ts` collects them.
 * The page components read nothing but this interface, so a new experience
 * page is a content file plus one line in the index.
 */
import type { ImageAsset, NavLink } from "@/data/site-content";

/** In-page anchors a detail page's own CTAs scroll to. */
export const experienceEnquiryId = "enquiry";
export const experienceIncludedId = "included";

/** Base path every experience page lives under. */
export const experiencesBasePath = "/experiences";

/** Maps to a Lucide icon in the hero fact rail – see `FACT_ICONS` in ExperienceHero. */
export type ExperienceFactIcon =
  | "duration"
  | "time"
  | "pickup"
  | "languages"
  | "price"
  | "checkIn"
  | "checkOut"
  | "route"
  | "guests"
  | "meals"
  | "stay"
  | "guide";

export interface ExperienceFact {
  id: string;
  icon: ExperienceFactIcon;
  label: string;
  /** One line per value, so two start windows stack without markup in the data. */
  values: string[];
}

export interface SessionMoment {
  id: string;
  /** Indicative clock time, or a short stage label, shown on the timeline rail. */
  marker: string;
  title: string;
  description: string;
}

export interface ExperienceSession {
  id: string;
  /** Tab label, e.g. "Sunrise", "Two hours", "Lake view". */
  label: string;
  /** Short qualifier under the label, e.g. a time window or a duration. */
  time: string;
  heading: string;
  description: string;
  image: ImageAsset;
  moments: SessionMoment[];
}

export interface ExperienceHighlight {
  id: string;
  number: string;
  title: string;
  description: string;
  image: ImageAsset;
}

export interface ExperienceNote {
  id: string;
  question: string;
  answer: string;
}

export interface ExperienceMetaImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

export interface ExperienceDetail {
  /** URL segment under /experiences. */
  slug: string;
  /** Must match an `Experience.id`, so the card and the page never drift apart. */
  experienceId: string;
  metaTitle: string;
  metaDescription: string;
  metaImage: ExperienceMetaImage;
  hero: {
    eyebrow: string;
    /** Each string is one masked line in the h1; `headingAccent` closes it in italic serif. */
    headingLines: string[];
    headingAccent: string;
    tagline: string;
    image: ImageAsset;
    primaryCta: NavLink;
    secondaryCta: NavLink;
    scrollLabel: string;
  };
  facts: ExperienceFact[];
  overview: {
    eyebrow: string;
    title: string;
    accent: string;
    lead: string;
    paragraphs: string[];
    pullQuote: string;
    image: ImageAsset;
    insetImage: ImageAsset;
  };
  /**
   * The ways this offering can be taken: time windows, durations, or room
   * views. Omit it entirely when an offering has only one shape; with a
   * single entry the switcher renders as a plain panel without tabs.
   */
  sessionsIntro?: { eyebrow: string; title: string; accent: string };
  sessions?: ExperienceSession[];
  highlightsIntro: { eyebrow: string; title: string; accent: string };
  highlights: ExperienceHighlight[];
  inclusions: {
    eyebrow: string;
    title: string;
    accent: string;
    includedLabel: string;
    included: string[];
    excludedLabel: string;
    excluded: string[];
  };
  meeting: {
    eyebrow: string;
    title: string;
    accent: string;
    addressLabel: string;
    address: string;
    pickupLabel: string;
    pickup: string;
    infoLabel: string;
    info: string[];
    cancellationLabel: string;
    /** One line per clause – tiered policies need several. */
    cancellation: string[];
  };
  notesIntro: { eyebrow: string; title: string; accent: string };
  notes: ExperienceNote[];
  cta: {
    title: string;
    accent: string;
    description: string;
    primaryCta: NavLink;
    secondaryCta: NavLink;
  };
}
