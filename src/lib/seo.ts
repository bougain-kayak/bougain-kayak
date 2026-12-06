import type { Metadata } from "next";

export const PRODUCTION_ORIGIN = "https://bougainkayak.in";

export interface SeoImageInput {
  url: string;
  width: number;
  height: number;
  alt: string;
}

export interface PageMetadataInput {
  title: Metadata["title"];
  openGraphTitle?: string;
  description: string;
  path: string;
  image?: SeoImageInput;
}

export const SEO_SITE = {
  name: "Bougain Kayak",
  tagline: "Paddle Through Paradise",
  locale: "en_IN",
  themeColor: "#a82748",
  defaultTitle: "Alleppey Backwater Tours & Kayaking | Bougain Kayak",
  defaultDescription:
    "Explore Alleppey and the Alappuzha backwaters with Bougain Kayak — sunrise kayaking, traditional canoe rides, Shikara cruises, country boat tours, houseboats and stays.",
  defaultOgImage: {
    url: "/images/og/og-home.png",
    width: 1731,
    height: 909,
    alt: "Bougain Kayak — Alleppey Backwater Tours, Kayaking, Boat Rides, Houseboats and Stays",
  } satisfies SeoImageInput,
} as const;

export function isSiteIndexable(): boolean {
  return process.env.SITE_INDEXABLE?.trim().toLowerCase() === "true";
}

export function parseAndValidateOrigin(rawUrl: string | undefined, indexable: boolean): URL {
  const candidate = rawUrl?.trim() || PRODUCTION_ORIGIN;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error(
      `Invalid NEXT_PUBLIC_SITE_URL "${candidate}". Expected an origin such as ${PRODUCTION_ORIGIN}.`,
    );
  }

  if (parsed.username || parsed.password || parsed.search || parsed.hash) {
    throw new Error(
      `NEXT_PUBLIC_SITE_URL "${candidate}" must be a clean origin without credentials, query string, or hash.`,
    );
  }

  if (parsed.pathname !== "/" && parsed.pathname !== "") {
    throw new Error(
      `NEXT_PUBLIC_SITE_URL "${candidate}" must not include a path segment (received "${parsed.pathname}").`,
    );
  }

  if (indexable) {
    if (parsed.protocol !== "https:") {
      throw new Error(
        `NEXT_PUBLIC_SITE_URL must use https:// when SITE_INDEXABLE=true (received "${parsed.origin}").`,
      );
    }

    if (parsed.origin !== PRODUCTION_ORIGIN) {
      throw new Error(
        `Indexable production builds must use the exact approved canonical origin "${PRODUCTION_ORIGIN}" (received "${parsed.origin}"). Set NEXT_PUBLIC_SITE_URL=${PRODUCTION_ORIGIN} or set SITE_INDEXABLE=false.`,
      );
    }
  } else if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error(
      `NEXT_PUBLIC_SITE_URL must use http:// or https:// (received "${parsed.protocol}").`,
    );
  }

  return new URL(parsed.origin);
}

export function getSiteOrigin(): string {
  return parseAndValidateOrigin(process.env.NEXT_PUBLIC_SITE_URL, isSiteIndexable()).origin;
}

export function getMetadataBase(): URL {
  return new URL(getSiteOrigin());
}

function normalizePath(path: string): string {
  const withLeadingSlash = path.startsWith("/") ? path : `/${path}`;
  if (withLeadingSlash === "/") return "/";
  return withLeadingSlash.replace(/\/+$/, "");
}

export function absoluteUrl(path = "/"): string {
  const normalized = normalizePath(path);
  if (normalized === "/") {
    return getSiteOrigin();
  }
  return new URL(normalized, getSiteOrigin()).toString();
}

export function getRobotsDirectives(): NonNullable<Metadata["robots"]> {
  if (isSiteIndexable()) {
    return {
      index: true,
      follow: true,
      "max-image-preview": "large",
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    };
  }

  return {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  };
}

export function createPageMetadata({
  title,
  openGraphTitle,
  description,
  path,
  image = SEO_SITE.defaultOgImage,
}: PageMetadataInput): Metadata {
  const canonicalUrl = absoluteUrl(path);
  const resolvedOgTitle =
    openGraphTitle ?? (typeof title === "string" ? title : SEO_SITE.defaultTitle);
  const resolvedImageUrl = absoluteUrl(image.url);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: getRobotsDirectives(),
    openGraph: {
      type: "website",
      locale: SEO_SITE.locale,
      siteName: SEO_SITE.name,
      url: canonicalUrl,
      title: resolvedOgTitle,
      description,
      images: [
        {
          url: resolvedImageUrl,
          width: image.width,
          height: image.height,
          alt: image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description,
      images: [resolvedImageUrl],
    },
  };
}
