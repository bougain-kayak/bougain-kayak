import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Contact from "@/components/sections/Contact/Contact";
import ExperienceCta from "@/components/sections/ExperienceDetail/ExperienceCta";
import ExperienceHero from "@/components/sections/ExperienceDetail/ExperienceHero";
import ExperienceHighlights from "@/components/sections/ExperienceDetail/ExperienceHighlights";
import ExperienceInclusions from "@/components/sections/ExperienceDetail/ExperienceInclusions";
import ExperienceMeeting from "@/components/sections/ExperienceDetail/ExperienceMeeting";
import ExperienceNotes from "@/components/sections/ExperienceDetail/ExperienceNotes";
import ExperienceOverview from "@/components/sections/ExperienceDetail/ExperienceOverview";
import ExperienceSessions from "@/components/sections/ExperienceDetail/ExperienceSessions";
import {
  experienceDetailSlugs,
  experienceEnquiryId,
  getExperienceDetail,
} from "@/data/experiences";
import { experiences, siteConfig } from "@/data/site-content";

type ExperiencePageProps = PageProps<"/experiences/[slug]">;

export function generateStaticParams() {
  return experienceDetailSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ExperiencePageProps): Promise<Metadata> {
  const { slug } = await params;
  const detail = getExperienceDetail(slug);

  if (!detail) return {};

  return {
    title: `${detail.metaTitle} | ${siteConfig.name}`,
    description: detail.metaDescription,
    alternates: { canonical: `/experiences/${detail.slug}` },
    openGraph: {
      type: "article",
      title: detail.metaTitle,
      description: detail.metaDescription,
      images: [{ url: detail.hero.image.src, alt: detail.hero.image.alt }],
    },
  };
}

export default async function ExperiencePage({ params }: ExperiencePageProps) {
  const { slug } = await params;
  const detail = getExperienceDetail(slug);

  if (!detail) notFound();

  const experience = experiences.find((item) => item.id === detail.experienceId);

  return (
    <>
      <Header />
      <main>
        <ExperienceHero detail={detail} experience={experience} />
        <ExperienceOverview detail={detail} />
        <ExperienceSessions detail={detail} />
        <ExperienceHighlights detail={detail} />
        <ExperienceInclusions detail={detail} />
        <ExperienceMeeting detail={detail} />
        <ExperienceNotes detail={detail} />
        <ExperienceCta detail={detail} experience={experience} />
        <div id={experienceEnquiryId}>
          <Contact preselectExperience={experience?.title} />
        </div>
      </main>
      <Footer />
    </>
  );
}
