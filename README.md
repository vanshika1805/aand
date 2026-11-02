# Arcade Alliance Network — website v2

The new website for **Arcade Alliance Network**: a web, app & AI development company and creator-marketing
studio in Lucknow, India. A classy light design built to showcase services and work with bold, efficient
motion (first-visit intro, 3-D hero, portfolio for every kind of work) and to rank in search — in India
and worldwide.

- **Stack:** Next.js 16 (App Router, static generation) · React 19 · TypeScript · Tailwind CSS 4 · motion (lazy-loaded) · Lenis
- **Pages:** static routes for home, 4 service categories, 17 services, 3 case studies, a solutions catalogue of
  98 products, every one with a live demo (ERP, CRM, POS, WMS, HRMS, e-invoicing, Tally sync, school, hospital,
  hotel, AI voice agent, chatbots, forecasting, defect detection, number-plate reading, apps and sample websites
  among them), 14 industry hubs, location pages (India by state, 20 local guides, 8 countries), creators, about, 23 blog posts, FAQ, contact, project/creator/career forms, legal, plus sitemap, robots, `llms.txt`,
  generated OG images and icons.
- **Lighthouse (local, mobile):** SEO 100 · Best Practices 100 · Accessibility 100 · CLS 0 on every audited page.

## Quick start

```bash
pnpm install
cp .env.example .env.local   # optional keys: YouTube, form delivery (Google Sheets, Resend email), Upstash, GA4, verification
pnpm dev                     # http://localhost:3000
```

| Command | What it does |
|---|---|
| `pnpm dev` | Development server |
| `pnpm build` / `pnpm start` | Production build / serve |
| `pnpm lint` / `pnpm typecheck` | ESLint / TypeScript checks |
| `pnpm media [folder]` | Re-encode creator review videos with ffmpeg |
| `pnpm thumbs` | Download and self-host YouTube covers for the portfolio (ffmpeg) |
| `pnpm portfolio` | Refresh the list of portfolio images (runs automatically on dev/build) |

## Where things live

```
src/
├── app/                 routes, metadata, sitemap/robots/manifest, OG images, server actions
├── components/
│   ├── layout/          header, mega-menu, mobile menu, footer, WhatsApp button, analytics
│   ├── motion/          reveal observer, split text, marquee, scroll effects, counters, magnetic
│   ├── sections/        home + shared sections (hero, services stack, work gallery, reviews…)
│   ├── pages/           page templates (category, service, page hero, legal)
│   ├── illustrations/   21 animated SVG illustrations (CSS-only)
│   ├── portfolio/       portfolio rails, video/image tiles, screen & phone frames, section nav
│   ├── forms/ work/ creators/ blog/ ui/ seo/
├── content/             ← ALL editable content: site, services, work, creators, reviews, brands, faqs, blog/*.md
└── lib/                 seo (metadata + JSON-LD), youtube, blog, portfolio, forms, og, utils
public/portfolio/        drop-in portfolio images (thumbnails, websites, apps, software, branding)
docs/                    plan, audit, design system, SEO strategy, guides, decisions, work log
```

**To change content, read [docs/05-CONTENT-GUIDE.md](docs/05-CONTENT-GUIDE.md).**
**To launch, follow [docs/06-DEPLOYMENT.md](docs/06-DEPLOYMENT.md).**
