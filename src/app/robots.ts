import type { MetadataRoute } from "next";
import { absoluteUrl, isSiteIndexable } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  if (!isSiteIndexable()) {
    // Allow crawling in public previews so crawlers can read `<meta name="robots" content="noindex, nofollow">`,
    // while omitting `sitemap` so the production sitemap is never advertised.
    return {
      rules: [
        {
          userAgent: "*",
          allow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
