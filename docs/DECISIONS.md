# Decision log ("think twice" record)

Each entry: **the question → options considered → decision → why.** Newest at the bottom.
If you want to change a decision, add a new entry that supersedes the old one.

---

### D-001 · New standalone app instead of extending the monorepo
- Options: (a) add `apps/web-v2` inside the existing Turborepo; (b) a new, separate Next.js app.
- **Decision: (b) `AAN-Web-v2`, a single Next.js app.**
- Why: the current site must stay untouched; the monorepo's 10 packages, unused API, tRPC and DB add
  build time and complexity a marketing site does not need. One app = one `package.json`, one deploy.

### D-002 · Versions: Next.js 16.3.8, React 19.3, TypeScript 5.9, motion 13.5
- Options: newest everything (Next 16.4.0 is 1 week old, motion 14 is 11 days old, TypeScript 7 is the new
  Go compiler) vs the latest *mature* line.
- **Decision: latest patch of the previous minor/major line.**
- Why: a marketing site needs stability more than day-one features; upgrading later is a one-line change.

### D-003 · Tailwind CSS 4 with tokens as CSS variables
- Why: zero-runtime styling the team already knows; the theme (ink/paper) is a class that remaps
  variables, so components never hard-code colours. No `tailwind-merge`/`clsx` — a 3-line `cx()` helper is enough.

### D-004 · Motion: CSS first, `motion` second, no GSAP
- Options: GSAP (+ScrollTrigger), `motion` (Framer Motion), CSS-only.
- **Decision:** CSS keyframes + one global IntersectionObserver for reveals, marquees, SVG loops;
  `motion` only for scroll-linked/gesture effects, loaded asynchronously via `LazyMotion`.
- Why: ~80% of the motion costs zero JS; one animation library instead of two; React-idiomatic.

### D-005 · Lenis smooth scrolling — yes, but respectful
- Why: ~4 KB; makes scroll-driven zooms feel premium (the old site used it too). Disabled for
  `prefers-reduced-motion` and touch devices keep native scrolling.

### D-006 · One dynamic route for all service and category pages
- Old: 16 copy-pasted page files (~450 lines each), all client components without metadata.
- **Decision:** `app/services/[slug]/page.tsx` renders a category or a service from `src/content/services.ts`.
- Why: one template to maintain, consistent SEO, new services = new data entry, not a new file.

### D-007 · Content in typed TS files; blog in Markdown
- Options: headless CMS (Sanity/Contentful), MDX, TS data + Markdown.
- **Decision:** TS for structured content, `.md` files with simple front-matter for posts, rendered
  on the server with `marked`.
- Why: no CMS bill or login, type errors catch mistakes, Markdown is easy for writers; `marked` runs only
  at build time so it adds 0 KB to the browser. A CMS can be added later without changing pages.

### D-008 · Forms: Server Actions → same Google Apps Script → Google Sheets
- Why: keeps the free pipeline the team uses; Server Actions remove four duplicated API routes and CORS
  code (Next checks the origin automatically); the schema and the forms now share **one** definition, so
  fields can no longer silently disappear (bug #1–#2 in the audit).
- Spam: honeypot field + minimum fill time + Upstash rate limit when configured.
- A reference Apps Script that accepts any field is provided in [APPS-SCRIPT](APPS-SCRIPT.md).

### D-009 · YouTube stats fetched on the server, cached 24 h
- Why: hides the API key, cuts quota use from ~34 calls per *visit* to ~34 per *day*, and makes subscriber
  numbers part of the HTML (indexable). If the API fails we show names and niches only — **never random numbers**.

### D-010 · No invented data
- The 6 text testimonials (Sarah Chen etc.), blog view/like counters, the 4.9 / 80 rating and "award-winning"
  labels are **not carried over**. Contradictory stats are consolidated in `site.ts` and flagged for the owner.

### D-011 · Client brands as typographic wordmarks, not logo images
- Why: the existing PNG/JPGs have mixed sizes and white boxes; text wordmarks are crisp, consistent with
  the minimal design, weigh nothing and avoid logo-usage issues. Official SVG logos can be swapped in later
  (`brands.ts` supports an optional `logo` path).

### D-012 · Self-hosted, compressed review videos with tiny previews
- Old: 158 MB, including a 101 MB 4K HEVC file most browsers can't play.
- **Decision:** ffmpeg → 720p H.264 full versions (sound) + ~5 s 480p muted previews + small WebP posters.
- Why: previews autoplay instantly in the reviews wall without YouTube iframes (which cost ~1 MB of JS each);
  the full file only downloads when someone clicks.

### D-013 · Drop the 30-second consultation popup
- Why: interrupts reading, is penalised on mobile ("intrusive interstitials"), and duplicates CTAs that are
  already on every screen. The WhatsApp button and sticky header CTA do the same job politely.

### D-014 · Keep every URL; 301 only where a slug had a year in it
- Why: existing URLs carry the domain's history. Blog slugs ending in "-2025" are renamed to evergreen
  slugs with permanent redirects so the content can stay fresh without changing URLs every year.

### D-015 · Fonts: Archivo (variable width) + Instrument Serif italic
- Why: Archivo's width axis gives condensed labels, body text and expanded display type from one file and
  enables kinetic "width" animation. One serif italic adds an editorial accent. The old site loaded four
  families (Plus Jakarta, Playfair, Pacifico ×2).

### D-016 · Palette: ink + paper + logo cyan `#00AEEF`
- Why: taken directly from the logo; one accent keeps the design minimal; dark/light section rhythm creates
  contrast without decoration. Gold kept only for rating/verified details.

### D-017 · Generated OG images and icons
- Why: `next/og` renders a branded social card per page from its title — no image files to design or keep
  in sync, and every service/post gets a unique preview.

### D-018 · Add an Influencer Marketing service page
- Why: creator campaigns are the company's strongest proof (34 creators, Samsung/Epomaker, 17 brands) and a
  high-intent search ("influencer marketing agency in India") — but the old site had no page for it.

### D-019 · AI offerings become real pages and the "Products" section
- Why: the four AI offerings (Agents, Automation, Custom AI, AI Apps) already had names and fixed "from"
  prices — they are effectively products. Giving each a page creates four focused landing pages for fast-
  growing AI searches. Any future in-house product is added to the same data file.

### D-020 · One icon set (lucide) + a handful of custom brand SVGs
- Old: Phosphor + Lucide + react-icons. Lucide is tree-shaken per icon; social brand icons are 6 tiny inline SVGs.

### D-021 · No carousel library
- Old: Swiper + Embla + a marquee component. New: CSS scroll-snap rows and CSS marquees; `motion` for the one
  pinned horizontal gallery.

### D-022 · Forms ask less
- Contact: removed "priority" (caused validation failures and adds friction). Project form: 7 fields with
  chip selectors. Every field that is asked is delivered to the sheet.

### D-023 · Reveals that never hide content from crawlers or no-JS users
- Elements are only hidden for animation when JavaScript is running (`html.js .reveal`), so the HTML always
  contains visible text for search engines, readers and failed-script scenarios.

### D-024 · Allow AI crawlers and publish `llms.txt`
- Why: part of "organic reach" now happens inside AI assistants and AI Overviews. Owner can opt out per bot in `robots.ts`.

### D-025 · Classic caching model, not Cache Components
- Context: Next 16 offers opt-in "Cache Components" (`cacheComponents: true`, `'use cache'`). Verified in
  the docs bundled with Next 16.3.8 (`node_modules/next/dist/docs`).
- **Decision:** keep the default model: static pages + `export const revalidate = 86400` where YouTube data
  is shown, and `fetch(..., { next: { revalidate: 86400 } })`.
- Why: the site is almost entirely static; the classic model is simpler and fully supported.

### D-026 · Page transitions with React `<ViewTransition>` (no library)
- Context: Next 16.3's App Router ships React's `<ViewTransition>`; `<Link transitionTypes>` tags navigations.
- **Decision:** a short cross-fade/rise between pages, plus **shared-element morphs** (a service card's title
  "zooms" into the service page heading; a work card into its case study).
- Why: the browser animates natively — 0 KB of extra JavaScript; unsupported browsers simply navigate
  normally; disabled for reduced motion.

### D-027 · Reveal state stored in a `data-in` attribute, not a class (revised after QA)
- Why: React re-renders overwrite `className` and would hide an already revealed element again; an
  attribute React doesn't manage survives re-renders.
- **Revised:** the first version hid content from first paint (a `js` class set in `<head>`) with a CSS
  "safety net" that unhid everything after 2.5 s. Lighthouse showed this fired a page-wide restyle on
  slow phones (72 non-composited animations). Now `RevealObserver` first marks everything already on
  screen as revealed and **only then** adds the `js` class — so hidden states apply only below the fold,
  content never waits for JavaScript, and no head script or safety-net animation is needed.

### D-028 · Scroll-linked effects in CSS (`animation-timeline`) instead of JavaScript
- Context: Lighthouse attributed ~2.8 s of main-thread work (4× CPU) to motion's scroll tracking.
- **Decision:** hero zoom-through, closing-CTA zoom-in, manifesto word scrub and the self-drawing process
  line use CSS scroll-driven animations. `motion` remains only where CSS can't do it (sticky stacking,
  pinned horizontal gallery, filter layout animations).
- Why: zero JavaScript, runs off the main thread, same look. Unsupported browsers show static content.
- Result: motion chunk cost 2,788 ms → 223 ms; home TBT 520 ms → ~200 ms.

### D-029 · No `<Suspense>` wrappers around static sections
- Tried wrapping home sections in Suspense to split hydration. React streamed them as `<div hidden>`
  blocks that only appear after a script runs — breaking D-027 for no-JS visitors and crawlers. Reverted.

