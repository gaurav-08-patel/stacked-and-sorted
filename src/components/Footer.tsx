import Link from "next/link";
import { categories } from "@/lib/data";
export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
      <div className="mt-16 flex flex-col gap-4 border-t border-rule py-8 dark:border-rule-dark sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <Link href="/" className="font-serif text-xl font-semibold">Stacked &amp; Sorted<span className="text-accent">.</span></Link>
          <span className="text-sm text-ink-soft dark:text-cream-soft">© 2026 Stacked &amp; Sorted</span>
        </div>
        <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm" aria-label="Footer">
          {categories.map((c) => <Link key={c.slug} href={`/category/${c.slug}`} className="link-underline">{c.title}</Link>)}
          <span aria-hidden className="text-ink-soft">·</span>
          <Link href="/privacy" className="link-underline">Privacy</Link>
          <span aria-hidden className="text-ink-soft">·</span>
          <Link href="/contact" className="link-underline">Contact</Link>
        </nav>
        <a href="#top" className="text-sm">Back to top ↑</a>
      </div>
    </footer>
  );
}
