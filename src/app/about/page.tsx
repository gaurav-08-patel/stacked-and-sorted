import Link from "next/link";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { getPosts, categoryTitle } from "@/lib/sanity";
import { author } from "@/lib/data";
import { formatDate } from "@/components/PostRow";
import Reveal from "@/components/Reveal";
import ShimmerImage from "@/components/ShimmerImage";
export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "Hi, I'm Gaurav — a computer science student from Nepal studying in Chennai, sorting the internet daily.",
  path: "/about",
});
export const revalidate = 3600;
export default async function AboutPage() {
  const posts = (await getPosts()).slice(0, 3);
  return (
    <div className="pt-10 sm:pt-14">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <p className="fade-up flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-accent">
            <span className="inline-block h-px w-10 bg-accent" /> ABOUT
          </p>
          <h1
            className="fade-up mt-4 font-serif text-[52px] leading-[1.05] font-medium tracking-tight sm:text-[76px]"
            style={{ animationDelay: "80ms" }}
          >
            Hi, I&rsquo;m <span className="text-accent">G</span>aurav
            <span className="text-accent">.</span>
          </h1>
          <div
            className="fade-up mt-6 max-w-xl space-y-5 text-[18px] leading-relaxed"
            style={{ animationDelay: "160ms" }}
          >
            <p>{author.bio}</p>
            <p>
              Stacked &amp; Sorted is where I sort the internet for you:
              trending tech and AI, explained clearly every day, with nothing
              you don&rsquo;t need.
            </p>
          </div>
          <dl
            className="fade-up mt-10 border-t border-rule dark:border-rule-dark"
            style={{ animationDelay: "240ms" }}
          >
            <div className="group flex items-center justify-between gap-6 border-b border-rule py-5 dark:border-rule-dark">
              <dt className="font-serif text-lg underline decoration-accent/60 underline-offset-4">
                What I write about
              </dt>
              <dd className="text-right text-[15px]">
                AI tools, tech explained, trending topics
              </dd>
              <span className="arrow-nudge text-accent">→</span>
            </div>
            <div className="group flex items-center justify-between gap-6 border-b border-rule py-5 dark:border-rule-dark">
              <dt className="font-serif text-lg underline decoration-accent/60 underline-offset-4">
                New posts
              </dt>
              <dd className="text-right text-[15px]">every day</dd>
              <span className="arrow-nudge text-accent">→</span>
            </div>
          </dl>
        </div>
        <Reveal>
          <figure>
            <ShimmerImage
              src="/about-desk.jpg"
              alt="A student desk with a laptop, notebook and coffee"
              width={900}
              height={1050}
              sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), (max-width: 1199px) calc(50vw - 56px), 544px"
              className="aspect-[6/7] w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-3 flex items-center gap-2 text-sm text-ink-soft dark:text-cream-soft">
              {author.name}, {author.location}{" "}
              <span className="text-accent">●</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
      <section className="mt-16">
        <div className="flex items-baseline justify-between">
          <h2 className="font-serif text-3xl font-medium">
            Start reading<span className="text-accent">.</span>
          </h2>
          <Link href="/" className="group text-sm">
            View all posts <span className="arrow-nudge">→</span>
          </Link>
        </div>
        <div className="mt-6 grid gap-8 border-t border-rule pt-8 dark:border-rule-dark sm:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <article
                className={`group ${i > 0 ? "sm:border-l sm:border-rule sm:pl-8 dark:sm:border-rule-dark" : ""}`}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                  {categoryTitle(p.category)}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-ink-soft dark:text-cream-soft">
                  {formatDate(p.publishedAt)}
                </p>
                <h3 className="mt-2 font-serif text-[22px] leading-snug font-semibold">
                  <Link href={`/post/${p.slug}`}>
                    <span className="link-underline">{p.title}</span>
                  </Link>
                </h3>
                <Link
                  href={`/post/${p.slug}`}
                  className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-medium"
                >
                  Read post <span className="arrow-nudge text-accent">→</span>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
