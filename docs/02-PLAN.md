# 02 — Master plan for the new website (AAN-Web-v2)

> Status: **approved for build** · Owner: Arcade Alliance Network · Written: 2026-10-13
> Related: [01-AUDIT](01-AUDIT.md) · [03-DESIGN-SYSTEM](03-DESIGN-SYSTEM.md) · [04-SEO](04-SEO.md) ·
> [DECISIONS](DECISIONS.md) · [WORKLOG](WORKLOG.md)

---

## 1. Goals

| # | Goal | How we will measure it |
|---|---|---|
| G1 | **More enquiries** (projects, creator campaigns) | Form submissions + WhatsApp clicks per 1,000 visits (GA4 `generate_lead`) |
| G2 | **Organic reach in India and worldwide** for development, AI, video and creator-marketing searches | Google Search Console: impressions, clicks, average position for the keyword map in [04-SEO](04-SEO.md) |
| G3 | **Showcase services and work** so a visitor understands what we do in < 10 seconds | Scroll depth, time on services/work pages, service-page → form conversion |
| G4 | **Fast and accessible** despite heavy motion | Lighthouse ≥ 95 performance / 100 SEO / ≥ 95 accessibility; LCP < 2.0 s, CLS < 0.05, INP < 200 ms |
| G5 | **Easy to update** without touching components | All content in `src/content/*`; blog posts as Markdown files |

## 2. Who the site is for

1. **Indian startups and SMBs** looking for a website, app, AI automation or marketing partner.
2. **International companies** (US, UK, UAE, Canada, Australia, Europe) outsourcing development, video or
   design to India for quality at Indian cost.
3. **Brands** that want creator / influencer campaigns (gaming, tech, food, lifestyle) — our sharpest proof.
4. **Creators** who want editing, thumbnails, growth and sponsorships (and to join the network).
5. **Freelancers and job seekers** applying to work with us.

**Positioning line:** *Build. Grow. Amplify.* — "A web, app & AI development company and creator-marketing
studio from India. We build the product, make the content and put it in front of millions."

## 3. Ground rules (the "think twice" checklist)

Every change is checked against these before it is made. Decisions are logged in [DECISIONS](DECISIONS.md).

1. **Is it needed?** If a section, dependency or effect does not help a visitor understand, trust or contact
   us, it is not built.
2. **Is there a simpler way?** Prefer CSS over JS, server components over client components, one template
   over many copies, one library over two.
3. **Is it true?** No invented testimonials, numbers, ratings or results. Unverified claims live in one config
   file and are flagged.
4. **Does it keep the system efficient?** Every client component must earn its JavaScript. Motion is lazy-loaded.
5. **Does it help sales or SEO?** Each page has one primary keyword, one primary CTA and internal links.
6. **Is it accessible?** Keyboard, screen readers, `prefers-reduced-motion`, contrast.

## 4. Information architecture (sitemap)

All existing URLs are kept. New pages are marked **NEW**.

```
/                                   Home
/services                           All services
├── /services/development           Category — Development
│   ├── /services/web-development
│   ├── /services/app-development
│   └── /services/software-solutions
├── /services/ai-solutions          Category — AI & Automation
│   ├── /services/ai-agents               NEW (was a section)
│   ├── /services/ai-automation           NEW (was a section)
│   ├── /services/custom-ai               NEW (was a section)
│   └── /services/ai-apps                 NEW (was a section)
├── /services/marketing             Category — Marketing & Growth
│   ├── /services/influencer-marketing    NEW (our core offer had no page)
│   ├── /services/social-media-marketing
│   ├── /services/organic-growth
│   ├── /services/pr-brand-marketing
│   ├── /services/ads-productions
│   └── /services/branding-design
└── /services/content-creation      Category — Content & Creative
    ├── /services/vfx-video-editing
    ├── /services/gfx-thumbnail-design
    ├── /services/script-content-writing
    └── /services/ugc-content
/portfolio                          Work
└── /portfolio/[slug]               Case studies  NEW
/creators                           Creator network + video reviews
/about
/blog  ·  /blog/[slug]
/faq
/contact
/order-service                      "Start a project"
/join-creator                       Creator application
/apply-freelancer                   Careers
/thank-you                          (noindex)
/privacy  ·  /terms
/sitemap.xml · /robots.txt · /manifest.webmanifest · /llms.txt · generated OG images & icons
```

