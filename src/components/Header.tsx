"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import SearchOverlay from "./SearchOverlay";
import type { Category } from "@/lib/data";
import type { SearchPost } from "@/lib/search";

const nav = [ { href: "/", label: "Home" }, { href: "/categories", label: "Categories" }, { href: "/about", label: "About" } ];

export default function Header({ posts, categories }: { posts: SearchPost[]; categories: Category[] }) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href) || (href === "/categories" && pathname.startsWith("/category"));
  return (
    <header className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
      <div className="flex flex-nowrap items-center justify-between gap-3 py-5">
        <Link href="/" className="min-w-0 shrink whitespace-nowrap font-serif text-[20px] font-semibold tracking-tight min-[420px]:text-[24px] sm:text-[32px]">
          Stacked &amp; Sorted<span className="text-accent">.</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}
              className={`link-underline flex min-h-11 items-center ${isActive(item.href) ? "border-b-2 border-accent" : ""}`}>
              {item.label}
            </Link>
          ))}
          <button onClick={() => setSearchOpen(true)} aria-label="Open search"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-rule transition-colors hover:text-accent dark:border-rule-dark">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
          </button>
          <ThemeToggle />
        </nav>
        <div className="flex shrink-0 items-center gap-2 md:hidden">
          <button onClick={() => setSearchOpen(true)} aria-label="Open search"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-rule dark:border-rule-dark">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
          </button>
          <span className="hidden min-[480px]:block"><ThemeToggle /></span>
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-rule dark:border-rule-dark">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="dialog-in flex flex-col border-t border-rule py-2 dark:border-rule-dark md:hidden" aria-label="Mobile">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}
              className="flex min-h-11 items-center font-serif text-xl">{item.label}</Link>
          ))}
          <div className="flex min-h-11 items-center justify-between gap-4 min-[480px]:hidden">
            <span className="font-serif text-xl">Theme</span>
            <ThemeToggle />
          </div>
        </nav>
      )}
      <div className="border-b border-rule dark:border-rule-dark" />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} posts={posts} categories={categories} />
    </header>
  );
}
