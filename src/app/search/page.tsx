import { Suspense } from "react";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { getPosts, getCategories } from "@/lib/sanity";
import SearchClient from "./SearchClient";
// noIndex + follow: /search?q=... result pages (linked from post tag pills)
// must not be indexed as thin duplicate pages, but crawlers may still follow
// the post links on them. robots.txt deliberately still allows /search so
// Google can crawl it and see this noindex.
export const metadata: Metadata = createMetadata({ title: "Search", description: "Search the stack — explainers, tool tests and trending posts.", path: "/search", noIndex: true, follow: true });
export const revalidate = 3600;
export default async function SearchPage() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);
  return <Suspense><SearchClient posts={posts} categories={categories} /></Suspense>;
}
