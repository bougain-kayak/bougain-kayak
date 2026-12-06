import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["10.36.58.228", "https://myth-congenial-armchair.ngrok-free.dev/"],

  images: {
    /*
     * AVIF first, WebP as the fallback. This is a photography-led site — the
     * gallery alone carries the whole collection — and AVIF is typically
     * 30–50% smaller than the WebP Next serves by default. Encoding is slower
     * the first time a size is requested, but the result is cached and every
     * visitor after that pays only the smaller transfer.
     */
    formats: ["image/avif", "image/webp"],

    /*
     * The supplied photographs top out around 1600px, and nothing is rendered
     * wider than the viewport. Trimming the ladder stops the optimiser from
     * generating 2048px and 3840px variants that no layout ever asks for.
     */
    deviceSizes: [360, 420, 640, 828, 1080, 1280, 1600, 1920],
    imageSizes: [96, 160, 240, 320, 480],

    /* Optimised output is immutable in practice; keep it for a year. */
    minimumCacheTTL: 31_536_000,
  },
};

export default nextConfig;