### D-030 · Performance rules and a realistic JS budget
- The plan's "≤ 150 KB total JS" was below the framework baseline itself (Next.js + React ≈ 130 KB gzip).
  New budget: framework + ≤ 90 KB app code (measured ≈ 78 KB).
- Rules adopted (design system §5): never loop layout-property animations (a looping `font-stretch` on the
  hero was the single biggest cost), only `transform`/`opacity` for continuous motion, rotating HTML layers
  instead of SVG for the hero orbit, radial-gradient `glow` instead of large `filter: blur()`, pulse dots
  via a pseudo-element instead of `box-shadow`.

### D-031 · Judge performance by field data; treat lab scores as a guide
- Local Lighthouse scores varied by ±15 points between identical runs, and the simulated LCP charges
  script time that real phones on mobile networks don't experience in that order (observed paint ≈ 0.6 s
  at 4× CPU). After launch, Search Console's Core Web Vitals (real users) is the source of truth.

### D-032 · Lighter home page DOM
- The home creator rows show 18 creators (9 partners, 9 network) instead of all 34 duplicated for the
  marquee; the full list lives on /creators. The mobile menu mounts on first interaction (its links are
  also in the footer). The Organization `OfferCatalog` moved to /services only. DOM 1,995 → ~1,650 nodes.

---

## Round 2 — owner feedback (13 Oct 2026): light theme, intro, portfolio, hero

### D-033 · Switch to a classy light theme (supersedes the "dark-first" part of D-016)
- Owner request: light colour theme, classy, built to attract clients.
- **Decision:** warm-white page (`#FAF9F6`), pure-white and sand (`#F3F1EB`) sections for rhythm, ink
  (`#0E0E12`) type, brand cyan `#00AEEF` for fills and graphics, deep cyan `#006A94` for accent text
  (contrast ≥ 4.5:1). Primary buttons are ink pills that flood cyan on hover. Dark ink is kept only for
  "media objects" (video posters, reels, case-study posters), the thin announcement bar and one card in
  the services stack — they read as framed screens on a light gallery wall.
- Why: light + generous white space + serif accents reads premium and trustworthy for B2B clients; the
  token system (D-003) makes it a variable change plus a sweep of section theme classes.

### D-034 · Intro loader: cards and social icons thrown in, then the page appears
- **Decision:** two phases only — (1) ~16 cards (Websites, Apps, AI, Video, Thumbnails…) and 6 social
  icons are thrown in from the right with a spin and land to fill the screen; (2) the filled screen sweeps
  away to the left and reveals the page. ≈ 1.9 s total.
- Pure CSS (no JS needed to play); shown **once per browser session** (tiny inline script + sessionStorage);
  click or any key skips it; never shown with `prefers-reduced-motion`; the page is rendered underneath, so
  content, SEO and LCP are unaffected. Hero entrance animations wait for the sweep.
- Why: memorable first impression that literally shows "everything we make", without a slow multi-step
  preloader (no percentage counters, no typing effects).

### D-035 · Portfolio engine for every kind of work
- Owner request: showcase sponsored videos, video editing, thumbnails, websites, apps, software and more.
- **Decision:** one typed data file (`src/content/portfolio.ts`) with a section per kind, each with its own
  presentation (vertical reels with a player lightbox, zoomable thumbnail wall, browser frames whose long
  screenshots scroll on hover, phone frames, dashboard frames, branding grid). **Drop-in publishing:** any
  image placed in `public/portfolio/<kind>/` appears automatically (title from the file name); entries in
  the data file add titles, clients, links and descriptions. Sections with no items are hidden.
- Real thumbnails for YouTube work are downloaded once and self-hosted as WebP (fast, no third-party calls).
- Rule (D-010) still applies: no invented samples — the owner adds thumbnails, websites, apps and software.

### D-036 · Hero redesign: say what we build, show it immediately
- **Decision:** headline "We build [websites · mobile apps · AI agents · videos · creator campaigns] that grow
  brands." with the middle word rotating (all words stay in the HTML for SEO/screen readers), a proof strip
  (creator avatars + brands) next to the CTAs, and a 3-D "work collage" of floating cards (sponsored reel,
  thumbnail, website, app, AI chat, growth chart, social icons) that follows the pointer.
- Why: a visitor understands the full offer in 3 seconds — the strongest lever for converting clients.

### D-037 · Portfolio images listed at build time, not read from disk per request
- The portfolio page re-renders daily on the server (live creator stats). On Vercel, files in `public/` are
  served by the CDN and are not inside the server function, so reading the folder at request time would
  make dropped-in work disappear after the first revalidation.
- **Decision:** `scripts/portfolio-manifest.mjs` lists `public/portfolio/**` into
  `src/content/generated/portfolio-files.json`; `pnpm dev` and `pnpm build` run it first. The page only
  reads that JSON. `pnpm thumbs` (YouTube covers) refreshes it too.

### D-038 · Keep the intro, measured: no cost to real loading speed
- Verified (puppeteer, 4× CPU): first paint and LCP are 0.4–0.9 s with or without the intro — the page is
  painted underneath it and the hero paragraph stays the LCP element. Lighthouse home score 79 (same range
  as before the redesign); only the lab Speed Index metric sees the 2-second cover. The intro shows once
  per session, is skippable, and is off for reduced motion and without JavaScript.
- Entrance animations under the intro are delayed by `--intro-delay`; `intro-seen` (which removes the
  delay) is added only after those animations finish, so nothing jumps (IntroSkip).

---

## Round 3 — owner feedback (14 Oct 2026): paper-fold intro, more motion graphics

### D-039 · Intro ends with a paper fold instead of a sweep (supersedes the exit in D-034)
- Owner request: after all the pieces come in, every block should fold like paper and fall, then the site loads.
- **Decision:** keep the throw-in; then each card folds in half (the bottom or right half swings over
  the other with depth and shading, its plain paper back showing) and drops off the screen with gravity
  and a little spin, in a ripple; the backdrop lifts as they fall, so the site appears behind them.
  ≈ 2.3 s in total, two moves, no extra phases.
- How: each piece is drawn twice (one copy per half, clipped) plus a back face; CSS 3-D transforms on the
  flap, transform/opacity only. Still CSS-only, once per session, skippable, off for reduced motion and
  without JavaScript. Page entrances wait 1.55 s (`--intro-delay`) so the hero builds as the cards fall.

### D-040 · A motion-graphics layer, each piece cheap and pausable
- Owner request: more motion graphics across the website.
- **Decision:** five additions, all transform/opacity (compositor) and paused while off screen:
  1. **Cursor follower** (mouse only): an ink ring that trails the pointer, grows and turns cyan over links,
     and becomes a "Play / View / Zoom / Watch" bubble over videos, case studies and images.
  2. **Grid beams:** light streaks travelling along the hero's background grid lines.
  3. **Drifting glow** behind the hero.
  4. **Ambient motifs:** an orbit with satellites, a wave of plus signs or an equalizer in the corners
     of the manifesto, process, reviews, stats, closing CTA and inner-page heroes.
  5. **Kinetic type band** on the home page: two ribbons listing everything we make cross like an X and
     run in opposite directions, speeding up with scroll. Decorative, hidden from assistive tech.
- Measured: home Lighthouse 76–79 (unchanged range), Accessibility / Best Practices / SEO 100, CLS 0.

---

## Round 4 — owner feedback (14 Oct 2026)

### D-041 · Intro: first visit only, ≈ 1.8 s
- Feedback: the loading animation took about 5 seconds and played on every refresh.
- **Decision:** shorten the whole sequence to ≈ 1.8 s (throw-in 0–0.86 s, folds 0.88–1.37 s, falls end by
  1.76 s) and show it only on a visitor's first visit — remembered in `localStorage` for 30 days, so refreshes,
  new tabs and other pages never replay it. If storage is blocked it is skipped (never shown every time).
  `?intro` in the URL replays it for previews. Supersedes "once per session" in D-034.

### D-042 · Cursor follower removed
- Owner request. `CursorFollower`, its styles and the `data-cursor` labels are gone (reverses part of D-040).

### D-043 · No pricing anywhere until the owner provides real prices
- Owner request: "don't mention pricing anywhere for now".
- **Decision:** every `priceFrom` is null (the field stays, so real prices can be switched back on per service);
  price labels, "Projects from…", the Pricing box, price FAQs (21 service + 2 general), price claims in SEO
  descriptions, "fixed price/quote" promises, `llms.txt` and OG-image prices removed; structured data has no
  offers. The cost-guide blog post is hidden with the new `draft: true` front-matter flag; three posts no
  longer quote our prices. Kept on purpose: general advice in blog posts (e.g. "ask for a written scope"),
  and the budget / expected-rate dropdowns in the project and career forms (the client's budget, mapped to
  the Google Sheet columns) — pending the owner's answer.

### D-044 · Home page: two sections removed
- Owner request: removed "Selected work — Proof, not promises." and "Creator network — 34 creators. One brief."
  from the home page (their components, and the pinned horizontal gallery they used, were deleted). Work is
  on /portfolio and the creator network on /creators.

### D-045 · creatormania.in as a reference for ideas, real data first
- Owner request: take ideas (not data or looks) from creatormania.in, keep the white theme, use only real data
  and ask for it before building. Ideas noted: floating pill navigation, hand-drawn doodle accents on key
  words, keyword highlight pills, sticker badges with real stats on media, client logo wall, creator photo
  gallery, tilted colourful service cards, fanned phone-frame reels, photo collage behind the footer card.
  These wait for the owner's real data (logos, photos, numbers, testimonials).

---

## Round 5 — owner feedback (14 Oct 2026): real hero, creatormania-style ideas

