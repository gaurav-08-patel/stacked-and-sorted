import type { MetadataRoute } from "next";
import { getPosts, getCategories } from "@/lib/sanity";
import { SITE_URL } from "@/lib/seo";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE_URL;
  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);
  const staticPages = [
    "",
    "/categories",
    "/about",
    // /search is noindex (see search/page.tsx) — keep it out of the sitemap
    // so the two signals do not contradict each other.
    "/privacy",
    "/contact",
  ].map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  return [
    ...staticPages,
    ...categories.map((c) => ({
      url: `${base}/category/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
    ...posts.map((p) => ({
      url: `${base}/post/${p.slug}`,
      lastModified: new Date(p.publishedAt),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];
}
