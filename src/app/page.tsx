import Link from "next/link";
import { getPosts, getCategories, categoryTitle } from "@/lib/sanity";
import PostRow, { Meta } from "@/components/PostRow";
import Reveal from "@/components/Reveal";
import ShimmerImage from "@/components/ShimmerImage";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({ path: "/" });

export const revalidate = 3600;

export default async function Home() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p.slug !== featured.slug).slice(0, 3);
  const today = new Date()
    .toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    })
    .toUpperCase();
  return (
    <>
      <section className="pt-10 sm:pt-14">
        <p
          className="fade-up flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-ink-soft dark:text-cream-soft"
          style={{ animationDelay: "0ms" }}
        >
          <span className="inline-block h-px w-10 bg-accent" /> {today}
        </p>
        <div className="mt-6 grid items-end gap-8 lg:grid-cols-[1.6fr_1fr]">
          <h1
            className="fade-up font-serif text-[44px] leading-[1.05] font-medium tracking-tight sm:text-[72px]"
            style={{ animationDelay: "90ms" }}
          >
            The internet,{" "}
            <em className="font-light">stacked and sorted for you</em>
            <span className="text-accent">.</span>
          </h1>
          <div
            className="fade-up flex items-start justify-between gap-6 lg:justify-end"
            style={{ animationDelay: "180ms" }}
          >
            <p className="max-w-xs text-[17px] leading-relaxed">
              Trending tech and AI, explained clearly every day. No noise, just
              the useful parts.
            </p>
            <div className="hidden shrink-0 border-l border-rule pl-5 text-right text-[11px] font-semibold tracking-[0.18em] text-ink-soft dark:border-rule-dark dark:text-cream-soft sm:block">
              <p>DAILY POSTS</p>
              <p className="mt-2">CLEAR EXPLAINERS</p>
              <p className="mt-2">
                EST. 2026 <span className="text-accent">●</span>
              </p>
            </div>
          </div>
        </div>
        <nav
          aria-label="Categories"
          className={`fade-up mt-12 grid border-y border-rule dark:border-rule-dark ${categories.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"}`}
          style={{ animationDelay: "270ms" }}
        >
          {categories.map((c, i) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className={`group flex min-h-14 items-center gap-4 px-1 py-4 sm:px-5 ${i > 0 ? `border-t border-rule dark:border-rule-dark sm:border-l ${categories.length >= 4 && i === 2 ? "sm:border-l-0 sm:border-t lg:border-l lg:border-t-0" : categories.length >= 4 && i > 2 ? "sm:border-t lg:border-t-0" : "sm:border-t-0"}` : ""}`}
            >
              <span className="text-sm font-semibold text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-semibold tracking-[0.18em]">
                {c.title.toUpperCase()}
              </span>
              <span className="arrow-nudge ml-auto">→</span>
            </Link>
          ))}
        </nav>
      </section>

      <section className="mt-12">
        <div className="flex items-baseline justify-between">
          <h2 className="font-serif text-3xl font-medium">Recently posted</h2>
          <Link href="/categories" className="group text-sm">
            View all posts <span className="arrow-nudge">→</span>
          </Link>
        </div>
        <div className="mt-6 grid gap-10 border-t border-rule pt-8 dark:border-rule-dark lg:grid-cols-2">
          <Reveal>
            <article className="group">
              <Link
                href={`/post/${featured.slug}`}
                className="img-zoom block overflow-hidden rounded-2xl"
              >
                <ShimmerImage
                  src={featured.image}
                  sanitySource={featured.imageSource}
                  alt=""
                  width={1100}
                  height={700}
                  priority
                  sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), (max-width: 1199px) calc(61.54vw - 64px), 680px"
                  placeholder={featured.imageLqip ? "blur" : "empty"}
                  blurDataURL={featured.imageLqip}
                  className="aspect-[16/10] w-full object-cover"
                />
              </Link>
              <div className="mt-5">
                <Meta post={featured} />
              </div>
              <h3 className="mt-2 font-serif text-[22px] leading-snug font-semibold sm:text-[34px] sm:leading-tight">
                <Link href={`/post/${featured.slug}`}>
                  <span className="link-underline">{featured.title}</span>
                </Link>
              </h3>
              <p className="mt-3 max-w-xl leading-relaxed text-ink-soft dark:text-cream-soft">
                {featured.excerpt}
              </p>
              <Link
                href={`/post/${featured.slug}`}
                className="mt-2 inline-flex min-h-11 items-center gap-1 font-medium"
              >
                Read post <span className="arrow-nudge text-accent">→</span>
              </Link>
            </article>
          </Reveal>
          <div className="divide-y divide-rule dark:divide-rule-dark lg:border-l lg:border-rule lg:pl-10 dark:lg:border-rule-dark">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={i * 80}>
                <PostRow post={post} />
              </Reveal>
            ))}
          </div>
        </div>
        <p className="sr-only">
          Categories: {categories.map((c) => categoryTitle(c.slug)).join(", ")}
        </p>
      </section>
    </>
  );
}
