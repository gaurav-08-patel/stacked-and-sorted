import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Fraunces, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";
import { createMetadata, SITE_URL } from "@/lib/seo";
import { getCategories, getPosts } from "@/lib/sanity";
import type { SearchPost } from "@/lib/search";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const siteUrl = SITE_URL;

export const metadata: Metadata = createMetadata({ path: "/" });

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);
  const searchablePosts: SearchPost[] = posts.map(
    ({ title, slug, excerpt, category, tags, publishedAt, readingTime }) => ({
      title,
      slug,
      excerpt,
      category,
      tags,
      publishedAt,
      readingTime,
    }),
  );

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        id="top"
        className={`${fraunces.variable} ${inter.variable} antialiased`}
      >
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Stacked & Sorted",
              alternateName: "Stacked and Sorted",
              url: siteUrl,
              description: "Trending tech and AI, explained clearly every day.",
              author: { "@type": "Person", name: "Gaurav Kumar Patel" },
              potentialAction: {
                "@type": "SearchAction",
                target: `${siteUrl}/search?q={query}`,
                "query-input": "required name=query",
              },
            }),
          }}
        />
        <Header posts={searchablePosts} categories={categories} />
        <main className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          {children}
        </main>
        <Footer />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
