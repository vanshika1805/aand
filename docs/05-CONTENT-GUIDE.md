# 05 — Content guide (how to update the website)

All content lives in `src/content/`. You never need to touch components to change text, prices,
services, case studies, creators or blog posts. After editing, run `pnpm dev` to preview, then deploy.

> **Golden rule (D-010):** only publish what is true. No invented reviews, ratings, results or numbers.
> Lines marked **⚠ VERIFY** in the files are values the old site contradicted — confirm them first.

---

## 1. Company facts, contacts, numbers — `src/content/site.ts`

| Field | What it controls |
|---|---|
| `email`, `businessEmail`, `phone`, `whatsappNumber` | Header/footer, contact page, schema, WhatsApp buttons, legal pages |
| `address` | Footer, contact page, Organization schema (local SEO) |
| `socials` | Footer/contact icons + `sameAs` in schema. `icon` must be one of: instagram, youtube, linkedin, x, discord |
| `announcement` | The scrolling bar above the header. `enabled: false` hides it |
| `stats.projects`, `stats.clients` | Home and About counters (**⚠ VERIFY**) |
| `responseTime` | The "we reply within…" promise on forms and the thank-you page |

Creator and brand counts are **computed** from the lists below — never type them by hand.

## 2. Services and prices — `src/content/services.ts`

