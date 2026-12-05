# 06 — Deployment & launch

## 1. Run locally

```bash
pnpm install
cp .env.example .env.local      # fill in what you have — everything is optional
pnpm dev                        # http://localhost:3000
pnpm build && pnpm start        # production build, exactly what Vercel runs
pnpm lint && pnpm typecheck     # quality checks
pnpm media <folder>             # re-encode review videos (needs ffmpeg)
pnpm thumbs                     # self-host YouTube covers for the portfolio (needs ffmpeg)
pnpm portfolio                  # refresh the portfolio image list (dev/build run it automatically)
```

Requirements: Node.js ≥ 20.9, pnpm 9. On Windows, stop `pnpm start` before running `pnpm build`
(the running server locks the `.next` folder).

## 2. Environment variables

| Variable | Needed for | Where to get it |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, OG images | `https://arcadealliancenetwork.com` |
| `YOUTUBE_API_KEY` | Live creator avatars + subscriber counts | Google Cloud Console → enable **YouTube Data API v3** → Credentials → API key → restrict it to that API (new key already in `.env.local`; add it to Vercel too) |
| `GOOGLE_SCRIPT_CONTACT_URL` / `_SERVICE_URL` / `_CREATOR_URL` / `_CAREER_URL` | Form submissions → Google Sheets | Your existing values, or see [APPS-SCRIPT](APPS-SCRIPT.md) |
| `RESEND_API_KEY` | Form submissions → email to `formreply@arcadealliancenetwork.com` (D-060) | resend.com → API Keys → **Sending access**, limited to `form.arcadealliancenetwork.com` (already in `.env.local`) |
| `DISCORD_WEBHOOK_URL` | A copy of every form submission in the team's Discord channel (D-062) | Discord → channel → Edit → Integrations → Webhooks → Copy URL (already in `.env.local`) — keep it secret |
| `FORMS_EMAIL_FROM` / `FORMS_EMAIL_TO` | Optional: change the sender or inbox (several inboxes: comma-separated) | Defaults: `noreply@form.arcadealliancenetwork.com` → `formreply@arcadealliancenetwork.com` |
| `UPSTASH_REDIS_REST_URL` / `_TOKEN` | **Recommended (D-088):** rate limits shared by every server instance — forms (5 per 10 min per IP) and the free tools' YouTube and PageSpeed APIs. Without it forms have no limit and the tool APIs only get a per-instance memory limit | upstash.com → create a free Redis database → REST API |
| `YOUTUBE_TOOLS_API_KEY` | Optional (D-088): a separate key for the free YouTube tools, so heavy tool use can't use up the quota behind the creator stats. Falls back to `YOUTUBE_API_KEY` | A YouTube Data API key from a **second** Google Cloud project (each project has its own 10,000 units a day) |
| `PAGESPEED_API_KEY` | The website speed & SEO checker (D-085). Without it Google's shared keyless quota is usually used up | Google Cloud Console → enable **PageSpeed Insights API** → API key → restrict it to that API |
| `INDEXNOW_KEY` | Fast re-crawling by Bing (and Copilot / ChatGPT search), Yandex and others: served at `/indexnow-key.txt`; after a deploy run `INDEXNOW_KEY=… pnpm indexnow` | Generate once: `node -e "console.log(crypto.randomUUID())"`. Public by design — it only proves the pings come from you |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 (D-061) | **Already set** to `G-S9Y95VE0DJ` in `.env.production` (committed, public) — no Vercel entry needed. Loads only on the live domain |
| `GOOGLE_SITE_VERIFICATION` | Search Console (HTML-tag method) | Search Console → Add property → HTML tag → the `content` value |
| `BING_SITE_VERIFICATION` | Bing Webmaster Tools | Bing Webmaster → add site → meta tag value (or import from Search Console) |

> ⚠ **Rotate the YouTube key.** The old site exposed it publicly (`NEXT_PUBLIC_YOUTUBE_API_KEY`).
> Create a new key, store it only as `YOUTUBE_API_KEY` (server-side), then delete the old key.

Without `YOUTUBE_API_KEY` the creator pages show names, niches and monogram avatars (no numbers).
Forms send to the Google Sheet, email and Discord at the same time; a submission succeeds if any one receives it.
With none of the Google Script URLs, `RESEND_API_KEY` or `DISCORD_WEBHOOK_URL`, forms show a friendly error in production with your
WhatsApp and email. Resend only sends from a verified domain: keep the DNS records for `form.arcadealliancenetwork.com`
(Resend → Domains) in place.

## 3. Deploy on Vercel

1. Put the project in Git and push it (e.g. a new GitHub repository `AAN-Web-v2`).
2. Vercel → **Add New → Project** → import the repository. Framework: Next.js (auto-detected).
   No `vercel.json` is needed.
