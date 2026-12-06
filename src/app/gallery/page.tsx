import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import GalleryExplorer from "@/components/sections/GalleryPage/GalleryExplorer";
import GalleryHero from "@/components/sections/GalleryPage/GalleryHero";
import { galleryPhotos } from "@/data/gallery";
import { SEO_SITE, createPageMetadata } from "@/lib/seo";

const galleryPageTitle = "Alleppey & Alappuzha Backwaters Photo Gallery";
const galleryPageDescription =
  "Browse photos from our Alleppey and Alappuzha backwater journeys — kayaking at sunrise and sunset, canoe and Shikara rides, country boat canals, houseboats and stays.";

export const metadata: Metadata = createPageMetadata({
  title: galleryPageTitle,
  openGraphTitle: `${galleryPageTitle} | ${SEO_SITE.name}`,
  description: galleryPageDescription,
  path: "/gallery",
  image: {
    url: "/images/og/og-gallery.png",
    width: 1672,
    height: 941,
    alt: "Bougain Kayak Photo Gallery — Moments from the Alleppey Backwaters",
  },
});

export default function GalleryPage() {
  return (
    <>
      <Header />
      <main>
        <GalleryHero total={galleryPhotos.length} />
        <GalleryExplorer />
      </main>
      <Footer />
    </>
  );
}
