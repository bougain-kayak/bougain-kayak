import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { SEO_SITE } from "@/lib/seo";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: `The requested page could not be found on ${SEO_SITE.name}. Return home or explore our Alappuzha backwater experiences.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className={styles.main}>
        <Container>
          <section className={styles.card} aria-labelledby="not-found-title">
            <p className={styles.eyebrow}>404 · Alappuzha Backwaters</p>
            <h1 id="not-found-title" className={styles.title}>
              That channel isn&apos;t on <em>our map</em>
            </h1>
            <p className={styles.description}>
              The link you followed may have moved or no longer exists. Head back to our home page
              or browse all kayaking, shikara, country boat and houseboat journeys in Alappuzha.
            </p>
            <div className={styles.actions}>
              <Button href="/" variant="primary" arrow>
                Return Home
              </Button>
              <Button href="/experiences" variant="outline">
                Explore Experiences
              </Button>
            </div>
          </section>
        </Container>
      </main>
      <Footer />
    </>
  );
}
