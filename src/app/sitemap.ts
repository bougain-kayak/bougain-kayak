import type { MetadataRoute } from "next";
import { experienceDetailSlugs } from "@/data/experiences";
import { absoluteUrl, isSiteIndexable } from "@/lib/seo";

const STATIC_PUBLIC_PATHS = ["/", "/experiences", "/gallery"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isSiteIndexable()) {
    return [];
  }

  const paths = [
    ...STATIC_PUBLIC_PATHS,
    ...experienceDetailSlugs.map((slug) => `/experiences/${slug}`),
  ];

  return paths.map((path) => ({
    url: absoluteUrl(path),
  }));
}
