# 03 — Design system

> Classy light surfaces, loud motion (D-033). Warm white, ink type and one brand colour; huge type;
> SVG and CSS instead of pictures. Tokens live in `src/app/globals.css` (`@theme` + CSS variables).
> Change them there, never inline.

---

## 1. Principles

1. **Type is the image.** Big, tight, variable-width headlines do the work that stock photos used to do.
2. **One accent.** Brand cyan `#00AEEF` (sampled from the logo) is the only colour; deep cyan `#006A94`
   is its text version. Everything else is ink on warm white.
3. **Motion explains.** Every animation shows hierarchy, progress or cause → effect. Fast in, never in the way.
4. **SVG over raster.** Illustrations, icons, logo, OG images, favicons and mock-ups are vectors or CSS.
5. **Rhythm by tone.** Sections alternate warm white, white and sand, separated by hairlines; one cyan
   band closes each page. Dark ink is reserved for "media objects" (video posters, reels, case-study
   posters) and the thin announcement bar — framed screens on a light gallery wall.

## 2. Colour

| Token | Value | Use |
|---|---|---|
| `--bg` (light) | `#FAF9F6` | Page background (warm white) |
| white / sand | `#FFFFFF` / `#F3F1EB` | Alternate section tones; white cards sit on sand |
| ink | `#0E0E12` | Text, primary buttons, dark media objects (`--color-ink #050507` for posters) |
| `--accent` | `#00AEEF` | Brand cyan: fills, graphics, button hover, focus ring |
| `--accent-ink` | `#006A94` | Cyan **text** on light (contrast ≥ 4.5:1) |
| `--gold` | `#E5BE45` | Rating stars / "verified" ticks only |

Each section declares a theme class that remaps the semantic tokens, so components never hard-code colours.
Every theme sets the full token set, so themes can nest (a white card inside a sand section):

| Semantic token | `.theme-light` (default) | `.theme-white` | `.theme-sand` | `.theme-accent` | `.theme-ink` |
|---|---|---|---|---|---|
| `--bg` | `#FAF9F6` | `#FFFFFF` | `#F3F1EB` | `#00AEEF` | `#050507` |
| `--surface` (cards) | `#FFFFFF` | `#FAF9F6` | `#FFFFFF` | `#19B8F2` | `#0D0D11` |
| `--fg` | `#0E0E12` | ← | ← | `#03131B` | `#F5F5F2` |
| `--fg-2` / `--fg-3` | `#4A4A52` / `#63636B` | ← | ← | ink 78% / 72% | `#B3B3BB` / `#8A8A94` |
| `--line` | ink 10% | ← | ← | ink 18% | white 10% |
| `--accent-text` | `#006A94` | ← | ← | ink | `#00AEEF` |
| Primary button | ink → cyan on hover | ← | ← | ink → white | cyan → white |

`.theme-paper` is kept as an alias of sand. Cards use soft shadows on light tones (`--shadow-sm/md/lg`);
shadows are off on ink.

## 3. Typography

| Role | Font | Size (fluid) | Line-height | Tracking | Weight / width |
|---|---|---|---|---|---|
| Display XL (hero) | Archivo | `clamp(3.5rem, 12vw, 13rem)` | 0.84 | −0.05em | 800 / wdth 110 |
| Display L | Archivo | `clamp(2.75rem, 7.5vw, 8rem)` | 0.9 | −0.045em | 800 / 105 |
| H2 | Archivo | `clamp(2.25rem, 5vw, 5rem)` | 0.95 | −0.04em | 750 / 100 |
| H3 | Archivo | `clamp(1.375rem, 2.2vw, 2.125rem)` | 1.1 | −0.02em | 650 / 100 |
| Lead | Archivo | `clamp(1.125rem, 1.5vw, 1.4rem)` | 1.45 | −0.01em | 400 |
| Body | Archivo | `1.0625rem` | 1.65 | 0 | 400 |
| Label | Archivo | `0.75rem` uppercase | 1.2 | 0.14em | 600 / wdth 80 |
| Accent | Instrument Serif *italic* | inherits | — | −0.02em | 400 |

- **Archivo** is a variable font with weight (100–900) **and width (62–125)** axes — one file gives us
  condensed labels, normal text and expanded display type, and lets us *animate width* (kinetic type)
  without extra assets.
- **Instrument Serif Italic** is used for one or two words per headline ("We build *loud* brands").

## 4. Layout, spacing, shape

