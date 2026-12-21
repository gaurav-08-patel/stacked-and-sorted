import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPost, getPosts, categoryTitle } from "@/lib/sanity";
import { author } from "@/lib/data";
import PostRow, { formatDate } from "@/components/PostRow";
import CodeBlock from "@/components/CodeBlock";
import Reveal from "@/components/Reveal";
import ShareButton from "@/components/ShareButton";
import { createMetadata } from "@/lib/seo";
import ShimmerImage from "@/components/ShimmerImage";

export const revalidate = 3600;
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return createMetadata({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    path: `/post/${post.slug}`,
    image: post.ogImage || post.image,
    type: "article",
    publishedTime: post.publishedAt,
    author: "Gaurav Kumar Patel",
    tags: post.tags,
  });
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const all = await getPosts();
  const related = all
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .concat(
      all.filter((p) => p.slug !== post.slug && p.category !== post.category),
    )
    .slice(0, 2);
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://sorted.gkp.dev";
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      image: post.ogImage || post.image,
      datePublished: post.publishedAt,
      author: { "@type": "Person", name: author.name },
      publisher: { "@type": "Organization", name: "Stacked & Sorted" },
      mainEntityOfPage: `${base}/post/${post.slug}`,
      keywords: post.tags.join(", "),
      articleSection: categoryTitle(post.category),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: base },
        {
          "@type": "ListItem",
          position: 2,
          name: categoryTitle(post.category),
          item: `${base}/category/${post.category}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: `${base}/post/${post.slug}`,
        },
      ],
    },
  ];
  return (
    <article className="pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs tracking-[0.14em] text-ink-soft dark:text-cream-soft">
        <Link href="/" className="inline-flex min-h-11 items-center">
          ← Back to all posts
        </Link>
        <p className="uppercase">
          {categoryTitle(post.category)} / {post.tags.slice(0, 2).join(" / ")}
        </p>
      </div>
      <div className="mx-auto w-full max-w-[740px]">
        <p className="fade-up mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          {categoryTitle(post.category)}
        </p>
        <h1
          className="fade-up mt-3 font-serif text-[40px] leading-[1.1] font-semibold tracking-tight sm:text-[54px]"
          style={{ animationDelay: "80ms" }}
        >
          {post.title}
        </h1>
        <div
          className="fade-up mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-ink-soft dark:text-cream-soft"
          style={{ animationDelay: "160ms" }}
        >
          <p>
            By{" "}
            <span className="font-medium text-ink dark:text-cream">
              {author.name}
            </span>{" "}
            ·{" "}
            <time dateTime={post.publishedAt}>
              {formatDate(post.publishedAt)}
            </time>{" "}
            · {post.readingTime} min read
          </p>
          <ShareButton
            title={post.title}
            url={`${process.env.NEXT_PUBLIC_SITE_URL || "https://sorted.gkp.dev"}/post/${post.slug}`}
          />
        </div>
        <div className="mt-8">
          <ShimmerImage
            src={post.image}
            sanitySource={post.imageSource}
            alt={post.title}
            width={1200}
            height={700}
            priority
            sizes="(max-width: 800px) 100vw, 740px"
            placeholder={post.imageLqip ? "blur" : "empty"}
            blurDataURL={post.imageLqip}
            className="aspect-[16/9] w-full rounded-2xl object-cover"
          />
          {post.imageCaption && (
            <p className="mt-3 text-sm text-ink-soft dark:text-cream-soft">
              {post.imageCaption}
            </p>
          )}
        </div>
        <div className="mt-8 text-[17px] leading-[1.75]">
          {post.body.map((block, i) => {
            if (block.type === "heading")
              return (
                <h2 key={i} className="mt-10 font-serif text-3xl font-semibold">
                  {block.text}
                </h2>
              );
            if (block.type === "code")
              return (
                <Reveal key={i}>
                  <CodeBlock
                    code={block.code}
                    filename={block.filename}
                    language={block.language}
                  />
                </Reveal>
              );
            if (block.type === "quote")
              return (
                <Reveal key={i}>
                  <blockquote className="my-10 border-l-[3px] border-accent pl-5">
                    <p className="font-serif text-2xl italic leading-snug">
                      {block.text}
                    </p>
                    {block.attribution && (
                      <cite className="mt-2 block text-xs uppercase tracking-[0.14em] not-italic text-ink-soft dark:text-cream-soft">
                        — {block.attribution}
                      </cite>
                    )}
                  </blockquote>
                </Reveal>
              );
            if (block.type === "image")
              return (
                <Reveal key={i}>
                  <ShimmerImage
                    src={block.src}
                    alt=""
                    width={1100}
                    height={650}
                    sizes="(max-width: 800px) calc(100vw - 40px), 740px"
                    className="my-8 w-full rounded-2xl object-cover"
                  />
                </Reveal>
              );
            return (
              <p key={i} className="mt-5">
                {block.text}
              </p>
            );
          })}
        </div>
        <div className="mt-12 flex flex-wrap gap-2 border-t border-rule pt-6 dark:border-rule-dark">
          {post.tags.map((t) => (
            <Link
              key={t}
              href={`/search?q=${encodeURIComponent(t)}`}
              className="rounded-full border border-rule px-3 py-1.5 text-sm transition-colors hover:border-accent hover:text-accent dark:border-rule-dark"
            >
              {t}
            </Link>
          ))}
        </div>
      </div>
      <section className="mx-auto mt-16 w-full max-w-[740px]">
        <div className="flex items-baseline justify-between">
          <h2 className="font-serif text-3xl font-medium">Keep reading</h2>
          <Link href="/" className="group text-sm">
            View all posts <span className="arrow-nudge">→</span>
          </Link>
        </div>
        <div className="mt-4 divide-y divide-rule border-t border-rule dark:divide-rule-dark dark:border-rule-dark">
          {related.map((p) => (
            <Reveal key={p.slug}>
              <PostRow post={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </article>
  );
}
