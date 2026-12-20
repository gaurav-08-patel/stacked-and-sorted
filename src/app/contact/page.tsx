import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
export const metadata: Metadata = createMetadata({ title: "Contact", description: "Get in touch with Stacked & Sorted.", path: "/contact" });
export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[68ch] pt-12">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Contact</p>
      <h1 className="mt-3 font-serif text-5xl font-semibold">Say hello<span className="text-accent">.</span></h1>
      <div className="mt-8 space-y-5 text-[17px] leading-[1.75]">
        <p>Found a mistake in a post, have a topic you want explained, or want to work together? Email is the fastest way to reach me.</p>
        <p className="border-y border-rule py-6 dark:border-rule-dark">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft dark:text-cream-soft">Email</span>
          <a href="mailto:gauravpatel.nerd@gmail.com" className="link-underline mt-1 inline-block font-serif text-2xl">gauravpatel.nerd@gmail.com</a>
        </p>
        <p className="text-ink-soft dark:text-cream-soft">I read everything, and reply when I can between classes. For corrections, please include the post title so I can fix it quickly.</p>
      </div>
    </div>
  );
}
