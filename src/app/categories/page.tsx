import Link from "next/link";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { getCategories, getPosts } from "@/lib/sanity";
import PostRow from "@/components/PostRow";
import Reveal from "@/components/Reveal";
export const metadata: Metadata = createMetadata({ title: "Categories", description: "Browse Stacked & Sorted by topic: AI Tools, Tech Explained, Trending and How-To Guides.", path: "/categories" });
export const revalidate = 3600;
export default async function CategoriesPage() {
  const [categories, posts] = await Promise.all([getCategories(), getPosts()]);
  const latest = posts.filter((p) => p.category === categories[0]?.slug).slice(0, 3);
  return (
    <div className="pt-10 sm:pt-14">
      <p className="fade-up flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-ink-soft dark:text-cream-soft">
        <span className="inline-block h-px w-10 bg-accent" /> BROWSE BY TOPIC
      </p>
      <div className="mt-4 grid items-end gap-6 lg:grid-cols-[1.6fr_1fr]">
        <h1 className="fade-up font-serif text-[56px] leading-none font-medium tracking-tight sm:text-[88px]" style={{ animationDelay: "80ms" }}>Categories</h1>
        <p className="fade-up max-w-xs text-[17px] leading-relaxed" style={{ animationDelay: "160ms" }}>{categories.length} shelves, sorted daily.<br />Pick one and start reading.</p>
      </div>
      <div className="mt-10 border-t border-rule dark:border-rule-dark">
        {categories.map((c, i) => {
          const count = posts.filter((p) => p.category === c.slug).length;
          return (
            <Reveal key={c.slug} delay={i * 70}>
              <Link href={`/category/${c.slug}`} className="group grid items-center gap-3 border-b border-rule py-7 dark:border-rule-dark sm:grid-cols-[64px_1fr_auto_48px] sm:gap-6">
                <span className="font-serif text-xl text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-serif text-[34px] leading-tight font-medium tracking-wide sm:text-[42px]">{c.title.toUpperCase()}</span>
                  <span className="mt-1 block text-[15px] text-ink-soft dark:text-cream-soft">{c.description}</span>
                </span>
                <span className="text-[15px]">{count} posts</span>
                <span className="hidden h-11 w-11 items-center justify-center rounded-full border border-rule transition-colors group-hover:border-accent group-hover:text-accent dark:border-rule-dark sm:flex"><span className="arrow-nudge">→</span></span>
              </Link>
            </Reveal>
          );
        })}
      </div>
      <section className="mt-14">
        <div className="flex items-baseline justify-between">
          <h2 className="font-serif text-3xl font-medium">Latest in <span className="underline decoration-accent decoration-2 underline-offset-4">{categories[0]?.title}</span></h2>
          <Link href={`/category/${categories[0]?.slug}`} className="group text-sm">View all posts <span className="arrow-nudge">→</span></Link>
        </div>
        <div className="mt-4 divide-y divide-rule border-t border-rule dark:divide-rule-dark dark:border-rule-dark">
          {latest.map((p) => <Reveal key={p.slug}><PostRow post={p} /></Reveal>)}
        </div>
      </section>
    </div>
  );
}
