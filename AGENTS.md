# AGENTS.md — Stacked & Sorted: complete manual for AI agents

You are editing **Stacked & Sorted**, Gaurav Kumar Patel's daily blog. Read this whole file before changing anything. It contains the purpose, the exact design system, where everything lives, how data flows, and the rules you must not break. If this file and a user request conflict, ask the user; do not silently break a rule below.

## 1. What this project is

- A daily blog: **trending tech and AI, explained clearly every day**, for students and curious readers who find posts via Google search.
- Author: Gaurav Kumar Patel — CS student from Nepal, studying in Chennai, India. Builds web apps, learns DevOps, tests AI tools on a student budget.
- Tagline: "The internet, stacked and sorted for you." Supporting line: "Trending tech and AI, explained clearly every day. No noise, just the useful parts."
- Content pillars (categories): **AI Tools**, **Tech Explained**, **Trending**, **How-To Guides** (added 23 Dec 2026). More categories may be added later in Sanity with zero code.
- Readers only read. **There are no reader accounts, logins, comments, or dashboards — do not add them** unless Gaurav explicitly asks.
- Long-term goal includes Google AdSense once traffic grows, so keep About/Privacy/Contact pages, clean ad-friendly layout, and strong SEO. The site is meant to live at `sorted.gauravkp.dev`.

## 2. Stack

- **Next.js 15 (App Router) + TypeScript + React 19**
- **Tailwind CSS v4** (via `@tailwindcss/postcss`; theme tokens in `src/app/globals.css` under `@theme`)
- **Sanity** headless CMS: `@sanity/client` + GROQ for reading, `next-sanity` for the embedded Studio at `/studio`, schemas in `src/sanity/schemas/`, config in `sanity.config.ts` (project root)
- Fonts via `next/font/google`: **Fraunces** (serif display) + **Inter** (sans body/UI), wired as CSS variables `--font-fraunces` / `--font-inter` in `src/app/layout.tsx`
- Images via `next/image`; allowed hosts in `next.config.ts` (`images.unsplash.com`, `cdn.sanity.io`)
- No animation library. Motion is CSS keyframes + one IntersectionObserver component. Keep it that way unless Gaurav asks.

## 3. Design system (exact — do not drift)

### Colours (Tailwind tokens in `globals.css`)

| Token        | Value     | Use                                   |
| ------------ | --------- | ------------------------------------- |
| `paper`      | `#FAF6EF` | light background (warm off-white)     |
| `paper-soft` | `#F3ECDF` | soft fills (search box)               |
| `ink`        | `#1C1712` | primary text (near-black)             |
| `ink-soft`   | `#5C5348` | secondary text                        |
| `accent`     | `#C7501F` | burnt orange — the ONLY accent colour |
| `rule`       | `#DDD2BF` | thin ruled lines / borders (light)    |
| `night`      | `#181818` | dark background                       |
| `night-soft` | `#212121` | dark fills                            |
| `cream`      | `#F2F2F0` | dark-mode primary text                |
| `cream-soft` | `#A8A8A3` | dark-mode secondary text              |
| `rule-dark`  | `#333333` | borders in dark mode                  |

Use tokens (`bg-paper`, `text-ink-soft`, `border-rule`, `dark:bg-night`, …), never raw hex in components. Code blocks are the one exception: fixed neutral charcoal `#1E1E1E` background in both themes.

### Typography

- Headlines/logo: `font-serif` (Fraunces), medium/semibold, tight tracking, large sizes (masthead ~72px desktop, page titles 52–88px, post title ~54px).
- Body/UI: `font-sans` (Inter), 15–18px, line-height ~1.6–1.75 for article text.
- Meta labels (category/date on post rows): 11–12px, uppercase, letter-spacing `0.14em`, category name in accent. No eyebrow/kicker label above page headings (Gaurav, 27 Dec 2026 — AI-design tell).
- Italic serif is used for emphasis inside headlines (e.g. "_stacked and sorted for you_") and pull-quotes.
- Logo lockup everywhere: `Stacked & Sorted.` WITH burnt-orange brand dot (Gaurav, 27 Dec 2026 — logo dot is brand exception, do not remove). No full stop after any other heading. Big headings (masthead, page H1s, section H2s) carry short burnt-orange accent underline bar `.heading-accent` / `.heading-accent-sm` in globals.css (27 Dec 2026, site looked less coloured without dot); not on small headings.

### Layout & spacing

