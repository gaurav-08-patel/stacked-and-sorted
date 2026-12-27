import Link from "next/link";
import ShimmerImage from "@/components/ShimmerImage";
import BookIcon from "@/components/BookIcon";
import type { Post } from "@/lib/data";
import { formatDate } from "@/lib/date";
import { categoryTitle } from "@/lib/sanity";

export { formatDate };
export function Meta({ post }: { post: Post }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.14em]">
      <span className="text-accent">{categoryTitle(post.category)}</span>
      <span className="text-ink-soft dark:text-cream-soft">
        {" "}
        · {formatDate(post.publishedAt)} · {post.readingTime} min read
      </span>
    </p>
  );
}
export default function PostRow({ post }: { post: Post }) {
  return (
    <article className="group grid gap-4 py-6 sm:grid-cols-[220px_1fr] sm:gap-6">
      <Link
        href={`/post/${post.slug}`}
        className="img-zoom block overflow-hidden rounded-xl"
      >
        <ShimmerImage
          src={post.image}
          sanitySource={post.imageSource}
          alt={post.title}
          width={440}
          height={300}
          sizes="(max-width: 639px) calc(100vw - 40px), 220px"
          placeholder={post.imageLqip ? "blur" : "empty"}
          blurDataURL={post.imageLqip}
          className="aspect-[3/2] w-full object-cover"
        />
      </Link>
      <div>
        <Meta post={post} />
        <h3 className="mt-2 font-serif text-[22px] leading-snug font-semibold">
          <Link href={`/post/${post.slug}`}>
            <span className="link-underline">{post.title}</span>
          </Link>
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-soft dark:text-cream-soft">
          {post.excerpt}
        </p>
        <Link
          href={`/post/${post.slug}`}
          className="mt-3 inline-flex min-h-11 items-center gap-1 text-sm font-medium"
        >
          Read post <BookIcon />
        </Link>
      </div>
    </article>
  );
}
