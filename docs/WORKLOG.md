# Work log

Chronological record of everything done on AAN-Web-v2. Newest entries at the bottom.

---

## 2026-10-13

### 1. Audit of the current site
- Read every route, component and data file of `../AAN-Web` (not modified).
- Extracted company facts, service catalogue and prices, creators, reviews, portfolio, FAQs, blog, legal text.
- Found 20 issues, including 3 that lose leads today (contact form rejects project enquiries; creator,
  career and order forms silently drop fields) and 6 that hurt SEO (17 pages without unique metadata, thin
  blog posts, static sitemap, placeholder verification, missing manifest, fake rating markup).
- Sampled the logo colour (`#00AEEF`) and probed the review videos with ffprobe.
- → [01-AUDIT.md](01-AUDIT.md)

### 2. Plan and documentation
- Wrote the master plan (goals, audiences, sitemap, page specs, architecture, conversion, performance,
  phases, open questions) → [02-PLAN.md](02-PLAN.md)
- Wrote the design system (colour, type, layout, motion catalogue, components, illustration rules)
  → [03-DESIGN-SYSTEM.md](03-DESIGN-SYSTEM.md)
- Wrote the SEO strategy (keyword map, on-page rules, technical checklist, structured data, content plan,
  off-page plan, redirects, measurement) → [04-SEO.md](04-SEO.md)
- Logged 24 decisions with the alternatives considered → [DECISIONS.md](DECISIONS.md)
- Checked npm for current versions and chose the latest mature lines (D-002).

### 3. Scaffold & verification of framework APIs
- Created `AAN-Web-v2` (package.json, tsconfig, PostCSS, ESLint flat config, `.gitignore`, `.env.example`
  with the same Google Script variable names as the old site). Installed with pnpm.
- Read the docs bundled in `node_modules/next/dist/docs` (Next 16.3 warns its APIs differ from older
  versions): caching model, metadata files, OG images, Server Actions, JSON-LD, flash-prevention, view
  transitions. Logged D-025 (classic caching), D-026 (React `<ViewTransition>`), D-027 (`data-in` reveals).
- Verified exports of `motion/react`, `lenis/react`, `lucide-react` (brand icons were removed → custom SVGs)
  and Zod 4's API in Node before writing code.

### 4. Content layer (`src/content`)
- `site.ts` — single source for company facts, contacts, socials, stats (⚠ VERIFY markers), nav.
- `services.ts` — 4 categories + 17 services with SEO title/description/keywords, H1, copy, "ideal for",
  deliverables, inclusions, stack, process, FAQs, related links, prices from the old site. New pages:
  influencer-marketing (D-018) and four AI product pages (D-019).
- `creators.ts` (34 channels, display names, niches), `reviews.ts` (7 video reviews), `work.ts`
  (3 factual case studies), `brands.ts` (17 wordmarks), `faqs.ts` (17 general Q&As in 4 groups).

### 5. Server logic (`src/lib`, `src/app/actions`)
- `seo.ts` — metadata builder (self-canonical, single brand suffix, OG/Twitter) + JSON-LD builders
  (ProfessionalService, WebSite, Service, BreadcrumbList, FAQPage, BlogPosting, CreativeWork, ItemList).
- `youtube.ts` — server-only, 24 h cache, never throws, no invented numbers.
- `blog.ts` — Markdown + front matter → HTML with heading ids and table of contents (build time only).
- Forms: shared option lists, Zod schemas matching the old Sheet columns, optional Upstash rate limit,
  four Server Actions with honeypot + time trap, redirect to `/thank-you?type=…`.

### 6. Design system & motion (`globals.css`, `src/components/motion`)
- Tokens, ink/paper/accent themes, fluid type scale, buttons, chips, accordion, forms, prose, header,
  mega-menu, mobile menu, view-transition and reduced-motion rules.
- Motion primitives: RevealObserver (one IO for the site), SplitWords (CSS), Marquee + scroll-velocity
  boost, ScrollZoom, StickyStack, HorizontalScroll, ScrubText, DrawOnScroll, Counter, Magnetic,
  MotionProvider (LazyMotion loads features after hydration), SmoothScroll (Lenis, mouse users only).
- 21 animated SVG illustrations (one per service/category), CSS-only, paused off-screen.

### 7. Layout, sections and pages
- Layout: SVG logo (redrawn from logo.png), announcement bar, auto-hiding header with services
  mega-menu, circular-reveal mobile menu, footer with every service link, WhatsApp button, GA4 (optional).
- Home: hero (kinetic type + zoom-through), brand ticker, scroll-scrubbed manifesto, stacking service
  pillars, AI products, pinned horizontal work gallery, creator rows, video-review wall, self-drawing
  process line, counters, FAQ, zooming CTA.
- Pages: /services, /services/[slug] (categories + services, one template), /portfolio (+ filter, reels,
  lightbox), /portfolio/[slug], /creators (live stats, filter), /about, /blog, /blog/[slug], /faq,
  /contact, /order-service, /join-creator, /apply-freelancer, /thank-you (noindex + GA lead event),
  /privacy, /terms (updated processors list), 404.
- SEO routes: sitemap.ts, robots.ts, manifest.ts, icon.svg, favicon.ico, apple-icon, generated OG images
  (root, services, case studies, posts), `/llms.txt`, 301 redirect map in next.config.ts.
- Fixed during build: SVG scroll target typing, a tuple cast, ffmpeg ICO format (PNG-in-ICO), and removed
  two invented claims caught in review (business hours on Contact, a made-up company chronology on About).
- **Build status: ✓ 72 static pages.**

### 8. Blog content and media
- Rewrote the 8 old posts in full (they were one-line stubs) under evergreen slugs with 301 redirects,
  and wrote 4 new cornerstone posts for development keywords: website cost in India, choosing a web
  development company in India, outsourcing software development to India, AI agents for business.
  Price ranges are labelled as market estimates; no invented statistics.
