import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Contact from "@/components/sections/Contact/Contact";
import ExperienceIndexHero from "@/components/sections/ExperienceIndex/ExperienceIndexHero";
import ExperienceList from "@/components/sections/ExperienceIndex/ExperienceList";
import { SEO_SITE, createPageMetadata } from "@/lib/seo";

const experiencesPageTitle = "Alleppey & Alappuzha Backwater Experiences";
const experiencesPageDescription =
  "Browse all Bougain Kayak experiences in Alleppey (Alappuzha) — sunrise and hourly kayaking, private paddles, canoe rides, Shikara cruises, country boats, houseboats and stays.";

export const metadata: Metadata = createPageMetadata({
  title: experiencesPageTitle,
  openGraphTitle: `${experiencesPageTitle} | ${SEO_SITE.name}`,
  description: experiencesPageDescription,
  path: "/experiences",
  image: {
    url: "/images/og/og-experiences.png",
    width: 1672,
    height: 941,
    alt: "Bougain Kayak — Backwater Experiences in Alleppey and Alappuzha",
  },
});

/**
 * The experiences index: every offering in one list, each row linking on to
 * its own page where one has been written and to the booking block where it
 * has not. The header's "Experiences" link lands here rather than scrolling
 * to the strip on the landing page.
 */
export default function ExperiencesPage() {
  return (
    <>
      <Header />
      <main>
        <ExperienceIndexHero />
        <ExperienceList />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
