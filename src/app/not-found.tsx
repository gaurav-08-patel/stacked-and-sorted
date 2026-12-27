import Link from "next/link";
export default function NotFound() {
  return (
    <div className="pt-24 text-center">
      <h1 className="heading-accent font-serif text-5xl font-semibold sm:text-6xl">This page isn&rsquo;t in the stack</h1>
      <p className="mx-auto mt-5 max-w-md leading-relaxed text-ink-soft dark:text-cream-soft">The post may have moved, or the link has a typo. Let&rsquo;s get you back to something worth reading.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="flex min-h-11 items-center rounded-full bg-accent px-6 font-medium text-paper">Go home</Link>
        <Link href="/search" className="flex min-h-11 items-center rounded-full border border-rule px-6 dark:border-rule-dark">Search posts</Link>
      </div>
    </div>
  );
}