- `scripts/process-media.mjs` (ffmpeg): 7 review videos → 720p H.264 + 5 s muted previews + WebP posters.
  154 MB → 21.5 MB (the 4K HEVC file most browsers couldn't play: 97 MB → 2.9 MB).
- **Build status: ✓ 96 static routes.** All routes return 200; unknown URLs 404; redirects 308.

### 9. Visual QA and performance passes
- Screenshots with headless Chrome (puppeteer-core, run from the scratchpad, not added to the project)
  at 1440×900 and 390×844 for home and 10 inner pages; no console errors on any page.
- Fixed from QA: clipped italic descenders in split headings; footer wordmark overflow; uneven reel-grid
  card heights; a developer note visible on /creators; blog card text past its 3-line clamp; hero orbit
  competing with copy on phones.
- Lighthouse (mobile) round 1: SEO 100, BP 100, A11y 96–100, CLS 0, perf 69–85 with long LCP render delay.
- Diagnosed and fixed (D-027…D-032): infinite `font-stretch` animation, SVG-rotation orbit, box-shadow
  pulse, JS scroll tracking → CSS scroll-driven animations, page-wide reveal "safety net", large blur
  filters → gradient glows, heavy home DOM, low-contrast scrubbed words, aria-label/visible-text mismatches,
  two heading-order skips, label/table-header contrast.
- Final local results: **SEO 100 · Best Practices 100 · Accessibility 100 · CLS 0 on every audited page**;
  performance ≈ 85–90 on service/about/blog/FAQ pages and ≈ 75–80 on home/creators (±15 run-to-run).
- `pnpm lint` and `pnpm typecheck` pass with zero warnings.
- Last fixes from the final screenshots: the hero zoom wasn't running because `overflow-hidden` made the
  section a scroll container (switched every section wrapper to `overflow-clip`; verified scale 1.17 /
  opacity 0.52 at 450 px scroll); the header now has a translucent ink background by default so the nav
  stays readable over light sections without JavaScript (verified with JS disabled — all content visible).

### 10. Documentation completed
- [05-CONTENT-GUIDE](05-CONTENT-GUIDE.md), [06-DEPLOYMENT](06-DEPLOYMENT.md) (env vars, Vercel, launch
  checklist, monitoring, measured performance), [APPS-SCRIPT](APPS-SCRIPT.md) (form backend that captures
  every field), docs index and project README. Updated plan (budgets vs measured), design system (motion as
  built + performance rules), SEO notes and decision log.

## Open items for the owner (before launch)
1. Verify the ⚠ values in `src/content/site.ts` (projects/clients numbers, primary email, social URLs).
2. Confirm prices/timelines in `services.ts` and permission to name each brand in `brands.ts`.
3. Add `YOUTUBE_API_KEY` (new key — rotate the old exposed one), the four Google Script URLs, and
   optionally Upstash, GA4 and Search Console verification.
4. Add development case studies (websites/apps/AI) — the biggest remaining proof gap.
5. Legal review of /privacy and /terms; put the project in Git and deploy (see 06-DEPLOYMENT).
6. Meanwhile, the **live old site** is losing leads: its contact form rejects "New project" enquiries and
   three forms drop fields (01-AUDIT §7). A one-line schema fix there is worth doing before the switch.

## 2026-10-13 — Round 2 (owner feedback)

Request: light theme, classy; intro loader with cards and social icons thrown from right to left;
a much stronger portfolio (sponsored videos, thumbnails, websites, apps, software, video editing…);
a more creative, attractive hero. Decisions D-033 … D-036.

### 11. Plan for this round
1. Theme tokens → light (warm white / white / sand), ink buttons, light header, mega-menu, mobile menu,
   footer; sweep every section's theme class; keep dark only for media objects.
2. Intro loader (CSS-only, once per session, skippable, reduced-motion aware).
3. Hero: rotating headline + floating work collage with pointer parallax + proof strip.
4. Portfolio engine + new /portfolio page; home work section shows real covers.
5. Self-host YouTube thumbnails; screenshot our own new site as the first website sample.
6. Light OG images; rebuild; screenshot QA desktop + mobile; Lighthouse; update docs.

### 12. Built in round 2
- **Light theme (D-033):** new token sets in `globals.css` — `theme-light` (default, warm white), `theme-white`,
  `theme-sand`, `theme-accent`, `theme-ink`; each defines the full token set plus button colours and soft
  shadows. Swept every section/page to the new tones (34 files), light header, mega-menu, mobile menu,
  footer, light OG images, manifest and browser theme colour. Cyan **text** switched to the deep-cyan
  token everywhere it sits on a light background.
- **Intro loader (D-034):** `IntroLoader` (server, CSS-only) + `IntroSkip` (≈0.5 KB client) + one inline
  head script for once-per-session. 12 service cards, 6 brand-coloured social icons and the brand card are
  thrown in from the right; separate layouts for landscape and portrait screens.
- **Hero (D-036):** "We build [websites / mobile apps / AI agents / brand videos / creator campaigns] that
  sell." with the keyword eyebrow and a full sentence for screen readers inside the H1; creator avatar
  stack; `HeroCollage` — browser, thumbnail, real Samsung × Ausan Gaming reel, app, AI agent chat, reach
  chart and social tiles in a CSS 3-D scene that tilts towards the pointer (`PointerTilt`).
- **Portfolio (D-035, D-037):** `content/portfolio.ts` (kinds + optional details), `lib/portfolio.ts`,
  drop-in folders in `public/portfolio/`, `scripts/portfolio-manifest.mjs`, `scripts/fetch-thumbnails.mjs`
  (`pnpm thumbs` — 3 real YouTube covers, 30–50 KB each). New /portfolio: fanned real covers in the hero,
  counters, sticky scroll-spy section bar, brand rails (Samsung 6 Reels, Epomaker 3 videos), creator
  review wall, website sample (this site, screenshot scrolls on hover) next to a "Your website, next" card,
  case studies with filter, and "More work, on request" cards (thumbnails, apps, software, branding) with
  WhatsApp sample requests. Case-study pages use the same video rails; home "Selected work" links to every
  portfolio section. Removed the old `DeliverableCard` and `allDeliverables`.

### 13. Verification (round 2)
- `pnpm typecheck` and `pnpm lint`: clean. `pnpm build`: ✓.
- Screenshot QA at 1440×900 and 390×844 (home, portfolio, service, about, case study, contact, creators,
  blog post) plus intro frames scrubbed at fixed times; no console errors. Fixed from QA: brand pill
  narrower than its text on phones, reel title hidden behind the reach card, repeated client name on
  campaign posters, active section link off-screen on phones.
- Intro behaviour (puppeteer): plays and removes itself; next page in the session has no intro; a click
  skips it in ≈0.4 s; hidden without JavaScript and with reduced motion.
- Lighthouse (mobile, local): home 79 / portfolio 78 performance; Accessibility, Best Practices and SEO
  **100 on all 11 pages audited**; CLS 0. First paint and LCP measured with and without the intro:
  unchanged (D-038).

### Open items added in round 2
7. Send or drop in real **thumbnails, website/app/software screenshots (with URLs) and branding work** —
   see [05-CONTENT-GUIDE](05-CONTENT-GUIDE.md) §3a. Each kind gets its own gallery as soon as it has one item.
8. Optional: an official logo SVG (the mark is redrawn from logo.png).

## 2026-10-14 — Round 3 (owner feedback)

Request: add more motion graphics; in the loading animation, after all the pieces come in, every block
should fold like paper and fall down, then the website loads. Decisions D-039, D-040.

### 14. Built
- **Paper-fold intro (D-039):** `IntroLoader` now renders each card, social tile and the brand pill through
  a `Fold` wrapper (two clipped copies of the face + a paper back + a shadow). Timeline: throw-in 0–1.1 s,
  folds ripple 1.18–1.5 s (horizontal and vertical creases), pieces fall 1.4–2.27 s while the backdrop lifts
  at 1.42 s; `intro-end` at 2.3 s. `IntroSkip` listens only for the intro's own ending (`intro-end` /
  `intro-skip`), since the cards and backdrop now animate too.
