import Link from "next/link";
import { categories } from "@/lib/data";
export default function Footer() {
  return (
    <footer className="mx-auto mt-16 w-full max-w-[1200px] px-5 pb-8 sm:px-8 sm:pb-10">
      <div className="grid gap-8 border-t border-rule py-8 dark:border-rule-dark sm:grid-cols-[1.4fr_1fr_1fr] sm:gap-10 sm:py-10">
        <div>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center font-serif text-xl font-semibold sm:text-2xl"
          >
            Stacked &amp; Sorted<span className="text-accent">.</span>
          </Link>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-soft dark:text-cream-soft">
            The internet, stacked and sorted for you.
          </p>
        </div>
        <nav aria-label="Footer categories">
          <h2 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft dark:text-cream-soft">
            Categories
          </h2>
          <ul className="grid grid-cols-2 sm:grid-cols-1">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/category/${category.slug}`}
                  className="link-underline flex min-h-11 items-center text-sm"
                >
                  {category.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="More links">
          <h2 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft dark:text-cream-soft">
            More
          </h2>
          <ul>
            <li>
              <Link
                href="/privacy"
                className="link-underline flex min-h-11 items-center text-sm"
              >
                Privacy
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="link-underline flex min-h-11 items-center text-sm"
              >
                Contact
              </Link>
            </li>
            <li>
              <a
                href="#top"
                className="link-underline flex min-h-11 items-center text-sm"
              >
                Back to top ↑
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-rule pt-5 text-sm text-ink-soft dark:border-rule-dark dark:text-cream-soft">
        © 2026 Stacked &amp; Sorted
      </div>
    </footer>
  );
}