### D-046 · Ideas adapted from creatormania.in (white theme, real data only)
- **Floating pill navigation:** the main menu sits in a white pill in the centre of the header; the current
  section is an ink pill (`NavLink`, `aria-current="page"`).
- **Hand-drawn doodles** (`Doodle`): underline, loop, star, arrow and spark strokes that draw themselves on
  the last *accent* word of key headings (`doodle` prop on `SectionHeading`, `PageHero`, `SplitWords`), plus an
  underline under the hero's rotating word and a star after "that sell.".
- **Keyword highlight pills** in the manifesto (`#word` in `ScrubText`): cyan, ink and outlined pills.
- **Sticker badges** with real labels on hero pieces and review videos (client names, "Sponsored",
  subscriber counts from reviews.ts).
- **Tilted, tinted cards** for the AI products (cyan / sand / white tints; they straighten on hover).
- **Fanned review videos** on the home page (`ReviewsWall layout="fan"`): the creator videos fan out like a
  hand of cards, spread on hover, previews still play; phones keep the swipe row.
- Not done yet (need the owner's data): client logo wall, creator photo gallery, photo collage behind the footer.
- The hero zoom-out on scroll now runs on large screens only — on phones it faded the collage while it was
  being read.

### D-047 · Hero and portfolio show real work only
- The hero collage's mock-ups (sample site, sample thumbnail, chat, chart) are replaced by real work:
  Integral University (iul.ac.in) and TecARC (tecarc.in) in browser frames, Daksh Healthcare
  (dakshhealthcare.in) on a phone, the Samsung × Ausan Gaming sponsored Reel, the Epomaker × BlazeMG video
  thumbnail and TSG Daksh's review, each with a sticker label.
- The three websites (provided by the owner) are in the portfolio with screenshots captured from the live
  sites (desktop full page + phone, cookie banners declined), factual captions from each site, tags and a
  "Visit" link; the website frames now show the phone view overlapping the browser.
- The owner also builds ERP and billing software: added to the Software description; the section stays
  "samples on request" until screenshots arrive.

### D-048 · Hero without Integral University and BlazeMG
- Owner request: don't use the Integral University website or the BlazeMG video in the hero (they stay in the
  portfolio). The hero's main browser is now Daksh Healthcare (with its phone view in front), and the
  sponsored YouTube piece is the Epomaker × Dante Hindustani Short (Magcore 87 & G84) from the same campaign.

### D-049 · Intro: smoother, ≈ 4.1 s (supersedes the length in D-041)
- Owner request: make the loading animation smooth and run for at least 4 seconds.
- **Timeline:** throw-in 0–1.8 s (55 ms stagger, 0.8 s ease-out each) · a short hold · folds ripple from
  2.25 s (0.6 s ease-in-out each) · each folded sheet lifts slightly, then falls with gravity (0.76 s) ·
  the backdrop lifts at 2.95 s · the intro ends at 4.1 s; the hero builds from 3.0 s.
- **Smoothness:** every moving piece is promoted to its own GPU layer up front (`will-change`), the overlay is
  isolated with `contain`, and all motion is transform/opacity, so it runs on the compositor even while the
  page's JavaScript starts. Measured: on screen ≈ 4.1 s (desktop and phone); phone frame loop with a single
  35 ms gap; desktop main-thread pauses only during start-up, which compositor animations ride through.
- Still first visit only (30 days), `?intro` replays, click/key skips, off for reduced motion.

---

## Round 6 — owner feedback (15 Oct 2026): a creative showcase of software, apps and AI

### D-050 · Product lab: live prototypes that each solve a business problem
- Owner request: show sample websites, apps and software on the portfolio in a creative way, add a useful app
  that solves a business problem, and cover ERP, CRM, BMS, e-commerce, billing, AI tools and more, each with a
  case study of how the problem is solved.
- **Decision:** a *Product lab* of nine **in-house, clickable prototypes with sample data** — Stock & Purchase
  ERP, Lead Pipeline CRM, Smart Building BMS (read as *building* management), D2C Shopping App, GST Billing,
  WhatsApp AI Sales & Support Agent, AI Bill Reader, Clinic Appointments & Live Queue, QR Ordering & Kitchen
  Display — across software, web apps, mobile apps and AI tools.