- **Motion graphics (D-040):** `CursorFollower` (layout), `Motif` (orbit / plus / bars), hero grid beams and
  drifting glow, `KineticBand` (home, after the manifesto); `data-cursor` labels on reels, video tiles,
  case-study cards and image tiles.

### 15. Verification (round 3)
- `pnpm typecheck`, `pnpm lint`, `pnpm build`: clean.
- Intro scrubbed frame by frame (1.1 / 1.32 / 1.44 / 1.6 / 1.8 / 2.05 s, desktop and phone); behaviour
  re-tested: removes itself at the end, once per session, click skips, hidden without JavaScript and with
  reduced motion.
- Cursor states, kinetic band, motifs and beams checked in screenshots; fixed from QA: the first cursor
  design used an inverting blend that turned orange over cyan (now an ink ring that turns cyan), and the
  ring kept a stale hover state after scrolling (now re-checked on scroll).
- Lighthouse (mobile, local): home 76 / 79, portfolio 75, about 85; Accessibility, Best Practices and SEO
  100; CLS 0.

## 2026-10-14 — Round 4 (owner feedback)

### 16. Done
- **Intro (D-041):** ≈ 1.8 s; first visit only (localStorage, 30 days); `?intro` replays. Verified: first visit
  plays and clears in ≈ 2.3 s including page load; refresh, new tab and other pages show no intro.
- **Cursor follower removed (D-042).**
- **Pricing hidden everywhere (D-043):** rendered pages scanned for "$"/"₹" amounts, "quote", "fixed price" —
  clean except the client-budget and freelancer-rate dropdowns (kept, pending the owner) and general advice
  in one blog post. The cost guide is a hidden draft (returns 404).
- **Home (D-044):** "Proof, not promises." and "34 creators. One brief." removed.
- **Reference study (D-045):** creatormania.in reviewed at desktop size for layout and interaction ideas.

### Waiting for the owner
- The real data listed in the round-4 request (logos, photos, numbers, testimonials, samples, prices later).

## 2026-10-14 — Round 5 (owner feedback)

### 17. Built
- Captured tecarc.in, iul.ac.in and dakshhealthcare.in (puppeteer; desktop 4×1440×900 stitched, phone
  390×844 @2×) → `public/portfolio/websites/*.webp` (22–166 KB) and `public/media/sites/*-desktop|mobile.webp`
  (16–39 KB) for the hero.
- New hero collage of real work (D-047); `Doodle`, `NavLink`, highlight pills, tilted product cards, fanned
  review deck (D-046); `mobileImage` on portfolio items.

### 18. Verification
- typecheck, lint, build clean; screenshots desktop + phone of the hero (rotator held at rest), manifesto,
  products, review fan (and hover), portfolio websites; no console errors.
- Lighthouse (mobile): home 79 / about 87 / web-development 90 performance; Accessibility, Best Practices and
  SEO 100 (fixed during QA: dimmed cyan pill contrast; kinetic-band words now carry their ribbon colour).
- Follow-up (D-048): Integral University and BlazeMG removed from the hero; Daksh Healthcare desktop + phone and
  the Epomaker × Dante Hindustani Short take their place. Checked on desktop and phone.

### 19. Intro, smoother and ≈ 4.1 s (D-049)
- Longer, gentler timeline; lift-then-fall keyframes; GPU layers promoted up front; overlay contained.
- Verified: ≈ 4.1 s on screen (desktop 4130 ms, phone 4057 ms after first paint); frames scrubbed at
  0.5 / 1.1 / 1.9 / 2.4 / 2.75 / 3.05 / 3.4 / 3.8 s.

## 2026-10-15 — Round 6 (owner feedback)

Request: something very creative on the portfolio showing websites, apps and software; a useful app that solves a
business problem; ERP, CRM, BMS, e-commerce, billing, AI tools and more as prototypes, each with a case study. D-050.

### 20. Built
- `content/prototypes.ts` — nine prototypes with problem, costs, approach, before/after, flow, modules, stack,
  measures and guided "try this" steps.
- `components/prototypes/` — device frames (browser, desktop app, phone, tablet; container-query bodies), the
  Problem desk (accessible tabs, arrow keys), prototype posters, `LiveDemo` (one lazy chunk per demo) and nine
  demos: GST billing (working tool), ERP (godowns, days of cover, transfer-before-buy, PO → GRN), CRM (drag and
  drop, sources, reminders, lead drawer), BMS (live load, eco mode, set-points, alerts), shop app (free-delivery
  nudge, cross-sell, one-screen checkout, COD OTP), AI agent (intents, tool calls, sources, guardrail, handoff),
  AI bill reader (extraction with confidence, six checks, PO match, duplicates), clinic queue (tokens, ETA,
  reception console, no-shows, leave-now alert), QR ordering + kitchen display (timers, bump, sold-out sync).
- Routes: /portfolio/prototypes and /portfolio/prototypes/[slug] with OG images; sitemap, `llms.txt`, footer
  links ("Product lab", "Free GST bill maker"); /portfolio gets a "Live prototypes" section, nav entry and hero
  link; "More on request" app/software cards link to the lab.

### 21. Verification
- `pnpm typecheck`, `pnpm lint`, `pnpm build` (114 static pages): clean.
- Screenshots at 1440×900 and 390×844 of /portfolio, the lab index, every prototype page and every desk tab; no
  console errors. Fixed from QA: the desk's tab row widened the grid to 2,544 px on phones (`min-w-0` +
  `grid-cols-1`), invoice table width, CRM headers, empty BMS chart on load, sticky demo panel only on tall screens.
- axe-core (WCAG 2.1 A/AA + best practice) on all new pages and every desk tab at both widths: clean after fixing
  brand-tint contrast (orange/amber 4.47 → ≥ 4.5), faded rows and keyboard access to scrollable tables. The only
  remaining item is on the existing sponsored-video tiles (label vs. visible text), unchanged here.
- Click-through test of all nine prototypes: 25/25 checks pass (e.g. Maharashtra buyer → IGST, GSTIN validation,
  draft survives reload, print outputs only the invoice — checked as an A4 PDF; ERP transfer → PO → GRN; eco
  mode saving; COD OTP; agent refuses to guess; rate mismatch and duplicate caught; no-show skipped + alert).

### Waiting for the owner
- Real client screenshots or case studies for ERP, billing or apps you have delivered — they can sit next to the
  prototypes as real work (with permission).
- Confirm "BMS" = building management system (it was read that way; a business management system can be added).

## 2026-10-29 — Round 7 (owner feedback): every product sample, interactive, honest results, SEO / AEO / GEO

Request: show all the web, app, software and AI products we build — each on its own interactive page with
Problem → Solution → Result (with a number), make clear everything is customised, rank in search and AI answers,
and keep it uncluttered. Plan approved by the owner (results: benchmarks + calculator; URLs: /solutions; rollout in
waves with the whole catalogue listed now). D-051 … D-054. This round is **Phase 0 (foundations)**.

