import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero/Hero";
import Experiences from "@/components/sections/Experiences/Experiences";
import Stats from "@/components/sections/Stats/Stats";
import Testimonials from "@/components/sections/Testimonials/Testimonials";
import OurStory from "@/components/sections/OurStory/OurStory";
import Destinations from "@/components/sections/Destinations/Destinations";
import Luxury from "@/components/sections/Luxury/Luxury";
import Gallery from "@/components/sections/Gallery/Gallery";
import Contact from "@/components/sections/Contact/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Experiences />
        <Stats />
        <Testimonials />
        <OurStory />
        <Destinations />
        <Luxury />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
