# Stacked & Sorted

**The internet, stacked and sorted for you.**

Stacked & Sorted is a daily blog about trending tech and AI, explained clearly — no noise, just the useful parts. It's written by [Gaurav Kumar Patel](https://gauravpatel.is-a.dev), a computer science student from Nepal studying in Chennai, India, who builds web apps, learns DevOps, and tests AI tools on a student budget.

The design is a warm editorial magazine style: off-white paper background, near-black ink, one burnt-orange accent, thin ruled lines, serif display headlines, and numbered category "shelves" (AI Tools, Tech Explained, Trending) that feel like index tabs. Animation is deliberately subtle — soft fade-ins and smooth dialogs, never showy.

## Pages

| Route                         | What it is                                                                                              |
| ----------------------------- | ------------------------------------------------------------------------------------------------------- |
| `/`                           | Home — masthead, category index tabs, featured post + recently posted                                   |
| `/post/[slug]`                | Single blog post — reading column, hero image, code blocks with copy button, pull-quotes, related posts |
| `/categories`                 | All categories as numbered shelves with post counts                                                     |
| `/category/[slug]`            | Posts filtered to one category                                                                          |
| `/search`                     | Full-text search over posts with category filter tabs and highlighted matches                           |
| `/about`                      | About Gaurav and the blog                                                                               |
| `/privacy`                    | Privacy policy (needed for AdSense)                                                                     |
| `/contact`                    | Contact page                                                                                            |
| `/studio`                     | Sanity Studio — private writing desk (only the author)                                                  |
| `/feed.xml`                   | RSS feed                                                                                                |
| `/sitemap.xml`, `/robots.txt` | SEO basics, generated automatically                                                                     |

Readers only read — there are no reader accounts or logins, by design.

## Technologies used — and why

| Technology                                | Why                                                                                                                                                |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Next.js (App Router, TypeScript)**      | Static generation + SEO metadata per page, fast loads, file-based routing, first-class Vercel support.                                             |
| **Tailwind CSS v4**                       | Design tokens (colours, fonts) in one place, consistent 8pt spacing, dark-mode variant, no CSS file sprawl.                                        |
| **Sanity (headless CMS)**                 | Posts, categories, tags and images live in Sanity's Content Lake — no backend server to host or maintain. Studio at `/studio` is the writing desk. |
| **@sanity/client + GROQ**                 | Fetches posts/categories; category filtering is one GROQ query following the post → category reference.                                            |
| **next/font (Fraunces + Inter)**          | Self-hosted Google fonts with no layout shift: Fraunces serif for headlines, Inter sans for body/UI.                                               |
| **next/image**                            | Automatic image optimisation and responsive sizes for Unsplash/Sanity images.                                                                      |
| **Vercel**                                | Zero-config hosting for Next.js; free tier is enough to start.                                                                                     |
| **CSS + IntersectionObserver animations** | Subtle fade-in-up on load and scroll reveal, with no heavy animation library. `prefers-reduced-motion` is respected.                               |

> **Demo mode:** the site runs fully **without any Sanity keys**. Until env vars are set, it serves built-in sample posts (the ones from the design mockups) so you can preview everything immediately. Add your Sanity project ID and it switches to live content automatically — no code change.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. That's it — sample data loads automatically.

Production build:

```bash
npm run build
npm start
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in what you have:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=   # from sanity.io/manage (leave empty for demo mode)
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-12-01
NEXT_PUBLIC_SITE_URL=https://sorted.gauravkp.dev
NEXT_PUBLIC_GA_ID=               # optional; Google Analytics measurement ID
```

## Connect Sanity (go from demo data to real posts)

1. Create a free account at [sanity.io](https://www.sanity.io) and create a project (dataset: `production`). Copy the **Project ID**.
2. In the Sanity dashboard → API → CORS origins, add `http://localhost:3000` and `https://sorted.gauravkp.dev`; enable **Allow credentials** for the production origin so `/studio` can authenticate.
3. Put the Project ID in `.env.local` (see above) and restart `npm run dev`.
4. Open http://localhost:3000/studio — that's your writing desk.
5. In Studio, create the three categories first (**AI Tools**, **Tech Explained**, **Trending**), then create posts and pick a category for each. Add tags as free keywords.
6. Publish. The website now reads from Sanity instead of the sample data.

**Adding a category later** needs no code: Studio → Category → Create → publish. It appears on the Categories page, gets its own `/category/<slug>` page, and becomes selectable in the post editor.

## Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) → Add New Project → import the repo. Framework preset "Next.js" is detected automatically.
3. In Vercel → Settings → Environment Variables, set `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET=production`, `NEXT_PUBLIC_SANITY_API_VERSION=2024-12-01`, and `NEXT_PUBLIC_SITE_URL=https://sorted.gauravkp.dev`. Set `NEXT_PUBLIC_GA_ID` only if Google Analytics is enabled. Never copy secrets from `.env.local` into source control.
4. In Vercel → Settings → Domains, add `sorted.gauravkp.dev` and point its DNS records as Vercel instructs.
5. In Sanity Studio at `sanity.io/manage` → project → API → CORS origins, add `https://sorted.gauravkp.dev` and enable **Allow credentials**; without this, live `/studio` authentication will fail.
6. Deploy from Vercel. No deployment is performed from this repository.

## Screenshots

<!-- Add screenshots here, e.g. docs/home.png, docs/post.png, docs/mobile.png -->

| Home                     | Blog post                | Mobile                   |
| ------------------------ | ------------------------ | ------------------------ |
| _screenshot placeholder_ | _screenshot placeholder_ | _screenshot placeholder_ |

## Design notes

- Light theme is the default; dark theme is one toggle away and is remembered.
- Colours: paper `#FAF6EF`, ink `#1C1712`, burnt-orange accent `#C7501F`, thin rules `#DDD2BF`.
- No gradients, no glassmorphism, no generic SaaS look — editorial only.
- Animation stays subtle: if a visitor notices the animation itself, it's too much.

## License

Personal project by Gaurav Kumar Patel.

## SEO

Every page is SEO-ready out of the box: unique title + meta description, canonical URL, Open Graph and Twitter card tags (so WhatsApp/social shares show a proper preview card), JSON-LD structured data (WebSite, BlogPosting, BreadcrumbList), `sitemap.xml`, `robots.txt`, and an RSS feed at `/feed.xml`.

All metadata goes through one helper — `createMetadata()` in `src/lib/seo.ts` — so new pages get full SEO by passing a title, description and path. The default social share image is generated automatically (`src/app/opengraph-image.tsx`); blog posts use their hero image instead.

**Set your real domain** via the `NEXT_PUBLIC_SITE_URL` environment variable (`https://sorted.gauravkp.dev`) — canonicals, share links, sitemap and RSS all derive from it. In Sanity, each post also has optional SEO title/description/share-image overrides.
