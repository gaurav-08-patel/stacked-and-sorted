import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
export const metadata: Metadata = createMetadata({ title: "Privacy Policy", description: "How Stacked & Sorted handles your data.", path: "/privacy" });
export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-[68ch] pt-12">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Privacy</p>
      <h1 className="mt-3 font-serif text-5xl font-semibold">Privacy Policy</h1>
      <p className="mt-4 text-sm text-ink-soft dark:text-cream-soft">Last updated 19 December 2026</p>
      <div className="mt-8 space-y-5 text-[17px] leading-[1.75]">
        <p>Stacked &amp; Sorted is a reading site. There are no reader accounts, and you do not need to give us personal information to read any post.</p>
        <h2 className="pt-4 font-serif text-2xl font-semibold">What we collect</h2>
        <p>Like most websites, our hosting and analytics tools may record basic technical information such as your browser type, device, pages visited and approximate region. This helps us understand which posts people find useful. We do not sell personal data.</p>
        <h2 className="pt-4 font-serif text-2xl font-semibold">Cookies and advertising</h2>
        <p>We may use cookies to remember your light or dark theme preference. If advertising (such as Google AdSense) is enabled in future, ad partners may use cookies to show relevant ads and measure performance, in line with their own privacy policies. You can control cookies in your browser settings.</p>
        <h2 className="pt-4 font-serif text-2xl font-semibold">External links</h2>
        <p>Posts may link to other websites. We are not responsible for the privacy practices of those sites.</p>
        <h2 className="pt-4 font-serif text-2xl font-semibold">Contact</h2>
        <p>Questions about this policy? Reach us through the contact page.</p>
      </div>
    </div>
  );
}
