import type { Metadata, Viewport } from "next";
import BootLoader from "@/components/layout/BootLoader/BootLoader";
import RouteLoader from "@/components/layout/RouteLoader/RouteLoader";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { dmSans, fontVariables } from "@/lib/fonts";
import {
  SEO_SITE,
  absoluteUrl,
  getMetadataBase,
  getRobotsDirectives,
} from "@/lib/seo";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: SEO_SITE.themeColor,
};

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  applicationName: SEO_SITE.name,
  title: {
    default: SEO_SITE.defaultTitle,
    template: `%s | ${SEO_SITE.name}`,
  },
  description: SEO_SITE.defaultDescription,
  robots: getRobotsDirectives(),
  openGraph: {
    type: "website",
    locale: SEO_SITE.locale,
    siteName: SEO_SITE.name,
    title: SEO_SITE.defaultTitle,
    description: SEO_SITE.defaultDescription,
    images: [
      {
        url: absoluteUrl(SEO_SITE.defaultOgImage.url),
        width: SEO_SITE.defaultOgImage.width,
        height: SEO_SITE.defaultOgImage.height,
        alt: SEO_SITE.defaultOgImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_SITE.defaultTitle,
    description: SEO_SITE.defaultDescription,
    images: [absoluteUrl(SEO_SITE.defaultOgImage.url)],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body className={dmSans.className}>
        {/*
          The boot overlay ships in the server HTML so nothing flashes behind
          it. Without JavaScript it would never open, so it is hidden there.
        */}
        <noscript>
          <style>
            {".boot-overlay{display:none!important}.scrub-word{opacity:1!important}"}
          </style>
        </noscript>
        {/* Inside SmoothScroll so both overlays inherit its MotionConfig,
            and honour prefers-reduced-motion like the rest of the site. */}
        <SmoothScroll>
          <BootLoader />
          <RouteLoader />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
