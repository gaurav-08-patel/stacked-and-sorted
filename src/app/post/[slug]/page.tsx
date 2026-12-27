import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPost, getPosts, categoryTitle } from "@/lib/sanity";
import { author } from "@/lib/data";
import PostRow, { formatDate } from "@/components/PostRow";
import CodeBlock from "@/components/CodeBlock";
import Reveal from "@/components/Reveal";
import ShareButton from "@/components/ShareButton";
import { createMetadata, SITE_URL } from "@/lib/seo";
import ShimmerImage from "@/components/ShimmerImage";
import PreviewImage from "@/components/PreviewImage";

export const revalidate = 3600;
// New posts published in Sanity after the last build are rendered on
// demand and then cached by ISR like the statically generated ones.
export const dynamicParams = true;

// Turn plain URLs written in post text into real clickable links.
function linkify(text: string) {
  return text.split(/(https?:\/\/[^\s)]+)/g).map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all font-medium text-accent underline decoration-accent/40 underline-offset-2 transition-colors hover:decoration-accent"
      >
        {part}
      </a>
    ) : (
      part
    ),
  );
}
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
  // Sanity stores each list item as its own block; merge consecutive
  // list blocks of the same kind into one list for proper rendering.
  const bodyBlocks: typeof post.body = [];
  for (const block of post.body) {
    const prev = bodyBlocks[bodyBlocks.length - 1];
    if (
      block.type === "list" &&
      prev?.type === "list" &&
      Boolean(prev.ordered) === Boolean(block.ordered)
    ) {
      prev.items.push(...block.items);
    } else if (block.type === "list") {
      bodyBlocks.push({ ...block, items: [...block.items] });
    } else {
      bodyBlocks.push(block);
    }
  }
  const base = SITE_URL;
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
        <h1
          className="heading-accent fade-up mt-6 font-serif text-[30px] leading-[1.15] font-semibold tracking-tight min-[420px]:text-[36px] sm:text-[54px] sm:leading-[1.1]"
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
            url={`${SITE_URL}/post/${post.slug}`}
          />
        </div>
        <div className="mt-8">
          <ShimmerImage
            src={post.image}
            sanitySource={post.imageSource}
            alt={post.imageAlt || post.title}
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
        <div className="mt-8 text-[15.5px] leading-[1.7] sm:text-[17px] sm:leading-[1.75]">
          {bodyBlocks.map((block, i) => {
            if (block.type === "heading")
              return (
                <h2 key={i} className="mt-10 font-serif text-[24px] font-semibold leading-snug sm:text-3xl">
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
                  <blockquote className="my-10 rounded-2xl border border-rule border-l-4 border-l-accent bg-paper-soft px-6 py-6 shadow-sm dark:border-rule-dark dark:border-l-accent dark:bg-night-soft">
                    <p className="font-serif text-2xl font-semibold leading-snug text-ink dark:text-cream">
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
            if (block.type === "list") {
              const ListTag = block.ordered ? "ol" : "ul";
              return (
                <ListTag
                  key={i}
                  className={`mt-5 space-y-2 pl-6 marker:font-semibold marker:text-accent ${
                    block.ordered ? "list-decimal" : "list-disc"
                  }`}
                >
                  {block.items.map((item, j) => (
                    <li key={j} className="pl-1">
                      {linkify(item)}
                    </li>
                  ))}
                </ListTag>
              );
            }
            if (block.type === "youtube") {
              const match = block.url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
              if (!match) return null;
              return (
                <Reveal key={i}>
                  <figure className="my-8">
                    <div className="aspect-video w-full overflow-hidden rounded-2xl border border-rule bg-paper-soft shadow-sm dark:border-rule-dark dark:bg-night-soft">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${match[1]}`}
                        title={block.caption ?? "YouTube video"}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    </div>
                    {block.caption && (
                      <figcaption className="mt-3 text-sm text-ink-soft dark:text-cream-soft">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                </Reveal>
              );
            }
            if (block.type === "image") {
              // Charts/graphs/readable images enlarge in a preview window.
              // Studio toggle wins; alt/caption keywords auto-detect older posts.
              const enlargeable =
                block.preview ??
                /chart|graph|benchmark|safeguards|diagram|table/i.test(
                  `${block.alt ?? ""} ${block.caption ?? ""}`,
                );
              if (enlargeable)
                return (
                  <Reveal key={i}>
                    <PreviewImage src={block.src} alt={block.alt ?? ""} caption={block.caption} />
                  </Reveal>
                );
              return (
                <Reveal key={i}>
                  <figure className="my-8">
                    <ShimmerImage
                      src={block.src}
                      alt={block.alt ?? ""}
                      width={1100}
                      height={650}
                      sizes="(max-width: 800px) calc(100vw - 40px), 740px"
                      className="w-full rounded-2xl object-cover"
                    />
                    {block.caption && (
                      <figcaption className="mt-3 text-sm text-ink-soft dark:text-cream-soft">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                </Reveal>
              );
            }
            return (
              <p key={i} className="mt-5">
                {linkify(block.text)}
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
          <h2 className="heading-accent heading-accent-sm font-serif text-3xl font-medium">Keep reading</h2>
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