### 22. Built
- **Content:** `src/content/solutions/` — types, palette, a stub helper, and one file per category: 98 entries
  (software 39, AI 29, apps 15, websites 15). The nine prototypes moved here as **live** solutions with new fields:
  keyword, SEO title, answer box (+ question), honest `result` with its basis, calculator, customise options and
  5–6 FAQs each. 89 **on-request** entries carry name, problem, summary, industries and modules. Build-time checks
  catch duplicate slugs, unknown groups and SEO titles over 60 characters. `src/content/industries.ts`: 14
  industries, each with its own answer, problems, rules and integrations, custom-vs-ready-made rows and FAQs.
- **Routes:** /solutions (hero, finder, catalogue, live-demo desk, industries, "built around you", steps),
  /solutions/[slug] (9), /industries, /industries/[slug] (14), OG images, /llms-full.txt, /indexnow-key.txt.
  /portfolio/prototypes(/:slug) → 308 to /solutions(/:slug); the old route files and `content/prototypes.ts` are gone.
- **Solution page:** answer box and result ticker in the hero, sticky section bar, a CSS scroll-timeline story
  (problem → solution → result), the live demo with a brand-colour bar (re-skins the demo, contrast-safe ink from
  `lib/color.ts`), a before/after flip that plays once in view, a savings calculator ("your estimate"), the
  "Make it yours" build brief (modules, integrations, platforms, languages, hosting, team size → prefilled
  /order-service or WhatsApp; remembered across pages), how it's built, what to measure, FAQ, related solutions,
  services, next solution, "Updated" + entity line. `?bench` shows a benchmark stopwatch (docs/BENCHMARKS.md).
- **Hub finder:** search, category tabs and industry chips over server-rendered rows (it only toggles `hidden`);
  the URL holds the filters (?type, ?industry, ?q) and #slug opens an entry. On-request rows open in place
  (`<details>`) with "Ask for a demo" → /order-service?service=…&solution=….
- **Site-wide:** Solutions in the main nav with a mega-menu (4 categories + industries) and in the mobile menu;
  footer links; "Solutions we build" rows on service and category pages; a slim industry row on the home page;
  /portfolio links to /solutions; the project form reads ?brief and ?solution (new optional `solution` field
  passed to the sheet).
- **SEO:** `Service` + demo `CreativeWork` + `FAQPage` + breadcrumbs on solution pages (`WebApplication` with a
  free offer for GST billing only), `CollectionPage` + `ItemList` on hubs, `knowsAbout` extended; sitemap lists live
  pages only; llms.txt lists the whole catalogue and industries; llms-full.txt carries every live page in full;
  `pnpm indexnow` pings IndexNow after a deploy (needs `INDEXNOW_KEY`). Docs: DECISIONS D-051 … D-054,
  CONTENT-GUIDE §3b, SEO §10 + keyword map and schema rows, BENCHMARKS.md, README.

### 23. Verification
- `pnpm lint`, `pnpm typecheck` (source) and `pnpm build` clean.
- Screenshots at 1440×900 and 390×844 of the hub, a solution page, an industry page and a service page: no
  horizontal scroll, no console errors. Fixed from QA: live rows lost their flex layout, system badges of uneven
  width, the result card stretching, a calculator field out of line, 14 industry chips wrapping on phones (now one
  swipeable row), hidden rows lingering during the filter fade, the nav pill crowding the logo at 1024–1279 px.
- Click-through test, 33/33 pass: default tab and counts, category / industry / search filters and the URL,
  #slug opening an on-request entry, "Ask for a demo" link, brand colour re-skinning the demo, calculator,
  build brief → prefilled order form (service, solution, description), choices remembered across pages, JSON-LD
  parses on all four templates, mega-menu, home industry row, and **without JavaScript** all 98 rows, the answer
  box and the "after" side of the flip are visible (the no-JS override sits in `@layer base` to outrank Tailwind's
  `[hidden]` rule).
- Redirects return 308 to the matching /solutions URLs; the sitemap lists 25 solution/industry URLs and no stubs.
- Not run this round: axe-core and Lighthouse (not installed here) — run them before launch.

### Next (wave 1, plan §8)
- Build the first 11 engines and 21 pages (corporate site, e-commerce store, real-estate portal, food delivery,
  home services, telemedicine, retail POS, WMS, pharmacy, manufacturing ERP, real-estate CRM, helpdesk, HRMS,
  school, hospital, salon, AI voice agent, website chatbot, document Q&A, resume screening, ask-your-data) + 4 posts.
- Owner: time the first benchmarks (docs/BENCHMARKS.md) so results can move from step counts to timed numbers;
  set `INDEXNOW_KEY` on the host.

## 2026-10-29 — Round 7, wave 1: engines and 21 live pages (D-055)

### 24. Built
- Ten demo engines in `src/components/solutions/engines/` (workspace, pipeline, booking, pos, chat, voice, extract,
  askdata, site, app) with shared helpers (business name and picked add-ons shown inside the demo), a registry
  (`SolutionDemo`, one lazy chunk per engine) and their styles; `DemoStage` renders bespoke or engine demos and
  adds a business-name field for engines.
- 21 new live pages with full content (answer box, honest result, calculator where it fits, customise options,
  5–6 unique FAQs) and sample data: 10 software, 5 AI, 3 apps, 3 websites. Live solutions: 30 of 98.

### 25. Verification
- `pnpm lint`, `pnpm typecheck` (source) and `pnpm build` clean.
- Engine click-through, 18/18 pass at 1440 and at 390 px: row and bulk actions, scripted runs (pick wave, payroll
  totals), new pipeline card and resolve, booking clash refused and free slot booked, POS scans → UPI → receipt,
  chatbot lead capture, document assistant access guardrail, a full voice call to its summary, CV ranking, SQL
  answer, cart in the sample store, delivery tracking to "Delivered", the visitor's business name inside a demo,
  no console errors. Phase 0 suite re-run: 33/33.
- Fixed from QA: action toasts overridden by the generic "moved" message, the booking panel covering the last
  column on wide frames (now beside the calendar), view tabs shown twice (wrapped `Segmented`), phone demos pushed
  apart by auto margins (also fixed in the existing agent, clinic and shop demos), "1 bills".
- Not run: axe-core and Lighthouse (not installed here) — run before launch.

### Next (wave 2)
- Engines `generate`, `vision`, `forecast`; 33 pages (plan §5, wave 2) and 4 supporting posts.

## 2026-10-30 — Round 7, wave 2: three engines and 33 live pages (D-056)

### 26. Built
- Engines `generate`, `vision` and `forecast`; a `chart` view in the workspace engine (values labelled on the current
  period); small options in existing engines — hotel nights and check-in wording (booking), listing buttons and icons
  and school / hospital / hotel art (site), a "Place order" button (app).
