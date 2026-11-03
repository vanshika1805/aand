# 04 — SEO & organic growth strategy

> Goal: rank for development, AI, video and creator-marketing searches **in India and worldwide**, and turn
> that traffic into enquiries. This file is the reference for every page title, description and article.

---

## 1. The honest picture

- "Best development company in India" and "web development company in India" are among the most
  competitive service keywords in the country. The first page is dominated by **directory listicles**
  (Clutch, GoodFirms, DesignRush, TopDevelopers) and large companies with thousands of backlinks.
- A new site wins in this order: **(1)** brand + local (Lucknow) searches → **(2)** niche long-tail where we
  have unique proof (gaming creator marketing, YouTube editing for creators, AI agents for SMBs) →
  **(3)** broad national/global head terms, which need 6–12 months of content **and** backlinks/listings.
- So the site is built to win (1) and (2) immediately and to accumulate authority for (3).

## 2. Keyword map (one primary keyword per page)

> Updated from real autocomplete data (D-079): `docs/seo/keyword-map.md` (top phrases per page) and
> `docs/seo/keywords.csv` (11,384 phrases). Re-run with `node scripts/keyword-research.mjs`.

| Page | Primary keyword | Secondary keywords |
|---|---|---|
| `/` | web, app & AI development company in India | development company in India, creator marketing agency, Arcade Alliance Network |
| `/services` | digital services company India | development, marketing and content services |
| `/services/development` | **software company in India** | IT services company India, software / IT company in Lucknow, best development company in India |
| `/services/web-development` | **website development company in India** | web development company, website development company in Lucknow, website designing company, e-commerce, WordPress & Shopify development |
| `/services/app-development` | **mobile app development company in India** | app development company in Lucknow, Android / iOS / Flutter / React Native app development company |
| `/services/software-solutions` | **custom software development company India** | offshore software development India, SaaS development, CRM/ERP development |
| `/services/ai-solutions` | **AI development company in India** | AI solutions company in India, AI company in India, AI app development company |
| `/services/ai-agents` | chatbot development company in India | AI chatbot / AI agent development company, WhatsApp chatbot, AI voice agent |
| `/services/ai-automation` | business process automation services | AI automation agency in India, workflow automation services, RPA company in India |
| `/services/custom-ai` | machine learning development company in India | custom AI solutions for business, computer vision development, predictive analytics |
| `/services/ai-apps` | AI app development company in India | AI SaaS development services, build an AI app |
| `/services/marketing` | digital marketing agency India | performance & brand marketing services |
| `/services/influencer-marketing` | **influencer marketing agency in India** | YouTube influencer marketing agency, YouTube promotion services, gaming influencer marketing |
| `/services/social-media-marketing` | social media marketing agency in India | social media management services |
| `/services/organic-growth` | YouTube & Instagram growth services | YouTube channel management services, Instagram growth service India, YouTube SEO services |
| `/services/pr-brand-marketing` | PR agency for startups in India | brand marketing agency, press release services |
| `/services/ads-productions` | ad film / video ad production company in India | ad film production house, video production company in India, performance creative agency |
| `/services/branding-design` | graphic design company in India | logo design company, branding agency in India, logo designer, brand identity design |
| `/services/content-creation` | content creation company in India | content creation agency, video content creation services |
| `/services/vfx-video-editing` | **video editing services for YouTubers** | video editing agency in India, hire video editor for YouTube, gaming video editor, VFX company in India |
| `/services/gfx-thumbnail-design` | YouTube thumbnail design service in India | YouTube thumbnail designer, thumbnail design price in India |
| `/services/script-content-writing` | content writing services in India | YouTube script writing services, SEO content writing services |
| `/services/ugc-content` | UGC agency in India | UGC content creators India, UGC video ads |
| `/portfolio` | digital agency portfolio | influencer campaign case studies |
| `/solutions` | custom software development India | ERP, CRM, billing, school & hospital software, AI chatbots, apps |
| `/solutions/[slug]` | the solution's `keyword` (e.g. **GST billing software**, **AI voice agent**) | `custom …`, `… India`, its modules — see the catalogue tables in the implementation plan and `src/content/solutions/` |
| `/industries` | industry software India | custom software for business |
| `/industries/[slug]` | the industry's `keyword` (e.g. software for schools and colleges) | the `who` list (`software for …`) |
| `/creators` | Indian YouTube creators network | gaming creators India, creator partnerships |
| `/about` | about Arcade Alliance Network | digital agency in Lucknow |
| `/contact` | contact Arcade Alliance Network | web development company Lucknow contact |

