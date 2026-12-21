import { getPosts, categoryTitle } from "@/lib/sanity";
import { SITE_URL } from "@/lib/seo";
export const revalidate = 3600;
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export async function GET() {
  const base = SITE_URL;
  const posts = await getPosts();
  const items = posts
    .map(
      (p) => `
    <item>
      <title>${esc(p.title)}</title>
      <link>${base}/post/${p.slug}</link>
      <guid>${base}/post/${p.slug}</guid>
      <description>${esc(p.excerpt)}</description>
      <category>${esc(categoryTitle(p.category))}</category>
      <pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate>
    </item>`,
    )
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>Stacked &amp; Sorted</title>
  <link>${base}</link>
  <description>Trending tech and AI, explained clearly every day.</description>
  <language>en</language>${items}
</channel></rss>`;
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
