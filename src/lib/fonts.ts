import { Cormorant_Garamond, DM_Sans } from "next/font/google";

/** Headings and editorial text. Self-hosted by Next.js at build time. */
export const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

/** Body copy and UI (navigation, buttons, labels, forms, stats, footer). */
export const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Both CSS variables, to be applied once on <html>. */
export const fontVariables = `${cormorant.variable} ${dmSans.variable}`;

