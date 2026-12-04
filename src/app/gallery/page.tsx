import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import GalleryExplorer from "@/components/sections/GalleryPage/GalleryExplorer";
import GalleryHero from "@/components/sections/GalleryPage/GalleryHero";
import { galleryPhotos } from "@/data/gallery";
import { siteConfig } from "@/data/site-content";

export const metadata: Metadata = {
  title: `Gallery | ${siteConfig.name}`,
  description:
    "Browse the full Bougain Kayak photo collection — kayaking, shikara and country boat rides, houseboat cruises, canoe evenings and stays across the Alappuzha backwaters.",
  alternates: { canonical: "/gallery" },
};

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
