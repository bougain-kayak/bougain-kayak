import type { Metadata } from "next";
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
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