- 33 new live pages with full content and sample data (`live/` + `demos/` `*-wave2.ts`): 14 software, 10 AI, 5 apps,
  4 websites. Live solutions: 63 of 98; 35 on request for wave 3.
- 4 posts: e-invoicing guide, Tally integration guide, Hindi & Hinglish chatbots, festive-season demand
  forecasting — linked from their solution pages under "Go deeper", with earlier posts linked from 13 pages.
- Four repeated FAQ questions reworded so no two pages share one.

### 27. Verification
- `pnpm lint`, `pnpm typecheck` and `pnpm build` clean; 63 solution pages built; sitemap and `llms.txt` list 63.
- New wave-2 suite, 22/22 at 1440 and 390 px: quotation draft and approval, defect rejected on Normal, forecast order
  337 with festivals / 182 without, e-invoice row and bulk IRN with KPI counts and document total, chart view, RA
  bill net ₹4,35,896, AMC "SLA breached" and close, hotel check-in / check-out, hospital doctor filter and booking,
  school-app checkout without slots, field-sales "Place order". Wave-1 suite 18/18 and Phase 0 suite 33/33 re-run.
- All 33 new pages at 1440 and 390: no horizontal overflow, no console errors.
- Fixed from QA: the quotation's enquiry card squeezed and GST/total figures touching on narrow frames (the demo now
  grows with the draft there); no y-axis values on the forecast chart; unlabelled chart bars.
- Not run: axe-core and Lighthouse (not installed here) — run before launch. Owner to check the regulatory lines
  (e-invoice thresholds and windows, e-way bill validity, society GST, TDS 194C) with the CA.

### Next (wave 3)
- 35 pages (plan §5, wave 3) and 4 supporting posts; IndexNow ping and sitemap resubmit after each deploy.

## 2026-10-31 — Round 7, wave 3 and a UI pass (D-057)

### 28. Built
- 35 live pages (10 software, 12 AI, 5 apps, 8 websites) with sample data in `live/` + `demos/` `*-wave3.ts`;
  the catalogue is complete: 98 of 98 live. Stub imports removed from the category files.
- `studio` engine; gate scene for `vision`; day-based rentals for `booking`; wording options for extract, chat and
  generate.
- 4 posts: ANPR, preventive maintenance (CMMS), building a marketplace in India, churn prediction — linked from 11
  solution pages.
- UI pass on the app and website demos (product tiles, search, promos, partner idle screen; composed site heroes,
  product and listing pictures, avatars, numbered features); hub hero cloud capped at 12 (8 on phones); portfolio
  rail capped at 12; scroll-story overlap fixed.

### 29. Verification
- `pnpm lint`, `pnpm typecheck` and `pnpm build` clean; 98 solution pages and 23 published posts built.
- New wave-3 suite, 25/25 at 1440 and 390 px (studio export, gate let-in and hold, rental return, lead labels and
  ranking, shopping assistant cart, interview scorecard, contract draft and sent label, jewellery bill ₹1,27,740, PG
  electricity split, garage ready, expense claim to paid, loyalty points discount, NGO donate, hub all-live wording).
  Wave-1 18/18 and wave-2 22/22 at both widths; Phase 0 suite 33/33 (hub `#slug` check updated now that no entry
  is on request).
- The 35 new pages plus two updated demos at 1440 and 390: no horizontal overflow, no console errors.
- Scroll story probed at six scroll positions: one panel visible at each (before the fix, all three while entering).
- Not run: axe-core and Lighthouse. Owner to check regulatory lines in posts (marketplace TCS/TDS, 80G and Form
  10BD, leave-and-licence registration in Maharashtra) with the CA or a lawyer.

### Next
- Timed benchmarks for a few results (`?bench`); IndexNow ping and sitemap resubmit after deploy; axe and
  Lighthouse on the solution, hub and industry templates.

## 2026-10-31 — SEO, AEO, GEO and efficiency pass (D-058)

### 30. Built
- Smart title suffix, short `seoTitle` for 6 long posts and the portfolio, 26 descriptions rewritten to ≤ 160,
  default social image, blog RSS feed, solution headline Q&A in FAQ schema, `knowsAbout` with all solution
  keywords, guides in `/llms-full.txt`.
- Efficiency: prefetch off on long link lists; `motion` scoped to its six components; system-font ₹; marquees
  skip off-screen rendering; finite label pings; illustrations rest after five seconds; Lenis loop on demand;
  anchor offset fixed.

### 31. Verification
- SEO crawl of all 174 sitemap URLs with JavaScript off: 200 status, self canonical, one H1, alt text, valid
  JSON-LD and breadcrumbs everywhere; titles ≤ 65 characters (median 52); descriptions 71–165 (median 142); no
  duplicate titles, descriptions or FAQ questions; 0 broken internal links. Only flags: five short form/case-study
  pages (by design).
- Idle main thread (3 s at rest, touch phone): service page 945 → 19 ms, solution page 1,031 → 22 ms, home
  1,392 → 208 ms; desktop with smooth scrolling 607 → 22 ms. Smooth wheel easing and anchor landing (176 px, same
  as native) checked; no extended font file downloaded; hub startup JavaScript 238 → 166 kB in one run.
- Regression: wave suites 18 + 22 + 25 at 1440 and 390, Phase 0 suite 33/33, pages with motion components load
  with no errors.
- Not run: Lighthouse and axe (installing them was blocked here); lab Web Vitals were measured with Playwright
  under phone throttling instead — CLS 0 everywhere, but first-load blocking time is still high (see D-058).

## 2026-10-31 — Location pages (D-059)

### 32. Built
- `src/content/locations/`: India hub text and a 36-row state table, 20 India guides (Uttar Pradesh with 16 ODOP
  districts, plus Lucknow, Kanpur, Agra, Varanasi, Moradabad, Delhi NCR, Mumbai, Pune, Surat, Ahmedabad, Ludhiana,
  Jaipur, Indore, Bengaluru, Hyderabad, Chennai, Coimbatore & Tiruppur, Kolkata, Kochi) and 8 country pages.
- Pages: `/locations`, `/locations/india`, `/locations/india/[slug]`, `/locations/[slug]`, each with its own OG
  image. Shared pieces: `TimeOverlap` (a 24-hour ruler of the client's day against an Indian office day, rendered on
  the server) and `RemoteProcess` (the four steps of a remote project).
- Wiring: sitemap (+30 URLs), `llms.txt` and `llms-full.txt` sections, footer link, "Where we know this trade" links
  on industry pages, `locationServiceJsonLd`, wider organisation `areaServed`.

### 33. Verification
- Typecheck, lint and build clean (408 static pages). SEO crawl: 204 URLs, all 200, 0 broken links; new pages have
  titles of 44–59 characters, descriptions ≤ 160, 620–1,330 words, one H1, Service + FAQPage + BreadcrumbList. FAQ
  questions are unique across the new pages (a repeated "Who owns the code?" on four country pages was reworded).