## 3. On-page rules (applied by `src/lib/seo.ts` and the content files)

- **Title:** `{Primary keyword phrase}` first, then the brand only while the whole title fits in 60 characters:
  `| Arcade Alliance Network`, else `| Arcade Alliance`, else no suffix (`seoTitle()` in `lib/seo.ts`; Google shows
  the site name separately, from the WebSite schema). A blog post whose title is longer than ~60 characters gets
  a shorter `seoTitle:` in its front matter; the H1 keeps the full title. Solution `seoTitle`s are ≤ 60 (the
  build fails otherwise).
- **Meta description:** 140–160 characters (never over 160): keyword + outcome + proof + call to action. A
  solution's `summary` is its description, so keep summaries ≤ 160 too.
- **H1:** contains the primary keyword or a natural variant; exactly one per page.
- **First 100 words** mention the keyword and the location context ("India", "worldwide") naturally.
- **Internal links:** every service links to its category, 2–3 related services and relevant posts; every
  post links to 1–2 services; the footer links every service with keyword anchors.
- **FAQs** on every service page answer real "People also ask" questions (price, timeline, process).
- **No keyword stuffing, no hidden text, no doorway pages.**

## 4. Technical SEO checklist

| Item | Implementation |
|---|---|
| Rendering | All pages statically generated; creators/home revalidate every 24 h |
| Canonical | Self-referencing absolute canonical on every page (`alternates.canonical`) |
| Sitemap | `src/app/sitemap.ts` — generated from content (services, posts, case studies) with real `lastModified` |
| Robots | `src/app/robots.ts` — allow all, disallow `/api/` and `/thank-you`, link sitemap |
| Redirects | `next.config.ts` permanent redirects (§8) |
| Social cards | Generated OG/Twitter images per page with `next/og` (no image files to maintain); pages without their own image fall back to the site-wide card (`pageMetadata`) |
| Feed | `/blog/rss.xml` (RSS 2.0), announced on every page with `<link rel="alternate" type="application/rss+xml">` |
| Icons/manifest | `app/icon.svg`, generated `apple-icon`, `manifest.ts` (the old manifest 404ed) |
| Verification | `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` env vars → meta tags |
| Performance | Core Web Vitals budget in [02-PLAN §8](02-PLAN.md#8-performance-budget-g4) |
| Language | `lang="en"`, international English with Indian context; prices in USD with INR on request |
| AI search | `/llms.txt` summary + `/llms-full.txt` (every solution and industry in full, plus every guide with its summary); AI crawlers allowed in robots (owner can opt out in `robots.ts`); the organisation schema's `knowsAbout` lists every service, solution group and solution keyword |
| IndexNow | `INDEXNOW_KEY` → `/indexnow-key.txt`; after each deploy `pnpm indexnow` pings Bing (also Copilot / ChatGPT search) with the sitemap URLs |
| 404 | Real 404 status with helpful links |

## 5. Structured data (JSON-LD)

| Page | Types |
|---|---|
| Every page | `Organization` (as `ProfessionalService`, with Lucknow address, phone, email, `sameAs`, `areaServed`, `knowsAbout`) and `WebSite` — emitted once in the root layout |
| `/services` | `OfferCatalog` of every category and service with "from" prices (kept off other pages to keep them light) |
| Service & category pages | `Service` (provider, `areaServed`, `offers.priceSpecification` with the "from" price), `BreadcrumbList`, `FAQPage` |
| Case studies | `CreativeWork` + `BreadcrumbList` |
| Solution pages | `Service` (custom build, `serviceType` = keyword, `BusinessAudience`) + demo as `CreativeWork` + `FAQPage` + `BreadcrumbList`; free tools (GST billing) also `WebApplication` with a free offer. No prices, no ratings |
| `/solutions`, `/industries`, industry pages | `CollectionPage` + `ItemList` (+ `FAQPage` on industry pages) |
| Creators | `CollectionPage` + `ItemList` of `Person` (`sameAs` → channel) |
| Blog post | `BlogPosting` (author = Organization, dates) + `BreadcrumbList` |
| FAQ | `FAQPage` |
| Contact / About | `ContactPage` / `AboutPage` |

Notes:
- **No `AggregateRating`/`Review` markup** — reviews about our own business are not eligible for star
  snippets and unsupported ratings risk a manual action (the old site had a fake 4.9/80).
- Google shows FAQ rich results only for a few authoritative sites since 2023; we keep `FAQPage` because
  it is valid, cheap and helps answer engines (Google AI Overviews, ChatGPT, Perplexity) quote us.

## 6. Content plan

Phase 1 (written in this build): the 8 old posts rewritten in full + 4 new cornerstone posts.

| # | Post | Target keyword | Links to |
|---|---|---|---|
| 1 | How much does a website cost in India? | website development cost in India | web-development |
| 2 | How to choose a web development company in India | best web development company in India | development |
| 3 | Outsourcing software development to India | outsource software development to India | software-solutions |
| 4 | AI agents for business: what they can and can't do | AI agents for business | ai-agents |
| 5 | Influencer marketing trends brands must know | influencer marketing trends | influencer-marketing |
| 6 | Why micro-influencers outperform celebrities | micro influencers vs celebrities | influencer-marketing |
| 7 | Organic vs paid social media | organic vs paid social media | social-media-marketing |
| 8 | The power of user-generated content | user-generated content guide | ugc-content |
| 9 | Digital marketing strategies for startups | digital marketing for startups | marketing |
| 10 | Why video marketing matters | video marketing for brands | vfx-video-editing |
| 11 | Website development trends | website development trends | web-development |
| 12 | How PR & brand marketing shape perception | PR and brand marketing | pr-brand-marketing |

Phase 3 calendar (2 per month): app development cost in India · Next.js vs WordPress · React Native vs
Flutter · Shopify vs custom e-commerce for D2C · Core Web Vitals and sales · AI automation ideas for SMBs ·
how to run a gaming influencer campaign in India · influencer marketing cost in India · how to brief a
creator · YouTube thumbnails that lift CTR · how we edit a gaming video · Shorts/Reels editing checklist.

## 7. Off-page plan (owner actions — the part code cannot do)

1. **Google Business Profile** for the Lucknow office: categories (Website designer, Software company,
   Marketing agency), services with prices, real photos, and real client reviews. → Local pack for
   "web development company Lucknow".
2. **Directory profiles with reviews** (they own the "best … in India" listicles): Clutch, GoodFirms,
   DesignRush, Sortlist, TechBehemoths, Upwork Agency, LinkedIn page, Crunchbase; India: JustDial, Sulekha.
3. **Consistent NAP** (name, address, phone) — the same values as `src/content/site.ts` everywhere.
4. **Creator network links:** ask partner creators to credit "Edited/managed by Arcade Alliance Network" with
   a link in descriptions — relevant, natural brand mentions.
5. **Case-study mentions** from brands we worked with (Samsung/Epomaker campaigns via creators).
6. **Digital PR:** publish data from the network (e.g. "What Indian gaming creators charge / earn"),
   pitch to marketing publications; answer journalist requests (Qwoted, Featured).
7. **Portfolio platforms:** Behance/Dribbble for thumbnails and branding, linking back to service pages.

## 8. Redirect map

| From | To | Why |
|---|---|---|
| `/careers` | `/apply-freelancer` | Route promised in old constants, never built |
| `/work` | `/portfolio` | Common guess |
| `/temp-cards-preview` | `/` | Old dev page was public |
| `/blog/future-of-influencer-marketing-2025` | `/blog/influencer-marketing-trends` | Evergreen slug |
| `/blog/power-of-ugc-2025` | `/blog/user-generated-content-guide` | Evergreen slug |
| `/blog/digital-marketing-strategies-startups-2025` | `/blog/digital-marketing-strategies-for-startups` | Evergreen slug |
| `/blog/video-marketing-essential-2025` | `/blog/video-marketing-for-brands` | Evergreen slug |
| `/blog/website-development-trends-2025` | `/blog/website-development-trends` | Evergreen slug |

Kept as-is: `micro-influencers-outperform-celebrities`, `organic-vs-paid-social-media`,
`pr-brand-marketing-consumer-perception`, and every non-blog URL.

## 9. Measurement

- **Search Console:** submit `/sitemap.xml`, watch Coverage, Queries, Pages; request indexing for new pages.
- **GA4 events:** `generate_lead` (form success, with `form_type`), `whatsapp_click`, `email_click`,
  `phone_click`.
- **Targets:** all pages indexed within 2–3 weeks · page 1 for brand + Lucknow terms within ~1 month ·
  page 1 for niche long-tail (gaming influencer marketing, video editing for YouTubers, AI agents for SMBs)
  within ~3 months · head terms are a 6–12 month effort tied to §7.

## 10. Solutions & industries (D-051 … D-054): AEO and GEO rules

- **One keyword per page**, in the title (pattern "{Keyword} — Live Demo", ≤ 60 characters), the H1 or answer box
  and the first 100 words.
- **Answer box first:** every solution page opens with a 40–60 word plain answer to "What is …?" (server-rendered,
  quoted by AI Overviews, ChatGPT and Perplexity); headings are questions ("What problem does it solve?").
- **Facts that can be quoted:** the result says how it was measured; industry pages carry a custom vs ready-made
  table and the rules a build handles; every page shows "Updated {date}" and one sentence about who we are.
- **No thin or doorway pages:** on-request entries are rows on the hub, not pages, and are not in the sitemap;
  every live solution and industry page has its own text (≥ 700 words for solutions).
- **Internal links:** service pages list the solutions they deliver; every solution links to its industries,
  services and related solutions; industry pages link to all of theirs; the home page links every industry.
- **Each wave:** 4 supporting blog posts (e.g. "What is an AI voice agent?", "School ERP vs spreadsheets",
  "Custom vs off-the-shelf CRM in India"), sitemap resubmitted in Search Console, `pnpm indexnow`.
- **Off-page (owner):** add each live solution as a portfolio item on Clutch, GoodFirms and LinkedIn with a link to
  its page, and list the solutions as services on the Google Business Profile.

## 11. Locations (D-059): ranking outside Lucknow without doorway pages

- **What exists:** `/locations` → `/locations/india` (every state and UT in one table) → 20 India guides (Uttar
  Pradesh + 19 industrial cities) and 8 country pages. Target terms: "software company in {city}", "{trade}
  software {city}", "offshore software development {country}", "software development company India for {country}".
- **Rule:** a new place gets a page only when it has its own trades, rules or questions to write about. Never clone a
  city and swap the name — Google treats that as doorway content. Other towns are covered by the state table, the
  nearest guide (`alsoCovers`) and the Business Profile.
- **Honesty:** we have one studio, in Lucknow. Pages say so; no fake addresses, local numbers or "offices".
- **Owner actions that move local rankings most:**
  1. **Google Business Profile:** keep the Lucknow address; add **service areas** (Uttar Pradesh, Delhi NCR and the
     big cities you want leads from — up to 20); add services matching the solution pages; ask every happy client for
     a review that mentions the city and what was built.
  2. **Bing Places** with the same details; **Apple Business Connect** for Apple Maps.
  3. **Local citations** with identical NAP: JustDial, Sulekha, IndiaMART, TradeIndia, plus city chambers or
     industry associations where you are a member (e.g. export councils for Moradabad and Kanpur clients).
  4. **Clutch / GoodFirms:** set "serves" countries to the eight markets; a reviewed project from each market is the
     strongest signal for the country pages.
  5. **Case studies by place:** when a client in Surat or Dubai agrees, add a case study and link it from that page —
     real local proof beats any amount of copy.
- **Search Console:** watch the Queries report filtered by country and by page (`/locations/`) to see which places
  are gaining impressions, then deepen those pages first.
