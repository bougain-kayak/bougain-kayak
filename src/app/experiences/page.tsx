import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Contact from "@/components/sections/Contact/Contact";
import ExperienceIndexHero from "@/components/sections/ExperienceIndex/ExperienceIndexHero";
import ExperienceList from "@/components/sections/ExperienceIndex/ExperienceList";
import { experienceIndexContent, siteConfig } from "@/data/site-content";

export const metadata: Metadata = {
  title: `Experiences | ${siteConfig.name}`,
  description: experienceIndexContent.lead,
  alternates: { canonical: "/experiences" },
  openGraph: {
    type: "website",
    title: `Experiences | ${siteConfig.name}`,
    description: experienceIndexContent.lead,
    images: [
      {
        url: experienceIndexContent.image.src,
        alt: experienceIndexContent.image.alt,
      },
    ],
  },
};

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
