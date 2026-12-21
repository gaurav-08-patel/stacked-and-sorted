import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Sanity Studio",
  description: "Private writing desk for Stacked & Sorted.",
  path: "/studio",
  noIndex: true,
});

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
