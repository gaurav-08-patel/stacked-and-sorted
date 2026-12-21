"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Category } from "@/lib/data";
import { formatDate } from "@/lib/date";
import { highlightMatch, searchPosts, type SearchPost } from "@/lib/search";

export default function SearchOverlay({
  open,
  onClose,
  posts,
  categories,
}: {
  open: boolean;
  onClose: () => void;
  posts: SearchPost[];
  categories: Category[];
}) {
  const [q, setQ] = useState("");
  const [debouncedQ, setDebouncedQ] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!open) return;

    setQ("");
    setDebouncedQ("");
    setActiveIndex(0);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => setDebouncedQ(q), 150);
    return () => window.clearTimeout(timer);
  }, [open, q]);

  const recentPosts = useMemo(
    () => [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    [posts],
  );
  const results = useMemo(
    () => searchPosts(recentPosts, categories, debouncedQ).slice(0, 6),
    [recentPosts, categories, debouncedQ],
  );

  if (!open) return null;

  const goToSearch = () => {
    onClose();
    router.push(
      `/search${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`,
    );
  };
  const goToPost = (slug: string) => {
    onClose();
    router.push(`/post/${slug}`);
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    goToSearch();
  };
  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, results.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= results.length) goToSearch();
      else if (results[activeIndex]) goToPost(results[activeIndex].slug);
      else goToSearch();
    }
  };

  return (
    <div
      className="overlay-in fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/45 px-4 pt-24 pb-6 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search"
    >
      <form
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        className="dialog-in max-h-[calc(100dvh-7rem)] w-full max-w-xl overflow-y-auto rounded-2xl border border-rule bg-paper p-5 shadow-2xl dark:border-rule-dark dark:bg-night-soft sm:p-6"
      >
        <p className="font-serif text-2xl">
          Search the stack<span className="text-accent">.</span>
        </p>
        <div className="mt-4 flex min-w-0 overflow-hidden rounded-xl border border-rule dark:border-rule-dark">
          <input
            ref={inputRef}
            value={q}
            onKeyDown={onInputKeyDown}
            onChange={(e) => {
              setQ(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="free AI tools"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded="true"
            aria-controls="search-suggestions"
            aria-activedescendant={`search-suggestion-${activeIndex}`}
            className="min-h-11 min-w-0 flex-1 bg-transparent px-3 py-3 outline-none placeholder:text-ink-soft/60 dark:placeholder:text-cream-soft/60 sm:px-4"
          />
          <button
            type="submit"
            className="flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap bg-accent px-4 text-sm font-medium text-paper transition-opacity hover:opacity-90 sm:px-5 sm:text-base"
          >
            Search →
          </button>
        </div>
        <p className="mt-3 text-sm text-ink-soft dark:text-cream-soft">
          {debouncedQ ? "Matching posts" : "Recent posts"} · ↑↓ to browse ·
          Enter to open · Esc to close
        </p>
        <div
          id="search-suggestions"
          role="listbox"
          aria-label="Search suggestions"
          className="mt-3 max-h-[min(42vh,24rem)] overflow-y-auto divide-y divide-rule border-y border-rule dark:divide-rule-dark dark:border-rule-dark"
        >
          {results.map((post, index) => {
            const categoryTitle =
              categories.find((category) => category.slug === post.category)
                ?.title ?? post.category;
            const date = formatDate(post.publishedAt);
            return (
              <button
                key={post.slug}
                id={`search-suggestion-${index}`}
                type="button"
                role="option"
                aria-selected={activeIndex === index}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => goToPost(post.slug)}
                className={`block min-h-11 w-full px-3 py-3 text-left transition-colors hover:bg-paper-soft dark:hover:bg-night ${activeIndex === index ? "bg-paper-soft dark:bg-night" : ""}`}
              >
                <span className="block text-[10px] font-semibold uppercase tracking-[0.14em]">
                  <span className="text-accent">
                    {highlightMatch(categoryTitle, debouncedQ)}
                  </span>
                  <span className="text-ink-soft dark:text-cream-soft">
                    {" "}
                    · {date} · {post.readingTime} min read
                  </span>
                </span>
                <span className="mt-1 block font-serif text-lg font-semibold leading-snug">
                  {highlightMatch(post.title, debouncedQ)}
                </span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-ink-soft dark:text-cream-soft">
                  {highlightMatch(post.excerpt, debouncedQ)}
                </span>
              </button>
            );
          })}
          {results.length === 0 && (
            <p className="px-3 py-5 text-sm text-ink-soft dark:text-cream-soft">
              Nothing in the stack matches that yet. Try “AI tools” or browse
              the categories.
            </p>
          )}
          <Link
            id={`search-suggestion-${results.length}`}
            href={`/search${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`}
            role="option"
            aria-selected={activeIndex === results.length}
            onMouseEnter={() => setActiveIndex(results.length)}
            onClick={onClose}
            className={`flex min-h-11 w-full items-center justify-between px-3 py-3 text-left text-sm font-medium hover:bg-paper-soft dark:hover:bg-night ${activeIndex === results.length ? "bg-paper-soft dark:bg-night" : ""}`}
          >
            <span>See all results{q.trim() ? ` for “${q.trim()}”` : ""}</span>
            <span className="text-accent">→</span>
          </Link>
        </div>
      </form>
    </div>
  );
}