- Container: `max-w-[1200px]`, side padding `px-5 sm:px-8`, centred.
- 8pt spacing grid: use Tailwind spacing multiples (4 = half-step only for fine detail).
- Article reading column: `max-w-[68ch]`. Related/keep-reading column: `max-w-[860px]`.
- Signature element: **thin ruled lines** separating rows/sections (`border-rule` / `divide-rule`), plain category tabs (`AI TOOLS →`, never numbered 01/02/03 — Gaurav, 27 Dec 2026), post rows in fixed order: category · date · reading time → serif title → excerpt → "Read post" + open-book icon (Gaurav, 27 Dec 2026 — no arrow after Read post).
- Corner radius: images/cards `rounded-xl`/`rounded-2xl`; pills `rounded-full`. No heavy shadows (search dialog only).
- Tap targets ≥ 44px (`min-h-11` / `h-11 w-11`).

### Responsive

- Mobile: single column, image above title, compact header (logo, search icon, theme toggle, hamburger menu), category tabs stack vertically with rules between.
- `sm:` and `lg:` breakpoints do the work; check every change at ~390px and ~1440px widths.

### Dark mode

- Class strategy: `.dark` on `<html>`; custom variant declared in `globals.css` (`@custom-variant dark`). **Light is the default.**
- Toggle component: `src/components/ThemeToggle.tsx`; choice persisted in `localStorage` key `theme`; an inline script in `layout.tsx` applies it before paint (no flash). Colour cross-fade via `transition` on `body`.
- Every new element needs dark styles: pair `text-ink-soft` with `dark:text-cream-soft`, `border-rule` with `dark:border-rule-dark`, etc. Check contrast both ways — never light-on-light.

### Animation (subtle only — Gaurav's explicit rule)

Gaurav's words: _"do not make it too much animation."_ Animation should be **felt, not seen**. If a visitor notices the animation itself, it is too much.

- First load: masthead/page-title elements fade in with slight upward drift, staggered 0/80–90/160–180/270ms. Use class `fade-up` + inline `animationDelay`.
- Scroll: rows, images, code blocks, pull-quotes reveal **once** via `<Reveal>` (`src/components/Reveal.tsx`, IntersectionObserver, adds `.is-visible`, then disconnects). Never re-animate on scroll back.
- Dialogs/overlays (search): backdrop fade (`overlay-in` 300ms) + panel fade/scale (`dialog-in` 350ms). Mobile menu uses `dialog-in`.
- Hover: title underline slides in (`.link-underline`), arrow nudges right (`.arrow-nudge`), book icon lifts slightly (`.book-icon`), thumbnail zooms slightly (`.img-zoom`, scale 1.03). Theme toggle cross-fades colours.
- Timing: 300–600ms, ease-out (`cubic-bezier(0.22,1,0.36,1)` for entrances). Animate **opacity/transform only** — no layout shift.
- `prefers-reduced-motion` is respected in `globals.css` — never remove that block.
- Forbidden: bounce/spring, parallax, marquees, spinning, scroll-jacking, animated gradients, anything looping.

## 4. Folder structure map

```
stacked-and-sorted/
├── AGENTS.md                  ← this file
├── README.md                  ← GitHub-facing readme
├── .env.example               ← env var template (copy to .env.local)
├── sanity.config.ts           ← Sanity Studio config (basePath /studio)
├── next.config.ts             ← image remotePatterns
├── package.json
└── src/
    ├── app/
    │   ├── layout.tsx         ← fonts, metadata defaults, theme script, Header+Footer shell
    │   ├── globals.css        ← Tailwind v4 theme tokens, motion CSS, reduced-motion
    │   ├── page.tsx           ← HOME: masthead, category tabs, featured + recent rows
    │   ├── post/[slug]/page.tsx      ← single post (body blocks, code, quote, keep reading)
    │   ├── categories/page.tsx       ← categories index (numbered shelves + latest)
    │   ├── category/[slug]/page.tsx  ← one category's posts
    │   ├── about/page.tsx
    │   ├── search/page.tsx + SearchClient.tsx  ← search UI (client) + metadata shell
    │   ├── privacy/page.tsx
    │   ├── contact/page.tsx
    │   ├── not-found.tsx      ← custom 404
    │   ├── sitemap.ts         ← /sitemap.xml
    │   ├── robots.ts          ← /robots.txt (allows crawling; Studio uses noindex metadata)
    │   ├── feed.xml/route.ts  ← RSS feed
    │   └── studio/[[...tool]]/page.tsx  ← embedded Sanity Studio (or setup notice)
    ├── components/
    │   ├── Header.tsx         ← logo, nav, search button, mobile menu (client)
    │   ├── Footer.tsx         ← logo, category/Privacy/Contact links, back to top
    │   ├── ThemeToggle.tsx    ← light/dark toggle (client)
    │   ├── SearchOverlay.tsx  ← animated search dialog (client)
    │   ├── PostRow.tsx        ← post list row + Meta line + formatDate (shared everywhere)
    │   ├── CodeBlock.tsx      ← dark code block with copy button (client)
    │   └── Reveal.tsx         ← scroll-reveal wrapper (client)
    ├── lib/
    │   ├── data.ts            ← types (Post/Category/Block), sample categories + 10 sample posts, author
    │   └── sanity.ts          ← Sanity client + getPosts/getPost/getCategories with sample fallback
    └── sanity/schemas/
        ├── post.ts            ← post schema (category = reference, tags = string array)
        ├── category.ts
        ├── author.ts
        └── index.ts           ← schemaTypes export
```

