# 01 — Audit of the current website (AAN-Web)

> Audited: 2026-10-13 · Source: `../AAN-Web` (left untouched — the new site lives in `AAN-Web-v2`).
> Purpose: capture everything the current site contains (company facts, pages, data, features,
> integrations) and everything that is broken, so the rebuild keeps the value and drops the problems.

---

## 1. Snapshot

| Item | Current state |
|---|---|
| Stack | Turborepo monorepo, Next.js 15.5 + React 19.1, Tailwind v4, Framer Motion, Swiper, Embla, Lenis |
| Apps | `apps/web` (the website) and `apps/api` (Hono + tRPC + Drizzle) — **the API app is a template and is not used or deployed** |
| Packages | 10 internal packages (`types`, `constants`, `config`, `services`, `hooks`, `utils`, `ui`, `shared`, eslint/ts configs) — most of them are unused or used by one file |
| Hosting | Vercel (`vercel.json` builds only `apps/web`) |
| Domain | `https://arcadealliancenetwork.com` |
| Source size | ~22,000 lines of TSX/TS/CSS in `apps/web/src` |
| `public/` | **158 MB** (logos, 4 × ~800 KB AI pixel-art PNGs, 7 review videos incl. a 101 MB 4K HEVC file) |

---

## 2. Company profile (facts extracted from the code)

| Fact | Value found | Where |
|---|---|---|
| Name | Arcade Alliance Network (AAN) | everywhere |
| Legal | "MSME Registered Firm in India" | `terms/page.tsx` |
| Founded | 2020 | `StructuredData.tsx` |
| Location | Lucknow, Uttar Pradesh, India | `Footer.tsx`, `Contact.tsx` |
| Phone / WhatsApp | +91 91610 98406 (`wa.me/919161098406`) | footer, contact, WhatsApp button |
| Emails | **three different ones:** `support@` (footer, contact, FAQ, 404), `business@` (privacy, terms, contact meta), `contact@` (JSON-LD) | ⚠ inconsistent |
| Socials | Discord `discord.gg/p7f7fgHBvb` (footer) vs `discord.gg/arcadealliancenetwork` (legal); Instagram `@arcadealliancenetwork` (footer) vs `@arcadealliance` (JSON-LD); LinkedIn `company/arcade-alliance` vs `company/arcadealliancenetwork`; X `@Arcadealliance_`; YouTube `@arcadealliancenetwork`; TikTok `@arcadealliancenetwork` | ⚠ inconsistent |
| Brand colours | Logo: black, white, cyan **#00AEEF**. UI: zinc greys, cyan-500/600, gold #D4AF37 | `logo.png`, `globals.css` |
| Positioning (hero) | "Scale Revenue with Creators' Attention — We bridge the gap between high-growth brands and elite creators. No agencies. No middlemen. Just results." | `Hero.tsx` |
| Positioning (about) | "We Build Digital Empires, Not Just Campaigns… We're not a vendor. We're your in-house growth team." | `AboutContent.tsx` |
| Announcement | "AI Automation & Custom SaaS Solutions Now Available → Explore AI Services" | `AnnouncementBanner.tsx` |

### Claims that contradict each other (must be verified by the owner)

| Claim | Values used on different pages |
|---|---|
| Projects delivered | **500+** (hero) · **5000+** (metadata, about, FAQ) · **150+** (services) |
| Clients | **80+** (hero, metadata) · **150+** (about) |
| Satisfaction / retention | 99% (about, AI page) · 98% retention (home FAQ) |
| Other | "20+ industries", "5 continents", "50+ AI projects", "150+ marketing campaigns", "500+ creators", "10M+ total reach", "Money-back guarantee", "Award-winning" |

The rebuild keeps **one** editable set of numbers in `src/content/site.ts` and computes what it can
from real data (creator count, live YouTube subscriber totals, brand count).

---

## 3. Sitemap of the current site