3. Add the environment variables (Production + Preview).
4. Deploy and test the preview URL (checklist below).
5. When happy: Vercel → old project → Domains → remove `arcadealliancenetwork.com` (and `www`) →
   new project → Domains → add them. Keep the old project for a few weeks as a fallback.

Every URL of the old site still works (same paths or 301 redirects), so rankings carry over.

## 4. Launch checklist

**Content**
- [ ] Confirm every **⚠ VERIFY** value in `src/content/site.ts` (numbers, emails, socials).
- [ ] Confirm prices and timelines in `src/content/services.ts`.
- [ ] Confirm you may name each brand in `src/content/brands.ts`.
- [ ] Have a lawyer review `/privacy` and `/terms`.

**Functionality**
- [ ] Submit each of the 4 forms on the preview URL → a row appears in each Google Sheet **and** an email arrives
      at formreply@arcadealliancenetwork.com (check spam the first time; "Reply" goes to the visitor) **and** a
      message appears in the Discord channel.
- [ ] WhatsApp buttons open a chat with +91 91610 98406.
- [ ] Review videos play; YouTube lightboxes play; Instagram links open.
- [ ] Mobile menu, services mega-menu and filters work on a real phone.

**SEO**
- [ ] `https://arcadealliancenetwork.com/robots.txt`, `/sitemap.xml`, `/llms.txt` load.
- [ ] Redirects: `/careers`, `/work`, and the five old `-2025` blog URLs return 301/308 to the new pages.
- [ ] Search Console: verify, **submit `/sitemap.xml`**, request indexing for `/`, `/services`, the
      four category pages and the top service pages.
- [ ] Bing Webmaster Tools: import from Search Console and submit the sitemap.
- [ ] Rich Results Test / Schema validator: home, one service page, one blog post, `/faq`.
- [ ] Share preview: paste a service URL into LinkedIn Post Inspector and WhatsApp.
- [ ] Google Business Profile: website link → new site; same name, address and phone as `site.ts`.

**Measurement**
- [ ] PageSpeed Insights on the production URL (mobile + desktop) — record the baseline.
- [ ] GA4 Realtime: submit a test form on the live domain → `generate_lead` event; mark it as a **key event**
      (Admin → Events). Analytics does not run on localhost or Vercel preview URLs, by design.
- [ ] GA4 → Admin → Data streams → the web stream: keep **Enhanced measurement** on; Admin → Data collection:
      leave Google signals **off** (the privacy policy says advertising features are off).
- [ ] From a European connection (or a browser set to a European time zone) the cookie banner appears;
      "Cookie settings" in the footer reopens it.

## 5. After launch

- Weekly: Search Console → Performance (queries, pages), Pages (indexing errors), Core Web Vitals.
- Monthly: publish 2 posts from the content plan ([04-SEO](04-SEO.md) §6); add new case studies.
- Quarterly: review prices, stats and the creator list; re-run the launch checklist's SEO section.

## 6. Performance notes (measured 13 Oct 2026, local production build)

Lighthouse mobile, simulated throttling (what PageSpeed Insights uses), after the optimisation passes
logged in [WORKLOG](WORKLOG.md) §9:

| Page | Perf | Accessibility | Best practices | SEO | CLS |
|---|---|---|---|---|---|
| Service pages (e.g. /services/web-development) | ~90 | 100 | 100 | 100 | 0 |
| About | ~90 | 100 | 100 | 100 | 0 |
| Blog post | ~87 | 100 | 100 | 100 | 0 |
| Portfolio / Creators | ~80 | 100 | 100 | 100 | 0 |
| Home (the heaviest showcase page) | ~74 | 100 | 100 | 100 | 0 |

- SEO and Best Practices are 100 on every page; layout shift is 0 everywhere.
- The remaining lab gap is mostly the home page's size (≈1,650 DOM nodes) plus the framework
  baseline (Next.js + React ≈ 130 KB gzip of the ≈ 210 KB initial JS). Observed paint on a 4× slower
  CPU is ≈ 0.6 s; Lighthouse's simulated LCP is higher because it charges script time to the LCP when
  scripts download faster than the page parses (as they do on localhost).
- Judge real performance by **field data** (Search Console → Core Web Vitals, CrUX) after launch.
- **Round 2 (light theme, intro, new hero, portfolio):** home 79 (two of three runs; one noisy run 68),
  portfolio 78; Accessibility, Best Practices and SEO 100 on all 11 audited pages; CLS 0. The intro does
  not delay real paint (0.4–0.9 s at 4× CPU with or without it, D-038) — only the lab Speed Index metric
  sees the 2-second cover on a first visit.
- **Round 3 (paper-fold intro, motion-graphics layer):** home 76–79, portfolio 75, about 85; Accessibility,
  Best Practices and SEO 100; CLS 0. All new motion is transform/opacity and pauses off screen.
- Review videos (21.5 MB total, previously 158 MB) are served from Vercel's CDN with a one-year cache.
  If video traffic grows, move them to a video CDN (Mux, Cloudflare Stream, Bunny).