**Redirects (301):** `/careers → /apply-freelancer`, `/work → /portfolio`, `/temp-cards-preview → /`,
and renamed blog slugs (see [04-SEO §8](04-SEO.md#8-redirect-map)).

## 5. Page specifications

Motion vocabulary used below is defined in [03-DESIGN-SYSTEM §5](03-DESIGN-SYSTEM.md#5-motion-system).

### 5.1 Home `/`
| # | Section | Content | Motion | CTA |
|---|---|---|---|---|
| 1 | Announcement bar | AI services promo (config-driven, can be turned off) | Fast marquee | → AI services |
| 2 | **Hero** | H1 eyebrow "Web, app & AI development company in India" + giant "Build. Grow. Amplify." + one-line pitch | Words mask-reveal; variable-font width pulse; on scroll the headline **zooms through** into the next section; animated SVG grid with orbiting service glyphs | Start a project · See our work |
| 3 | Brand ticker | 16 client brands as typographic wordmarks | Marquee that **speeds up with scroll velocity** | — |
| 4 | Manifesto | "We build the product, make the content and plug it into an audience of millions…" | Words light up as you scroll (scroll-scrubbed) | — |
| 5 | **Services** | 4 pillars (Development, AI, Marketing, Content) with services, "from" price, animated SVG | **Sticky stacking cards** — each new card slides over, the previous one zooms out | Each pillar → category page |
| 6 | **Products (AI)** | AI Agents, Automation, Custom AI, AI Apps | Live SVG demos (chat typing, workflow pulses, graph, dashboard) | → product page |
| 7 | **Selected work** | Case studies + campaign reels | Pinned **horizontal scroll** gallery; cards zoom on hover | → case study |
| 8 | **Creators** | Live combined subscriber count, avatar rows | Two counter-scrolling avatar rows; counting number | Run a campaign · Join as creator |
| 9 | **Reviews** | 7 creator video reviews | Muted previews autoplay in view; click → sound + full video | — |
| 10 | Process | Discover → Plan → Build → Grow | SVG path **draws itself** on scroll | — |
| 11 | Numbers | Projects, clients, creators, brands | Count-up | — |
| 12 | FAQ | 6 most important questions (FAQPage schema) | Accordion | → full FAQ |
| 13 | **Final CTA** | "Let's make it loud." | Giant text **scales with scroll**; magnetic buttons | Start a project · WhatsApp |

### 5.2 Services hub `/services`
Hero ("Everything you need to build, grow and amplify") → 4 category blocks shown as an **index list**
(rows; hovering a row reveals its SVG and starting price) → why us → process → FAQ → CTA.

### 5.3 Category page `/services/{development|ai-solutions|marketing|content-creation}`
Breadcrumb → hero with category SVG → SEO intro (150–250 words) → service cards (price, timeline) →
3 reasons → process → related work → category FAQ → CTA.

### 5.4 Service page `/services/{service}` (one template, 17 pages)
Breadcrumb → hero (keyword H1, pitch, "from" price, typical timeline, CTA with the service preselected) →
animated SVG → intro copy → "What we deliver" (6 cards) → "What's included" checklist → tools/stack chips
(text, no logos) → 4-step process → proof (related case study / reviews) → service FAQ (4–6, FAQPage schema)
→ related services → CTA.

### 5.5 Work `/portfolio` and case studies `/portfolio/[slug]`
Hero with counters → filter (All · Creator campaigns · Video & editing · Development) with animated layout
→ case-study cards (clip-path zoom reveal) → campaign reels (typographic poster cards; YouTube via a light
click-to-load player; Instagram opens in a new tab) → CTA.
Case study: hero (brand, scope, year, creators) → summary → challenge → approach → deliverables (videos) →
outcome (**only facts we can prove**) → services used → next case study.

Phase-1 case studies (all real): Samsung Galaxy creator campaigns (6 videos), Epomaker keyboard creator
campaign (3 videos), Editing & growth partner for gaming creators (7 video reviews).
Development case studies are added by the owner later (data model ready, see [05-CONTENT-GUIDE](05-CONTENT-GUIDE.md)).

### 5.6 Creators `/creators`
Hero with **live** combined subscribers → partner creators (8, large cards) → network (27) with niche
filter → video reviews → "For brands: how a creator campaign works" (4 steps) → "For creators: what you
get" → FAQ → dual CTA. Stats come from the YouTube Data API **on the server**, cached for 24 h; if the API
is unavailable the page shows names and niches only (never invented numbers).

### 5.7 About `/about`
Statement → story (founded 2020, Lucknow, MSME-registered) → principles → 5-phase way of working →
"Lucknow → worldwide" animated SVG map → numbers → CTA.

### 5.8 Blog `/blog`, `/blog/[slug]`
Index: featured post + grid + category filter. Post: reading-progress bar, table of contents, Markdown
body, related posts, contextual service CTA, Article + Breadcrumb JSON-LD, generated OG image.
All 8 existing posts are **rewritten in full** (they were one-line stubs) + 4 new cornerstone posts for
development keywords (list in [04-SEO §6](04-SEO.md#6-content-plan)).

### 5.9 FAQ, Contact, Start a project, Join creator, Careers, Thank-you, Legal, 404
- **FAQ:** categorised accordion, FAQPage schema.
- **Contact:** WhatsApp / email / phone / Discord + short form (name, email, company, enquiry type, message).
- **Start a project** (`/order-service`): services as selectable chips (preselected from `?service=`),
  budget chips (USD, INR note), timeline, details. Short is better: 7 fields.
- **Join creator** / **Careers:** forms with all fields actually delivered to the sheet.
- **Thank-you:** per form type message, next steps, WhatsApp, links; fires GA4 `generate_lead`. `noindex`.
- **Legal:** privacy updated with the processors we actually use; terms carried over.
- **404:** kinetic "404", helpful links.

### 5.10 Global elements
Header (hide on scroll down, show on scroll up; services mega-menu; "Start a project" button) · full-screen
mobile menu · footer with every service link (internal linking), contact, socials, giant wordmark ·
floating WhatsApp button (appears after scrolling) · skip link. **Removed:** the 30-second consultation
popup (intrusive, hurts mobile UX/SEO — see D-013).

## 6. Technical architecture

| Layer | Choice | Why (short) |
|---|---|---|
| Framework | **Next.js 16.3 (App Router)**, React 19.3, TypeScript 5.9 | Static generation + server components = fast and SEO-friendly |
| Styling | **Tailwind CSS 4.3**, design tokens as CSS variables | One styling system, zero runtime |
| Motion | **CSS + one global IntersectionObserver** for reveals; **motion 13.5** (lazy-loaded) only for scroll-linked and gesture effects; **Lenis** smooth scroll | Most animation costs zero JS; heavy effects load after the page is interactive |
| Content | Typed TS files in `src/content`; blog in Markdown (`src/content/blog/*.md`) rendered on the server | No CMS cost, easy edits, type-safe |
| Forms | **Server Actions** + Zod → Google Apps Script → Google Sheets; honeypot + time-trap + optional Upstash rate limit | Same free backend, bugs fixed, no API boilerplate |
| Creator stats | Server-only YouTube Data API call with 24 h cache (ISR) | Key never reaches the browser; ~34 quota units/day |
| SEO | Metadata API, generated `sitemap.ts`/`robots.ts`/`manifest.ts`, JSON-LD, generated OG images (`next/og`), `llms.txt` | Everything derived from content — nothing to forget |
| Analytics | Optional GA4 via env var (loaded after interaction-ready); Search Console verification via env | Measure G1/G2 |
| Hosting | Vercel | Same as today |

### File structure
```
AAN-Web-v2/
├── docs/                      ← all project documentation (this folder)
├── public/media/reviews/      ← compressed review videos + previews + posters
├── src/
│   ├── app/                   ← routes (pages, metadata, sitemap, robots, OG images, server actions)
│   ├── components/
│   │   ├── layout/            ← header, footer, menus, WhatsApp button
│   │   ├── motion/            ← reusable motion primitives (marquee, sticky stack, scroll zoom …)
│   │   ├── sections/          ← page sections (hero, services showcase, reviews …)
│   │   ├── illustrations/     ← animated SVG illustrations (one per service/category)
│   │   ├── forms/             ← form components
│   │   └── ui/                ← buttons, containers, accordion, chips …
│   ├── content/               ← ALL editable content (site, services, work, creators, reviews, faqs, blog)
│   └── lib/                   ← seo helpers, youtube, forms (schemas, submit, rate-limit), utils
├── next.config.ts · package.json · tsconfig.json · .env.example · README.md
```

## 7. Conversion strategy (G1)

1. One primary CTA everywhere: **Start a project** (header, hero, every service page, footer).
2. Service pages deep-link into the form with the service preselected (`/order-service?service=web-development`).
3. WhatsApp as the low-friction secondary CTA (prefilled message names the page the visitor is on).
4. Prices shown as "from $X" to pre-qualify; INR quotes on request for Indian businesses.
5. Proof next to every ask: brand ticker, creator reach, video reviews, case studies.
6. Short forms; inline validation; no field is collected unless someone reads it.
7. Thank-you page gives next steps and fires a GA4 conversion.

## 8. Performance budget (G4)

| Metric | Budget | Measured (13 Oct 2026) |
|---|---|---|
| JS on first load (home) | Framework baseline (Next.js + React ≈ 130 KB gzip) + **≤ 90 KB gzip app code** | ≈ 210 KB gzip total, app ≈ 78 KB ✓ (the original "≤ 150 KB total" was below the framework's own size — corrected, see D-030) |
| Raster images above the fold | **0** (SVG and type only) | 0 ✓ |
| Fonts | 2 families, self-hosted by `next/font`, `display: swap` | 2 ✓ (Archivo variable incl. width axis ≈ 88 KB, Instrument Serif ≈ 16 KB) |
| Video | Muted previews only on hover / when in view; full video on click | ✓ (≈ 150–290 KB previews; all media 21.5 MB vs 158 MB before) |
| Layout shift | CLS < 0.05 | 0 on every audited page ✓ |
| Lighthouse SEO / Best practices / Accessibility | 100 / 100 / ≥ 95 | 100 / 100 / 100 ✓ |
| Lighthouse performance (mobile, simulated) | ≥ 90 on landing pages | ≈ 85–90 on service/about/blog pages, ≈ 75–80 on the heavier home/creators pages (±15 run-to-run on the dev machine); verify with field data after launch |
| Third-party scripts | None by default; GA4 only if configured | ✓ |

## 9. Accessibility

Semantic landmarks, one H1 per page, skip link, visible focus rings, labelled form fields with error
messages, `prefers-reduced-motion` disables all non-essential motion (and Lenis), video controls, colour
contrast ≥ 4.5:1 for text.

## 10. Phases

| Phase | Scope | Status |
|---|---|---|
| **1 — Rebuild** | Everything in §4–§9, all content migrated and rewritten, docs | ✓ Built and verified (13 Oct 2026) — launch checklist in [06-DEPLOYMENT](06-DEPLOYMENT.md) |
| 2 — Proof | Add 3–5 development case studies, team section, client logos as official SVGs, Google Business Profile, directory listings (Clutch, GoodFirms, DesignRush) | Owner |
| 3 — Content engine | 2 posts/month from the content calendar, industry pages (gaming, D2C, ed-tech), carefully written location pages | Owner + us |
| 4 — Optimise | A/B test hero and forms, CRM integration instead of Sheets, newsletter | Later |

## 11. Open questions for the owner (do not block the build)

1. Which numbers are true? (projects, clients, satisfaction, "money-back guarantee") → `src/content/site.ts`
2. Which email is primary for sales? (support@ / business@ / contact@)
3. Correct social URLs (Instagram, LinkedIn, Discord, X).
4. Are the prices still current? Do you want INR prices shown?
5. Do you have development projects (websites/apps/AI) we can show as case studies?
6. Do you have official SVG logos of client brands and permission to show them?
7. Any in-house products (SaaS/tools) beyond the AI offerings?
8. Google Search Console verification code and GA4 measurement ID.