| Route | Notes |
|---|---|
| `/` | Hero (creators pitch + SaaS dashboard mockup + Swiper of review shorts), Services (4 flip cards), Why choose us, FAQ (5), Contact CTA |
| `/about` | Story, 4-pillar approach, stats, 5-phase process, 6 principles, CTA |
| `/services` | 4 categories + "why us" + 4-step process |
| `/services/development` · `/marketing` · `/content-creation` · `/ai-solutions` | Category hubs with "starting at" prices |
| `/services/web-development` · `app-development` · `software-solutions` | Development services |
| `/services/social-media-marketing` · `organic-growth` · `pr-brand-marketing` · `ads-productions` · `branding-design` | Marketing services |
| `/services/vfx-video-editing` · `gfx-thumbnail-design` · `script-content-writing` · `ugc-content` | Content services |
| `/portfolio` | 9 sponsored creator videos (Samsung × 6, Epomaker × 3), filter bar, video modal |
| `/creators` | 34 YouTube creators (10 partners + 24 network) fetched client-side from the YouTube API |
| `/blog`, `/blog/[slug]` | 8 posts |
| `/faq` | 16 Q&As in 5 categories |
| `/contact` | Contact form (inquiry type, priority) |
| `/order-service` | Project order form (service, budget, timeline) |
| `/join-creator` | Creator application form |
| `/apply-freelancer` | Career / freelancer application |
| `/thank-you?type=` | Post-submit page |
| `/privacy`, `/terms` | Legal (last updated 12 Mar 2025) |
| `/temp-cards-preview` | ⚠ a development preview page that is publicly reachable |
| `/api/forms/{contact,creator,service,career}` | Form handlers → Google Apps Script → Google Sheets |
| `/api/youtube/channel` | Server YouTube proxy — **unused by any page** |

---

## 4. Services catalogue (with the prices currently shown)

| Category | Service | Slug | "Starting at" |
|---|---|---|---|
| Development | Website Development | `web-development` | $2,499 |
| | App Development | `app-development` | $4,999 |
| | Software Solutions | `software-solutions` | $5,999 |
| AI & Automation | AI Agents & Chatbots | (section on `ai-solutions`) | $2,999 |
| | AI Automation Workflows | 〃 | $1,999 |
| | Custom AI Solutions | 〃 | $4,999 |
| | AI-Powered Apps (SaaS) | 〃 | $5,999 |
| Marketing | Social Media Marketing | `social-media-marketing` | $999 |
| | PR & Brand Marketing | `pr-brand-marketing` | $1,499 |
| | Ads Productions | `ads-productions` | $1,299 |
| | Organic Social Media Growth | `organic-growth` | $799 |
| | Branding & Design | `branding-design` | $1,999 |
| Content Creation | VFX & Video Editing | `vfx-video-editing` | $799 |
| | Script & Content Writing | `script-content-writing` | $499 |
| | UGC Content | `ugc-content` | $899 |
| | GFX & Thumbnail Design | `gfx-thumbnail-design` | $399 |

**Gap:** influencer / creator marketing is the company's strongest proof (creator network, Samsung and
Epomaker campaigns, 16 brand logos) but there is **no service page for it**.

---

## 5. Data inventory

| Data | Count | Quality |
|---|---|---|
| Brand logos (`public/*.png/jpg`) | 16 (Astrotalk, Bevzilla, Binomo, CoinSwitch, Croma, Duolingo, Epomaker, Kuku FM, Lenskart, Mamaearth, Maono, Olymp Trade, Oppo, Pi Network, Rooter, Zebronics) + Discord | Mixed sizes/backgrounds (JPGs with white boxes) |
| Creators (`creators-urls.ts`) | 34 YouTube channels — 10 partners, 24 network. Niches: gaming (most), food, vlog, comedy, education, motivation, entertainment | Good, real handles |
| Video reviews (`testimonials.ts` + `public/portfolio/videos`) | 7 (Dante Hindustani, Hoxon, OeYoutubers, TSG Daksh & Abhi, TSG Ronish, TSG Daksh, XR Plays) with YouTube Shorts links + local MP4s | Real. Videos 8–53 s, vertical. One is 101 MB 4K HEVC (does not play in many browsers) |
| Text testimonials | 6 (Sarah Chen/GlowSkin Co., Michael Rodriguez/CloudFlow SaaS, …) | ⚠ **Look like placeholders** — not to be published as real reviews |
| Portfolio | 9 sponsored videos (Samsung Galaxy S23 Ultra, S23 FE, Z Fold 5, S24 Ultra, S25 Ultra ×2 — Epomaker Magcore 87, G84, QK81) by Dante Hindustani, Ausan Gaming, BlazeMg, MUSICAL GAMERZ | Real links; thumbnails are `placehold.co` placeholders |
| Blog | 8 posts (influencer marketing, micro-influencers, organic vs paid, UGC, startup marketing, video marketing, web trends, PR) | ⚠ Body text is a **one-line stub** ending in "…"; views/likes/comments are invented numbers |
| FAQs | 5 (home) + 16 (FAQ page) | Useful, reusable |
| Process | 4-step (services), 5-phase (about), per-service 4-step | Reusable |