## 5. Data flow — demo data vs Sanity (important)

The site has **two data modes**, switched purely by environment variables:

1. **Demo mode (default, no keys):** `NEXT_PUBLIC_SANITY_PROJECT_ID` is unset → `src/lib/sanity.ts` returns the sample posts/categories from `src/lib/data.ts`. Everything works: home, posts, categories, search, RSS, sitemap. This is intentional so Gaurav can preview immediately.
2. **Live mode:** `NEXT_PUBLIC_SANITY_PROJECT_ID` is set → `getPosts()` / `getCategories()` fetch from Sanity via GROQ. If the fetch fails or returns empty, it **falls back to sample data** rather than crashing. Keep this fallback.

All pages call only `getPosts()`, `getPost(slug)`, `getCategories()` from `src/lib/sanity.ts`. **Never fetch Sanity directly in a page, and never import sample data into a page** (exception: `author` and `categories` for the footer, already wired). New data needs go through `sanity.ts` with the same fallback pattern.

### Exact steps to switch from demo data to Sanity

1. Gaurav creates a free project at sanity.io/manage (dataset `production`), copies the Project ID.
2. Sanity dashboard → API → CORS origins: add `http://localhost:3000` and the production domain.
3. Copy `.env.example` → `.env.local`, set `NEXT_PUBLIC_SANITY_PROJECT_ID=<id>` (dataset/api-version defaults are fine), restart dev server / redeploy.
4. Open `/studio`, log in, create categories **AI Tools / Tech Explained / Trending** first (slugs `ai-tools`, `tech-explained`, `trending`), then posts, choosing a category per post.
5. Publish → site now serves Sanity content. To return to demo mode, unset the env var.

Env vars: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` (default `production`), `NEXT_PUBLIC_SANITY_API_VERSION` (default `2024-12-01`), `NEXT_PUBLIC_SITE_URL` (default `https://sorted.gauravkp.dev`, used for metadata/sitemap/RSS absolute URLs). Never commit `.env.local`; never put secrets in `NEXT_PUBLIC_*` vars.

### Content model

- **Post**: title, slug, excerpt, `category` (**reference** to a category document — one main category per post), `tags` (free keyword strings for search/SEO), author reference, mainImage, publishedAt, readingTime (minutes, number), featured (boolean — home hero), body.
- **Body blocks** (sample-data `Block` union in `data.ts`, mirrored in the Sanity schema): `paragraph`, `heading`, `code` (language, filename, code), `quote` (text, attribution), `image` (src, caption). The GROQ projection in `sanity.ts` maps Sanity blocks to this shape. If you add a block type, update: `data.ts` type, `schemas/post.ts`, the GROQ projection, and the renderer in `post/[slug]/page.tsx` — all four.
- **Category**: title, slug, description. Categories are documents, not typed keywords — that is why adding one needs no code.
- Category filtering GROQ pattern: `*[_type == "post" && category->slug.current == $slug]` (the `->` follows the reference).

### How search works

`src/app/search/SearchClient.tsx` (client component) receives all posts from the server page and filters in-memory: title/excerpt/tags contain the query (case-insensitive) + optional category tab. Matching title text is highlighted with `<mark>` in soft accent. Initial query comes from `?q=` (the header search overlay and post tag pills link here). If the blog grows to hundreds of posts, move search to a GROQ query — until then, client filtering is correct and fast.

### How theme works

See §3 Dark mode. Toggle in header (desktop + mobile), persisted, light default, no flash.

