import { createClient } from "@sanity/client";
import { posts as samplePosts, categories as sampleCategories, type Post, type Category, type Block } from "./data";

export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
export const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const sanityApiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-12-01";
export const sanityConfigured = Boolean(sanityProjectId);

export const sanityClient = sanityConfigured
  ? createClient({ projectId: sanityProjectId, dataset: sanityDataset, apiVersion: sanityApiVersion, useCdn: true })
  : null;

const postFields = `title, "slug": slug.current, excerpt, "category": category->slug.current,
  tags, publishedAt, readingTime, "image": mainImage.asset->url, featured, seoTitle, seoDescription, "ogImage": ogImage.asset->url,
  "body": body[]{ _type == "block" => { "type": "paragraph", "text": pt::text(@) },
    _type == "codeBlock" => { "type": "code", language, filename, code },
    _type == "pullQuote" => { "type": "quote", text, attribution } }`;

export async function getPosts(): Promise<Post[]> {
  if (!sanityClient) return samplePosts;
  try {
    const result = await sanityClient.fetch<Post[]>(
      `*[_type == "post" && defined(slug.current)] | order(publishedAt desc){ ${postFields} }`
    );
    return result?.length ? result : samplePosts;
  } catch { return samplePosts; }
}

export async function getPost(slug: string): Promise<Post | undefined> {
  const all = await getPosts();
  return all.find((p) => p.slug === slug);
}

export async function getCategories(): Promise<Category[]> {
  if (!sanityClient) return sampleCategories;
  try {
    const result = await sanityClient.fetch<Category[]>(
      `*[_type == "category"] | order(title asc){ title, "slug": slug.current, description }`
    );
    return result?.length ? result : sampleCategories;
  } catch { return sampleCategories; }
}

export function categoryTitle(slug: string): string {
  return sampleCategories.find((c) => c.slug === slug)?.title ?? slug;
}
export type { Post, Category, Block };
