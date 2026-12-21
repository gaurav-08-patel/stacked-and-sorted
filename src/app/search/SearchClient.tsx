"use client";
import Link from "next/link";
import ShimmerImage from "@/components/ShimmerImage";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Post, Category } from "@/lib/data";
import { formatDate } from "@/lib/date";
import { highlightMatch, searchPosts } from "@/lib/search";

export default function SearchClient({
  posts,
  categories,
}: {
  posts: Post[];
  categories: Category[];
}) {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [cat, setCat] = useState("all");
  const results = useMemo(
    () => searchPosts(posts, categories, q, cat),
    [posts, categories, q, cat],
  );
  const catName = (slug: string) =>
    categories.find((c) => c.slug === slug)?.title ?? slug;
  return (
    <div className="pt-10 sm:pt-14">
      <p className="fade-up flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-ink-soft dark:text-cream-soft">
        <span className="inline-block h-px w-10 bg-accent" /> SEARCH
      </p>
      <div className="mt-4 grid items-end gap-6 lg:grid-cols-[1.6fr_1fr]">
        <h1
          className="fade-up font-serif text-[52px] leading-none font-medium tracking-tight sm:text-[80px]"
          style={{ animationDelay: "80ms" }}
        >
          Search the <em className="font-light">stack</em>
          <span className="text-accent">.</span>
        </h1>
        <p
          className="fade-up max-w-xs border-l border-rule pl-5 text-[16px] leading-relaxed dark:border-rule-dark"
          style={{ animationDelay: "160ms" }}
        >
          Find explainers, tool tests and trending posts — fast.
        </p>
      </div>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="fade-up mt-8 flex overflow-hidden rounded-2xl border border-rule bg-paper-soft/50 dark:border-rule-dark dark:bg-night-soft"
        style={{ animationDelay: "220ms" }}
      >
        <span
          className="flex shrink-0 items-center pl-3 text-ink-soft sm:pl-5"
          aria-hidden
        >
          <svg
            className="shrink-0"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="free AI tools"
          aria-label="Search posts"
          className="min-h-14 min-w-0 flex-1 bg-transparent px-3 text-base outline-none placeholder:text-ink-soft/60 sm:px-4 sm:text-lg"
        />
        {q && (
          <button
            type="button"
            onClick={() => setQ("")}
            aria-label="Clear search"
            className="shrink-0 px-2 text-ink-soft sm:px-3"
          >
            ✕
          </button>
        )}
        <button
          type="submit"
          className="flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap bg-accent px-4 text-sm font-medium text-paper transition-opacity hover:opacity-90 sm:px-6 sm:text-base"
        >
          Search →
        </button>
      </form>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[15px]">
          {results.length} result{results.length === 1 ? "" : "s"}
          {q.trim() ? <> for &ldquo;{q.trim()}&rdquo;</> : ""}
        </p>
        <div className="-mx-1 flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto px-1 text-[15px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[{ slug: "all", title: "All" }, ...categories].map((c, i) => (
            <span key={c.slug} className="flex shrink-0 items-center">
              {i > 0 && <span className="mx-2 text-ink-soft">·</span>}
              <button
                onClick={() => setCat(c.slug)}
                className={`flex min-h-11 items-center whitespace-nowrap px-1 ${cat === c.slug ? "border-b-2 border-accent font-medium" : "text-ink-soft dark:text-cream-soft"}`}
              >
                {c.title}
              </button>
            </span>
          ))}
        </div>
      </div>
      <div className="mt-2 divide-y divide-rule border-t border-rule dark:divide-rule-dark dark:border-rule-dark">
        {results.map((p) => (
          <article
            key={p.slug}
            className="group grid gap-4 py-6 sm:grid-cols-[260px_1fr] sm:gap-7"
          >
            <Link
              href={`/post/${p.slug}`}
              className="img-zoom block overflow-hidden rounded-xl"
            >
              <ShimmerImage
                src={p.image}
                sanitySource={p.imageSource}
                alt=""
                width={520}
                height={340}
                sizes="(max-width: 639px) calc(100vw - 40px), 260px"
                placeholder={p.imageLqip ? "blur" : "empty"}
                blurDataURL={p.imageLqip}
                className="aspect-[3/2] w-full object-cover"
              />
            </Link>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em]">
                <span className="text-accent">{catName(p.category)}</span>
                <span className="text-ink-soft dark:text-cream-soft">
                  {" "}
                  · {formatDate(p.publishedAt)} · {p.readingTime} min read
                </span>
              </p>
              <h2 className="mt-2 font-serif text-[26px] leading-snug font-semibold">
                <Link href={`/post/${p.slug}`}>
                  <span className="link-underline">
                    {highlightMatch(p.title, q)}
                  </span>
                </Link>
              </h2>
              <p className="mt-2 leading-relaxed text-ink-soft dark:text-cream-soft">
                {p.excerpt}
              </p>
              <Link
                href={`/post/${p.slug}`}
                className="mt-1 inline-flex min-h-11 items-center gap-1 text-sm font-medium"
              >
                Read post <span className="arrow-nudge text-accent">→</span>
              </Link>
            </div>
          </article>
        ))}
        {results.length === 0 && (
          <p className="py-12 text-center text-ink-soft dark:text-cream-soft">
            Nothing in the stack matches that yet. Try “AI tools” or browse the{" "}
            <Link href="/categories" className="text-accent underline">
              categories
            </Link>
            .
          </p>
        )}
      </div>
    </div>
  );
}