## 6. How to make common changes

- **Edit home layout** → `src/app/page.tsx`. Featured post = first post with `featured: true` (fallback: newest). Recent rows = next 3.
- **Edit a post's look** → `src/app/post/[slug]/page.tsx`; code block look → `src/components/CodeBlock.tsx`; pull-quote is inline in the post page.
- **Edit header/footer** → `src/components/Header.tsx` / `Footer.tsx`. Nav items array is at the top of Header. Footer category links come from `data.ts` categories.
- **Add a page** → create `src/app/<route>/page.tsx`, export `metadata`, use the standard shell (it inherits header/footer/container), start content with a serif title (no eyebrow label above it) + `fade-up` stagger to match other pages, add to `sitemap.ts` static list, link it from header/footer only if Gaurav wants it in nav.
- **Add a category (live)** → Sanity Studio only, no code. **Add a category (demo data)** → add to `categories` in `data.ts` and give some sample posts that slug; tabs/pages/counts update automatically.
- **Add a sample post** → append to `posts` in `data.ts` with a unique slug, existing category slug, real excerpt, 2–5 body blocks, Dec-2026-style date, reading time, tags, and a verified Unsplash image URL (`images.unsplash.com/photo-…?w=1400&q=80&auto=format&fit=crop` — curl it first, must return 200).
- **Change colours/fonts** → tokens in `globals.css` `@theme` / font imports in `layout.tsx` only. Do not scatter hex values.
- **Change animation** → keyframes/classes in `globals.css`, stagger delays inline, reveal threshold in `Reveal.tsx`. Stay inside §3 motion rules.

## 7. SEO conventions

- Every page exports `metadata` (title + description); posts add OpenGraph article + image. Title template: `%s — Stacked & Sorted`.
- `sitemap.ts` / `robots.ts` / `feed.xml` must keep working and include new static routes.
- One `<h1>` per page; semantic landmarks (`header`, `main`, `footer`, `article`, `nav` with aria-labels); alt text on meaningful images (decorative thumbnails use `alt=""` because the adjacent title link describes them).

## 8. Testing — required before claiming done

Never say "done" without running these and reporting actual output:

```bash
npm install
npm run build          # must pass with zero errors
npm start              # production server (note the port)
```

Then curl every route and record status codes (expect 200; unknown post slug expect 404):

```
/  /categories  /category/ai-tools  /category/tech-explained  /category/trending
/post/free-ai-tools-students  /about  /search  /privacy  /contact
/sitemap.xml  /robots.txt  /feed.xml  /studio
```

Also verify: key text present in home HTML ("Stacked & Sorted", "The internet, stacked", "AI TOOLS"); search works (`/search?q=free`); dark toggle persists; mobile width (~390px) has no horizontal overflow; reduced-motion disables animation. Screenshot desktop + mobile if a headless browser is available and compare against the design (warm paper, serif masthead, ruled rows). Fix failures and re-run; report what you actually observed, including anything you could not verify.

## 9. Do-not-break rules

1. **No blue/purple gradients, no glassmorphism, no glowing blobs, no generic SaaS hero, no stock three-card feature rows, no fake stats/testimonials.** Editorial only.
2. **Light theme is default.** Dark is a variant, same layout.
3. **Animation subtle only** (§3). Less is better; when in doubt, remove it.
4. **No reader accounts/login/comments** unless Gaurav explicitly asks.
5. **Demo mode must keep working** with zero env vars; Sanity failures fall back to sample data, never a crash or blank page.
6. **One category per post (reference), tags are keywords.** Do not turn categories into free-typed strings.
7. **Do not claim Kubernetes or unverified skills/tools for Gaurav** in About/content. Verified: he builds with React/Next.js/Node, learns DevOps/AWS/Docker; AI tools he uses: Claude, ChatGPT, GitHub Copilot.
8. Keep header nav = Home / Categories / About + search + theme toggle; footer keeps category + Privacy + Contact links (AdSense trust pages).
9. Respect `prefers-reduced-motion`; keep tap targets ≥44px; keep article measure ~65ch.
10. Do not commit `.env.local`, `node_modules`, or `.next`. Do not invent a domain purchase, deploy, or Sanity project — those are Gaurav's steps (README documents them).

## 10. Code blocks (Gaurav's spec, 2026-12-19)

Code blocks must look standard, professional and eye-catching — like a real editor window, in the blog's warm palette:

