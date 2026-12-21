import imageUrlBuilder from "@sanity/image-url";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const imageBuilder = projectId ? imageUrlBuilder({ projectId, dataset }) : null;

export type SanityImageSource = Parameters<
  ReturnType<typeof imageUrlBuilder>["image"]
>[0];

export function sanityImageUrl(
  source: SanityImageSource,
  width: number,
): string {
  if (!imageBuilder) return "";
  const boundedWidth = Math.max(1, Math.min(1600, Math.round(width)));
  return imageBuilder
    .image(source)
    .width(boundedWidth)
    .auto("format")
    .quality(80)
    .url();
}