- Container: `max-width: 1440px`, side padding `clamp(1rem, 4vw, 3rem)`; 12-column grid on desktop.
- Section padding: `clamp(5rem, 12vw, 10rem)` top and bottom.
- Radii: `--r-sm 12px` (inputs, chips) · `--r-md 20px` (cards) · `--r-lg 32px` (feature panels) · pills for buttons.
- Borders are 1px `--line`. Light surfaces get soft, low shadows (`--shadow-sm` cards, `--shadow-md`
  stacked panels, `--shadow-lg` floating mock-ups); depth on ink comes from contrast and glow.

## 5. Motion system

### Tokens
| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(.16, 1, .3, 1)` | Everything that enters |
| `--ease-io` | `cubic-bezier(.65, 0, .35, 1)` | Things that move between states |
| `--dur-1` | 160 ms | Hover, press |
| `--dur-2` | 320 ms | Menus, accordions |
| `--dur-3` | 750 ms | Reveals |
| `--dur-4` | 950 ms | Above-the-fold entrances |
| Stagger | 45 ms per word (40 ms above the fold) · 70–120 ms per item | Split text, lists |

### Catalogue (where each effect lives) — as built
| Effect | Implementation | JS cost |
|---|---|---|
| **Reveal** (fade + rise on enter) | CSS `.reveal` + one global `IntersectionObserver` (`RevealObserver`) | ~0.5 KB |
| **Split words** (mask slide-up per word) | Server component (`SplitWords`) + CSS; `now` variant starts partly visible so it paints in frame 1 | 0 |
| **Marquee** (brands, announcement, creators, footer) | CSS keyframes; `MarqueeBoost` speeds up / reverses with scroll velocity | ~1 KB |
| **Scroll zoom** (hero zooms out, closing CTA zooms in) | **CSS scroll-driven animation** (`animation-timeline: view()`) | 0 |
| **Scrub text** (manifesto words light up) | **CSS scroll-driven animation** on a named view timeline | 0 |
| **Draw on scroll** (process line) | **CSS scroll-driven** `stroke-dashoffset` with `pathLength=1` | 0 |
| **Sticky stack** (service pillars stack; previous card zooms out & dims) | CSS `position: sticky` + `motion` scale (desktop) | lazy |
| **Horizontal scroll** (work gallery) | Pinned section, `motion` maps vertical scroll → X (desktop; swipe row on mobile) | lazy |
| **Layout filter** (work, creators, blog) | `motion` layout animations | lazy |
| **Shared-element morph** (card title → page heading) | React `<ViewTransition>` (native View Transitions API) | 0 |
| **Page transition** | `<ViewTransition>` on `<main>`: fade out / rise in | 0 |
| **Hero orbit** | Static SVG rings + rotating HTML layers (GPU-composited) | 0 |
| **Kinetic type** | Variable-font width (`font-stretch`) on hover; one-shot on the 404 | 0 |
| **Count-up** (stats, live subscribers) | IntersectionObserver + `requestAnimationFrame`; server renders the final value | ~0.5 KB |
| **Magnetic buttons** | Pointer-follow transform (desktop only) | ~0.5 KB |
| **Spotlight glow** on cards | Pointer position → CSS variables (one delegated listener) | in RevealObserver |
| **SVG illustration loops** | Pure CSS keyframes; paused while off-screen | 0 |
| **Video reels** | Poster → muted preview on hover/in view → full video in a `<dialog>` | ~1 KB each |
| **Intro loader** (first visit) | Cards + social icons thrown in from the right, a short hold, then every piece folds in half like paper, lifts and drops away as the backdrop lifts (≈4.1 s); CSS 3-D on pre-promoted GPU layers, first visit only (30 days), `?intro` replays, skippable (D-034, D-039, D-041, D-049) | ~0.5 KB |
| **Grid beams + drifting glow** | Light streaks along the hero grid lines; the brand glow drifts slowly (D-040) | 0 |
| **Ambient motifs** | `Motif`: orbit with satellites, plus-sign wave, equalizer — in section corners (D-040) | 0 |
| **Kinetic type band** | Two crossing ribbons of services running in opposite directions, boosted by scroll speed (D-040) | 0 |
| **Rotating headline word** | CSS `translateY` cycle over 5 words; all words stay in the HTML | 0 |
| **Hero 3-D collage** | Real work only (client sites, sponsored videos, a creator review) with sticker labels; CSS `perspective` + `preserve-3d`; `PointerTilt` feeds the pointer as `--px/--py`; pieces pop in, float, lift on hover (D-036, D-047) | ~0.5 KB |
| **Hand-drawn doodles** | `Doodle` strokes (underline, loop, star, arrow, spark) draw themselves on key words (D-046) | 0 |
| **Highlight pills** | `#word` in `ScrubText` → tilted cyan / ink / outlined pills (D-046) | 0 |
| **Pill navigation** | Floating centred menu; current section as an ink pill (`NavLink`) (D-046) | ~0.3 KB |
| **Tilted cards, review fan** | Product cards tilted and tinted, straighten on hover; review videos fanned like cards, spread on hover (D-046) | 0 |
| **Portfolio** | Snap-scrolling rails, cover zoom on hover, screenshots scroll inside browser/phone frames on hover, fanned hero covers, sticky scroll-spy section bar, `<dialog>` lightboxes (D-035) | ~3 KB |
| **Product lab** | Problem desk (business problems as tabs; the prototype swaps in with a rise), live prototypes in browser / app / phone / tablet frames laid out with container queries, typographic prototype posters, sticker cloud, pinned "problem" note, before/after strike-through, inputs → engine → outputs flow (D-050). Each demo is its own lazy chunk | per demo |