- **Creative device — the Problem desk:** business problems written the way owners say them ("We run out of
  best-sellers…") are the navigation; picking one opens its prototype live beside it. Shown on /portfolio
  (new "Live prototypes" section + hero link) and on the new /portfolio/prototypes index.
- **Case study per prototype** (/portfolio/prototypes/[slug]): the problem and what it costs, the approach,
  before/after, how it's built (inputs → engine → outputs, modules, stack) and *what a business would measure*.
- **The useful app:** GST Billing is a working free tool — automatic CGST/SGST vs IGST from the place of supply,
  GSTIN check-digit validation (verified against real published GSTINs), Indian amount in words, HSN/SAC summary,
  sequential numbers per financial year, print / save PDF (only the invoice prints), draft kept on the device.
  GST slabs as in force since 22 Sep 2025 (0, 3, 5, 18, 40%).
- **Honesty (D-010 still applies):** every page says "in-house prototype · sample data"; no client names, no
  claimed results, no ratings; the "measure" section lists metrics, not numbers; the AI agent is labelled as
  scripted; sample brands are placeholders ("yourbrand.", "Your Business Name", example.com addresses).
  Rupee amounts inside demos are sample data, not our prices (D-043 unaffected).
- **Performance:** each demo is a separate `next/dynamic` chunk, so a page downloads only the demo it shows;
  live demos tick only while on screen and the tab is visible; space is reserved while a demo loads.

---

## Round 7 — owner feedback (29 Oct 2026): every product sample, interactive, with results and SEO

### D-051 · A /solutions catalogue and /industries hubs (supersedes D-014 for the product lab URLs)
- Owner request: show every kind of product we build (web, apps, business software, AI) — about a hundred samples —
  each on its own interactive page, uncluttered, and rank for what buyers search ("school management software",
  "AI voice agent").
- Options: keep everything under /portfolio/prototypes; or a top-level /solutions section that reads as products.
- **Decision (owner's choice): /solutions/[slug] for every live solution, /solutions as the hub, /industries/[slug]
  for 14 industry hubs.** The nine prototypes moved with the same slugs; /portfolio/prototypes(/:slug) redirect
  permanently. Content lives in `src/content/solutions/` (one file per category) and `src/content/industries.ts`.
- Why: search intent for these keywords is commercial — a product page ("built around you, try the demo") fits it
  better than a portfolio case study; industry hubs give each trade a page with its own problems, rules and FAQs.
- Navigation stays light: a Solutions mega-menu (4 categories + industries), a slim industry row on the home page,
  a "Solutions we build" row on service pages; the hub is one finder (search, category, industry) over compact rows.

### D-052 · Results: in-house benchmarks, step counts and facts — plus "your numbers"
- Owner request: Problem → Solution → Result **with a number** ("billing time cut from 5 min to 30 sec"), and make it
  clear everything is customised.
- D-010 still applies: these are demos, not client projects. **Decision (owner's choice):** every live solution has a
  `result` whose `basis` is shown on the page ("How we measured"): `timed` (in-house benchmark, docs/BENCHMARKS.md),
  `steps` (counted on the demo) or `fact` (how the system works). Until a task is timed, a step count or fact is used.
  A **savings calculator** takes the visitor's own volume and minutes; the "with the system" time is labelled as
  our estimate and editable. Real client numbers only ever come from `work.ts` case studies with permission.
- **Customisation:** a "Make it yours" build brief on every page (modules, integrations, platforms, languages,
  hosting, team size → a brief sent to /order-service or WhatsApp), the demo re-skins in the visitor's brand colour,
  and a "Built around you" strip lists the eight things every build is tailored on. No prices (D-043).
- Motion: a CSS scroll-timeline story (problem → solution → result) on large screens, the result struck through and
  rising in, a before/after flip that plays once in view, rows that fade in when filtered — all transform/opacity,
  static for reduced motion and older browsers (D-028, D-030).

### D-053 · Reusable demo engines for the new samples
- Hand-building ~90 more demos like the nine in D-050 is not realistic. **Decision:** keep the nine bespoke demos and
  build the rest on 14 configurable engines (site, app, pipeline, stock, pos, booking, dashboard, chat, voice, extract,
  generate, askdata, vision, forecast). A solution's `demo` is either a bespoke key or an engine with its own sample
  data ("skin", `src/content/solutions/skins.ts`), passed from the server so a page ships only its own data.

### D-054 · Waves, with the whole catalogue listed from day one
- **Decision (owner's choice):** all 98 entries are in the catalogue now; entries without a page yet are "on request"
  rows that open in place (`<details>`, no JavaScript, crawlable) with a summary and "Ask for a demo". They are not
  pages and not in the sitemap, so there are no thin pages. Pages go live in waves (21, 33, 35) as their demos and
  full content are written (plan: Phase 0 foundations → wave 1 → 2 → 3).
- The plan's dialog for on-request entries became an in-place `<details>` row: it works without JavaScript and keeps
  the text in the HTML.

### D-055 · Wave 1: ten engines, 21 new live pages
- **Engines as built** (`src/components/solutions/engines/`, one lazy chunk each): **workspace** (sidebar of views —
  tables with row and bulk actions, tiles, a scripted "run", a document; replaces the planned separate *stock* and
  *dashboard* engines, so pharmacy, warehouse, manufacturing, HR, school and hospital share one engine), **pipeline**,
  **booking**, **pos**, **chat** (website widget or document assistant), **voice**, **extract**, **askdata**, **site**
  and **app**. *generate*, *vision* and *forecast* follow in wave 2.
- **Live pages added:** retail POS, WMS, pharmacy, manufacturing ERP, real estate CRM, helpdesk, HRMS & payroll,
  school, hospital, salon (software); AI voice agent, website chatbot, document Q&A, resume screening, ask your data
  (AI); food delivery, home services, telemedicine (apps); corporate site, e-commerce store, real-estate portal (web).
  30 live solutions in all; 68 stay on request.
- **Where things live:** full entries for new pages in `src/content/solutions/live/<category>.ts`, their sample data in
  `src/content/solutions/demos/`; the category files keep the stubs and spread the live array in. The nine
  original pages stay inline in their category files.
- **Customisation inside the demos:** engines show the visitor's business name (typed in the demo bar or in
  "Make it yours") and the add-ons they pick; the brand colour re-skins every engine.
- **Layout fix:** `PhoneShell`'s `mx-auto` soaked up free space in two-column demos and pushed the second column to the
  edge; phone demos now drop it at the side-by-side breakpoint (`@2xl:mx-0`, as `RestaurantDemo` already did).
  Segmented controls that hide by container width are wrapped in a div, because `.ui-seg` sets its own display.

### D-056 · Wave 2: three more engines, 33 new live pages
- **Engines added:** **generate** (an AI draft — message or priced document — from a source and a few choices),
  **vision** (a camera checks each item and draws boxes; the sensitivity changes what is rejected) and **forecast**
  (history, a forecast band, festival effects that switch on and off, a price what-if, and the order it suggests:
  demand over the lead time + 15% safety − stock). The workspace engine gained a **chart** view (one or two periods,
  values labelled on the current period).
- **Small engine options instead of new engines:** booking counts nights for hotels (`unit: 'night'`, check-in /
  check-out wording); site listings take their own button, message and icon (doctors, rooms, notices); site heroes
  have school, hospital and hotel art; the app's final button can say "Place order". This keeps 13 engines, not more.
- **Live pages added:** e-invoice & e-way bill, payment reminders, Tally integration, DMS, fleet, construction ERP,
  AMC & service CRM, geo-fenced attendance, society, coaching, pathology lab, hotel PMS, gym, BI dashboard
  (software); HR assistant, Hindi chatbot, admissions bot, email triage, KYC extraction, WhatsApp reports, demand
  forecasting, defect detection, AI tutor, quotation generator (AI); grocery, taxi, school parent, field sales,
  e-learning (apps); landing page, school website, hospital website, hotel booking website (web). 63 live, 35 on
  request.
- **Results stay honest (D-052):** wave-2 results are step counts or facts about how each system works — none are
  timed yet. Regulatory statements in pages and posts (e-invoice thresholds and windows, e-way bill validity, society
  GST, TDS 194C) are written as general guidance and must be re-checked when the rules change.
- **FAQ questions are unique across pages:** four repeated questions from earlier waves were reworded.

### D-057 · Wave 3: the whole catalogue is live, and a UI pass on the demos
- **Live pages added (35):** garment ERP, jewellery, projects & timesheets, assets, visitors, CMMS, hostel & PG,
  garage, rentals, multi-tenant SaaS (software); shopping assistant, lead enrichment, meeting notes, social posts,
  churn, review sentiment, number plates (ANPR), people counting, fraud, interview coach, product photos, contract
  drafting (AI); delivery driver, fitness, expenses, loyalty, community (apps); SaaS site, personal brand,
  marketplace, salon booking, NGO donations, job portal, news portal, event tickets (web). **98 of 98 live.**
- **One new engine, `studio`** (product photo → catalogue shots in brand scenes and every size), because no existing
  engine could show pictures. Everything else reuses engines with small options: vision `scene: 'gate'` (a vehicle
  at a barrier, held for the guard), booking `unit: 'day'` (rentals), and wording options on extract (`labels`),
  chat (`captureLabel`, `docsNote`, `site.cta`) and generate (`sentLabel`). 14 engines in all.
- **The on-request machinery stays** (`stub.ts`, the `<details>` rows, conditional "the rest open here" wording) for
  future entries, but no entry uses it now; hub and industry intros adapt when every entry is live.
- **UI pass (owner’s request: the demos must look polished, not just work):** app demos show product tiles chosen
  from the item name (`engines/item-icons.ts`), a search bar, an optional `promo` banner and a live partner idle
  screen with `partner.stats`; site demos get a composed hero (dot pattern, rings, icon tile, the page’s highlights
  floating), product and listing pictures with the same treatment, avatars for people and numbered feature cards.
  The hub’s hero cloud shows 12 demos (8 on phones), not all 98; the portfolio rail shows 12 with a link to all.
- **Scroll story fix:** the problem → solution → result panels all showed at once while scrolling in, because
  Chromium applies no fill before a scroll-animation range starts. The animation now runs over the track’s whole
  time on screen (`cover`) with the keyframes re-mapped, so exactly one panel shows at any position.

### D-058 · SEO, AEO, GEO and efficiency pass
- **Titles fit search results:** keyword first, then the brand only while the title stays ≤ 60 characters
  (`seoTitle()`); long blog titles get a front-matter `seoTitle`. Descriptions ≤ 160. Every page has a social image.
- **Answer engines:** each solution's headline question and answer lead its FAQ and FAQPage schema; `knowsAbout`
  lists every solution keyword; `/llms-full.txt` lists the guides; a blog RSS feed is announced site-wide.
- **No background prefetch on long link lists** (catalogue rows, footer, mega-menu, announcement bar): scrolling the
  98-row hub or reaching the footer was downloading every target page. Primary navigation still prefetches.
- **Animation library only where used:** the `motion` provider moved from the root layout into the six components
  that animate with it, so most pages never download its features.
- **₹ from the system font:** a one-glyph `Rupee` face (U+20B9 → local fonts) stops every page with "₹" from
  downloading Archivo's 86 kB latin-ext file.
- **No idle CPU:** at rest every page was recalculating styles every frame (40–60% of a desktop main thread).
  Causes and fixes — the off-screen footer marquee was never composited (`content-visibility: auto` on
  marquees); label dots pinged forever (now four pings, only on screen); SVG illustrations loop on the main thread
  (now play five seconds each time they come into view, then rest on their full drawing — also meets WCAG 2.2.2;
  hover replays); Lenis ran requestAnimationFrame forever (now only after input or while scrolling, with its clock
  reset on wake so easing is kept). Anchor links now land where native scrolling does (no double offset).
- **Not done:** first-load blocking time on a throttled phone is still high (large pages and stylesheet); cutting
  it needs page-level work (fewer client components, smaller CSS), not tweaks. Lighthouse could not be installed
  in this environment.

### D-059 · Location pages: market hubs, not one page per city
- **Why not a page for every city and country:** pages that differ only by the place name are doorway pages under
  Google's spam policies and can pull the whole site down. Rankings in a city come from the Google Business Profile
  (service areas), reviews and local links — not from thin pages.
- **What we built instead** (`src/content/locations/`, owner's choice):
  - `/locations` hub, `/locations/india` with every state and union territory (36 rows: the trades each is known
    for and the solutions that fit) — one useful table instead of 36 thin pages.
  - 20 India guides at `/locations/india/[slug]`: Uttar Pradesh (with an ODOP district table) and 19 industrial
    cities, each built around 3–4 real local trades, local rules, languages and seasons, with unique FAQs.
  - 8 country pages at `/locations/[slug]` (US, Canada, UK, Europe, UAE, Saudi Arabia and the Gulf, Australia,
    Singapore): time-zone overlap, what businesses there ask for, and the data, tax, invoicing, accessibility and
    payment rules a build takes care of.
- **Honesty rules:** one studio in Lucknow; every other place is served remotely — pages say "no office here" when
  asked and never imply local staff, offices or clients. Promises match the site-wide ones (calls in your hours, NDA
  before discovery, you own the code once paid for). Legal and tax notes are summaries, labelled "not legal advice".
  No prices (D-043).
- **Schema:** each page is a `Service` with `areaServed` (city/region/state inside India, or the country), plus
  FAQPage and BreadcrumbList; the organisation's `areaServed` lists India and the eight markets.
- **Guard rails in code:** every solution and nearby slug is checked at build time; a city added by copying another
  city's text would also break the duplicate-FAQ check in the SEO crawl.
- **Not now:** Hindi versions of the pages (owner's choice).

### D-060 · Every form submission is also emailed (Resend)
- Why: the owner wants each lead in the inbox the moment it arrives, not only in a sheet.
- How: `src/lib/forms/email.ts` posts to Resend's REST API (no new package) from
  `noreply@form.arcadealliancenetwork.com` to `formreply@arcadealliancenetwork.com`. Reply-To is the visitor, so
  "Reply" answers them; the phone number carries a WhatsApp link. Subject names the form, the person and what they
  want; HTML and plain-text bodies list every filled field with labels, the page it came from and the time in IST.
- Sheet and email are sent in parallel; a submission succeeds if either one receives it (D-008 still applies).
- The key is a *sending-only* key kept in `.env.local` / Vercel environment variables — never in the code.
  Sender and inbox can be changed with `FORMS_EMAIL_FROM` / `FORMS_EMAIL_TO`.
- Visitor values are HTML-escaped and the subject is flattened to one line. The privacy policy lists Resend.

### D-061 · Google Analytics 4 with consent for European visitors
- ID `G-S9Y95VE0DJ` lives in `.env.production` (public, committed), so every production build has it without a
  Vercel setting. The existing `Analytics` component loads it, keeping the `generate_lead` and WhatsApp / email /
  phone click events.
- **Live domain only:** the tag loads only on arcadealliancenetwork.com (and www), never on localhost or preview URLs,
  so tests and previews do not pollute the reports.
- **Consent Mode v2:** advertising storage, ad user data and ad personalisation are denied everywhere (no ads on the
  site). Analytics storage is granted by default and denied in the EEA, UK and Switzerland (`region`) until the
  visitor accepts. Why: the site now markets to the UK and Europe (D-059) and talks about GDPR and PECR — it has to
  follow them itself.
- **Banner** (`ConsentBanner`): shown only when the browser's time zone is European and no choice is stored; Accept
  and Decline are the same size; the choice is stored in `localStorage` and applied before the first hit on the next
  visit; "Cookie settings" in the footer reopens it. Not modal, never steals focus, no motion when reduced motion is
  set. Visitors elsewhere never see it.
- Privacy policy §5 names the cookies and the choice.

### D-062 · A copy of every form submission in Discord
- Why: the team watches Discord; a lead seen there gets an answer sooner.
- How: `src/lib/forms/discord.ts` posts to the webhook in `DISCORD_WEBHOOK_URL` (`.env.local` / Vercel — the URL is
  a secret: anyone who has it can post to the channel). The message line names the form, the person and what they
  want; an embed (colour per form) lists the short answers as fields — the phone with a WhatsApp link — and the long
  answers below, with the time of the submission.
- Safety: `allowed_mentions` is empty, so `@everyone` or a role typed into a form never pings anyone, and visitor
  text is Markdown-escaped, so it cannot add links or formatting. Long answers are shortened to stay inside
  Discord's limits (6,000 characters per embed), so a long cover letter can never make the post fail.
- Labels and formatting are shared with the email (`src/lib/forms/format.ts`). Sheet, email and Discord are sent in
  parallel; a submission succeeds if any one of them receives it. The privacy policy lists Discord.

### D-063 · "What we do" statement: living chips
- Why: the owner found the big statement on its own boring.
- **Living chips:** the highlight pills carry tiny pictures — a browser whose page scrolls (websites), a phone being
  tapped (apps), sparkles (AI), a video player filling its progress bar (video) and the three biggest creators' real
  YouTube avatars (creator; monograms without the API key). `ScrubText` takes a `glyphs` map; loops run a few times
  while the paragraph is on screen (`data-loop`), keep going on hover, and stop with reduced motion.
- Tried and removed at the owner's request: a "So you never need three agencies again" block below the statement
  (struck-through list + Build/Create/Reach Venn). The statement keeps its original ending instead.
- `ScrubText` now puts a real space between its word spans (flex layout ignores it), so screen readers, copy-paste
  and search engines read "We build the product…" instead of "Webuildtheproduct…" — home and About.

### D-064 · Designed, animated samples on the web and app development pages
- Why: the owner wanted these two pages to show proper samples — good-looking, animated, well coloured and not
  AI-looking. The pages had a line illustration and a text list.
- What: `src/components/showcase/`. Four sample websites (Mitti & Co. ceramics store, nivaas property portal,
  Ashoka Precision manufacturer, Haveli Ananta hotel) and five sample apps (Dabba food delivery, Hisaab expenses,
  Kasrat gym, Sehat doctor consults, Bastaa school app). Each has its own type, palette and layout, drawn artwork
  (glazed ceramics, buildings, a Lucknow map, a lakeside haveli, an engineering drawing) and Indian detail (₹, UPI,
  RERA, real area names). No stock photos, no icon tiles, no gradient blobs.
- Where: web development — hero (the store on desktop and phone, its headline edited live in a CMS card), a stacked
  panel per sample site with the design brief, choices, type and palette, then the real client sites from the
  portfolio. App development — hero (three apps) and a row of all five phones. Every sample links to its live demo.
  `ServiceView` asks `serviceShowcase(slug)`; other services keep the standard template.
- How it moves: each sample tells one short story on a loop (scroll to the products and add to cart; a home
  highlighted in the list and on the map; a drawing drawn line by line; dates checked for availability; a rider
  riding the route; a payment landing; a set logged; a consult booked; homework ticked and a bus alert). CSS only,
  transform and opacity; loops run only while on screen (`data-loop`), pause on hover and with a "Pause animations"
  button per section (WCAG 2.2.2), and are removed for reduced motion. Each loop's first frame is a finished
  picture, which is what no-JS visitors and reduced-motion users see.
- Scaling: a sample is drawn in em of its frame (1/80 of a browser screen, 1/26 of a phone), so it scales as one
  picture from 1440 down to 390.
- Fonts: Fraunces, Bricolage Grotesque and JetBrains Mono via next/font, not preloaded, used only by the samples.
  Styles live in `showcase.css`, loaded only by the service pages.
- Honesty: every brand is labelled "sample brand"; no client names or results are implied (D-010). Real client
  work appears only in the "Client work" section, from `portfolio.ts`.

### D-065 · Catalogue cards show a preview of each demo
- Why: the owner did not want the solutions shown as a text list ("show a little preview here itself"), on every
  page that lists them.
- What: `CatalogueList` now renders cards. Each card starts with `SolutionPreview` — a small picture of that
  solution's live demo — then the group or kind, the name, the owner's problem and the result. The whole card links
  to the solution page. Used everywhere the catalogue appears: service and category pages ("Solutions we build"),
  the /solutions hub (the filter still works on `[data-entry]`), industry pages and "related" on solution pages.
- How: previews are drawn from each demo's own sample data, so 98 previews look like 98 products — real table rows
  and statuses, kanban stages and cards, booking calendars, POS receipts, chat exchanges, call transcripts, CV
  rankings, extracted fields, SQL and charts, website heroes, app screens with the partner app, camera detections,
  forecasts. One renderer per demo engine plus one each for the nine hand-built demos. Counted KPIs are counted from
  the same rows as the demo; chat previews pair a starter question with the answer it gets (no guardrail replies).
- Server-rendered HTML and SVG (`preview.css`), no images and no JavaScript; decorative (`aria-hidden`), since the
  card text says what it is. Sized in em of the card, cropped like a screenshot. Off-screen cards use
  `content-visibility: auto`. The hub page is about 166 KB gzipped with all 98 previews.

- Mobile apps (owner: "make the app samples cool and attractive") are drawn like app-store screenshots: the
  app's colour as a gradient, its result as a big headline ("0%", "3 taps", "Live on their phone") with store
  badges, one phone with a coloured header, search, promo card and product tiles (or a pick-one list), and a
  notification that just landed. Neighbouring cards mirror left/right by slug. White text sits on the darker ink
  side of the gradient, so it keeps its contrast.

### D-066 · Website designs by business: eight businesses, five directions each
- Why: the owner wanted more samples on the web development page — five designs for each kind of business, each
  unique, simple, clean, elegant and not AI-looking.
- What: "Every business, five ways" (`DesignGallery`, data in `designs.ts`), between the four featured sample
  sites and the client work. Eight businesses (restaurants, clinics, schools, salons, real estate, online stores,
  manufacturers, hotels), each designed as five different placeholder brands with their own copy and palette.
- The five directions are five layouts with their own type systems, not one template recoloured: Editorial
  (Fraunces, numbered list with leaders), Swiss (Archivo + JetBrains Mono, strict grid, one colour block), Warm
  (Bricolage Grotesque, pill nav, arch, wavy underline), Luxe (Instrument Serif + expanded Archivo, dark, gold
  line-art in a double arch) and Bold (condensed Archivo capitals, outlined accent word, sticker, marquee,
  offset-shadow cards). Neighbouring designs mirror left/right.
- Each business has one drawing (thali, tooth, books, bottles, houses, bag, gears, arched window) that every
  direction renders its own way: engraved fills, duotone on a colour block, pastel, gold line-art, or thick-outlined
  pop. Text on accent colours is black or white by the accent's luminance.
- Tabs are radio buttons styled as pills (CSS only): all 40 designs are in the HTML, the arrow keys switch
  business, nothing needs JavaScript. Hovering a design scrolls its page inside the frame (off with reduced
  motion). The web development page is about 155 KB gzipped with the gallery (was 111 KB).

---

## Round 8 — owner feedback (2 Nov 2026): the title sequence becomes the home hero

### D-067 · Home hero: the title sequence (replaces D-036)
- Why: the owner picked hero lab option 36 ("Title sequence") and asked for it on the home page with the same look
  and motion.
- What: a 15-second promo cut on one CSS clock. Seven scenes: "Got an idea?" → what we build (three marquee
  rows, "We build it.") → a real client site going live (Daksh Healthcare, browser + phone) → "Then we launch it."
  → five creator cards and the creator count → combined subscribers (live; the brand count without the YouTube
  key) → the end card. A skewed bar wipes every cut. The motion graphic is the whole hero: the owner asked to drop
  the lab version's lower third (headline, pitch, CTAs), so the stage fills the space under the header. The stage
  is decorative (`aria-hidden`); the page's h1 (the keyword sentence) is kept but visually hidden, and "Start a
  project" stays in the header.
- Moved out of the lab, not duplicated: `sections/Hero.tsx` + `sections/hero.css` are the only copy; the lab shows
  option 36 from there. Its rotate/marquee loops use the global `spin` and `marquee` keyframes instead of the
  lab's. The previous collage hero (D-036) is lab option 0 (`hero-lab/HeroPrevious.tsx`).
- First visit: the cut is held while the intro covers the page and starts as the intro clears or is skipped, so
  visitors see it from "Got an idea?". Browsers without `:has()` let it run underneath; without JavaScript it simply
  plays. Off screen it pauses (`data-loop`); with reduced motion it rests on the end card.
- Scroll: the picture pushes in (to 1.2×, inside its frame; first 1.12×, raised on the owner's request) from the
  first pixel of scroll until the hero has left the screen — a CSS scroll-driven animation on the root scroller,
  no JavaScript. Gentler than the old
  hero's zoom-through (1.35× and a fade), and on every screen size, since the hero is no longer taller than a phone
  screen. Off with reduced motion; static where scroll timelines are not supported.

### D-068 · Headline creator figures: 100M+ subscribers, 1,740+ creators in touch
- Why: the owner gave the network-wide figures to show: 100 million subscribers and 1,740+ creators in touch, still
  counting. The live YouTube total (49.1M) only covers the 34 creators listed on /creators.
- What: `site.stats.reach` (100M+, "Combined subscribers") and `site.stats.creatorsInTouch` (1,740+, "Creators in
  touch") replace the live total and the listed count wherever a headline stat is shown: the home hero (creators
  scene now reads "1,740+ creators · In touch · and still counting"), the stats band (home and About) and the
  /creators headline card, whose "Live from YouTube" note was replaced as it would no longer be true. Copy that
  describes the listed network ("a network of 34 creators", the /creators title, meta descriptions) still uses the
  computed count; each creator card still shows its own live numbers.
- Hero website scene now shows TecARC (tecarc.in, desktop + phone) instead of Daksh Healthcare.
- The hero's subscriber number is one solid colour (the hero pink) instead of gradient text, on the owner's call.

### D-069 · Intro: the logo is a rocket (replaces the paper-fold intro of D-039)
- Why: the owner's idea — the Arcade logo is shaped like a rocket, so the loading animation should launch it, and
  its thrust should throw the social icons and the rest out until they fill the page, then the site loads. Asked
  for the logo to fill about half the screen.
- What (≈ 4.1 s): the logo assembles on a launch pad with its own entrance (wings in, gems drop), the engine
  ignites (flame with a cyan core and orange outer flame, rumble, glow and smoke on the ground) and it lifts off at
  1 s with an accelerating climb and an exhaust trail. During the climb the exhaust throws the 12 service cards,
  the 6 social icons and sparks: each piece flies out of the flame — from where the flame is at that moment — on an
  arc to its landing spot, so the screen fills. The brand badge pops into the middle at 2.05 s; at 2.85 s everything
  falls away under gravity while the backdrop lifts and the site appears; the home hero then starts from the top.
- Size: about 46% of the screen height on landscape screens (`min(80vw, 54vh)` wide), about 90% of the width on
  phones (limited by the width there).
- Unchanged: CSS only, the page fully rendered underneath (no effect on SEO/LCP); first visit only (30 days, D-041);
  skipped on any click or key; off with reduced motion and without JavaScript; `--intro-delay`, the 2.95 s backdrop
  fade and the 4.1 s end are the same, so IntroSkip and the home hero's hold work as before.
- Cost: every intro animation runs on the compositor (Lighthouse lists none of them as non-composited). Measured
  back to back on the same machine, first visits (intro) cost no more main-thread time than return visits.

### D-070 · Mobile and all-devices pass
- How: every page in the sitemap (204) loaded at 320, 390, 768, 1024 and 1280 px, checking content cut off at the
  screen edge (the body clips x, so overflow hides content rather than scrolling), document overflow, the share of
  text under 12 px, tap targets under 24 px and console errors / failed requests; Lighthouse (mobile) on 7 pages.
- Found and fixed:
  - Layout shift on every page (CLS 0.03–0.05): the announcement bar's marquee used `content-visibility: auto`, so it
    first laid out at its 3rem placeholder and then shrank, moving the whole page up 28 px. The marquees in the first
    screen (announcement bar, home brand strip) opt out (`.marquee-eager`); off-screen ones keep the saving. CLS is 0.
  - Solution pages (30): long "Stack" chips (`white-space: nowrap`) ran off the screen at 768–1024 px; they wrap now.
  - Reduced-motion visitors got a React hydration error (#418) on pages with `StickyStack` (home, web development):
    it read the preference during hydration; it now hydrates as "no preference" and updates (`useSyncExternalStore`).
  - Tap targets: breadcrumb links, footer links (headings, lists, email/phone, legal row, cookie settings), the
    "How we measured" toggle and a demo link get 28–30 px hit areas; padding is cancelled by negative margins, so the
    layout does not move.
  - Text: the "Popular" badge and the reel captions were 10–11 px; now 12 px.
  - Home review fan (D-046) at 1024–1150 px: seven tilted cards on fixed 7.2rem steps ran ~36 px past each screen
    edge once the fan opened. The steps now scale with the width up to 1280 px (`min(7.2rem, 9vw)`, hover
    `min(8.6rem, 10.5vw)`); at 1280 px and up it looks as before; at 1024 px it keeps 31 px clear of each edge.
- After (390/768/1024 px, all 204 pages): content cut off at the screen edge 35 → 0, tap targets under 24 px
  4,920 → 203 (left: buttons inside the interactive demos), no page wider than the screen, no console errors, no
  failed requests; accessibility, best practices and SEO unchanged (100 on most pages; 97 on two).
- Not changed: the web development and solutions catalogue pages are heavy by design (40 designs and 98 previews in
  the HTML, D-065/D-066; ~1.1 MB raw HTML) — the next step there would be rendering below-the-fold parts on demand.
  The mockups' tiny text is decorative (each frame is one labelled image) and does not affect the SEO score.

### D-071 · Announcement bar: several messages, each with its own link
- Why: the owner wanted more in the bar than the one AI message: "Follow us on Instagram" and "Follow us on
  WhatsApp Channel".
- What: `site.announcement.items` is a list (icon, text, CTA, link). The bar scrolls through them in a loop; each
  message is its own link (external ones open in a new tab) instead of the whole bar being one link. Messages now:
  the AI services line, Instagram (@arcadealliancenetwork) and "Join our WhatsApp Channel for updates" (the owner's
  wording, linked to the Arcade Alliance Network channel). A message with an empty link is not shown.
- How: `Marquee` accepts a function of the copy, so the loop's duplicate stays clickable (aria-hidden, its links out
  of the tab order) instead of inert. The number of repeats keeps each copy ~2,700 px wide (no gap on 2560 px
  screens) and the speed is the same as before (~60 px/s). The bar's height is unchanged (no layout shift).

### D-072 · Intro: every load of the home page (amends D-041)
- Why: the owner wants the rocket intro (D-069) every time someone loads or refreshes the home page.
- What: the inline script in the layout always plays the intro on `/` (even with storage blocked). Other pages keep
  D-041: first visit only, again after 30 days; a home page visit counts as that visit. `?intro` still replays it on
  any page. Still skipped on any click or key, off with reduced motion and without JavaScript.
- Trade-off: returning visitors who open the home page wait ~4 s each time unless they click or press a key.

### D-073 · Stats band: numbers fit their columns
- Problem: with the owner's figures (D-068) "1,740+" and "100M+" (~3.4em wide) ran 66–140 px into the next column
  at every 4-column width (1024 px and up): the display size grows with the screen, the columns stop at 1440 px.
  The plus motif also sat on top of "100M+".
- Fix: `.stat-num` caps the size so the widest figure fits its cell (the `<dl>` is a size container): 80 px on large
  screens (was up to 128), 69 px at 1280, 51 px at 1024, 40 px on phones; all four stay the same size. The motif shows
  only from 1720 px, where it sits in the margin. On phones the numbers line up from the top, so a wrapped label
  ("Combined subscribers") no longer pushes its number out of line.

### D-074 · Trust details from the owner: founder, Google profile, confirmed figures, one email
- Owner's facts (3 Nov 2026): 780+ projects delivered and 100+ clients worked with (replacing the conservative
  500+ / 80+ flagged VERIFY); one business email, contact@arcadealliancenetwork.com (replacing support@ and sales@,
  incl. Privacy and Terms); the founder, Divy Agrawal (LinkedIn linkedin.com/in/agrawaldivy); the Google Business
  Profile (share link https://share.google/Uqsh5oYgc0V4EnUMN).
- Where: `site.ts` (`email`, `stats`, `googleBusiness`, `founder`). About: "founded in 2020 by Divy Agrawal", a
  founder card (initials until `founder.photo` is set; LinkedIn could not be fetched automatically) and "Find us on
  Google"; footer and the contact page's Studio card link to the Google profile; Organization schema gets `founder`
  (Person, sameAs LinkedIn) and the Google link in `sameAs`.

### D-075 · Founder photo from the owner's Instagram
- The owner offered their Instagram post (instagram.com/aggrawaldivy/p/DLNWyFXTI37) for the About page or anywhere.
  Its first image (1080×1440; Instagram serves only the first image without a login) was cropped into
  `public/team/divy-agrawal.jpg` (256×256 avatar for the founder card) and `public/team/divy-agrawal-portrait.jpg`
  (640×800, waist-up, clear of the tilted photo's white corners).
- About: the portrait sits under "Our story" (left column on desktop, 18rem wide on phones, captioned); the founder
  card shows the avatar (alt empty: the name is beside it). The Organization schema's founder gets `image`.

### D-076 · Creator event photo on the Creators page
- The owner's photo from a YouTube Creator Collective event (627×401) → `public/team/creator-collective.jpg` (44 KB).
- Placed beside "Grow with us" in the Creators page's "For creators" section (right of the heading on desktop, at most
  26rem wide because of the source size; full width on phones), captioned "At YouTube Creator Collective". No name
  in the caption or alt text: the owner did not say who is in the photo.

### D-077 · Founder image: the YouTube Creator Collective photo (replaces D-075's photo)
- The owner asked for the Creator Collective photo (D-076) as the founder image on About. `site.founder.portrait`
  now holds it (src, size, caption "at YouTube Creator Collective"); About shows it whole (landscape, so the YouTube
  sign stays in view) under "Our story", captioned with the founder's name; the founder card's avatar is a face crop
  of the same photo (`public/team/divy-agrawal.jpg`, 160×160). The Creators page photo now names the founder too, and
  the Organization schema's founder `image` points to it. D-075's event photo is no longer used and was removed.

### D-078 · robots.txt: no `Host:` line
- Bing Webmaster Tools' robots.txt tester flagged `Host: https://arcadealliancenetwork.com` as an error: `Host` is a
  Yandex-only directive (and takes a bare host name), ignored by Google and Bing. `robots.ts` no longer sets `host`;
  the preferred domain is given by canonical tags and the sitemap. Bing verification: `public/BingSiteAuth.xml`.

### D-079 · Keyword research from real searches, and on-page optimisation
- Why: the owner asked for 10,000+ buyer search terms and for the site to be optimised for them.
- Research: `scripts/keyword-research.mjs` expands the site's own topics (21 services, 89 solution and 14 industry
  keywords, the location guides and 30+ Indian cities) through Google and Bing autocomplete (India, English), drops
  job/course/free-tool/student phrases and off-market places, tags intent and city, and maps every phrase to the page
  that should rank. Result: 11,384 phrases (9,592 buyer) in `docs/seo/keywords.csv`, top phrases per page in
  `docs/seo/keyword-map.md`. Autocomplete gives real, popular phrases but no volumes — check those in Keyword Planner
  and Search Console.
- Findings: in India "website development company" beats "web development company"; "content creation companies",
  "business process automation", "Instagram growth" and "YouTube channel management" beat the old page phrases;
  "near me" and "cost/price" searches are among the largest for almost every service; Lucknow searches are led by
  website development, digital marketing, software/IT and app development companies.
- Changes: all 21 service/category pages get a title led by their top buyer phrase, a 140–160 character description
  (most were under 140; Lucknow named where natural), keyword lists from the data, and an H1 with the keyword where
  it was missing (web, app, automation, organic growth, ads, branding). Eight services with large cost searches get
  a "How much does … cost?" FAQ — what drives the price, the timeline from the page, and that a written proposal with
  scope and price follows a call (no prices invented, D-043). Six solution titles take the word buyers use
  ("management", "automation", "for business"). The Lucknow page leads with "website" (its top local search).
- Not done in code: "near me" rankings come from the Google Business Profile (categories, service areas, reviews)
  and a full street address in the profile and schema — owner actions (docs/04-SEO.md §7, §11).

### D-080 · Answer-engine (AI search) readiness
- Checked live: GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended and bingbot all get 200 (robots.txt
  allows every crawler, D-024; Vercel does not challenge them); /llms.txt and /llms-full.txt are served; every page
  carries Organization (ProfessionalService, founder), FAQPage, BreadcrumbList and Service/WebApplication schema.
- Gaps fixed: /llms.txt now states the founder (with LinkedIn), the confirmed headline figures (780+ projects, 100+
  clients, 1,740+ creators in touch, 100M+ subscribers), the creator-network wording that matches the site, and the
  Google Business and social profiles. Service pages get a WebPage node with `dateModified` (+ `mainEntity` → the
  Service) — solutions and posts already had dates; services' `updated` moves to 2026-11-03 (content changed, D-079).
- Off-site matters most for AI answers ("best X company in Lucknow" answers cite directories, listicles, reviews and
  forums): Google Business reviews, Clutch/GoodFirms, directory listings and Bing indexing (ChatGPT search and Copilot
  use Bing; IndexNow, D-079 follow-up).

### D-081 · Free tools platform (/tools)
- Why: tools keep their clicks when AI Overviews answer informational searches, rank on young domains, and lead to
  paid work (docs/seo/free-tools-report.html, free-tools-roadmap.html). No AI API keys: every tool works without one.
- Structure: one page per tool at `/tools/{slug}`; five group hubs share the same route (`/tools/gst-tax-payroll`,
  `/invoices-documents`, `/business-operations`, `/website-marketing`, `/creators`); `/tools` lists everything. Flat
  tool URLs let a tool move groups without a redirect. Only built tools are listed — no "coming soon" pages.
- Content: `src/content/tools/` (one record per page: title ≤ 60, description ≤ 160 — the build fails otherwise —
  answer box, steps, formula, FAQs, related tools, CTA to the matching service or solution, sources, updated date).
- Engines: `src/components/tools/impl/*`, loaded one chunk per page by `ToolLoader` (next/dynamic in a client
  component, as the bundled lazy-loading guide requires). Calculators are server-rendered in a sample state; tools
  that restore saved work from this device (document maker, teleprompter) render client-only with reserved height.
- Document maker: one engine powers 10 pages — GST tax invoice, quotation, proforma, delivery challan, purchase
  order, credit/debit note and cash memo (India, `gst.ts` rules) and invoice, estimate/quote and receipt (US and 8
  other currencies, tax label by currency). Business profile + logo saved per market in localStorage; print/PDF via
  `#print-root`.
- Libraries added: `qrcode` (QR codes) and `jsbarcode` (barcodes), both MIT, loaded only on their tools.
- Schema: `WebApplication` with a free offer per tool (`toolJsonLd`), FAQPage, BreadcrumbList; CollectionPage +
  ItemList on hubs. Sitemap lists the hub, groups and tools; "Free tools" joins the header and footer.
- Facts used and their sources are on each page (GST 2.0 slabs from 22 Sep 2025; MSME limits from 1 Apr 2025; EPF
  8.25% for 2025-26; gratuity under the Payment of Gratuity Act and the Code on Social Security in force 21 Nov 2025).

### D-082 · Free tools, batch 2 (26 pages, 19 engines)
- Scope: everything on the roadmap that needs no API key and no figures we have not verified. Built: rent receipt,
  salary slip, offer / experience / relieving letters, payment reminder (letter + email + WhatsApp), letterhead, fee
  receipt, certificate (bulk), ID card (photo, QR, back side), report card, timetable; menu card and price list
  (QR code), food cost, reorder point & EOQ, fuel cost (petrol/diesel, CNG, EV); favicon set (ICO/PNG/manifest ZIP),
  schema markup (9 types), robots.txt (per-crawler AI controls) and llms.txt; YouTube monetization checker (current
  YPP tiers + the doubled thresholds for new applicants from 1 Feb 2027), YouTube banner safe area, Reels/Shorts/
  TikTok safe zones (transparent overlay PNG), Instagram grid planner & splitter (3:4 grid), creator media kit.
- Shared document layer `src/components/tools/doc.tsx`: one organisation profile on this device (`aan-tools-org`)
  reused by every document, three letterhead designs, `DocShell` (toolbar + editor + live preview), `Paper`.
  Documents size text in em from `.doc-scale`, so print sets one size (10pt; 9.5pt for two-copy receipts).
  Certificates and ID cards size text in container units (`cqi`) inside mm-sized wrappers, so the preview and the
  printed page match; `printNode(node, mode, page)` adds a one-off `@page` rule (A4 landscape for certificates and
  timetables). ID card backs print mirrored per row for long-edge duplex.
- No new dependencies: ZIP (stored) and ICO writers are ~100 lines in `src/components/tools/zip.ts`; photos are
  shrunk to small JPEGs before they are saved, so several fit in localStorage.
- Facts and their sources: landlord PAN for HRA when rent exceeds ₹1 lakh a year; ₹1 revenue stamp on cash receipts
  above ₹5,000; Code on Wages 2019 — wages within two working days of resignation; MSMED Act ss. 15–16 (45 days,
  3× bank rate); Companies Act s. 12 (letterhead particulars); PF 12% with the ₹15,000 ceiling, ESI 0.75% up to
  ₹21,000; YPP thresholds (YouTube, Aug 2026 announcement); YouTube banner 2560 × 1440 / safe 1546 × 423; Instagram
  3:4 grid. Organic Reels/Shorts/TikTok margins are measured approximations and labelled as such; Meta's ad margins
  (14 / 35 / 6%) are Meta's own.
- `/llms.txt` now lists every free tool by group.

### D-083 · Free tools, batch 3: tax and compliance (10 pages)
- Built: income tax 2026-27 (new vs old regime), HRA exemption, CTC to in-hand, TDS rate finder (Income-tax Act,
  2025), GST late fee & interest, GST due-date calendar (.ics export), e-invoice applicability (India); paycheck,
  self-employment (1099) tax and sales tax by state (US). All sit in the "GST, Tax & Payroll" group.
- Shared engines, unit-tested against hand-worked cases: `src/components/tools/tax/india.ts` (slabs, rebate and
  marginal relief, surcharge with marginal relief, cess, HRA rule), `tax/gst-dates.ts` (due dates by scheme and
  state), `tax/us.ts` (2026 brackets, standard deductions, FICA, QBI threshold) and `tax/us-states.ts` (sales tax).
- Figures and sources (checked 18 Nov 2026): Budget 2026 kept the 2026-27 slabs (new regime 4/8/12/16/20/24 lakh;
  ₹60,000 rebate to ₹12 lakh; ₹75,000 standard deduction); Income-tax Rules, 2026 (notified 20 Mar 2026) make
  Bengaluru, Hyderabad, Pune and Ahmedabad 50% HRA cities alongside the four metros; TDS from 1 Apr 2026 under
  ss. 392/393 — rates compiled from three published 2026-27 charts where they agree (disputed rows left out of the
  new-reference detail); GST late fees per Notifications 19/2021, 20/2021, 07/2023; e-invoice ₹5 crore (Notification
  10/2023) and the 30-day IRP limit at ₹10 crore from 1 Apr 2025; US 2026 brackets and standard deductions (IRS
  IR-2025-103 / Rev. Proc. 2025-32 via Tax Foundation), Social Security wage base $184,500 (SSA, Oct 2025), QBI
  threshold $201,775 / $403,500, sales tax rates as of 1 Jan 2026 (Tax Foundation).
- Not built yet: HSN/SAC finder (needs the official HSN master and GST 2.0 rate schedule as data), PageSpeed and
  YouTube API tools (need keys), and tools that need the owner's own rates.

### D-084 · HSN & SAC code finder and chapter pages
- Data: the GST portal's HSN/SAC master (tutorial.gst.gov.in/downloads/HSN_SAC.xlsx, downloaded 18 Nov 2026) —
  21,928 HSN codes and 681 SAC codes — cleaned by scripts kept outside the repo (leading zeros restored on 5- and
  7-digit codes, Excel line-break artefacts and "~" hierarchy paths removed, all-capitals text in sentence case).
  Stored in `src/content/tools/data/hsn-sac.json` (1.5 MB) plus a small chapter index `hsn-chapters.ts`.
- The JSON is read from disk at build time (`src/content/tools/hsn.ts`), never imported, so it stays out of client
  bundles and the type checker. `/data/hsn-sac.json` is a static route (≈250 KB gzipped, `noindex`) that the
  finder downloads when it opens; search runs in the browser with everyday synonyms (mobile → cellular, laptop →
  portable data processing machines, LED bulb → LED lamps…), digits search and parent-path context.
- SEO pages: `/tools/hsn-code-finder/chapter-NN` for the 97 live chapters (77 is reserved) and
  `/tools/hsn-code-finder/sac-codes`, via `app/tools/[slug]/[sub]` (static params only for this tool). Code lists
  are rendered as one escaped HTML string per heading: as React elements every row was sent twice with its element
  structure, which made chapter 84 1.44 MB; now 829 KB (114 KB gzipped).
- No GST rates are shown per code: the list has none, and rates since GST 2.0 depend on exact descriptions. The
  finder links to CBIC's rate list and the GST calculator instead.

### D-085 · Free tools backed by Google APIs (4 pages)
- YouTube tag extractor, channel ID finder and comment picker use the existing `YOUTUBE_API_KEY` through
  `/api/tools/youtube` (`src/lib/youtube-tools.ts`, server-only like D-009). Inputs are parsed and validated first
  (`src/lib/youtube-url.ts`), cross-site browser calls are refused, fetches are cached (1 h; comments 5 min) and the
  route sets CDN `s-maxage`. Quota: 1 unit per video or channel lookup, up to 30 units for 3,000 comments — the
  tag and channel pages auto-load one cached sample; the comment picker never auto-loads. Winners are drawn with
  `crypto.getRandomValues` in the browser.
- Website speed & SEO checker runs Google PageSpeed Insights through `/api/tools/pagespeed` (maxDuration 60 s,
  report trimmed from ~1–2 MB to what the page shows, CDN-cached 30 min per URL). The YouTube key is not enabled
  for PageSpeed (403) and the keyless quota was exhausted when tested (429), so the tool needs `PAGESPEED_API_KEY`
  (documented in .env.example) to work reliably; without it, it shows a clear "limit used up" message.

### D-086 · Free tools: palette, MSME interest, construction cost, YouTube earnings (4 pages)
- Colour palette generator: 50–950 scale built in OKLCH (gamut-clamped to sRGB), OKLCH harmonies, random palette
  with locks; HEX/RGB/HSL/OKLCH, WCAG contrast on white and black; CSS, Tailwind v4 `@theme`, SCSS, JSON export.
- MSME delayed-payment interest: MSMED Act ss. 15–16 (45-day cap, 15 days without a written agreement), compound
  interest with monthly rests at 3 × the RBI bank rate — 5.75% since the RBI's 7 Oct 2026 policy, so 17.25%;
  editable for future changes. Client-only (starts from today's date).
- House construction cost (India): area × rate per sq ft by quality (editable 2026 defaults) plus thumb-rule
  material quantities (per sq ft: cement 0.4 bag, steel 4 kg, sand 0.816 cft, aggregate 0.608 cft, bricks 8) at the
  visitor's rates. Labelled as planning estimates, not a structural design.
- YouTube earnings: views × RPM, from the creator's own RPM or an audience mix with editable, commonly reported RPM
  ranges (creator- and industry-reported, wide variance, stated as such); official shares: 55% long-form, 45% Shorts.
- Not built, by design: the website/app cost estimator — service prices are deliberately hidden (D-043), so it
  waits for the owner's prices. Influencer-rate and privacy-policy tools also wait for owner data and legal review.

### D-087 · Free tools for the US, UK, Canada, UAE and Australia (10 pages) and international SEO
- Goal: rank the tools in high-spending markets, not only India. Ten country pages target each market's biggest
  search for its job: VAT calculator (UK default, 17 countries), UAE VAT, Australian GST (also NZ and Singapore),
  Canadian sales tax (GST/HST/PST/QST by province), UAE end-of-service gratuity (Federal Decree-Law 33/2021),
  UK take-home pay 2026/27 (England, Wales and NI — Scotland's bands differ and are not modelled), and local
  invoice pages for the UK, UAE ("TAX INVOICE", TRN), Canada and Australia ("TAX INVOICE", ABN). Records live in
  `src/content/tools/list-intl.ts`; engines in `VatCalculator`, `CanadaSalesTax`, `UaeGratuity`, `UkSalary`.
- The invoice pages reuse the document maker with a `locale` (currency, tax rate, sample business and title; each
  keeps its own saved draft). Canadian invoices pick the customer's province and add PST, RST or QST as a second
  tax line on the pre-tax amount. "TAX INVOICE" changes to "INVOICE" at a 0% rate, for unregistered sellers.
- Figures checked against official or primary sources on 19 Nov 2026 and cited on each page, including three
  recent changes: Germany's 7% restaurant-food rate (1 Jan 2026), Ireland's 9% food-and-catering rate (1 Jul 2026)
  and UAE e-invoicing (mandatory from 1 Jan 2027 for revenue of AED 50 million or more, 1 Jul 2027 for the rest).
- `ToolMarket` gains UK, CA, AE and AU. The WebApplication schema now takes its currency and `areaServed` from the
  market (worldwide tools have no `areaServed`) and lists the steps as `featureList`. The worldwide invoice,
  estimate, receipt and hourly-pay tools move from US to Global so they don't claim to serve only the US.
- Global tools are localised: they render in USD with US units for crawlers and first paint, then switch to the
  visitor's currency, units or sample (timezone-based `guessLocale()` in kit.tsx, one animation frame after load —
  discount, margin, hourly pay, food cost, reorder, fuel cost, YouTube earnings). Their worked examples now lead
  with dollars and miles.
- Internal linking: a "Tools by country" section on /tools; a "More free tools for …" row on country tool pages;
  free tools listed on each /locations country page; a full-width "Free tools" row in the sitewide footer (the
  two tool links moved out of Company). The tax group is renamed "Tax & Payroll" since it is no longer India-only.

### D-088 · Security review and fixes; tools directory and per-country search research
- Next.js 16.3.8 had five published advisories (two critical RCEs — image optimisation with SVG, `use cache` typed
  arrays; a high-severity Server Actions DoS, which this site's forms are exposed to; two moderate cache leaks). All
  are fixed in 16.4.5+, so the project moves to `next` and `eslint-config-next` 16.4.6. `pnpm audit --prod` is now
  clean. One moderate advisory remains in dev-only lint tooling (minimatch under typescript-eslint); it never ships
  to the site, and forcing minimatch 11 under a package that asks for 10 could break linting — revisit when
  typescript-eslint updates.
- The free tools' API routes now limit each visitor (`src/lib/tool-rate-limit.ts`): 60 YouTube lookups, 8 comment
  draws and 10 PageSpeed tests per 10 minutes, with `429` + `Retry-After`. Upstash Redis when configured (shared by
  all instances), otherwise an in-memory window per instance. CDN-cached responses never count. Without this, a
  script could empty the YouTube quota (which also feeds the creator stats) or keep 60-second PageSpeed functions busy.
- Optional `YOUTUBE_TOOLS_API_KEY` gives the tools their own quota; falls back to `YOUTUBE_API_KEY`.
- Headers: added a CSP with only non-breaking rules (`frame-ancestors 'self'; object-src 'none'; base-uri 'self';
  form-action 'self'` — scripts and styles are untouched because the pages use inline JSON-LD and Next's inline
  bootstrap), HSTS (2 years, no `includeSubDomains`/`preload` so no subdomain is locked to HTTPS by surprise),
  `Cross-Origin-Opener-Policy: same-origin`, and `payment=()`/`usb=()` in Permissions-Policy.
- Bugs fixed: a malformed `/solutions#…` link threw inside an effect and could crash the page; `/thank-you?type=…`
  fired a GA `generate_lead` for any value and on every refresh (fake conversions), and `type=constructor` matched an
  object property. Docs: the form rate limit is 5 per 10 minutes (the .env example said per minute);
  `INDEXNOW_KEY`, `PAGESPEED_API_KEY` and `YOUTUBE_TOOLS_API_KEY` added to the deployment guide.
- Reviewed and found sound: form validation (Zod), honeypot and timing check, escaped email HTML, Discord mentions
  off and Markdown escaped, server-only secrets, no secret in `NEXT_PUBLIC_*`, JSON-LD `<` escaping, QR SVGs without
  visitor text, tool links limited to fixed https destinations, guarded localStorage parsing.
- Still open, needs the owner: Upstash variables in production (forms have no rate limit without them) and
  `PAGESPEED_API_KEY` (the keyless quota is exhausted, so the speed checker fails).
- `docs/seo/tools-directory.html`: every tool with a direct link (local or live), its details and search demand,
  plus the most-searched tools per country and the biggest buildable gaps. Generated from the tool records; demand
  is Ahrefs-measured where available, otherwise Google Trends scaled to a measured keyword in the same country and
  cross-checked against a second one (US, UK, Canada and UAE checks within 15–25%; Australia within 1.5×).