Each service has: `slug` (the URL — **don't change existing slugs**, it breaks rankings), `name`, `h1`,
`tagline`, `summary`, `intro` paragraphs, `idealFor`, `priceFrom` (USD, or `null` = not shown — currently all null, D-043),
`priceUnit` (e.g. `/month`), `timeline`, `deliverables` (6), `included` (8), `stack`, `process` (4 steps),
`faqs` (4–5), `related` (3 slugs), optional `work` (case-study slugs), `product: true` (shows in the
home "Products" grid), `popular`, `seo` (title, description, keywords), `illustration`, `updated`.

**Add a new service**
1. Copy an existing service object, give it a new `slug` and `category`.
2. Write unique copy (no copy-paste between services — duplicate text hurts SEO).
3. Pick an `illustration` key (see `IllustrationKey`), or add a new illustration (§9).
4. Set `updated` to today's date. The page, menu, footer, sitemap, OG image, `llms.txt` and schema
   update automatically.

**Prices (D-043):** hidden for now — every `priceFrom` is `null`, and nothing about pricing is shown. To publish
a real price later, set `priceFrom` (USD, plus `priceUnit` such as `'/month'` if needed): the cards, the service
page and the structured data show it again automatically. Don't add prices to descriptions or FAQs by hand.

**SEO fields:** `seo.title` = primary keyword first (the site appends "| Arcade Alliance Network");
`seo.description` = 140–160 characters with keyword, benefit, proof and a call to action. See
[04-SEO](04-SEO.md) §2 for the keyword map.

## 3. Case studies — `src/content/work.ts`

A case study has a `slug`, `title`, `client`, `category` (`'Creator campaigns' | 'Video & editing' |
'Development'`), `years`, `summary`, `hero`, `stats` (**facts only**: counts, dates), `sections`
(heading + paragraphs), `deliverables` (videos with URL, creator, platform, format, date), `services`,
`creatorHandles`, optional `reviewIds`, `accent` (brand colour for the poster), `featured`, `updated`.

**Adding development work (recommended next step):** set `category: 'Development'`, describe the
problem, what you built and the measurable outcome (speed, conversions, users) — with the client's
permission. The "Development" filter on /portfolio appears automatically once one exists.

## 3a. Portfolio — `public/portfolio/` + `src/content/portfolio.ts`

/portfolio has a section for every kind of work. A kind without samples shows a **"samples on request"**
card instead (never a placeholder sample — D-010); as soon as you add one, its gallery appears and it
gets a link in the sticky section bar.

| Kind | Comes from | How to add |
|---|---|---|
| Sponsored videos | `deliverables` of the case studies in `work.ts` | Add the video to a case study (§3), then run `pnpm thumbs` |
| Video editing | `reviews.ts` (creator video reviews) | See §5 |
| Thumbnails | `public/portfolio/thumbnails/` | Drop 16:9 images (1280×720) |
| Websites | `public/portfolio/websites/` | Drop a **full-page** screenshot, 1200–1440 px wide, any height — it scrolls on hover |
| Mobile apps | `public/portfolio/apps/` | Drop portrait phone screenshots (≈1080×2340) |
| Software | `public/portfolio/software/` | Drop full-page dashboard screenshots (like websites) |
| Branding & design | `public/portfolio/branding/` | Drop artwork (shown square, opens full size) |

- **The file name is the title:** `03-acme-store.webp` → "Acme Store" (a leading number only sets the order).
- **Add details** (client, year, description, tags, live link) with an entry in `portfolioItems`, using the
  same image path:
  ```ts
  {
    kind: 'website',
    title: 'Acme Store',
    client: 'Acme Retail',
    year: '2026',
    description: 'Headless Shopify store with …',
    tags: ['Next.js', 'Shopify'],
    image: '/portfolio/websites/03-acme-store.webp',
    url: 'https://acme.example',
  },
  ```
- Use WebP or JPG under ~500 KB (the site also resizes images on the fly). Only publish work you have
  permission to show.
- Websites can also have `mobileImage` (a phone screenshot, e.g. `/media/sites/acme-mobile.webp`) — it is
  shown overlapping the browser frame. The current website screenshots were captured from the live sites;
  re-capture them when a site changes.
- **YouTube covers:** after adding YouTube links, run `pnpm thumbs`. It saves each video's thumbnail
  (the vertical one for Shorts) to `public/portfolio/youtube/` so covers load from your own site. Commit
  the new images.
- The image list is read when the site builds. If `pnpm dev` is already running, run `pnpm portfolio`
  (or restart) to pick up new files.

## 3b. Solutions & industries — `src/content/solutions/`, `src/content/industries.ts`

/solutions lists every product we build (D-051 … D-054): **live** solutions have a full page with a demo;
**on-request** ones are rows on the hub and industry pages. Files: `software.ts`, `ai.ts`, `apps.ts`, `web.ts`
(one per category; groups are listed in `index.ts` → `solutionCategories`). The hub, industry pages, service-page
rows, mega-menu, sitemap, OG images, `llms.txt` and `llms-full.txt` all update automatically.

- **Honesty (D-010, D-052):** demos use sample data and placeholder brands. Never add client names or claimed results.
  Every live solution has a `result` and must say where it comes from — `basis: 'timed'` (measured in-house, see
  [BENCHMARKS](BENCHMARKS.md)), `'steps'` (counted on the demo) or `'fact'` (how the system works).
  Calculator defaults for "with the system" are estimates unless benchmarked. No prices (D-043).
- **Add an on-request entry:** copy a `stub({ … })` in the right file and group: slug (keyword-rich), name, `system`
  (≤ 8 letters, shown on the badge), kind, industries, audience, pain (in the owner's words), summary, `tone`
  (a colour from `palette.ts`) and four modules.
- **Turn a stub into a live page:** delete the `stub({ … })` and add a full entry (`status: 'live'`) to
  `live/<category>.ts` — copy one already there — with its sample data in `demos/` (D-055).
  It needs: `keyword`, `seoTitle` (≤ 60 characters; the build fails if longer), an `answer` of 40–60 words
  (and `question` if "What is {keyword}?" doesn't read well), title and hero, scenario, 4 costs, 4 approach steps,
  before/after, flow, measures, stack, "try this" steps, `result`, optional `calculator`, `customise`
  (core, add-ons, integrations, typical) and 5–6 FAQs with **unique** text — at least 700 words in all, so the page
  is never thin. Then give it a demo: usually an engine skin — copy the closest one in `demos/` (workspace for
  back-office software — its `chart` view draws bars for one or two periods — pipeline for anything with stages,
  booking for slots, chat / voice / extract / askdata / generate / vision / forecast for AI, site for websites, app
  for mobile apps, studio for product pictures); types are in `skins.ts`. Useful options: booking `unit: 'night'`
  (hotels) or `'day'` (rentals) and `useLabel`; site listings `cta`, `ctaToast` and `art` (`doctor` and `person`
  draw avatars); hero `art`; the hero shows the page’s strip items as floating highlights; app `promo`,
  `partner.stats`, `checkout.confirm` ("Place order" instead of "Pay"), and no `slots` when there is nothing to
  schedule; vision `scene: 'gate'`; extract `labels` (when the items aren’t CVs); chat `captureLabel`, `docsNote`
  and `site.cta`; generate `sentLabel`. App and shop pictures are picked from the item’s name in
  `engines/item-icons.ts` — add a pattern there if a new product shows a shopping bag. Bespoke demos (`src/components/prototypes/demos/`,
  registered in `LiveDemo.tsx`) are for one-off tools like GST billing.
- **Supporting posts:** list relevant blog slugs in a solution's `posts`; they appear under "Go deeper" on its page.
  Each wave adds about four posts that link back to their demos.
- **Industries:** each needs its own problems, rules, custom-vs-ready-made rows and FAQs — never copy text between
  industries. Keep rules factual and general (what a build takes care of), and re-check them when laws change.
- **When a demo becomes a real client project**, write a case study in `work.ts` (with the client's permission) and
  add its slug to the solution's `realWork` — that is the only place real results belong.
- **GST Billing is a working free tool**: drafts stay in the visitor's browser (`localStorage`), nothing is sent.
  GST rules live in `demos/gst.ts` (state codes, GSTIN check digit, tax split, amount in words) — update
  `GST_RATES` if the slabs change.
- **Benchmarking a result:** open the page with `?bench` (e.g. /solutions/gst-billing-software?bench) for a
  stopwatch; follow [BENCHMARKS](BENCHMARKS.md).

## 3c. Locations — `src/content/locations/`

Market pages (D-059): `india.ts` (India hub text + the state table), `places.ts` (India guides), `countries.ts`
(country pages). Sitemap, OG images, `llms.txt`, `llms-full.txt`, the hub and the industry-page links update
automatically.

- **Add an India guide** only for a place with its own trades to write about. Copy an entry in `places.ts` and
  rewrite **everything**: 3–4 `clusters` (a real local trade, what slows it down, and 2–3 live solution slugs in
  `fits`), 4 `notes` (language, local rules, seasons, how we work), 4 FAQs nobody else uses, `nearby` slugs,
  `industries`, `seoTitle` ≤ 60 and `description` 140–160 characters. `state` must match a row in the state table.
  `alsoCovers` names neighbouring towns the page speaks for. Unknown slugs fail the build.
- **Add a country:** copy an entry in `countries.ts`; `zone.offset` is hours from UTC in standard time and
  `zone.summer` in daylight saving (leave it out where there is none) — the time card and "India is … ahead of"
  lines are computed from them. Rules are short summaries of what a build takes care of; re-check them when
  `updated` changes.
- **Never write** that we have an office, staff or clients in a place we don't; "Do you have an office in …?" is
  answered honestly. No prices (D-043).

## 4. Creators — `src/content/creators.ts`

Add `{ handle: '@TheirHandle', name: 'Display Name', niche: 'Gaming', tier: 'network' }`.
- `handle` must be the exact YouTube @handle — avatars and subscriber counts are fetched from YouTube.
- `tier: 'partner'` shows them in the large "Partner creators" grid.
- `niche` must be one of the `Niche` values (add a new one to the type if needed).

## 5. Video reviews — `src/content/reviews.ts` + `pnpm media`

1. Put the original video file in the old site's folder or any folder.
2. Add the review to the `map` in `scripts/process-media.mjs` (`'review-id': 'file-name.mp4'`).
3. Run `pnpm media [path-to-folder]` — it creates the 720p video, the 5-second preview and the poster in
   `public/media/reviews/`.
4. Add the entry to `reviews.ts` with the same `id`, the creator's `handle` (for live subscribers),
   an `audience` fallback, `serviceLabel`/`serviceSlug` and the YouTube Shorts link.

## 6. Brands — `src/content/brands.ts`

Shown as typographic wordmarks. ⚠ Only list brands you have worked with and may name publicly.
To use an official logo, add an SVG to `public/brands/` and set `logo: '/brands/name.svg'` (the
component can then be switched to show logos).

## 7. FAQs — `src/content/faqs.ts`

Grouped by topic; `homeFaqs` picks the six shown on the home page. Service-specific FAQs live on each
service in `services.ts`. All FAQs are output as FAQPage structured data automatically.

## 8. Blog posts — `src/content/blog/*.md`

Create a Markdown file; the file name is the URL (`my-post.md` → `/blog/my-post`). Start with:

```markdown
---
title: How Much Does an App Cost in India?
seoTitle: Optional — a shorter title (≤ 60 characters) for search results when `title` is longer
description: One or two sentences, 140–160 characters (never over 160), used in Google results and social cards.
date: 2026-11-01
updated: 2026-11-01
category: Development
tags: App development, Cost, India
service: app-development
featured: false
---

Your intro paragraph…

## A heading (becomes the table of contents)
```

- `category` groups posts in the blog filter; reuse existing categories where possible.
- `service` links the post to a service page (call-to-action box + "From the blog" on that service).
- `featured: true` puts the post in the big card at the top of /blog (one at a time).
- Use `##` for sections and `###` for sub-sections; tables, lists, quotes and links all work.
- Link to services and other posts with relative links: `[web development](/services/web-development)`.
- **Never rename a published post's file** — if you must, add a redirect in `next.config.ts`.
- `draft: true` hides a post everywhere (list, page, sitemap, related posts) until you remove the line.
  The cost guide (`website-development-cost-in-india.md`) is a draft until real prices are provided.

Suggested next topics are in [04-SEO](04-SEO.md) §6.

## 9. Illustrations — `src/components/illustrations/Illustration.tsx`

Each illustration is a small SVG function using the classes `a-float`, `a-pulse`, `a-draw`, `a-dash`,
`a-bar`, `a-spin`, `a-pop`, `a-play`, etc. (defined in `globals.css`). Rules: `viewBox 0 0 240 180`,
`currentColor` lines, `var(--color-accent)` for the one highlight, and **never put a `transform`
attribute on an animated element** — wrap it in a `<g transform=…>`. Register the new key in the
`map` at the bottom and in `IllustrationKey` in `services.ts`.

## 10. Things that update automatically

Sitemap · robots · `llms.txt` · header mega-menu · footer links · Organization/Service/FAQ/Article
structured data · OG images for services, posts and case studies · "from" prices · creator and brand
counts · related posts on service pages · portfolio sections, counts and the "samples on request" cards.

## 11. Shared-element transitions (developer note)

Service names (`svc-<slug>`) and case-study titles (`work-<slug>`) are wrapped in React
`<ViewTransition>` so they morph into the page heading on navigation. A given name may appear **only
once per page** — don't render the same service card twice on one page.
