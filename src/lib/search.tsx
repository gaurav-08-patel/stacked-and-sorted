import type { ReactNode } from "react";
import type { Category, Post } from "./data";

export type SearchPost = Pick<Post, "title" | "slug" | "excerpt" | "category" | "tags" | "publishedAt" | "readingTime">;

export function searchPosts<T extends SearchPost>(posts: T[], categories: Category[], query: string, category = "all"): T[] {
  const needle = query.trim().toLowerCase();
  const categoryTitles = new Map(categories.map((item) => [item.slug, item.title.toLowerCase()]));

  return posts.filter((post) => {
    if (category !== "all" && post.category !== category) return false;
    if (!needle) return true;

    return post.title.toLowerCase().includes(needle) ||
      post.excerpt.toLowerCase().includes(needle) ||
      (categoryTitles.get(post.category) ?? post.category).includes(needle) ||
      post.category.toLowerCase().includes(needle) ||
      (post.tags ?? []).some((tag) => tag.toLowerCase().includes(needle));
  });
}

export function highlightMatch(text: string, query: string): ReactNode {
  const needle = query.trim();
  if (!needle) return text;

  const index = text.toLowerCase().indexOf(needle.toLowerCase());
  if (index < 0) return text;

  return <>{text.slice(0, index)}<mark className="rounded-sm bg-accent/25 px-0.5 text-inherit">{text.slice(index, index + needle.length)}</mark>{text.slice(index + needle.length)}</>;
}