- Screenshots of the hub, India, Surat, Uttar Pradesh, US, UK, UAE, Australia, Singapore and Kochi pages at 1440
  and 390: no horizontal overflow, no console errors. Fixed from the screenshots: the India bar's label on the US
  page (it fell on the sliver before midnight), "behind of Sydney", and stretched step numbers on trade cards.
- Accident and repair: running `npx prettier` with its defaults reformatted six existing files (the project has no
  formatter config). They were restored byte-for-byte from the production build's source maps and the changes
  re-applied by hand; the new files use single quotes and 140-character lines.
- Owner checks: the local facts (trades, ODOP list, market names) and the country rules (GDPR, Law 25, ZATCA, PDPA,
  etc.) are general summaries — have them read once by someone local or an adviser; set Google Business Profile
  service areas (see 04-SEO §11).

## 2026-10-31 — Form submissions by email (D-060)

### 34. Built and verified
- `src/lib/forms/email.ts` (Resend), `deliver()` in `src/app/actions/forms.ts` now sends to the sheet and to email
  together; `.env.local` holds the key; `.env.example`, 06-DEPLOYMENT and the privacy policy (Resend added,
  updated 31 October 2026) document it.
- Typecheck, lint and build clean (408 pages). One test sent through the real contact form on the production build
  ("Website Test", marked TEST) reached the thank-you page with no delivery error — Resend accepted it, so the key and
  the sending domain work. The email layout was rendered with sample data at 760 and 390 px: no overflow.

## 2026-10-31 — Google Analytics and YouTube key (D-061)

### 35. Built and verified
- GA4 (`G-S9Y95VE0DJ`) in `.env.production`; `Analytics.tsx` rewritten with the live-domain check and Consent Mode
  v2; new `ConsentBanner.tsx` and footer "Cookie settings"; privacy policy §3 and §5 updated.
- `YOUTUBE_API_KEY` (new key from the owner) added to `.env.local`; checked with one lookup, and the creator pages
  now show live subscriber counts (1.1M, 264K, 1.6M…).
- Typecheck, lint and build clean (408 pages). A Playwright suite served the build under the live host name with every
  GA hit captured and blocked (nothing reached the real property): localhost loads nothing; India loads the tag
  once with ads denied and analytics granted (`gcs=G101`), no banner, and `generate_lead` fires on the thank-you
  page; a European time zone shows the banner at 1440 and 390, Decline is stored and applied before the next
  page's config, "Cookie settings" reopens it, Accept updates consent — all passed.

## 2026-10-31 — Form submissions in Discord (D-062)

### 36. Built and verified
- `src/lib/forms/discord.ts`; shared labels and formatting moved from `email.ts` into `format.ts`; `deliver()`
  sends to sheet, email and Discord together. Webhook in `.env.local`; `.env.example`, 06-DEPLOYMENT and the privacy
  policy updated.
- Webhook checked first with a read-only request (valid, linked to a channel). Offline checks with the request
  captured: a normal enquiry and a worst case (every field at its maximum) both stay inside Discord's limits
  (5,793 of 6,000 characters); Markdown and `<@…>` from visitors are escaped; mentions are off; the email still
  renders the same after the refactor.
- Typecheck, lint and build clean (408 pages). One test project enquiry ("Website Test", marked TEST) sent through
  the real form on the production build reached the thank-you page with no delivery error from email or Discord.

## 2026-10-31 — "What we do" redesign (D-063)

### 37. Built and verified
- `Manifesto.tsx`: living chips in the statement; `ScrubText` gained `glyphs`; the home page passes channels for the
  creator avatars; chip styles appended to `globals.css`.
- A "three agencies" block (struck-through list and a Build/Create/Reach Venn) was built, then removed at the owner's
  request, with its styles; the statement's original ending ("…so you never need three agencies again") is back.
- Found while checking: the statement's text had no spaces between words for screen readers and crawlers
  ("Webuildtheproduct…", also on About). Fixed with real spaces; screenshots before and after show the same layout.
- Typecheck, lint and build clean (408 pages); 1440 and 390: no overflow, no console errors, avatars load.

## 2026-11-01 — Web and app development samples (D-064)

### 38. Built and verified
- New `src/components/showcase/`: frames (browser and phone), drawn art, 4 sample sites, 5 sample apps, the two hero
  compositions, the sample sections, a pause button and `showcase.css`. `ServiceView` uses them for
  `web-development` and `app-development` only; the web page also shows the real client sites from the portfolio.
- Checked at 1440 and 390: no horizontal overflow, no console errors. Each sample's story checked frame by frame
  (cart toast and badge, map highlight, drawing, availability, rider, payment, set logged, booking, homework and bus
  alert); scroll distances measured per sample so no blank space shows.
- Reduced motion: no sample animation runs. JavaScript off: every sample shows its finished first frame and the
  pause button is hidden.

### 39. Catalogue cards with demo previews (D-065)
- `SolutionPreview.tsx` + `preview.css`: a renderer for each demo engine (workspace, pipeline, booking, POS, chat,
  voice, extract, ask-your-data, site, app, generate, vision, forecast, studio) and for the nine hand-built demos.
  `CatalogueList` renders cards instead of rows; the old row styles in `globals.css` were replaced.
- Checked every engine and hand-built preview side by side; fixed tables running past the cropped edge, KPIs the
  demo counts live showing blank, `**bold**` marks in chat text and a chat preview showing a guardrail reply.
- Production build clean (408 pages). Service, category, hub, industry and solution pages at 1440 and 390: no
  overflow, no console errors; hub tabs, industry filter and search still work.
- App previews redesigned as app-store screenshots (shared `AppShot` for the 13 app demos plus D2C shop and clinic
  queue); the old two-phone layout and its styles removed. All 15 checked side by side, then on the app
  development page at 1440 and 390; production build clean (408 pages).

### 40. Website designs by business (D-066)
- `designs.ts` (8 businesses × 5 directions of copy and palettes) and `DesignGallery.tsx` (five layouts, eight
  drawings, CSS-only tabs); styles appended to `showcase.css`; added to the web development page.
- All 40 checked tab by tab at 1440; one per direction at full size; hover scroll checked; 390 checked (tabs wrap,
  cards stack, no overflow); arrow keys switch business. Production build clean (408 pages), no console errors, all
  40 designs present in the HTML.

## 2026-11-02 — The title sequence becomes the home hero (D-067)

### 41. Built and verified
- `sections/Hero.tsx` + `sections/hero.css`: hero lab option 36 moved out of the lab (component from `HeroSetH`,
  styles from `hero-lab-7.css`, loops switched to the global `spin`/`marquee` keyframes). The home page passes it
  the creators' combined subscribers (the same figure as the stats section). The lab shows 36 from there; the
  previous collage hero is lab option 0 (`hero-lab/HeroPrevious.tsx`).
- The cut is held while the first-visit intro covers the page: checked with `?intro` — the clock stays at 0 during
  the intro and starts when it ends, or right after a skip click.