`motion` features are loaded with `LazyMotion` **asynchronously after hydration**, so they never block
the first paint. Scroll-driven CSS effects are progressive enhancement (`@supports (animation-timeline: view())`):
browsers without support show the content statically.

### Performance rules (learned from the Lighthouse passes — see D-028…D-031)
1. **Never loop an animation of a layout property** (`font-stretch`, width, height, top…). A looping
   `font-stretch` on the hero cost seconds of main-thread time. One-shot or on-hover only.
2. **Animate only `transform` and `opacity`** for anything continuous; SVG elements animate on the main
   thread, so continuous rotations use HTML layers.
3. **No large `filter: blur()` or `backdrop-filter`** on big or repeated elements — use the `glow` utility
   (radial gradient) instead.
4. **Content must never wait for JavaScript to become visible** — hidden reveal states only apply to
   below-the-fold elements after the observer has run (D-027).
5. Prefer CSS scroll-driven animations over JavaScript scroll listeners.
6. Clip sections with **`overflow-clip`, not `overflow-hidden`** — `overflow: hidden` turns an element into
   a scroll container, which silently breaks `animation-timeline: view()` for everything inside it.

### Reduced motion
With `prefers-reduced-motion: reduce`: reveals show instantly, marquees stop (become scrollable rows),
scroll-driven effects are off, the hero orbit and pulse dots stop, Lenis is off, SVG loops pause, page
transitions are instant, videos do not autoplay.

## 6. Components (in `src/components/ui`)

| Component | Notes |
|---|---|
| `Button` | `primary` (ink pill that floods cyan on hover; colours follow the section theme), `secondary` (outline). Renders `<a>`/`Link` or `<button>`. |
| `Container`, `Section` | Section sets the tone (`light`/`white`/`sand`/`accent`/`ink`) and vertical rhythm |
| `SectionHeading` | Label + H2 (split words) + optional intro |
| `Chip` | Tags, tech stack, filters (selectable variant for forms) |
| `Accordion` | Native `<details>/<summary>` — accessible, zero JS, animates height with CSS |
| `Breadcrumbs` | Visible trail + BreadcrumbList JSON-LD |
| `Field`, `Select`, `Textarea`, `ChoiceGroup` | Labelled inputs with error text |
| `Monogram` | SVG initials avatar (fallback when no YouTube photo) |
| `YouTubeLite` | Thumbnail + play button; loads the `youtube-nocookie` iframe only on click |
| `ReelVideo` | Muted preview loop in view → full video with sound on click |

## 7. Illustration rules (`src/components/illustrations`)

- `viewBox="0 0 240 180"`, 1.5 px strokes, round caps/joins, `currentColor` for lines, `var(--accent)` for
  the single highlight, no gradients except a soft accent glow.
- Each illustration ≤ 4 KB, built from simple primitives (frames, phones, nodes, waveforms, bars, play buttons).
- Animation is CSS-only (`dash`, `float`, `pulse`, `blink`, `type`, `orbit`, `scan`), 2–8 s loops, offset with
  `animation-delay` so nothing moves in sync.
- Decorative SVGs get `aria-hidden="true"`; meaningful ones get `<title>`.

## 8. Logo

The existing mark (an "A" chevron: two cyan wings, two white hexagons) is redrawn as an SVG component
(`src/components/layout/Logo.tsx`) so it is crisp at every size and can animate (wings slide in on load).
The wordmark is set in Archivo, expanded. Replace with the official vector file if one exists.
