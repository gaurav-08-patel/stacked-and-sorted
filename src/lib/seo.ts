import type { Metadata } from "next";

/**
 * Single reusable SEO metadata helper — EVERY page must use this.
 * This is the App Router equivalent of Gaurav's DevBlog Pages Router
 * <Head> component pattern (props: title / description / image / canonical,
 * with site defaults): same prop style and defaults logic, returning a
 * Next.js Metadata object instead of JSX tags.
 * Do not hand-write metadata objects in pages.
 *
 * Example:
 *   export const metadata = createMetadata({
 *     title: "About",
 *     description: "Hi, I'm Gaurav…",
 *     path: "/about",
 *   });
 *
 * Posts additionally pass: image, type: "article", publishedTime, author, tags.
 */
export const SITE_NAME = "Stacked & Sorted";
export const DEFAULT_TITLE =
  "Stacked & Sorted — Trending tech and AI, sorted and explained daily";
export const SITE_DESCRIPTION =
  "Trending tech and AI, explained clearly every day. No noise, just the useful parts.";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://sorted.gauravkp.dev"
).replace(/\/+$/, "");
export const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph-image`;

export type CreateMetadataOptions = {
  /** Page title without site name (template adds "— Stacked & Sorted"). Omit for home. */
  title?: string;
  description?: string;
  /** Canonical path, e.g. "/about" or "/post/my-slug". */
  path?: string;
  /** Alias for path, matching Gaurav's DevBlog <Head canonical> prop. */
  canonical?: string;
  /** Absolute OG/Twitter image URL. Defaults to the generated brand card. */
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  author?: string;
  tags?: string[];
  noIndex?: boolean;
  /** With noIndex, still let crawlers follow links on the page (e.g. /search). Defaults to false when noIndex is set, true otherwise. */
  follow?: boolean;
};

export function createMetadata({
  title,
  description = SITE_DESCRIPTION,
  path,
  canonical,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  publishedTime,
  author,
  tags,
  noIndex = false,
  follow,
}: CreateMetadataOptions = {}): Metadata {
  const canonicalPath = canonical ?? path ?? "/";
  const url = canonicalPath.startsWith("http")
    ? canonicalPath
    : `${SITE_URL}${canonicalPath}`;
  const fullTitle = title ? `${title} — ${SITE_NAME}` : DEFAULT_TITLE;
  return {
    metadataBase: new URL(SITE_URL),
    title: title ?? { default: fullTitle, template: `%s — ${SITE_NAME}` },
    description,
    alternates: {
      canonical: url,
      types: { "application/rss+xml": "/feed.xml" },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      images: [
        { url: image, width: 1200, height: 630, alt: title || SITE_NAME },
      ],
      ...(type === "article"
        ? { publishedTime, authors: author ? [author] : undefined, tags }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon-48.png", type: "image/png", sizes: "48x48" },
        { url: "/favicon-96.png", type: "image/png", sizes: "96x96" },
        { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
        { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
    verification: {
      google: "zdxF1JQ71RCcoVG5XHkPp9DNu-AWjXU7GkwrPRUBHCQ",
    },
    robots: { index: !noIndex, follow: follow ?? !noIndex },
  };
}