- Component: `src/components/CodeBlock.tsx` (client). Props: `code` (required), `language`, `filename`.
- Dark block (neutral charcoal `#1E1E1E`) in BOTH light and dark themes, rounded-xl, thin border.
- Top bar: three small dots, then the **language label** on the left (uppercase, letter-spaced, warm amber — e.g. JAVASCRIPT, PYTHON, C++, TEXT), optional filename in mono next to it; **Copy button** on the right.
- Copy button copies the raw code (Clipboard API with textarea fallback) and switches to "✓ Copied" for 2 seconds.
- Syntax highlighting is a tiny built-in tokenizer in the component (comments italic muted, strings amber, numbers burnt-orange, keywords warm orange) — deliberately no highlight.js/prism dependency. Extend the KEYWORDS set / LANGUAGE_LABELS map there if a new language is needed; labels map `js→JavaScript`, `py→Python`, `cpp→C++`, `text→Text`, etc.
- Long lines scroll horizontally (`overflow-x-auto`) — never wrap code, never break mobile layout.
- Sample data: add `{ type: "code", language: "javascript", filename: "app.js", code: "..." }` to a post body in `src/lib/data.ts`.
- Sanity: post body → "Code block" object has `language` (dropdown: javascript, typescript, python, cpp, java, bash, html, css, json, groq, sql, text), `filename`, `code`. The GROQ projection in `src/lib/sanity.ts` already passes all three through; the post page renders `<CodeBlock language={block.language} ... />`. Keep that wiring when editing either file.
- Test: open a post with code (e.g. /post/how-ai-chatbots-answer), check the language label, click Copy, confirm "Copied" feedback and clipboard contents; check horizontal scroll at 390px width.

## 11. Share modal (Gaurav's spec, 2026-12-19)

- Component: `src/components/ShareButton.tsx` (client), used on the post page byline row. Props: `title`, `url` (absolute post URL built from `NEXT_PUBLIC_SITE_URL` + `/post/<slug>` in `post/[slug]/page.tsx`).
- Behaviour: opens a modal with the standard subtle motion — backdrop fade (`overlay-in`), card fade + slight scale/translate (`dialog-in`), dimmed blurred backdrop. Closes on backdrop click, Esc, and the X button; focus moves to the close button on open, Tab is trapped inside, focus returns to the Share button on close; body scroll locks while open. Reduced-motion is handled by the global CSS block — do not add separate animation that bypasses it.
- Design: warm off-white card (`bg-paper`, dark: `bg-night-soft`), serif title "Share this post.", post title as subtitle, ruled rows (`divide-rule`), burnt-orange arrows/accents, full-width accent "Copy link" pill at the bottom, post URL shown small underneath. On mobile it docks to the bottom as a sheet (`rounded-t-3xl`).
- Options (all URLs use `encodeURIComponent` on title + absolute URL, open in new tab with `rel="noopener noreferrer"`): WhatsApp (`wa.me/?text=`), Facebook (sharer), X/Twitter (intent/tweet), Telegram (t.me/share), LinkedIn (share-offsite), Email (mailto with subject/body).
- Instagram has no web share URL: its row copies the link with "✓ Copied" feedback so the reader can paste it in the app. The main Copy link button does the same (Clipboard API + textarea fallback, 2s feedback).
- When `navigator.share` exists (mostly mobile), an extra "More options…" row calls the native share sheet with `{ title, url }`; cancellation is swallowed silently.
- Test: open a post, click Share → modal appears; check each option's href contains the encoded absolute URL; click Copy link → "✓ Link copied" and clipboard equals the URL; Esc/backdrop/X all close; Tab stays inside.

## 12. Theme toggle (Gaurav's spec, 2026-12-19)

- `src/components/ThemeToggle.tsx` is a pill switch (68×44px, `role="switch"`, `aria-checked`): sun icon left, moon icon right, a knob that **slides** left (light) / right (dark) over ~380ms ease-out; the knob's icon cross-fades/rotates 360° as it slides and the track icons dim/rotate. Reduced-motion disables this via the global CSS block.
- Whole-page colours cross-fade: `globals.css` transitions `background-color, border-color, color, fill, stroke` (0.35s ease) on structural elements — colours only, never layout properties. Careful: elements with their own `transition` utilities (Reveal, link underline, arrow, image zoom) override this where specified; keep it that way.
- Light default; choice persisted in `localStorage` key `theme`; inline script in `layout.tsx` applies `.dark` before paint (no flash). Do not remove the script or rename the key.
- Test: toggle both ways — knob slides, page cross-fades (no snap), reload keeps the choice, first visit (cleared storage) is light.

