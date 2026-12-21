"use client";
import dynamic from "next/dynamic";
import config from "../../../../sanity.config";
const NextStudio = dynamic(
  () => import("next-sanity/studio").then((m) => m.NextStudio),
  { ssr: false },
);
export default function StudioPage() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return (
      <div className="mx-auto max-w-[68ch] pt-16">
        <h1 className="font-serif text-4xl font-semibold">Sanity Studio</h1>
        <p className="mt-4 leading-relaxed text-ink-soft dark:text-cream-soft">
          Studio is ready but not connected yet. Create a free project at
          sanity.io/manage, then set{" "}
          <code className="rounded bg-paper-soft px-1 dark:bg-night-soft">
            NEXT_PUBLIC_SANITY_PROJECT_ID
          </code>{" "}
          in
          <code className="rounded bg-paper-soft px-1 dark:bg-night-soft">
            {" "}
            .env.local
          </code>{" "}
          and restart. Until then, the site runs on built-in sample posts. Full
          steps are in the README.
        </p>
      </div>
    );
  }
  return (
    <div className="fixed inset-0 z-[60] bg-white">
      <NextStudio config={config} />
    </div>
  );
}
