import type { Metadata } from "next";
import BootLoader from "@/components/layout/BootLoader/BootLoader";
import RouteLoader from "@/components/layout/RouteLoader/RouteLoader";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { dmSans, fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bougain Kayak | Kerala Backwaters Experiences",
  description:
    "Houseboat cruises, backwater kayaking and shikara rides through the enchanting backwaters of Alappuzha, Kerala.",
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