## 13. Dark theme palette correction (Gaurav, 2026-12-19)

Dark theme is **neutral charcoal, not warm brown/yellow** — the warm version felt like an eye-protection filter. Tokens: `night #181818`, `night-soft #212121`, `cream #F2F2F0`, `cream-soft #A8A8A3`, `rule-dark #333333`. No yellow, brown, or blue tint anywhere in dark mode (backgrounds, modal, toggle track, code block `#1E1E1E`); the **only** colour in dark mode is the burnt-orange accent (plus code syntax amber/orange highlights). Light theme stays warm off-white exactly as approved — do not neutralise the light theme.

## 14. Post page alignment (Gaurav's correction, 2026-12-19)

The whole post page uses **one content column: `max-w-[740px]`, centred**. Headline, byline/share row, hero image + caption, body text, code blocks, pull-quote, tags, and the Keep Reading section all share the exact same left/right edges. No element may be wider or narrower than the column (the earlier design had hero ~80%, text ~70%, Keep Reading wider — that misalignment is fixed and must not return). Related-post thumbnails sit inside the column. Verify in desktop + mobile screenshots that every edge lines up. (Note: §3's "~65ch" is superseded by this 740px column for the post page.)

## 15. SEO (Gaurav's spec, 2026-12-19) — one helper, every page

**Rule: no page hand-writes a metadata object.** Every page/post/category calls `createMetadata` from `src/lib/seo.ts`:

```tsx
import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About", // template adds "— Stacked & Sorted"; omit on home
  description: "Hi, I'm Gaurav…", // unique per page, ~150 chars
  path: "/about", // canonical path
  // image: "https://…/og.jpg",         // optional; default = generated brand card
  // type: "article", publishedTime, author, tags,   // posts only
  // noIndex: true,                     // rare; default index/follow
});
```

The helper returns: title (template), description, canonical URL, Open Graph (title/description/url/siteName/locale/type/image 1200×630, plus article:published_time/author/tags for posts), Twitter `summary_large_image` card, robots, RSS alternate. Defaults live in `seo.ts`: `SITE_NAME`, `SITE_DESCRIPTION`, `SITE_URL` (from `NEXT_PUBLIC_SITE_URL`, fallback `https://sorted.gauravkp.dev`), `DEFAULT_OG_IMAGE`.

- **Site URL:** set `NEXT_PUBLIC_SITE_URL` in `.env.local` / Vercel env to `https://sorted.gauravkp.dev` (no trailing slash). Canonicals, OG URLs, sitemap, RSS and share links all derive from it.
- **OG image:** site-wide default is generated by `src/app/opengraph-image.tsx` (+ `twitter-image.tsx` copy) — warm off-white card, serif "Stacked & Sorted." with burnt-orange dot + accent underline bar, category names (unnumbered). This is what WhatsApp/social show when a page is shared. Post pages override with the post hero image (or Sanity `ogImage`).
- **Sanity SEO overrides:** post schema has optional `seoTitle`, `seoDescription`, `ogImage`; `generateMetadata` falls back to title/excerpt/mainImage. Keep that fallback chain.
- **Structured data:** WebSite JSON-LD in `layout.tsx` (with SearchAction); BlogPosting + BreadcrumbList JSON-LD on post pages. Keep both valid JSON.
- **Also maintained:** `sitemap.ts` (all static pages + categories + posts), `robots.ts` (allow crawling and provide sitemap URL; Studio is excluded via `noindex` metadata), RSS at `/feed.xml`, one `<h1>` per page, semantic landmarks (`header/main/footer/article/nav`), `<time dateTime>` on post dates, meaningful alt text (post title on hero/thumbnails).
- **Verify:** `curl -s localhost:3100/post/<slug> | grep -E 'canonical|og:image|twitter:card|application/ld'` and check `<title>`/description are unique per page.

Note: `createMetadata` is the App Router version of Gaurav's own DevBlog Pages Router `<Head>` component pattern (props `title` / `description` / `image` / `canonical` with site defaults, og + twitter summary_large_image + canonical link + favicon). It preserves his prop style and defaults logic — default title "Stacked & Sorted — Trending tech and AI, sorted and explained daily", default description, default OG image, base URL from `NEXT_PUBLIC_SITE_URL` — and adds what his version lacked: `og:url`, `twitter:description`, article OG fields for posts, and favicon via metadata (`src/app/icon.tsx` generated "S." favicon mark). `canonical` is accepted as an alias prop for `path`.