---

## 6. Features and integrations

| Feature | How it works now |
|---|---|
| Forms | 4 client forms → `POST /api/forms/*` → origin check → rate limit (Upstash, in-memory fallback) → Zod → Google Apps Script URL (env) → Google Sheets → `/thank-you?type=` |
| YouTube stats | `/creators` calls `googleapis.com/youtube/v3/channels` **from the browser** with `NEXT_PUBLIC_YOUTUBE_API_KEY` (34 calls per visit, no cache) |
| WhatsApp | Floating button → `wa.me/919161098406` with prefilled text |
| Consultation popup | Opens after 30 s on desktop, 7-day cooldown |
| Announcement bar | Scrolling AI-services promo |
| Smooth scroll | Lenis |
| Carousels | Swiper (hero), Embla (shorts), custom kibo marquee |
| SEO | Static `sitemap.xml`/`robots.txt` in `public/`, Organization + Service JSON-LD on home |

---

## 7. Problems found (ranked by business impact)

### 🔴 Losing leads right now
1. **Contact form rejects project enquiries.** The form sends `inquiryType: "project"` / `"technical"` and
   `priority: "urgent"`, but the server schema only accepts `general|support|sales|partnership|feedback`
   and `low|normal|high`. Choosing "New Project Inquiry" returns HTTP 400.
2. **Creator, career and order forms silently drop answers.** Field names in the forms do not match the
   schema, and Zod strips unknown keys, so these never reach the Google Sheet:
   - Join creator: `instagram`, `youtube`, `portfolio`, `experience`, `collaboration`, `goals`, `additionalInfo`
   - Apply freelancer: `website`, `linkedin`, `customHourlyRate`, `previousWork`, `motivation`, `additionalInfo`
   - Order service: `customBudget`
3. Name validation (`^[a-zA-Z\s'-]+$`) rejects names with dots or non-Latin letters (e.g. "A. Kumar", "अमित").

### 🔴 Hurting SEO
4. **17 pages have no unique title/description**: all 16 service pages and `/creators` are client
   components (`'use client'`) and cannot export metadata, so they inherit the homepage's.
5. **Blog posts are thin** (one sentence each) and titles get a double suffix
   ("… | Arcade Alliance Network Blog | Arcade Alliance Network").
6. Static `sitemap.xml` omits all service pages and blog posts; `lastmod` is frozen at 2025-10-02.
7. `verification.google` is the placeholder `your-google-site-verification-code`.
8. `manifest: '/site.webmanifest'` is referenced but the file does not exist (404).
9. JSON-LD declares `aggregateRating 4.9 / 80 reviews` that is not backed by reviews on the page —
   against Google's structured-data policy (risk of a manual action).
10. Duplicate/conflicting canonical setup (layout sets canonical to the homepage for every page that
    doesn't override it).

### 🟠 Trust and credibility
11. Placeholder testimonials (fake names/companies) and invented blog engagement numbers.
12. Creator fallback generates **random** follower counts and a random "verified" badge.
13. Portfolio thumbnails are `placehold.co` images; "award-winning" without awards.
14. Contradicting numbers (§2) and three different email addresses.

### 🟠 Security / cost
15. YouTube API key shipped to every browser; 34 uncached calls per visit exhausts the free quota after
    ~285 visits/day. The unused `/api/youtube/channel` route has no rate limit.
16. In-memory rate-limit fallback does nothing on serverless if Upstash is not configured.

### 🟡 Performance and maintainability
17. Almost every component is a client component; 3 icon libraries (Phosphor, Lucide, react-icons),
    3 carousel libraries, 4 font families (Plus Jakarta, Playfair, Pacifico loaded per page).
18. 158 MB `public/` folder; 4 × ~800 KB PNG illustrations; 101 MB HEVC video.
19. 16 copy-pasted service pages (~450 lines each) instead of one template.
20. Monorepo with 10 packages + unused API/tRPC/DB for a marketing website.

---

## 8. What is worth keeping

- **The URLs** (all of them) — they carry whatever ranking history exists.
- The service catalogue, the "starting at" prices and the per-service copy (rewritten and expanded).
- The **creator network** (34 real channels) and the **7 video reviews** — the most persuasive proof the company has.
- The real campaign work (Samsung, Epomaker) and the brand list.
- The forms → Google Apps Script → Google Sheets pipeline (free, works), with the bugs fixed.
- WhatsApp as a primary contact channel (high-intent in India).
- The logo mark (re-drawn as SVG) and the brand cyan **#00AEEF**.
