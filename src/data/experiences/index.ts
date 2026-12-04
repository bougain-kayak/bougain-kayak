/**
 * Every experience detail page, collected.
 *
 * To add a page: write a content file beside this one and add it to the array
 * below. Nothing else needs touching — the route, the card links and the
 * footer all read from here.
 */
import type { Experience } from "@/data/site-content";
import { experiencesBasePath, type ExperienceDetail } from "./types";
import sunriseSunsetKayaking from "./sunrise-sunset-kayaking";
import hourlyKayaking from "./hourly-kayaking";
import privateKayaking from "./private-kayaking";
import canoeRide from "./canoe-ride";
import shikaraBoatRide from "./shikara-boat-ride";
import countryBoatRide from "./country-boat-ride";
import houseboatDay from "./houseboat-day";
import houseboatOvernight from "./houseboat-overnight";
import stays from "./stays";

export * from "./types";

export const experienceDetails: ExperienceDetail[] = [
  sunriseSunsetKayaking,
  hourlyKayaking,
  privateKayaking,
  canoeRide,
  shikaraBoatRide,
  countryBoatRide,
  houseboatDay,
  houseboatOvernight,
  stays,
];

/** All detail-page slugs, for `generateStaticParams`. */
export const experienceDetailSlugs = experienceDetails.map((detail) => detail.slug);

export function getExperienceDetail(slug: string): ExperienceDetail | undefined {
  return experienceDetails.find((detail) => detail.slug === slug);
}

/** The detail page for an offering, when one has been written. */
export function experienceDetailFor(experienceId: string): ExperienceDetail | undefined {
  return experienceDetails.find((detail) => detail.experienceId === experienceId);
}

/**
 * Where an offering should link. Offerings with their own page link to it;
 * the rest fall back to the enquiry form. Derived rather than stored, so a
 * slug is never written down twice.
 */
export function experienceHref(experience: Experience): string {
  const detail = experienceDetailFor(experience.id);
  return detail ? `${experiencesBasePath}/${detail.slug}` : experience.href;
}

/** True when `experienceHref` points at a page rather than the enquiry form. */
export function hasExperiencePage(experience: Experience): boolean {
  return experienceDetailFor(experience.id) !== undefined;
}