- All seven scenes checked at 1440 and 390 against the lab version: identical. No horizontal overflow, no console
  errors. Reduced motion: rests on the end card. Production build clean (447 pages).
- Owner follow-up: the lower third (headline, pitch, CTAs) removed — the motion graphic is the whole hero; the h1
  stays, visually hidden. Desktop scenes now centre in the full stage (the room kept for the bar is gone).
- Owner follow-up: slight zoom on scroll. Measured at 1440 and 390: scale 1.00 at the top, rising evenly to 1.12
  exactly as the hero leaves the screen; clipped inside the hero; stays 1.00 with reduced motion. Build clean.
- Found, not part of this change: with reduced motion, pages using `StickyStack` (home services cards, web
  development page) log a React hydration error (#418) — `useReducedMotion()` differs between server and client.

## 2026-11-02 — Headline creator figures and hero content (D-068)

### 42. Built and verified
- `site.ts`: `stats.reach` and `stats.creatorsInTouch`. Used by the hero, `StatsSection` (no longer takes the live
  total; home and About stop fetching it) and the /creators headline card.
- Hero: TecARC in the website scene; creators scene "1,740+ creators" with "In touch · and still counting"; subscriber
  scene "100M+" in solid pink.
- Owner follow-up: scroll zoom raised from 1.12× to 1.2×.
- Owner follow-up: the end card's logo is back to its brand colours (cyan wings); the hero no longer overrides the accent colour.

## 2026-11-02 — Mobile and all-devices pass (D-070), rocket intro (D-069)

### 43. Mobile pass
- Audit of all 204 sitemap pages at 5 widths (CDP script) plus Lighthouse mobile on 7 pages; fixes as listed in
  D-070 (CLS from the first-screen marquees, solution stack chips, reduced-motion hydration error, tap targets,
  small labels, home review fan at 1024 px). After: CLS 0 on every page measured; re-audit of all pages clean.
- Lighthouse performance numbers from the second run are not comparable with the first: the machine was running a
  game and other apps at the time. A same-conditions A/B (first vs return visits, alternating) was used instead.

### 44. Rocket intro
- `IntroLoader.tsx` rewritten (rocket, flame, trail, smoke, sparks, thrown pieces, badge); its CSS block in
  `globals.css` replaced (paper-fold rules removed). Checked frame by frame at 1440 and 390, the end and skip paths
  and the home hero hold; production build clean (447 pages).

## 2026-11-03 — Announcement bar messages (D-071), intro on every home load (D-072)

### 45. Bar and intro
- `AnnouncementBar` renders `site.announcement.items` (Instagram added; WhatsApp Channel ready, needs its link);
  `Marquee` takes a function child for linked content. `layout.tsx` intro script: always plays on `/`.
- Checked on the dev server (port 3000): the home page plays the intro on the first load, on reloads and after other
  pages; `/about` keeps the 30-day rule; the bar shows 2 linked messages (6 copies out of the tab order), 41 px tall,
  no console errors. Typecheck and lint clean.
- Production build not run: C: had 111 MB free (an OG image failed to render mid-build). Stopping 20 leftover
  `next start` processes from earlier sessions freed some; the drive needs clearing before the next build.
- Stats band (D-073): numbers capped to their columns, motif from 1720 px, top-aligned cells. Measured at 320–2560 px
  on the home and About pages: every figure inside its cell.
- Trust details (D-074): founder card on About, Google Business links (footer, contact, About), 780+/100+ figures,
  contact@ everywhere. Checked on the dev server at 1440 and 390 px (card, links, schema, no console errors).
- Founder photo (D-075): avatar + portrait from the owner's Instagram post on /about; checked at 1440 and 390 px.
- Creator event photo (D-076) on /creators "For creators"; checked at 1440 and 390 px on a production build.
- Founder image (D-077): Creator Collective photo on About (portrait + avatar) and named on /creators.
- robots.txt (D-078): removed the Yandex-only Host line Bing flagged; Bing verification file added.
- Keyword research (D-079): 11,384 phrases; 21 service pages, 6 solution titles and the Lucknow page optimised.
- AI search (D-080): llms.txt gains founder, figures and profiles; service pages get dateModified.

## 2026-11-17 — Free tools platform and first 28 tool pages (D-081)

### 46. Research and plan
- docs/seo/free-tools-report.html (64 tools in 5 groups, demand from Ahrefs and Google Trends) and
  docs/seo/free-tools-roadmap.html (features, international SEO, markets, resources).

### 47. Built
- `/tools` hub, 5 group hubs and 28 tool pages from 19 engines: GST calculator, GSTIN validator, MSME checker,
  gratuity, EPF & ESI; GST invoice, quotation, proforma, delivery challan, purchase order, credit/debit note, cash
  memo, invoice (US), estimate/quote, receipt; UPI QR, barcode & labels, discount, profit margin & markup, hourly ↔
  salary; WhatsApp link, UTM builder, colour contrast, Google review link; YouTube thumbnail downloader & preview,
  words to minutes, character counter, teleprompter.
- Checked: typecheck and lint clean; GS1 check digits against five published barcodes; WCAG contrast against the
  reference values (21:1, 4.48:1, 4.54:1).
- Browser QA (headless Chrome, 1440 px and 390 px, production build): all 34 tool URLs load with no console errors,
  no failed requests and no horizontal overflow. Fixed during QA: ₹/% adornments overlapping input text and textarea
  heights (unlayered `.ui-input` beat Tailwind utilities — now `!pl-6` / `!min-h-*`), the teleprompter script starting
  off-screen (percentage padding), "Due date" wrapping in the document toolbar, UPI links keeping "@" unencoded as
  in NPCI's examples, and the thumbnail sample (portfolio Short WG2sA6-lWBw is no longer on YouTube — the portfolio
  still links it; owner to replace or remove).

## 2026-11-18 — Free tools batch 2: 26 more tool pages (D-082)

### 48. Built
- 26 pages from 19 new engines (54 tools in all): rent receipt, salary slip, offer / experience / relieving letters,
  payment reminder, letterhead, fee receipt, certificate, ID card, report card, timetable; menu card, price list, food
  cost, reorder point & EOQ, fuel cost; favicon, schema markup, robots.txt, llms.txt; YouTube monetization checker,
  YouTube banner size, Reels safe zones, Instagram grid planner, creator media kit.
- Group descriptions, the `/tools` hub description and `/llms.txt` updated for the new tools.
- Checked: typecheck, lint and production build clean (59 tool URLs: 54 tools + 5 hubs); content checks (titles ≤ 60,
  descriptions ≤ 160, answer 40–70 words, related tools exist) pass for all 54 records.
- Browser QA (headless Chrome, 1440 px and 390 px, production build): all 26 new pages and the 6 hubs load with no
  console errors, no failed requests and no horizontal overflow.
