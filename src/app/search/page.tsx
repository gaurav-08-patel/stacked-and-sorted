import { Suspense } from "react";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { getPosts, getCategories } from "@/lib/sanity";
import SearchClient from "./SearchClient";
export const metadata: Metadata = createMetadata({ title: "Search", description: "Search the stack — explainers, tool tests and trending posts.", path: "/search" });
export const revalidate = 3600;
export default async function SearchPage() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);
  return <Suspense><SearchClient posts={posts} categories={categories} /></Suspense>;
}
