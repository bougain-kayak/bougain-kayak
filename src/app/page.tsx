import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero/Hero";
import ChapterDay from "@/components/story/ChapterDay";
import ChapterEase from "@/components/story/ChapterEase";
import ChapterExperiences from "@/components/story/ChapterExperiences";
import ChapterFrames from "@/components/story/ChapterFrames";
import ChapterNarrow from "@/components/story/ChapterNarrow";
import ChapterWaterRoads from "@/components/story/ChapterWaterRoads";
import ChapterWaterways from "@/components/story/ChapterWaterways";
import Finale from "@/components/story/Finale";
import Prologue from "@/components/story/Prologue";
import ScrollProgress from "@/components/story/ScrollProgress";
import StoryJourney from "@/components/story/StoryJourney";

/**
 * The landing page is one story, told by scrolling: the hero, a prologue,
 * then the chapters, all joined by a single route line that ends at the
 * booking section.
 */
export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <StoryJourney>
          <Prologue />
          <ChapterWaterRoads />
          <ChapterNarrow />
          <ChapterWaterways />
          <ChapterDay />
          <ChapterEase />
          <ChapterExperiences />
          <ChapterFrames />
          <Finale />
        </StoryJourney>
      </main>
      <Footer />
    </>
  );
}
