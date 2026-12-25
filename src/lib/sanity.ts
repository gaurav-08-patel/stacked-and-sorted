import { createClient } from "@sanity/client";
import {
  posts as samplePosts,
  categories as sampleCategories,
  type Post,
  type Category,
  type Block,
} from "./data";
import { sanityImageUrl, type SanityImageSource } from "./sanityImage";

export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
export const sanityDataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const sanityApiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-12-01";
export const sanityConfigured = Boolean(sanityProjectId);

export const sanityClient = sanityConfigured
  ? createClient({
      projectId: sanityProjectId,
      dataset: sanityDataset,
      apiVersion: sanityApiVersion,
      useCdn: true,
    })
  : null;

function estimateReadingTime(post: Pick<Post, "body">): number {
  const words = (post.body ?? []).reduce((total, block) => {
    if (!("text" in block) || !block.text) return total;
    return total + block.text.trim().split(/\s+/).filter(Boolean).length;
  }, 0);
  return Math.max(1, Math.ceil(words / 200));
}

const postFields = `title, "slug": slug.current, excerpt, "category": category->slug.current,
  tags, publishedAt, readingTime,
  "mainImageSource": mainImage{ asset, crop, hotspot },
  "mainImageLqip": mainImage.asset->metadata.lqip, "imageAlt": mainImage.alt,
  "ogImageSource": ogImage{ asset, crop, hotspot },
  featured, seoTitle, seoDescription,
  "body": body[]{ _type == "block" && defined(listItem) => { "type": "list", "ordered": listItem == "number", "items": [pt::text(@)] },
    _type == "block" && !defined(listItem) => { "type": select(style in ["h2", "h3"] => "heading", "paragraph"), "text": pt::text(@) },
    _type == "image" => { "type": "image", "src": asset->url, alt, caption, preview },
    _type == "youtube" => { "type": "youtube", url, caption },
    _type == "codeBlock" => { "type": "code", language, filename, code },
    _type == "pullQuote" => { "type": "quote", text, attribution } }`;

type SanityPostProjection = Omit<
  Post,
  "image" | "imageSource" | "imageLqip" | "ogImage"
> & {
  mainImageSource?: SanityImageSource | null;
  mainImageLqip?: string;
  ogImageSource?: SanityImageSource | null;
};

export async function getPosts(): Promise<Post[]> {
  if (!sanityClient) return samplePosts;
  try {
    const result = await sanityClient.fetch<SanityPostProjection[]>(
      `*[_type == "post" && defined(slug.current)] | order(publishedAt desc){ ${postFields} }`,
    );
    return result?.length
      ? result.map(
          ({ mainImageSource, mainImageLqip, ogImageSource, ...post }) => {
            const readingTime =
              typeof post.readingTime === "number" &&
              Number.isFinite(post.readingTime)
                ? post.readingTime
                : estimateReadingTime(post);
            const mappedPost: Post = {
              ...post,
              tags: Array.isArray(post.tags) ? post.tags : [],
              body: Array.isArray(post.body) ? post.body : [],
              image: mainImageSource
                ? sanityImageUrl(mainImageSource, 1600)
                : "",
              imageSource: mainImageSource ?? undefined,
              imageLqip: mainImageLqip,
              ogImage: ogImageSource
                ? sanityImageUrl(ogImageSource, 1600)
                : undefined,
              readingTime,
            };
            return mappedPost;
          },
        )
      : samplePosts;
  } catch {
    return samplePosts;
  }
}

export async function getPost(slug: string): Promise<Post | undefined> {
  const all = await getPosts();
  return all.find((p) => p.slug === slug);
}

export async function getCategories(): Promise<Category[]> {
  if (!sanityClient) return sampleCategories;
  try {
    const result = await sanityClient.fetch<Category[]>(
      `*[_type == "category"] | order(title asc){ title, "slug": slug.current, description }`,
    );
    return result?.length ? result : sampleCategories;
  } catch {
    return sampleCategories;
  }
}

export function categoryTitle(slug: string): string {
  return sampleCategories.find((c) => c.slug === slug)?.title ?? slug;
}
export { sanityImageUrl };
export type { Post, Category, Block, SanityImageSource };