- Print QA (Chrome print-to-PDF of each tool's print button): certificates 1 per A4 landscape page; ID cards fronts
  then mirrored backs; 12 rent receipts on 4 pages; 3 salary slips on 3 pages; fee receipt (two copies), offer
  letter, report card, letterhead, payment reminder, price list, menu, media kit and timetable on 1 page each.
- Fixed during QA: doubled full stop after names ending "Ltd."; a letter footer spilling onto an empty page and
  two-copy fee receipts not fitting one sheet (print text 10pt / 9.5pt); ID-card cut lines bleeding onto the
  previous sheet; ID-card back layout and photo frame colour; reorder-chart label overlapping the stock line;
  timetable subject names crowding cells in the preview.

## 2026-11-18 — Free tools batch 3: tax and compliance (D-083)

### 49. Built
- 10 pages from 10 engines (64 tools in all): income tax calculator 2026-27, HRA calculator, CTC to in-hand, TDS
  rate finder, GST late fee & interest, GST due-date calendar, e-invoice applicability (India); paycheck,
  self-employment tax and sales tax calculators (US).
- Checked: tax engines against hand-worked cases (₹12 lakh → nil; ₹12.1 lakh → ₹10,400 with marginal relief;
  ₹50.1 lakh → ₹11,33,600 with surcharge relief; old regime ₹10 lakh → ₹1,17,000; US single $60,000 → $5,020).
  The figures shown on each page match its worked example (₹1,59,120 tax; ₹93,795 in-hand; ₹2,04,000 HRA;
  $10,314.57 SE tax; $270.50 sales-tax total). Typecheck, lint, content checks (64 records) and build clean.
- Browser QA (1440 px and 390 px, production build): the 10 pages and the group hub load with no console errors,
  no failed requests and no horizontal overflow.

## 2026-11-18 — HSN & SAC code finder and 98 chapter pages (D-084)

### 50. Built
- `/tools/hsn-code-finder` (65 tools in all) plus 97 HSN chapter pages and the SAC list, all in the sitemap.
- Checked: typecheck, lint, content checks and build clean; browser QA (1440 px and 390 px) of the finder, the
  group hub and chapters 04, 84, 98 and SAC — no errors, no overflow (the chapter list overflowed on phones until
  its grid got an explicit shrinkable column); sample searches return the expected codes in the top three
  (ghee 04059020, paneer 0406, LED bulb 8539, mobile phone 8517, goods transport 9965, consulting 9983…).

## 2026-11-18 — YouTube tools and website speed checker (D-085)

### 51. Built
- `/tools/youtube-tag-extractor`, `/tools/youtube-channel-id-finder`, `/tools/youtube-comment-picker`,
  `/tools/website-speed-seo-checker` (69 tools in all); `/api/tools/youtube` and `/api/tools/pagespeed`.
- Checked live against YouTube with the real key: tags (13 for the sample video), handle and old /c/ links resolve
  to channel IDs, 55 comments load and a winner is drawn (channel's own comments excluded); bad links get a clear
  error; cross-site calls are refused. Link parser unit-tested on watch, youtu.be, Shorts, live, mobile, /channel,
  /c, /user and bare-handle inputs. PageSpeed: route errors checked live (no key → 429 message, local URLs refused);
  the results view checked with a PageSpeed-shaped response. A real PageSpeed run needs `PAGESPEED_API_KEY`.
- Browser QA (1440 px and 390 px): the four pages load with no errors and no overflow. Fixed: channel stats now use
  short forms (46.7M) so they fit on phones; YouTube's 1970 creation date for old channels is hidden.

## 2026-11-19 — Palette, MSME interest, construction cost and YouTube earnings (D-086)

### 52. Built
- 4 pages (73 tools in all). Checked: content checks, typecheck, lint and build clean; browser QA at 1440 px and
  390 px with no errors or overflow; each page's headline figure matches its worked example (MSME interest ₹8,941
  on ₹2,50,000 paid 75 days late; ₹44,00,000 with 800 bags of cement and 8,000 kg of steel for 2,000 sq ft;
  blended long-form RPM $0.51–2.70 for the 10/80/10 audience mix).

## 2026-11-19 — Country tools and international SEO (D-087)

### 53. Built
- 10 country pages (83 tools in all), localised global tools, country linking on /tools, tool pages, location
  pages and the footer; schema currency and areaServed per market.
- Checked: content checks (83 records), typecheck, lint and build clean. Browser QA at 1440 px and 390 px of the
  10 new pages, /tools, /locations/uk, the fuel cost calculator and the invoice generator: no console errors, no
  failed requests, no horizontal overflow. Each headline figure matches its worked example: UK £40,000 salary
  £30,719.60 a year after a 5% pension; UAE gratuity AED 55,000 for 7 years on AED 10,000 basic (fixed: leap days
  had added AED 54.79); Quebec invoice $3,305 + $165.25 GST + $329.67 QST = $3,799.92; Ontario $3,734.65 with 13%
  HST. Province switching (QC, BC, AB) and the 0% title change were tested in the browser. All cited source links
  checked: the gov.uk links return 200, and ATO and CRA URLs were confirmed by search (both block automated
  requests).

## 2026-11-19 — Security review, Next.js 16.4.6, tools directory and search research (D-088)

### 54. Built and checked
- Next.js 16.3.8 → 16.4.6 (and eslint-config-next): `pnpm audit --prod` clean (was 2 critical, 1 high, 2 moderate).
  The registry kept resetting connections, so the two large packages were downloaded with resume, checked against the
  registry's SHA-512 integrity, added to the pnpm store and installed from it.
- Rate limits on `/api/tools/youtube` and `/api/tools/pagespeed`, optional `YOUTUBE_TOOLS_API_KEY`, CSP (non-breaking
  rules), HSTS, COOP and a wider Permissions-Policy; the solutions-page hash crash and the fake `generate_lead`
  events fixed; deployment guide and .env example updated.
- Checked on the 16.4.6 production build: typecheck, lint, content checks and build clean; all seven security headers
  sent; cross-site API calls refused (403); the PageSpeed route returns 429 with `Retry-After` once the limit is
  reached; a live YouTube lookup works through the limiter; the contact form's server action runs and returns its
  validation message (invalid data, so nothing was delivered). Crawl of all 391 sitemap URLs: every page 200, no
  missing, long or duplicate titles and descriptions, canonicals match, one H1 per page, JSON-LD parses, no images
  without alt text, no broken or redirected internal links.
- `docs/seo/tools-directory.html`: 83 tools with direct links (local, live or a custom address), details, demand
  for 75 of them, CSV export; per-country rankings for the US, UK, Canada, UAE, Australia and India; 14 buildable
  gaps. Checked at 1440 px and 390 px, light and dark; links, search, country filter and link switch tested.
- Browser sweep on 16.4.6 (1440 px and 390 px): home, /tools, the 5 group hubs, all 83 tools, an HSN chapter,
  /contact, /locations/uk, a malformed /solutions# link and /thank-you?type=constructor — 190 checks, no console
  errors, no failed requests, no horizontal overflow.
