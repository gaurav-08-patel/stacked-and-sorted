import type { MetadataRoute } from "next";
import { getPosts, getCategories } from "@/lib/sanity";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://sorted.gkp.dev";
  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);
  const staticPages = ["", "/categories", "/about", "/search", "/privacy", "/contact"].map((p) => ({
    url: `${base}${p}`, lastModified: new Date(), changeFrequency: "daily" as const, priority: p === "" ? 1 : 0.7,
  }));
  return [
    ...staticPages,
    ...categories.map((c) => ({ url: `${base}/category/${c.slug}`, lastModified: new Date(), changeFrequency: "daily" as const, priority: 0.8 })),
    ...posts.map((p) => ({ url: `${base}/post/${p.slug}`, lastModified: new Date(p.publishedAt), changeFrequency: "weekly" as const, priority: 0.9 })),
  ];
}
