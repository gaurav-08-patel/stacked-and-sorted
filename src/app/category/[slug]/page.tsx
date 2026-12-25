import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCategories, getPosts } from "@/lib/sanity";
import PostRow from "@/components/PostRow";
import Reveal from "@/components/Reveal";
import { createMetadata } from "@/lib/seo";
export const revalidate = 3600;
const PAGE_SIZE = 9;
export async function generateStaticParams() {
  return (await getCategories()).map((c) => ({ slug: c.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const cat = (await getCategories()).find((c) => c.slug === slug);
  return cat ? createMetadata({ title: cat.title, description: cat.description, path: `/category/${cat.slug}` }) : {};
}
export default async function CategoryPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ page?: string }> }) {
  const slug = (await params).slug;
  const [categories, posts] = await Promise.all([getCategories(), getPosts()]);
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();
  const all = posts.filter((p) => p.category === slug);
  const totalPages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const requested = Number.parseInt((await searchParams).page ?? "1", 10);
  const page = Number.isNaN(requested) ? 1 : Math.min(Math.max(requested, 1), totalPages);
  const list = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const pageHref = (n: number) => (n === 1 ? `/category/${slug}` : `/category/${slug}?page=${n}`);
  return (
    <div className="pt-10 sm:pt-14">
      <p className="fade-up flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-ink-soft dark:text-cream-soft">
        <span className="inline-block h-px w-10 bg-accent" /> CATEGORY
      </p>
      <h1 className="fade-up mt-4 font-serif text-[52px] leading-none font-medium tracking-tight sm:text-[80px]" style={{ animationDelay: "80ms" }}>{cat.title}</h1>
      <p className="fade-up mt-4 max-w-xl text-[17px] leading-relaxed text-ink-soft dark:text-cream-soft" style={{ animationDelay: "160ms" }}>{cat.description}</p>
      <div className="-mx-5 mt-8 flex flex-nowrap gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
        {categories.map((c) => (
          <Link key={c.slug} href={`/category/${c.slug}`}
            className={`flex min-h-11 shrink-0 items-center rounded-full border px-4 text-sm whitespace-nowrap ${c.slug === slug ? "border-accent text-accent" : "border-rule dark:border-rule-dark"}`}>{c.title}</Link>
        ))}
      </div>
      <div className="mt-8 divide-y divide-rule border-t border-rule dark:divide-rule-dark dark:border-rule-dark">
        {list.length ? list.map((p) => <Reveal key={p.slug}><PostRow post={p} /></Reveal>)
          : <p className="py-10 text-ink-soft dark:text-cream-soft">No posts here yet — the first one is being sorted.</p>}
      </div>
      {totalPages > 1 && (
        <nav aria-label="Category pages" className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6 dark:border-rule-dark">
          {page > 1 ? (
            <Link href={pageHref(page - 1)} className="flex min-h-11 items-center text-sm"><span className="arrow-nudge mr-2 rotate-180">→</span> Newer posts</Link>
          ) : <span className="min-h-11" />}
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <Link key={n} href={pageHref(n)} aria-current={n === page ? "page" : undefined}
                className={`flex h-11 w-11 items-center justify-center rounded-full border text-sm ${n === page ? "border-accent text-accent" : "border-rule dark:border-rule-dark"}`}>{n}</Link>
            ))}
          </div>
          {page < totalPages ? (
            <Link href={pageHref(page + 1)} className="group flex min-h-11 items-center text-sm">Older posts <span className="arrow-nudge ml-2">→</span></Link>
          ) : <span className="min-h-11" />}
        </nav>
      )}
      {all.length > 0 && (
        <p className="mt-4 text-center text-sm text-ink-soft dark:text-cream-soft">Page {page} of {totalPages} · {all.length} posts</p>
      )}
    </div>
  );
}
