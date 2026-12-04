# Bougain Kayak — Complete Project Understanding & Technical SEO Audit

**Audit Date:** 2026-12-04  
**Project Root:** `d:\bougain-kayak`  
**Git Branch / HEAD:** `main` (`dbca0d8 ui chnages` + uncommitted working-tree asset/gallery updates)  
**Audit Scope:** Read-only code, build, asset, and local production HTTP/SSR HTML inspection. Zero source, configuration, or asset files were modified.

---

## 1. Executive Summary

### Critical Architectural Reality Check
Before diving into SEO diagnostics, the single most important finding of this audit is a **major structural discrepancy** between the audit assumptions (a single-page site with 8 services and pinned Destinations / Luxury Houseboat sections) and the **actual codebase on `main`**:

1. **The site is already a 12-route multi-page Next.js App Router website, NOT a single-page site:**
   - `/` (`src/app/page.tsx`) was completely rebuilt in commits `c0616e7`–`dbca0d8` as a continuous editorial scroll-story (`Hero` + `StoryJourney` with `Prologue`, 7 chapters, and `Finale` + `Footer`).
   - `/experiences` (`src/app/experiences/page.tsx`) is an index directory listing all offerings.
   - `/experiences/[slug]` (`src/app/experiences/[slug]/page.tsx`) statically generates **9 dedicated service detail pages** via `generateStaticParams` (including **a 9th offering, `Canoe Ride`**, beyond the 8 services named in the brief).
   - `/gallery` (`src/app/gallery/page.tsx`) is a full category-filtered gallery page displaying 82 photographs.
2. **Six earlier landing-page section components are orphaned on disk:** `Destinations/`, `Experiences/`, `Luxury/`, `OurStory/`, `Stats/`, and `Testimonials/` still exist under `src/components/sections/` (and their data remains in `src/data/site-content.ts`), but **none of them are imported into `src/app/page.tsx` or any active route**.

### Key Technical SEO Strengths
- **Clean static/SSG compilation:** `tsc --noEmit`, `eslint`, and `next build` all pass with exit code `0`, generating all 15 build targets (`/` + `/_not-found` + `/experiences` + 9 `/experiences/[slug]` pages + `/gallery`) as static/SSG HTML.
- **Core homepage copy & destinations are in SSR HTML:** Unlike many animation-heavy React sites, all 9 services (`ChapterExperiences`), all 5 waterway stories (`ChapterWaterways`), and all 3 day scenes (`ChapterDay`) are present in the initial server-rendered DOM of `/`.
- **Self-hosted typography & reduced-motion discipline:** `Cormorant Garamond` and `DM Sans` are self-hosted via `next/font/google` with `display: "swap"`, and reduced-motion preferences disable Lenis, Motion transforms, Lottie loops, and pinned scenes cleanly.

### Key Technical SEO Blockers & Risks
1. **Missing `<h1>` on the homepage (`/`):** `Hero` renders only the brand logo `<img>` inside a `<div>`, leaving `/` with 29 `<h2>`/`<h3>` tags and **zero `<h1>` elements**.
2. **Missing `metadataBase` & incomplete route metadata:** `next build` emits a build warning and resolves `og:image` / `twitter:image` on `/experiences` and `/experiences/[slug]` to `http://localhost:3000/...`, while subpages emit relative `<link rel="canonical" href="/..." />`. Meanwhile, `/` has **no** canonical, Open Graph, or Twitter tags, and `/gallery` has **no** Open Graph or Twitter tags.
3. **Missing `robots.txt` and `sitemap.xml`:** Both `/robots.txt` and `/sitemap.xml` return HTTP `404`.
4. **Zero Structured Data (`JSON-LD`):** No Schema.org markup (`LocalBusiness` / `Organization`, `WebSite`, `Service`, `BreadcrumbList`, `FAQPage`) exists anywhere in the project.
5. **93 `opacity: 0` elements in homepage SSR DOM:** Motion `initial="hidden"` elements render with inline `style="opacity:0"` in initial HTML, while `<noscript>` in `src/app/layout.tsx:22-26` only unhides `.boot-overlay` and `.scrub-word`.
6. **Unmounted tabs and FAQ answers on `/experiences/[slug]`:** In `ExperienceSessions` and `ExperienceNotes`, inactive tabs (e.g., Sunset kayaking, Beach-view stays, Overnight evening schedule) and 5 of 6 collapsed FAQ answers per page (`45` answers total across 9 pages) are absent from the initial visible DOM until clicked.
7. **Severe LCP / startup delay risk on `/`:** `BootLoader` (`z-index: 1000`, `MIN_HOLD = 1400ms` + `300ms` exit delay + `900ms` fade) covers the entire viewport on load, then `Hero.tsx:20-21` remounts `HeroCinematic` (`key={booted ? "live" : "boot"}`), restarting a `1.4s–4.05s` entrance timeline on top of `2.60 MB` of unoptimized hero PNG plates.
8. **Placeholder contact & booking channels + default favicon:** `whatsappNumber` and `instagramHandle` are empty strings, `socialLinks` have empty `href` values, phone is `"+91 00000 00000 (placeholder)"`, and `src/app/favicon.ico` is still the monochrome default Next.js icon.

---

## 2. Technology Stack

| Layer | Technology / Package | Version | Config / Source | Purpose & Usage | Necessity & SEO / Performance Assessment |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Framework** | `next` (App Router + Turbopack) | `16.4.5` | `package.json:14`, `next.config.ts` | Static/SSG routing, `next/image`, `next/font/google`, `Metadata` API | Core framework. Strong SSR/SSG baseline; currently under-configured (`next.config.ts` is empty, `metadataBase` unset). |
| **UI Runtime** | `react`, `react-dom` | `19.3.0` | `package.json:15-16` | Component rendering & hydration | Core runtime. |
| **Language** | `typescript` | `^5` | `tsconfig.json` (`strict: true`, `target: ES2017`) | Strict static typing across data & UI | Essential. Zero type errors (`tsc --noEmit`). |
| **Runtime Env** | Node.js / npm | `v22.21.0` / `10.9.4` | Verified locally (`@types/node: ^20`) | Build & production server (`next start`) | No `engines` field in `package.json`; `@types/node ^20` works on Node 22. |
| **Animations** | `motion` (`motion/react`) | `^14.9.0` | `src/lib/animations.ts`, `BootLoader`, `Hero`, `story/*`, `sections/*` | Entrance timelines, `useScroll` parallax/pinning, `AnimatePresence` modals/tabs | Powers visual identity, but increases client bundle (`1,178.5 KB` total static chunks across 17 JS files) and introduces `opacity: 0` SSR HTML and unmounted `AnimatePresence` content. |
| **Smooth Scroll** | `lenis` | `^1.3.27` | `src/components/layout/SmoothScroll.tsx`, `src/lib/scroll.ts` | Smooth wheel scrolling and programmatic anchor scrolling | Optional UX polish. Runs a continuous `requestAnimationFrame` loop (`SmoothScroll.tsx:38-51`); safely disabled under `prefers-reduced-motion`. |
| **Vector Motion** | `lottie-web` | `^5.13.0` | `src/components/story/StepAnimation.tsx:42` | Dynamically imports `lottie_light` SVG player for 4 JSON icons (`src/assets/lottie/*.json`) in `ChapterEase` | Only used for 4 small icons (`18.7 KB` JSON total). Good lazy `import()` + `useInView` pause, though simple CSS/SVG animations could eliminate the dependency if desired. |
| **Icons** | `lucide-react` | `^1.67.0` | UI, navigation, fact rails, modals | Tree-shaken vector icons | Necessary and lightweight. |
| **Styling** | CSS Modules + `globals.css` | Native | `src/app/globals.css` + `*.module.css` | Scoped component styles, `:root` palette/spacing tokens | Zero CSS-in-JS runtime overhead; great for performance. |
| **Fonts** | `next/font/google` | Built-in | `src/lib/fonts.ts`, `src/app/layout.tsx:14-16` | Self-hosts `Cormorant Garamond` & `DM Sans` (`400–700`, `display: "swap"`) | Great for CLS & GDPR. Minor bloat: `Cormorant` `600`/`700` and `DM Sans` `700` are loaded even though CSS primarily uses `400`/`500`/`600`. |
| **Linting** | `eslint`, `eslint-config-next` | `^9` / `16.4.5` | `eslint.config.mjs` (`nextVitals` + `nextTs`) | Code quality & Next.js Core Web Vitals lint rules | Clean (`npm run lint` passes). |
| **Env / Build** | None (`.env*` absent) | — | `.gitignore` ignores `.env*` | No environment variables configured | Missing `NEXT_PUBLIC_SITE_URL` (needed for `metadataBase`, canonicals, `sitemap.ts`, `robots.ts`). |

---

## 3. Project Folder Structure

*(Excludes `node_modules/`, `.next/`, and `.git/`)*

```text
d:\bougain-kayak\
├── eslint.config.mjs                         # ESLint flat config (next/core-web-vitals + typescript)
├── next.config.ts                            # Empty NextConfig object
├── package.json                              # Scripts & dependencies (next, react, motion, lenis, lottie-web, lucide-react)
├── package-lock.json
├── README.md                                 # Default create-next-app boilerplate + project name
├── tsconfig.json                             # Strict TypeScript config (@/* -> ./src/*)
├── scripts/
│   └── build-lottie.mjs                      # Helper script generating src/assets/lottie/*.json
├── public/                                   # 88 files total (26.74 MB)
│   ├── brand/                                # logo.png (BootLoader), logo2.png (Header, Hero, RouteLoader, Footer)
│   ├── images/
│   │   ├── canoe/                            # canoe-01.jpg, canoe-02.jpg (548.1 KB)
│   │   ├── country-boat/                     # country-boat-01..03.jpg (522.5 KB)
│   │   ├── hero/                             # background.png, foreground-kayak.png, sunset-kayak-master.webp (2.96 MB)
│   │   ├── houseboat/                        # houseboat-01..04.jpg (666.2 KB)
│   │   ├── kayaking/                         # kayaking-01..24.jpg (4.74 MB)
│   │   ├── shikara/                          # shikara-01..03.jpg (549.3 KB)
│   │   └── stays/                            # stays-01..46.jpg (6.02 MB)
│   └── videos/
│       └── kerala-backwaters-hero.mp4        # 10s, 1280x720 MP4 (10.74 MB)
└── src/
    ├── app/                                  # Next.js App Router routes
    │   ├── favicon.ico                       # Default Next.js icon (26,669 B)
    │   ├── globals.css                       # CSS tokens, resets, Lenis & reduced-motion rules
    │   ├── layout.tsx                        # Root layout, fonts, <noscript>, SmoothScroll, BootLoader, RouteLoader
    │   ├── page.tsx                          # Homepage (/) — Hero + StoryJourney (9 chapters) + Footer
    │   ├── experiences/
    │   │   ├── page.tsx                      # /experiences index route
    │   │   └── [slug]/
    │   │       └── page.tsx                  # /experiences/[slug] SSG route (9 pages)
    │   └── gallery/
    │       └── page.tsx                      # /gallery full collection route (82 photos)
    ├── assets/lottie/                        # buoy.json, calendar.json, kayak.json, tea.json
    ├── components/
    │   ├── layout/                           # Header, Footer, SmoothScroll, BootLoader/, RouteLoader/
    │   ├── sections/
    │   │   ├── Hero/                         # Active on / (9 TSX/TS files + Hero.module.css)
    │   │   ├── Gallery/                      # Active on / via ChapterFrames (Gallery, PhotoWheel, Lightbox)
    │   │   ├── Contact/                      # Active on /, /experiences, /experiences/[slug] (Contact, BookingChannel)
    │   │   ├── ExperienceIndex/              # Active on /experiences (ExperienceIndexHero, ExperienceList)
    │   │   ├── ExperienceDetail/             # Active on /experiences/[slug] (8 components + 8 CSS Modules)
    │   │   ├── GalleryPage/                  # Active on /gallery (GalleryHero, GalleryExplorer)
    │   │   └── [ORPHANED LEGACY SECTIONS]    # Destinations/, Experiences/, Luxury/, OurStory/, Stats/, Testimonials/
    │   ├── story/                            # Active homepage scroll-story (21 files: Prologue, 7 chapters, Finale, RouteLine, etc.)
    │   └── ui/                               # AnchorLink, BrandGlyph, Button, Container, Reveal, SafeImage, SectionHeading, ExperienceVideoModal/
    ├── data/
    │   ├── site-content.ts                   # Central brand, nav, experiences, destinations, gallery teaser, contact & legacy data
    │   ├── story.ts                          # Homepage scroll-story chapters copy & image refs
    │   ├── experiences/                      # 9 detail data files + index.ts, shared.ts, types.ts
    │   └── gallery/                          # index.ts, photos.ts (82 photos), types.ts
    └── lib/
        ├── animations.ts                     # Motion variants & SSR-safe matchMedia hooks
        ├── boot.ts                           # BootLoader completion store
        ├── experiencePreselect.ts            # Pub/sub store syncing selected experience into Contact
        ├── fonts.ts                          # Cormorant Garamond + DM Sans configuration
        ├── routeTransition.ts                # RouteLoader navigation pub/sub
        ├── scroll.ts                         # Lenis registry, scroll lock, anchor & hash cleanup utilities
        └── shapes.ts                         # SVG blob masks and wave divider geometry
```

- **Missing / Absent Folders & Utilities:** There is no `src/hooks/`, `src/types/`, `src/lib/seo.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/not-found.tsx`, `src/app/error.tsx`, or `middleware.ts`.
- **Uncommitted Git Working Tree Note:** `git status --short` shows deleted legacy files under `public/images/destinations/`, `experiences/`, `gallery/`, and `story/`, modified `src/data/experiences/*.ts` and `Gallery/*`, and untracked `public/images/{canoe,country-boat,houseboat,kayaking,shikara,stays}/`, `src/app/gallery/`, `src/components/sections/GalleryPage/`, `src/data/experiences/canoe-ride.ts`, and `src/data/gallery/`.

---

## 4. Route and Rendering Architecture

Every actual route verified via `next build` and live `next start` HTTP requests:

| URL | Source File | Purpose | Root Component | Build Strategy | SSR HTML | Current Metadata / Canonical | Indexability |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/` | `src/app/page.tsx` | Primary brand story, waterways, experiences preview, photo wheel & booking | Server Component (renders Client Components) | `○` Static | `173,293 B` | Inherits root `layout.tsx` `title` & `description` only. **No canonical, OG, or Twitter tags.** | Intended: Indexable |
| `/experiences` | `src/app/experiences/page.tsx` | Directory listing all 9 offerings + booking section | Server Component | `○` Static | `56,069 B` | Title, description, relative canonical `"/experiences"`, `og:type: website`, OG/Twitter image (`http://localhost:3000/...`) | Intended: Indexable |
| `/experiences/sunrise-sunset-kayaking` | `src/app/experiences/[slug]/page.tsx` | Detailed guide: Sunrise & Sunset Kayaking | Server Component | `●` SSG (`generateStaticParams`) | `88,013 B` | Dynamic `metaTitle \| Bougain Kayak`, `metaDescription`, relative canonical, `og:type: article`, OG/Twitter image (`localhost:3000`) | Intended: Indexable |
| `/experiences/hourly-kayaking` | `src/app/experiences/[slug]/page.tsx` | Detailed guide: Hourly Kayaking | Server Component | `●` SSG | Prerendered | Same template as above | Intended: Indexable |
| `/experiences/private-kayaking` | `src/app/experiences/[slug]/page.tsx` | Detailed guide: Private Kayaking | Server Component | `●` SSG | Prerendered | Same template as above | Intended: Indexable |
| `/experiences/canoe-ride` | `src/app/experiences/[slug]/page.tsx` | Detailed guide: Canoe Ride | Server Component | `●` SSG | Prerendered | Same template as above | Intended: Indexable |
| `/experiences/shikara-boat-ride` | `src/app/experiences/[slug]/page.tsx` | Detailed guide: Shikara Boat Ride | Server Component | `●` SSG | Prerendered | Same template as above | Intended: Indexable |
| `/experiences/country-boat-village-tour` | `src/app/experiences/[slug]/page.tsx` | Detailed guide: Guided Country Boat Village Tour | Server Component | `●` SSG | Prerendered | Same template as above *(Note: `/experiences/country-boat-ride` returns 404)* | Intended: Indexable |
| `/experiences/houseboat-day-cruise` | `src/app/experiences/[slug]/page.tsx` | Detailed guide: Day Houseboat Cruise | Server Component | `●` SSG | Prerendered | Same template as above | Intended: Indexable |
| `/experiences/houseboat-overnight` | `src/app/experiences/[slug]/page.tsx` | Detailed guide: Overnight Houseboat Cruise | Server Component | `●` SSG | Prerendered | Same template as above | Intended: Indexable |
| `/experiences/stays` | `src/app/experiences/[slug]/page.tsx` | Detailed guide: Lake-View & Beach-View Stays | Server Component | `●` SSG | `86,865 B` | Same template as above | Intended: Indexable |
| `/gallery` | `src/app/gallery/page.tsx` | Full filterable collection of 82 photographs | Server Component | `○` Static | `181,743 B` | Title, description, relative canonical `"/gallery"`. **No OG or Twitter tags.** | Intended: Indexable |
| `/_not-found` | Built-in Next.js default | 404 fallback (`notFound()` or unmatched paths) | Built-in | `○` Static | `404` status | Default Next.js 404 | `noindex` |

- **Verified Absent Files:** No nested `layout.tsx`, `not-found.tsx`, `error.tsx`, `global-error.tsx`, `loading.tsx`, `route.ts` API handlers, `middleware.ts` / `proxy.ts`, `next.config.ts` `redirects()`, or `rewrites()`.

---

## 5. Landing Page Section Inventory

The homepage (`src/app/page.tsx:21-42`) renders the global shell from `src/app/layout.tsx` (`BootLoader`, `RouteLoader`, `SmoothScroll`) followed by `ScrollProgress`, `Header`, `<main>` (`Hero` + `StoryJourney` containing `Prologue` + 7 chapters + `Finale`), and `Footer`:

### 5.1 Active Components on `/`

1. **Page Loader (`BootLoader`)**
   - **Paths:** `src/components/layout/BootLoader/BootLoader.tsx` | `BootLoader.module.css` | **ID:** none (`.boot-overlay`)
   - **Purpose:** Fullscreen liquid rising-water intro splash on every hard load/refresh (`layout.tsx:30`).
   - **Headings / Content:** None semantic; displays `siteConfig.tagline` (`"Paddle Through Paradise"`) and a `0%–100%` counter.
   - **Images:** `/brand/logo.png` (`379×412`, `alt=""`, `priority`).
   - **Animations & Interactions:** `z-index: 1000`, `requestAnimationFrame` water-rise physics (`MIN_HOLD = 1400ms`, `CAP = 5000ms`), 8 floating bubbles, 2 wave SVG tracks, 2 caustic blurs (`filter: blur(26px)`), locks Lenis/native scroll until exit. Calls `markBootComplete()` on exit (`BootLoader.tsx:203`).
   - **SSR & SEO:** Ships in SSR HTML (`boot-overlay: true`) covering the viewport; `<noscript>` hides `.boot-overlay`. **Major LCP / first-paint blocker** because it hides the hero for `>=1.4s` and forces `Hero` to remount afterward.

2. **Route Transition Loader (`RouteLoader`)**
   - **Paths:** `src/components/layout/RouteLoader/RouteLoader.tsx` | `RouteLoader.module.css` | **ID:** none
   - **Purpose:** Dark burgundy sheet wipe (`MIN_COVER = 420ms`, `CAP = 4000ms`) between internal route navigations triggered by `AnchorLink`.
   - **Headings / Content / Images:** Renders `/brand/logo2.png` (`alt="Bougain Kayak"`) when `active === true` (unmounted on initial load).
   - **SEO / Issues:** Client-side UX transition only; adds perceived delay on cached `<Link>` transitions.

3. **Scroll Progress Hairline (`ScrollProgress`) & Route Line (`StoryJourney` / `RouteLine`)**
   - **Paths:** `src/components/story/ScrollProgress.tsx`, `StoryJourney.tsx`, `RouteLine.tsx` | `ScrollProgress.module.css`, `story.module.css`, `RouteLine.module.css`
   - **Purpose:** Top hairline progress bar (`ScrollProgress`) plus a continuous animated SVG meandering river path + kayak icon (`RouteLine`) connecting `Prologue` down to `Finale`.
   - **Animations & SSR:** `ResizeObserver` measures `[data-route-point]` layout coordinates; pre-samples path geometry into `Float32Array` to avoid per-frame `getPointAtLength`; draws via `strokeDashoffset`. Purely decorative (`aria-hidden`).

4. **Header (`Header`)**
   - **Paths:** `src/components/layout/Header.tsx` | `Header.module.css` | **ID:** none
   - **Purpose:** Fixed navigation bar (`--bar-height: clamp(52px, 4vw, 60px)`), logo link to `/`, 6 primary links (`navLinks`), `"Book Now"` CTA (`#contact`), and responsive mobile drawer (`<=960px`).
   - **Images:** `/brand/logo2.png` (`alt="Bougain Kayak"`, `priority`, missing `sizes`).
   - **Issues:** Sets `scrolled` using `hero.getBoundingClientRect().bottom <= headerLine()`; `"Gallery"` links to `#gallery` instead of `/gallery`; `mobile-menu` lacks a `Tab` focus trap.

5. **Hero (`Hero` -> `HeroCinematic` + `ExperienceVideoModal`)**
   - **Paths:** `src/components/sections/Hero/Hero.tsx`, `HeroCinematic.tsx`, `HeroLayer.tsx`, `HeroSunGlow.tsx`, `HeroWake.tsx`, `HeroLocationLabel.tsx`, `HeroBrandReveal.tsx`, `HeroActions.tsx`, `HeroScrollIndicator.tsx`, `scene.ts` | `Hero.module.css` | **ID:** `#home`
   - **Purpose:** Full-bleed layered sunset & first-person kayak bow opening (`180svh` sticky track on desktop, `150svh` `<=640px`), opening `"Watch Experience"` video modal.
   - **Headings:** **ZERO headings** (`HeroLocationLabel` is `<p>`, `HeroBrandReveal` is `<div>` + `<SafeImage alt="Bougain Kayak" />`).
   - **Main Content:** `"Alappuzha · Kerala"`, wordmark logo image, `"Book Your Kayak"` (`#contact`, preselects `"Sunrise & Sunset Kayaking"`), `"Watch Experience"` button, `"Scroll to explore"` cue (`#experiences`).
   - **Images:** `/images/hero/background.png` (`1672×941`, `1.75 MB`, `alt=""`, `priority`, `sizes="100vw"`), `/images/hero/foreground-kayak.png` (`2560×1440`, `850 KB`, `alt=""`, `priority`, `sizes="100vw"`), `/brand/logo2.png` (`alt="Bougain Kayak"`, `priority`).
   - **Animations & Issues:** `Hero.tsx:21` remounts `HeroCinematic` via `key={booted ? "live" : "boot"}`, restarting the `4.05s` `TIMELINE` after `BootLoader` clears; `HeroLocationLabel` scales down to `0.55rem` (`8.8px`) on mobile; `HeroScrollIndicator` points to `#experiences`, jumping over Chapters 01–05; `ExperienceVideoModal` mounts `<video>` only after click.

6. **Prologue (`Prologue` + `ScrubText`)**
   - **Paths:** `src/components/story/Prologue.tsx`, `ScrubText.tsx` | `Prologue.module.css` | **ID:** `#our-story`
   - **Purpose:** Scroll-scrubbed statement introducing Alappuzha's water roads (`"In Alappuzha, the roads are made of water..."`).
   - **Headings:** **None** (uses `<p>` for kicker, statement, and note — `<section id="our-story">` has no heading).
   - **SSR & SEO:** Text is present in SSR HTML inside 37 `.scrub-word` spans with inline `opacity: 0.14` (covered by `layout.tsx` `<noscript>` rule).

7. **Chapter 01: The Place (`ChapterWaterRoads`)**
   - **Paths:** `src/components/story/ChapterWaterRoads.tsx` | `ChapterWaterRoads.module.css` | **ID:** none
   - **Purpose:** Explains Alappuzha's geography and 3 key places (`Vembanad`, `Kuttanad`, `Kainakary`) in a `<dl>` definition list.
   - **Headings:** `h2`: `"Where the roads are water"`.
   - **Images:** `/images/houseboat/houseboat-01.jpg` (`1600×1066`, `sizes="(max-width: 860px) 90vw, 46vw"`) and inset `/images/kayaking/kayaking-11.jpg` (`960×1280`, `sizes="(max-width: 860px) 44vw, 20vw"`).
   - **SSR & Issues:** Server Component wrapping `<Reveal>` (`opacity: 0` in SSR DOM).

8. **Chapter 02: Why a Kayak (`ChapterNarrow`)**
   - **Paths:** `src/components/story/ChapterNarrow.tsx` | `ChapterNarrow.module.css` | **ID:** none
   - **Purpose:** Highlights why kayaking reaches village canals that houseboats cannot (`Silent`, `At the waterline`, `Slim enough`).
   - **Headings:** `h2`: `"Where the big boats can't follow"`; `h3`: `"Silent"`, `"At the waterline"`, `"Slim enough"`.
   - **Images:** `/images/kayaking/kayaking-13.jpg` (`960×1280`, `sizes="(max-width: 860px) 86vw, 42vw"`) and inset `/images/kayaking/kayaking-10.jpg` (`960×1280`, `sizes="(max-width: 860px) 40vw, 17vw"`).
   - **Animations & SSR:** Server Component using `Drift` scroll parallax blobs and `Reveal` (`opacity: 0` in SSR DOM).

9. **Chapter 03: The Waterways / Destinations (`ChapterWaterways`)**
   - **Paths:** `src/components/story/ChapterWaterways.tsx` | `ChapterWaterways.module.css` | **ID:** `#destinations`
   - **Purpose:** Replaces the old pinned `Destinations` section on `/` with 5 meandering alternating stops (`01 The Open Backwaters` [Vembanad Lake, Kainakary, Punnamada Lake], `02 The Narrow Canals`, `03 Hidden Village Waterways` [Kainakary Village], `04 Islands & Quiet Waters`, `05 Stay Beside the Water`), tagging which services operate in each stop.
   - **Headings:** `h2`: `"Every Waterway Has a Story"`; `h3` (5×): each stop title.
   - **Images:** `houseboat-01.jpg`, `country-boat-02.jpg`, `country-boat-03.jpg`, `kayaking-11.jpg`, `stays-28.jpg` (`sizes="(max-width: 860px) 86vw, 40vw"`).
   - **SEO & Issues:** **All 5 destinations and service tags are rendered in initial SSR HTML**, though wrapped in `<Reveal>` (`opacity: 0` initially). Service tags (`"Day Houseboat"`, `"Kayaking"`, `"Beach-view Stays"`, etc.) are plain `<li>` labels, not clickable links to `/experiences/[slug]`.

10. **Chapter 04: The Light (`ChapterDay`)**
    - **Paths:** `src/components/story/ChapterDay.tsx` | `ChapterDay.module.css` | **ID:** none
    - **Purpose:** Pinned `400svh` scroll-story tracing an animated sun along a quadratic SVG arc across 3 scenes: `06:00 First light`, `06:30 Into the canals`, `17:40 Golden hour` (renders `StaticDay` 3-column list under `prefers-reduced-motion`).
    - **Headings:** `h2`: `"One day, two golden hours"`; `h3` (3×): scene titles.
    - **Images:** `kayaking-22.jpg`, `canoe-02.jpg`, `kayaking-24.jpg` (`sizes="100vw"`).
    - **SSR & SEO:** All 3 scenes are mounted in SSR HTML; scenes 2 & 3 start at `opacity: 0` via `useTransform(progress, ...)` until scrolled.

11. **Chapter 05: With Bougain (`ChapterEase`)**
    - **Paths:** `src/components/story/ChapterEase.tsx` | `ChapterEase.module.css` | **ID:** none
    - **Purpose:** 4-step beginner onboarding guide with Lottie animations (`calendar`, `buoy`, `kayak`, `tea`), 3 assurances (`Children welcome`, `Guide optional`, `Full refund up to 24 hours before`), and `"Plan My Paddle"` CTA (`#contact`, preselecting `"Sunrise & Sunset Kayaking"`).
    - **Headings:** `h2`: `"You bring the curiosity. We handle the water."`; `h3` (4×): step titles.
    - **SSR & Issues:** Server Component; Lottie JSONs lazy-load client-side (`aria-hidden`); cards sit in `<Reveal>` (`opacity: 0` in SSR DOM).

12. **Chapter 06: The Experiences (`ChapterExperiences`)**
    - **Paths:** `src/components/story/ChapterExperiences.tsx` | `ChapterExperiences.module.css` | **ID:** `#experiences`
    - **Purpose:** Horizontal scroll-pinned strip on desktop (`>=1024px`) / swipeable row on mobile displaying all **9 services** from `experiences` (`Sunrise & Sunset Kayaking`, `Hourly Kayaking`, `Private Kayaking`, `Canoe Ride`, `Shikara Boat Ride`, `Country Boat Ride`, `Houseboat – Day`, `Houseboat – Overnight`, `Stays`), each linking to `/experiences/[slug]`, plus an outro `"Not sure which one?"` CTA.
    - **Headings:** `h2`: `"Choose your water"`; `h3`: `"Not sure which one?"` *(card titles use `<span>` instead of `<h3>`)*.
    - **Images:** 9 photos (`kayaking-05.jpg`, `kayaking-11.jpg`, `kayaking-16.jpg`, `canoe-01.jpg`, `shikara-01.jpg`, `country-boat-01.jpg`, `houseboat-01.jpg`, `houseboat-02.jpg`, `stays-11.jpg`, `sizes="(max-width: 1023px) 78vw, 30vw"`).
    - **SSR & SEO:** All 9 cards and links are rendered in initial SSR HTML (`home.html` confirmed). Missing `<h3>` semantic headings on the 9 service cards.

13. **Chapter 07: Gallery Wheel (`ChapterFrames` -> `Gallery`, `PhotoWheel`, `Lightbox`)**
    - **Paths:** `src/components/story/ChapterFrames.tsx`, `src/components/sections/Gallery/Gallery.tsx`, `PhotoWheel.tsx`, `Lightbox.tsx` | `ChapterFrames.module.css`, `Gallery.module.css`, `PhotoWheel.module.css`, `Lightbox.module.css` | **ID:** `#gallery`
    - **Purpose:** Rotating 8-photo wheel controlled by scroll, pointer drag, frame click, or prev/next arrows, paired with `"View the Full Gallery"` CTA (`/gallery`) and a portal fullscreen `Lightbox`.
    - **Headings:** `h2`: `"Alappuzha, Frame by Frame"`.
    - **Images:** 8 teaser frames in `galleryImages` (each rendered inside the ring with `alt=""` AND in the active center hub with descriptive `alt`, `sizes="(max-width: 860px) 20vw, 140px"` / `"(max-width: 860px) 46vw, 340px"`).
    - **Issues:** Ring thumbnails have `alt=""`; `Lightbox` portal lacks a `Tab` focus trap.

14. **Finale & Booking (`Finale` -> `Contact` + `BookingChannel`)**
    - **Paths:** `src/components/story/Finale.tsx`, `src/components/sections/Contact/Contact.tsx`, `BookingChannel.tsx` | `Finale.module.css`, `Contact.module.css` | **ID:** `#contact`
    - **Purpose:** Closing pink section (`tone="rose"`) with 3 booking steps, contact details, interactive chip selector for all 9 experiences + `"Not sure yet / custom journey"`, live message preview, and WhatsApp / Instagram booking buttons.
    - **Headings:** `h2` (`Finale`): `"The water is ready when you are."`; `h2` (`Contact`): `"Begin Your Backwater Journey"`; `h3`: `"What would you like to book?"`.
    - **Issues:** `bookingChannels.whatsappNumber` (`""`) and `instagramHandle` (`""`) are unconfigured, leaving both booking channels as disabled `<span>` placeholders; `contactDetails` phone is `"+91 00000 00000 (placeholder)"`.

15. **Footer (`Footer`)**
    - **Paths:** `src/components/layout/Footer.tsx` | `Footer.module.css` | **ID:** none
    - **Purpose:** Dark burgundy footer (`--burgundy-deep`) with wordmark logo, description, social badges, `Quick Links` (6), `Experiences` (9 detail links), `Contact` (`phone`, `location`), and copyright bar.
    - **Headings:** `h3` (3×): `"Quick Links"`, `"Experiences"`, `"Contact"` (without a preceding `<h2>` inside `<footer>`).
    - **Images:** `/brand/logo2.png` (`alt="Bougain Kayak"`, missing `sizes`).

### 5.2 Orphaned Legacy Sections (Exist on Disk, NOT Rendered on Any Route)
The following 6 sections in `src/components/sections/` are completely unused in `src/app/page.tsx` and all sub-pages:
- `Destinations/Destinations.tsx` (old pinned 5-stop storyteller + desktop/tablet/mobile triple-DOM switcher)
- `Experiences/Experiences.tsx` (old 9-card grid + category legend)
- `Luxury/Luxury.tsx` (old Day vs Overnight Houseboat diptych with SVG riverline)
- `OurStory/OurStory.tsx` (old full-width canal banner + 2-column village split)
- `Stats/Stats.tsx` (non-numeric 4-attribute bar using `valueHighlights`)
- `Testimonials/Testimonials.tsx` (3 sample review cards using placeholder `testimonials`)

---

## 6. Business Content Audit

Inspected `src/data/site-content.ts`, `src/data/story.ts`, `src/data/experiences/*.ts`, and `src/data/gallery/photos.ts`:

| Content Domain | Current State in Codebase | Status & Discrepancies Found |
| :--- | :--- | :--- |
| **Brand Name & Tagline** | `"Bougain Kayak"`, `"Paddle Through Paradise"` (`site-content.ts:97-100`) | Consistent across layout, header, hero, footer. |
| **Services (Count & Names)** | **9 experiences** in `experiences` & `src/data/experiences/*.ts`: `Sunrise & Sunset Kayaking`, `Hourly Kayaking`, `Private Kayaking`, `Canoe Ride`, `Shikara Boat Ride`, `Country Boat Ride`, `Houseboat – Day`, `Houseboat – Overnight`, `Stays`. | **Mismatches vs prompt's 8 services:** (1) Code includes a 9th service **`Canoe Ride`** (`/experiences/canoe-ride`); (2) Naming differs slightly (`Houseboat – Day` vs `Day Houseboat`, `Houseboat – Overnight` vs `Overnight Houseboat`, `Country Boat Ride` vs `Guided Country Boat Village Tour` / `/experiences/country-boat-village-tour`). |
| **Destinations** | `destinationExperiences` (`site-content.ts:411-473`) lists 5 stops: `The Open Backwaters` (Vembanad Lake, Kainakary, Punnamada Lake), `The Narrow Canals`, `Hidden Village Waterways` (Kainakary Village), `Islands & Quiet Waters`, `Stay Beside the Water` (Lake-view Stays, Beach-view Stays). `story.ts:47` also names `Kuttanad`. | Prompt mentions `"Hidden villages of Alleppey"`, `"Backwater islands"`, `"Lake-view stays"`, `"Beach-view stays"`, `"Alappuzha Backwaters"`, `"Vembanad Lake"`, `"Punnamada Lake"`, `"Kainakary"`, `"Narrow canals"` — well aligned in `site-content.ts`, except `destinationExperiences` mixes service names like `"Kayaking"`, `"Day Houseboat"` rather than linking to slugs. |
| **Houseboat & Stays Content** | Detailed in `houseboat-day.ts`, `houseboat-overnight.ts`, `stays.ts` (Deluxe/Premium/Luxury boats, check-in/out times `11:00 AM–5:00 PM` / `12:00 PM–9:00 AM` / `12:00 PM–11:00 AM`, tiered cancellation rules in `shared.ts`). | **Verify accuracy** — `houseboat-day.ts` and `houseboat-overnight.ts` do not show prices; `stays.ts` lists Lake-view & Beach-view tabs without specific property names/addresses. |
| **Pricing** | Only `country-boat-ride.ts:43,267` shows prices (`"₹2,999 for two"`, `"₹499 per extra person"`). All other 8 detail files omit price facts. | Inconsistent — confirm if pricing should be verified/published or kept quote-on-enquiry. |
| **Addresses / Boarding Points** | `sunrise-sunset-kayaking.ts:232`, `hourly-kayaking.ts:266`, `private-kayaking.ts:192`: `"Nehru Trophy Ward, Alappuzha, Kerala"`. `shikara-boat-ride.ts:233`: `"Rajiv Jetty, Alappuzha, Kerala"`. Remaining 5 files: `"Alappuzha, Kerala — ... confirmed with your booking"`. Footer/Contact (`site-content.ts:684`): `"Alappuzha, Kerala, India"`. | Partial — no full street address, pin code, or Google Maps coordinates for `LocalBusiness` schema. Confirm `"Nehru Trophy Ward"` and `"Rajiv Jetty"`. |
| **Phone & WhatsApp** | `contactDetails` (`site-content.ts:683`): `"+91 00000 00000 (placeholder)"`; `bookingChannels.whatsappNumber` (`site-content.ts:646`): `""`. | **PLACEHOLDER / MISSING.** Booking via WhatsApp is completely non-functional. |
| **Email Address** | Completely removed from `contactDetails` (`site-content.ts:678-685`). | **MISSING.** Needed if `Organization`/`LocalBusiness` schema or email contact is desired. |
| **Business Hours** | Absent from `contactDetails`; `contactContent.replyNote` (`site-content.ts:613`) states `"7am – 9pm IST"`; kayaking sessions start `6:00 AM`. | Unverified — confirm official opening hours vs reply hours. |
| **Social Media URLs** | `bookingChannels.instagramHandle: ""` (`site-content.ts:648`); `socialLinks` Instagram & Facebook `href: ""` (`site-content.ts:689-690`). | **MISSING / DISABLED.** |
| **Reviews & Statistics** | Orphaned `testimonials` (`Sample guest 1–3`, `Location placeholder`) remain in `site-content.ts:343-365`. Numeric stats were already replaced by non-numeric `valueHighlights` (`site-content.ts:313-334`), also orphaned. | No genuine reviews or verified statistics exist anywhere in the project. |

---

## 7. Current Metadata Inventory

Inspected `src/app/layout.tsx`, `src/app/experiences/page.tsx`, `src/app/experiences/[slug]/page.tsx`, `src/app/gallery/page.tsx`, and live SSR HTML from `next start`:

| Element | Route(s) | Current Value (Source & Generated HTML) | File | Status | Issue & Recommended Fix |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`<html lang>`** | All | `lang="en"` | `layout.tsx:16` | **PASS** | Valid language declaration. |
| **`viewport`** | All | `<meta name="viewport" content="width=device-width, initial-scale=1"/>` | Next.js default | **PASS** | Standard responsive viewport. |
| **`title` / `title.template`** | `/` | `"Bougain Kayak \| Kerala Backwaters Experiences"` (no `template` object) | `layout.tsx:9` | **PARTIAL** | Subpages manually append `\| Bougain Kayak`; define `{ default, template: "%s \| Bougain Kayak" }` in `layout.tsx`. |
| **`title` (Subpages)** | `/experiences`, `/gallery`, `/experiences/[slug]` | `"Experiences \| Bougain Kayak"`, `"Gallery \| Bougain Kayak"`, `"<metaTitle> \| Bougain Kayak"` (`52–65` chars) | `experiences/page.tsx:10`, `gallery/page.tsx:10`, `[slug]/page.tsx:34` | **PASS** | Descriptive and localized with `"Alleppey"`/`"Alappuzha"`. |
| **`meta description`** | `/` | `"Houseboat cruises, backwater kayaking and shikara rides through the enchanting backwaters of Alappuzha, Kerala."` (`113` chars) | `layout.tsx:10-11` | **PARTIAL** | Omits hourly/private kayaking, canoe, country boat, and lake/beach stays. |
| **`meta description` (Subpages)** | `/experiences`, `/gallery`, `/experiences/[slug]` | `155` chars (`/experiences`), `170` chars (`/gallery`), **`148–181` chars** across 9 `[slug]` pages (8 of 9 exceed `160` chars) | `experiences/page.tsx:11`, `gallery/page.tsx:11-12`, `experiences/*.ts` | **PARTIAL** | 8 of 9 detail descriptions + `/gallery` exceed ~155–160 chars and risk SERP truncation. |
| **`metadataBase`** | All | **Unset** -> Next.js falls back to `"http://localhost:3000"` during `next build` | `layout.tsx:8-12` | **FAIL** | Causes `og:image` / `twitter:image` on `/experiences` & `/experiences/[slug]` to output `http://localhost:3000/...`! Set `metadataBase: new URL(SITE_URL)`. |
| **`alternates.canonical`** | `/` | **None** | `layout.tsx` / `page.tsx` | **MISSING** | Add explicit canonical `"/"`. |
| **`alternates.canonical`** | `/experiences`, `/experiences/[slug]`, `/gallery` | Relative `<link rel="canonical" href="/experiences"/>` etc. | `experiences/page.tsx:12`, `[slug]/page.tsx:36`, `gallery/page.tsx:13` | **FAIL** | Relative canonicals instead of absolute `https://...` URLs because `metadataBase` is missing. |
| **`robots` meta** | All | **Not specified** (neither `index: true` nor `noindex`) | All route files | **PARTIAL** | Defaults to index/follow in production, but no preview/staging guard exists. Add explicit `robots` policy + `googleBot` directives. |
| **`openGraph`** | `/` & `/gallery` | **None** | `layout.tsx`, `page.tsx`, `gallery/page.tsx` | **MISSING** | Homepage and Gallery have zero OG tags when shared. |
| **`openGraph`** | `/experiences` & `[slug]` | `type: "website"` (`/experiences`), **`type: "article"`** (`[slug]`), `title`, `description`, `images` (`localhost:3000`), missing `url`, `siteName`, `locale`, `width`/`height` | `experiences/page.tsx:13-23`, `[slug]/page.tsx:37-42` | **FAIL** | Broken `localhost:3000` image URLs, wrong `type: "article"` on commercial service pages, missing `og:url`/`og:site_name`/`og:locale`/`width`/`height`. |
| **`twitter` card** | `/` & `/gallery` | **None** | `layout.tsx`, `gallery/page.tsx` | **MISSING** | Missing `twitter:card`, `title`, `description`, `image`. |
| **`twitter` card** | `/experiences` & `[slug]` | Auto-generated `summary_large_image` from `openGraph`, pointing `twitter:image` to `http://localhost:3000/...` | Inherited from `openGraph` | **FAIL** | Broken `localhost:3000` URLs. |
| **`applicationName`** | All | **Not set** | `layout.tsx` | **MISSING** | Optional; can set `"Bougain Kayak"`. |
| **`themeColor`** | All | **Not set** | `layout.tsx` (`Viewport` export) | **MISSING** | Can set `#a82748` or `#4d0f21` via Next.js `viewport` export. |
| **`favicon` / `icon`** | All | `/favicon.ico` (`26,669 B`, 7 sizes `16–256px`), **monochrome default Next.js icon** | `src/app/favicon.ico` | **FAIL** | Must replace with Bougain Kayak branded icon. `/icon.png` and `/icon.svg` return `404`. |
| **`apple-touch-icon`** | All | **None** (`/apple-icon.png` returns `404`) | `src/app/` | **MISSING** | Add `src/app/apple-icon.png` (`180×180`). |

---

## 8. Complete Heading Hierarchy

### 8.1 Homepage (`/`) — Complete Inventory of All 29 SSR Headings (`home.html`)

| # | Tag | Text Content | Component | File & Line | Visible / SSR | Semantic Assessment |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- |
| — | **`h1`** | *(NONE)* | **`Hero` (`HeroCinematic` / `HeroBrandReveal`)** | `HeroBrandReveal.tsx:21-41` | **MISSING** | **FAIL (P1):** Logo `<img>` is inside `<div className={styles.brandLogo}>`. Zero `<h1>` on `/`. |
| 1 | `h2` | `Where the roads are water` | `ChapterWaterRoads` | `ChapterWaterRoads.tsx:30` | SSR (wrapped in `Reveal` `opacity:0`) | Appropriate section heading, though it is the *first* heading on `/` without a preceding `<h1>`. |
| 2 | `h2` | `Where the big boats can't follow` | `ChapterNarrow` | `ChapterNarrow.tsx:70` | SSR (`Reveal` `opacity:0`) | Appropriate `h2`. |
| 3–5 | `h3` | `Silent` / `At the waterline` / `Slim enough` | `ChapterNarrow` | `ChapterNarrow.tsx:84` | SSR (`Reveal` `opacity:0`) | Appropriate `h3` under #2. |
| 6 | `h2` | `Every Waterway Has a Story` | `ChapterWaterways` | `ChapterWaterways.tsx:60` | SSR (`Reveal` `opacity:0`) | Appropriate `h2` for `#destinations`. |
| 7–11 | `h3` | `The Open Backwaters` / `The Narrow Canals` / `Hidden Village Waterways` / `Islands & Quiet Waters` / `Stay Beside the Water` | `ChapterWaterways` | `ChapterWaterways.tsx:101` | SSR (`Reveal` `opacity:0`) | Appropriate `h3` under #6. |
| 12 | `h2` | `One day, two golden hours` | `ChapterDay` | `ChapterDay.tsx:226` (or `258` static) | Visible SSR | Appropriate `h2`. |
| 13–15 | `h3` | `First light` / `Into the canals` / `Golden hour` | `ChapterDay` | `ChapterDay.tsx:81` (or `276` static) | SSR (2 & 3 at `opacity:0` until scrolled) | Appropriate `h3` under #12. |
| 16 | `h2` | `You bring the curiosity. We handle the water.` | `ChapterEase` | `ChapterEase.tsx:37` | SSR (`Reveal` `opacity:0`) | Appropriate `h2`. |
| 17–20 | `h3` | `Tell us when` / `A briefing and a fitted jacket` / `Calm water, chosen for the day` / `Tea before the paddle home` | `ChapterEase` | `ChapterEase.tsx:73` | SSR (`Reveal` `opacity:0`) | Appropriate `h3` under #16. |
| 21 | `h2` | `Choose your water` | `ChapterExperiences` | `ChapterExperiences.tsx:239` | Visible SSR | Appropriate `h2` for `#experiences`. *(Note: the 9 service cards use `<span className={styles.cardTitle}>` at line `268` instead of `<h3>`!)* |
| 22 | `h3` | `Not sure which one?` | `ChapterExperiences` | `ChapterExperiences.tsx:281` | Visible SSR | Appropriate `h3` under #21. |
| 23 | `h2` | `Alappuzha, Frame by Frame` | `Gallery` (`SectionHeading`) | `Gallery.tsx:43` -> `SectionHeading.tsx:43` | SSR (`opacity:0` container) | Appropriate `h2` for `#gallery`. |
| 24 | `h2` | `The water is ready when you are.` | `Finale` | `Finale.tsx:49` | SSR (`Reveal` `opacity:0`) | Appropriate `h2`. |
| 25 | `h2` | `Begin Your Backwater Journey` | `Contact` (`SectionHeading`) | `Contact.tsx:79` -> `SectionHeading.tsx:43` | SSR (`opacity:0` container) | Appropriate `h2` for `#contact` (nested inside `<Finale>`). |
| 26 | `h3` | `What would you like to book?` | `Contact` | `Contact.tsx:128` | SSR (`opacity:0` card) | Appropriate `h3` under #25. |
| 27–29 | `h3` | `Quick Links` / `Experiences` / `Contact` | `Footer` | `Footer.tsx:82,96,110` | SSR (`staggerItem` `opacity:0`) | `h3` headings without an enclosing `<h2>` in `<footer>` (semantic jump). |

### 8.2 Subpage Heading Inventories (Verified from Production HTML)
- **`/experiences` (16 headings):** `<h1>` `"Ways to Meet the Backwaters"` (`ExperienceIndexHero.tsx:76`) -> `<h2>` `"Choose Your Water"` -> 9× `<h3>` service titles (`ExperienceList.tsx:67`) -> `<h2>` `"Begin Your Backwater Journey"` -> `<h3>` `"What would you like to book?"` -> Footer 3× `<h3>`. *(Clean hierarchy)*
- **`/experiences/[slug]` (24 headings):** `<h1>` (e.g., `"Sunrise & Sunset Kayaking"` in `ExperienceHero.tsx:143`) -> 7× `<h2>` (`Overview`, `Sessions`, `Highlights`, `Inclusions`, `Meeting`, `Notes`, `CTA`) with nested `<h3>`s -> `<h2>` `Contact` + `<h3>` -> Footer 3× `<h3>`. *(Clean hierarchy, though `ExperienceSessions` renders only the active tab's `<h3>` in SSR HTML)*
- **`/gallery` (4 headings):** `<h1>` `"Every Moment on the Water"` (`GalleryHero.tsx:51`) -> Footer 3× `<h3>` (`Quick Links`, `Experiences`, `Contact`). **Skips `<h2>` entirely** (`<h1>` -> `<h3>`).

### 8.3 Heading Anti-Pattern Checklist
- **Missing H1:** **FAIL** on `/` (`Hero` has zero `<h1>`). **PASS** on `/experiences`, `/experiences/[slug]`, `/gallery`.
- **Multiple competing H1s:** **PASS** (0 on `/`, 1 each on subpages).
- **Empty / logo-only headings:** **PASS** (no empty `<h*>` tags).
- **Heading level jumps:** **FAIL** on `/gallery` (`<h1>` -> `<h3>` in Footer) and minor jump in `Footer` (`<h2>` not present inside `<footer>`).
- **Missing subheadings:** **FAIL** in `ChapterExperiences.tsx:268` where all 9 experience card titles use `<span className={styles.cardTitle}>` instead of `<h3>`; `Prologue` (`#our-story`) also has no heading (`<h2>`).
- **Duplicate desktop/mobile headings:** **PASS** on active routes (`ChapterDay` renders *either* `PinnedDay` OR `StaticDay` via `reduce`, never both). *(Note: orphaned `Destinations.tsx` did duplicate headings across `.pinnedOnly`, `.staticOnly`, `.mobileOnly`.)*
- **Important headings hidden before animation:** **PARTIAL/FAIL** — `Hero` subpage `<h1>`s use `y: "110%"` inside `.lineMask { overflow: hidden }` (present in DOM, clipped visually until JS animates), while `SectionHeading` and `<Reveal>` headings on `/` ship with inline `opacity: 0` in SSR HTML.

### 8.4 Recommended Hero `<h1>` Solution & Final Hierarchy for `/`
Because the cinematic Hero intentionally presents the wordmark image (`/brand/logo2.png`, `"BOUGAIN KAYAK — Paddle Through Paradise"`) over the sunset kayak composition (`HeroBrandReveal.tsx`), **do NOT insert a hidden `sr-only` keyword-stuffed `<h1>` and do NOT redesign the Hero**:
- **Best option (zero visual change, genuinely accessible):** In `HeroBrandReveal.tsx:24-41`, promote the centered brand wordmark wrapper from `<div>` to `<h1 className={styles.brandLogo}>` and give the `<SafeImage>` a clear primary accessible name (e.g., `"Bougain Kayak — Backwater Kayaking, Boat Rides & Houseboats in Alappuzha, Kerala"`). Alternatively, if a visible text `<h1>` is desired without changing layout balance, style `HeroLocationLabel` or `Prologue`'s main opening statement (`"In Alappuzha, the roads are made of water..."`) — though placing `<h1>` inside `HeroBrandReveal` preserves top-of-page hierarchy above all `<h2>`s.
- **Recommended Final Hierarchy on `/`:**
  - `<h1>`: Hero brand title (`Bougain Kayak — ...`)
  - `<h2>`: Chapter headings (`Where the roads are water`, `Where the big boats can't follow`, `Every Waterway Has a Story`, `One day, two golden hours`, `You bring the curiosity. We handle the water.`, `Choose your water`, `Alappuzha, Frame by Frame`, `The water is ready when you are.`, `Begin Your Backwater Journey`)
  - `<h3>`: Sub-items inside chapters (3 kayak points, 5 waterway stops, 3 day scenes, 4 onboarding steps, **all 9 experience cards in `ChapterExperiences`**, outro card, Contact booking prompt, and Footer columns or `<h2>` visually styled as `.heading` in Footer).

---

## 9. Canonical URL Audit

| Check | Current Implementation | Status | Evidence & Notes |
| :--- | :--- | :--- | :--- |
| Canonical tag on `/` | None | **MISSING** | `home.html` contains zero `<link rel="canonical">` tags. |
| Canonical tag on subpages | Relative paths (`"/experiences"`, `"/experiences/<slug>"`, `"/gallery"`) | **FAIL** | `experiences/page.tsx:12`, `[slug]/page.tsx:36`, `gallery/page.tsx:13`. |
| Absolute HTTPS URLs | Not absolute (relative on subpages; OG images resolve to `http://localhost:3000`) | **FAIL** | `metadataBase` is missing in `src/app/layout.tsx`. |
| Production domain configured | **None anywhere in codebase or `.env*`** | **MISSING** | **Requires actual domain from owner.** Do NOT hardcode or guess a domain. |
| WWW vs non-WWW & HTTPS | Not enforced in app code | **NOT VERIFIED / DEPLOYMENT** | Must be enforced via DNS/CDN/Vercel/Nginx 301/308 redirect matching `SITE_URL`. |
| Trailing slash consistency | `GET /experiences/` returns `308 -> /experiences` | **PASS** | Next.js default (`trailingSlash: false`). Canonical URLs must match non-trailing-slash format. |
| Query parameter handling | `HEAD /?utm_source=test` returns `200` with no canonical on `/` | **FAIL** | Without self-referencing canonical on `/`, `?utm_*` / `?fbclid=` URLs risk duplicate indexing. |
| Duplicate / conflicting canonicals | None | **PASS** | Single canonical per subpage where declared. |

**Recommended Configuration:** Define a single helper (e.g., `SITE_URL = process.env.NEXT_PUBLIC_SITE_URL`) feeding `metadataBase: new URL(SITE_URL)` in `src/app/layout.tsx`, plus `alternates: { canonical: "/" }` on `src/app/page.tsx` and explicit `alternates.canonical` on every route.

---

## 10. Sitemap Audit

- **Files Checked:** `src/app/sitemap.ts`, `src/app/sitemap.xml`, `public/sitemap.xml` — **none exist**.
- **Live HTTP Verification:** `GET /sitemap.xml` returns **HTTP `404`** (`text/html`).
- **Correct Scope for Actual Architecture:** Because the project currently serves **12 real, indexable HTML routes** (NOT just 1 page), `src/app/sitemap.ts` (`MetadataRoute.Sitemap`) should output **exact canonical absolute URLs** for:
  1. `/` (`priority: 1.0`)
  2. `/experiences` (`priority: 0.9`)
  3. `/gallery` (`priority: 0.7`)
  4. All 9 `/experiences/[slug]` URLs generated dynamically from `experienceDetails` (`src/data/experiences/index.ts:22-32`) (`priority: 0.8`).
- **Explicit Exclusion:** Never include `#hash` section anchors (`/#our-story`, `/#destinations`, `/#gallery`, `/#contact`) or 404 aliases (`/experiences/country-boat-ride`).

---

## 11. Robots and Indexing Audit

- **Files Checked:** `src/app/robots.ts`, `public/robots.txt`, `middleware.ts`, `next.config.ts`, `layout.tsx` — **none define robots or crawler directives**.
- **Live HTTP Verification:** `GET /robots.txt` returns **HTTP `404`**; `X-Robots-Tag` header is absent on all routes; `<meta name="robots">` is absent in all HTML pages.
- **Crawling vs Indexing Distinction:**
  - `robots.txt` (`src/app/robots.ts`) controls **crawling** (`Allow` / `Disallow` + `Sitemap: https://<domain>/sitemap.xml`). Blocking CSS/JS or `/_next/static` prevents Googlebot from rendering pages and hurts SEO; `Disallow` also does **not** guarantee deindexing if URLs are linked externally.
  - `<meta name="robots">` / HTTP `X-Robots-Tag` controls **indexing** (`index, follow` vs `noindex, nofollow`).
- **Recommendation:** Create `src/app/robots.ts` allowing `/` while linking the absolute sitemap URL, AND add an environment check so non-production preview/staging deployments automatically emit `Disallow: /` and `robots: { index: false, follow: false }` without ever risking `noindex` in production.

---

## 12. Open Graph and Social Metadata

| Tag | `/` | `/experiences` | `/experiences/[slug]` | `/gallery` | Issues |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `og:title` | **MISSING** | `"Experiences \| Bougain Kayak"` | `<detail.metaTitle>` (omits brand) | **MISSING** | Missing on `/` and `/gallery`. |
| `og:description` | **MISSING** | `experienceIndexContent.lead` | `<detail.metaDescription>` | **MISSING** | Missing on `/` and `/gallery`. |
| `og:url` | **MISSING** | **MISSING** | **MISSING** | **MISSING** | Not emitted on any route. |
| `og:type` | **MISSING** | `"website"` | **`"article"`** (`[slug]/page.tsx:38`) | **MISSING** | Service pages should use `"website"` rather than `"article"`. |
| `og:site_name` | **MISSING** | **MISSING** | **MISSING** | **MISSING** | Set `"Bougain Kayak"` globally in `layout.tsx`. |
| `og:locale` | **MISSING** | **MISSING** | **MISSING** | **MISSING** | Set `"en_IN"` (or `"en_US"`). |
| `og:image` | **MISSING** | `http://localhost:3000/images/houseboat/houseboat-01.jpg` | `http://localhost:3000/images/...` | **MISSING** | `localhost:3000` breaks social previews; `/` & `/gallery` have no OG image. |
| `og:image:width` / `height` | **MISSING** | **MISSING** | **MISSING** | **MISSING** | Missing explicit dimensions (`1200×630` recommended). |
| `og:image:alt` | **MISSING** | Present | Present | **MISSING** | Missing on `/` and `/gallery`. |
| `twitter:card` | **MISSING** | `summary_large_image` | `summary_large_image` | **MISSING** | Missing on `/` and `/gallery`. |
| `twitter:title` / `desc` / `image` / `alt` | **MISSING** | Generated with `localhost:3000` | Generated with `localhost:3000` | **MISSING** | Fails external Twitter/WhatsApp scraper fetch due to `localhost:3000`. |

- **Temporary vs Dedicated OG Image:** `public/images/hero/sunset-kayak-master.webp` (`2560×1440`, 16:9, `406 KB`) or `public/images/houseboat/houseboat-01.jpg` (`1600×1066`) can act as an interim fallback once `metadataBase` is configured, **provided** you verify WhatsApp/Facebook scraper WebP support — a dedicated **`1200×630` JPG or PNG** (`public/images/og/bougain-kayak-og.jpg`) is strongly recommended as the permanent default OG image.

---

## 13. Structured Data Audit

- **Existing Implementation:** **ZERO** `<script type="application/ld+json">` or Schema.org microdata exists anywhere in `src/` or in the live production HTML of any route (`application/ld+json: false`).
- **Recommended Schema Types for Bougain Kayak:**
  1. **`Organization` + `LocalBusiness` (or `TouristAttraction` / `SportsActivityLocation`)** on `/` (site-wide graph): represents Bougain Kayak in Alappuzha, Kerala (`name`, `url`, `logo`, `image`, `address`, `areaServed`, `telephone`, `sameAs`, `openingHoursSpecification`).
  2. **`WebSite`** on `/`: `@id`, `url`, `name`, `description`, `publisher` reference.
  3. **`Service` / `TouristTrip`** on `/experiences/[slug]` (and `ItemList` on `/experiences`): represents each of the 9 actual offerings (`name`, `description`, `provider`, `areaServed`, `url`, `image`).
  4. **`BreadcrumbList`** on `/experiences` (`Home > Experiences`) and `/experiences/[slug]` (`Home > Experiences > <Service>`), matching the visible breadcrumbs already rendered in `ExperienceIndexHero.tsx:62-70` and `ExperienceHero.tsx:125-137`.
  5. **`FAQPage`** on `/experiences/[slug]` (6 visible Q&As per page): valid Schema.org semantics for AI/search parsers, though **not eligible for Google Search FAQ rich results** since Google restricted FAQ rich results in 2023 to authoritative government and health websites.
- **Not Recommended Right Now:**
  - **`AggregateRating` / `Review`:** Strictly forbidden while zero genuine reviews/ratings exist in the codebase.
  - **`VideoObject`:** Not appropriate until a final promo video is visible/discoverable in initial HTML with `thumbnailUrl`, `uploadDate`, `duration`, and `description` (current clip is a 10s placeholder inside a closed modal).
- **Schema.org Validity vs Rich Results Eligibility:** JSON-LD `Organization`, `WebSite`, `Service`, and `FAQPage` help search engines and LLMs understand entities, while **only specific schemas** (such as `BreadcrumbList` or properly populated `LocalBusiness` / `Product` where applicable) trigger Google SERP rich results.
- **Required Real Data Before Emitting Schema:** Production domain URL, verified street address + postal code + coordinates, real phone number, official opening hours, and real Facebook/Instagram profile URLs.

---

## 14. Semantic HTML Audit

- **Positive Semantic Practices Observed:**
  - Single `<main>` landmark per route (`page.tsx:26`, `experiences/page.tsx:36`, `[slug]/page.tsx:57`, `gallery/page.tsx:20`).
  - Distinct `<header>`, `<footer>`, and labelled `<nav aria-label="Primary|Mobile|Quick links|Experiences|Breadcrumb">` landmarks.
  - Appropriate `<dl>/<dt>/<dd>` for geography facts (`ChapterWaterRoads.tsx:43-50`), `<ol>` for ordered routes/steps/moments, and `<button type="button">` for interactive controls.
- **Semantic & ARIA Defects Found:**
  1. **Clickable `<div>` wrappers:** `ExperienceHero.tsx:185-188` and `ExperienceCta.tsx:84-87` wrap `<Button href=...>` in `<div className={styles.ctaWrap} onClick={() => ...}>` (instead of passing `onClick` to `<AnchorLink>` like `HeroActions.tsx:34` or using `PreselectButton`). *(Same pattern also exists in orphaned `Luxury.tsx:111`.)*
  2. **Missing `<address>` element:** Neither `Footer.tsx:111-120`, `Contact.tsx:102-117`, nor `ExperienceMeeting.tsx:61-70` wraps contact/location details in `<address>`.
  3. **Missing `<article>` & `<h3>` on homepage service cards:** `ChapterExperiences.tsx:251-276` renders each of the 9 services as `<li><AnchorLink><span>...</span></AnchorLink></li>` without `<article>` or `<h3>`.
  4. **Section without heading (`Prologue`):** `Prologue.tsx:15-42` (`<section id="our-story">`) has no heading (`<h2>`).
  5. **Footer heading jump:** `Footer.tsx:82,96,110` renders `<h3>` without a parent `<h2>`.
  6. **Incomplete `tablist` ARIA in `GalleryExplorer`:** `GalleryExplorer.tsx:55-80` sets `role="tablist"` and `role="tab"` on category filter buttons, but has no `aria-controls` and no `role="tabpanel"` on the grid below.
  7. **Blank `alt=""` on interactive wheel thumbnails:** `PhotoWheel.tsx:217-235` uses `alt=""` inside `<button aria-label="Show photograph N of 8">` (accessible via button label, though descriptive `alt` or matching titles would improve image/button clarity).

---

## 15. JavaScript and Server Rendering Audit

### 15.1 Client vs Server Component Split
- **Server Components (13 files):** `src/app/layout.tsx`, `page.tsx`, `experiences/page.tsx`, `experiences/[slug]/page.tsx`, `gallery/page.tsx`, `Prologue.tsx`, `ChapterWaterRoads.tsx`, `ChapterNarrow.tsx`, `ChapterWaterways.tsx`, `ChapterEase.tsx`, `ChapterFrames.tsx`, `Finale.tsx`, `Container.tsx`, `Button.tsx`, `BookingChannel.tsx`.
- **Client Components (`"use client"`, 45 files):** `Header`, `Footer`, `SmoothScroll`, `BootLoader`, `RouteLoader`, `Hero`/`HeroCinematic`, `ChapterDay`, `ChapterExperiences`, `Gallery`/`PhotoWheel`/`Lightbox`, `Contact`, `ExperienceVideoModal`, `ExperienceIndex/*`, `ExperienceDetail/*`, `GalleryPage/*`, `Reveal`, `AnchorLink`, `SafeImage`, `SectionHeading`, `ScrubText`, `StepAnimation`, `RouteLine`, `ScrollProgress`, etc.
- **Dynamic Imports:** Zero `next/dynamic(..., { ssr: false })` calls. Only `StepAnimation.tsx:42` dynamically imports `lottie-web/build/player/lottie_light` inside `useEffect`.

### 15.2 Critical SSR & No-JS Inspection Findings (Verified on Production `next start` HTML)
1. **Services (`ChapterExperiences`) & Destinations (`ChapterWaterways`) on `/`:**
   - **Verified present in initial SSR HTML:** All 9 service titles/descriptions/links and all 5 destination titles/descriptions/locations/tags appear verbatim in `home.html` (outside `<script>` tags).
   - *Important clarification:* `ChapterWaterways` on `/` is **not** scroll-pinned (`Destinations.tsx` was the pinned implementation and is now orphaned). `ChapterExperiences` and `ChapterDay` *are* scroll-pinned on desktop, yet both render all cards/scenes in SSR HTML.
2. **93 Inline `opacity: 0` Elements in Homepage SSR DOM (CRITICAL JS-DEPENDENCY ISSUE):**
   - Stripping `<script>` from `home.html` reveals **93 elements** with inline `style="opacity:0..."` (from Motion `initial="hidden"` / `whileInView` inside `Reveal`, `HeroActions`, `HeroScrollIndicator`, `SectionHeading`, `Contact`, `Footer`) plus **37 `.scrub-word` spans at `opacity: 0.14`**.
   - `src/app/layout.tsx:22-26` `<noscript>` only overrides `.boot-overlay{display:none!important}.scrub-word{opacity:1!important}`. It does **NOT** reset inline `opacity:0` on Motion elements! If JavaScript fails, times out, or is blocked by a crawler/privacy extension, almost every heading, image, and card below the fold remains invisible (`opacity: 0`).
3. **Unmounted Tabs & Collapsed FAQs on `/experiences/[slug]` (CONFIRMED):**
   - Stripping `<script>` from `sunrise.html` proves:
     - **Tabs (`ExperienceSessions.tsx:32,102-137`):** Only the first tab (`Sunrise` — `"The backwaters, before anyone else"`) exists in the visible SSR DOM. The `Sunset` tab (`"Paddling into the gold"` and all 4 evening timeline moments) is **completely absent from the DOM** (stored only inside Next.js `__next_f` flight script payloads) until clicked! Same for `"Beach view"` on `/experiences/stays` and `"Night & morning"` on `/experiences/houseboat-overnight`.
     - **FAQs (`ExperienceNotes.tsx:19,68`):** Only FAQ #1 (`openId = detail.notes[0]?.id`) renders its answer in the visible SSR DOM. **Answers #2–#6 (45 out of 54 FAQ answers across the 9 detail pages)** are unmounted behind `AnimatePresence` + `{isOpen && ...}` until clicked!
4. **Hero & Video Modal:**
   - `Hero` renders background/kayak `<img>` tags (`alt=""`) and wordmark `<img>` (`alt="Bougain Kayak"`) in SSR HTML, plus `<BootLoader>` (`z-index: 1000`) covering the entire screen in SSR HTML.
   - `ExperienceVideoModal` (`ExperienceVideoModal.tsx:75`) and `Lightbox` (`Lightbox.tsx:59,84` using `useSyncExternalStore` + `createPortal`) return `null` on the server — `<video>` does not exist in `home.html`.

### 15.3 5-State Rendering Comparison

| State | Homepage (`/`) | Experience Detail (`/experiences/[slug]`) |
| :--- | :--- | :--- |
| **1. Initial SSR HTML** | All text/links for 9 services & 5 waterways exist in DOM, **but** `BootLoader` covers viewport (`z-index:1000`), `<h1>` is missing, 93 elements have inline `opacity:0`, `ExperienceVideoModal` & `Lightbox` are absent (`null`). | `<h1>`, overview, tab 1, highlights, inclusions, meeting, all 6 FAQ questions, and FAQ #1 answer are in DOM. **Inactive tabs & FAQ answers #2–#6 are NOT in DOM.** |
| **2. Hydrated Browser DOM** | `BootLoader` runs `>=1.4s` then exits; `HeroCinematic` remounts & animates `4.05s`; `RouteLine` measures & draws; scroll reveals clear `opacity:0` as sections enter `viewportOnce`. | `ExperienceSessions` & `ExperienceNotes` become interactive; tabs & FAQs mount on click. |
| **3. Without JavaScript** *(code-analyzed)* | `<noscript>` hides `BootLoader` and shows `ScrubText` words, **but 93 Motion `opacity:0` elements remain invisible**; `PhotoWheel` cannot turn; `ExperienceVideoModal` & `Lightbox` cannot open. | Same `opacity:0` issue on `SectionHeading`/`Reveal`/`ExperienceHero`; user cannot switch session tabs or expand FAQs #2–#6. |
| **4. Pre-Scroll / Pre-Click** | Only `BootLoader` is visible for first `~1.7–2.6s`, then `Hero`. Below-fold `whileInView` items wait at `opacity:0` until scrolled into view (`amount: 0.2`). | Hero plate animates in; below-fold sections wait at `opacity:0`; only tab 1 & FAQ 1 visible. |
| **5. Mobile-Rendered** *(code-analyzed)* | `ChapterExperiences` becomes horizontal swipe row (`<1024px`) instead of pinned track; `Hero` uses `150svh` & `BOW_SCALE_PHONE = 1.82`. Same text content as desktop. | Single-column responsive layout; same content parity as desktop. |

---

## 16. Internal Navigation Audit

Inspected `Header.tsx`, `Footer.tsx`, `AnchorLink.tsx`, `src/lib/scroll.ts`, `src/data/site-content.ts`, and `src/data/experiences/*.ts`:

| Link / Control | Source | Target (`href`) | Status & Issue |
| :--- | :--- | :--- | :--- |
| **Header Logo** | `Header.tsx:126` | `/` | **PASS.** |
| **Header Nav (6 links)** | `site-content.ts:148-155` | `/`, `#our-story`, `#destinations`, `/experiences`, `#gallery`, `#contact` | **PARTIAL:** On `/` all IDs exist (`Prologue`, `ChapterWaterways`, `Gallery`, `Contact`). However, `"Gallery"` scrolls to `#gallery` instead of linking to `/gallery`, leaving `/gallery` absent from primary nav. |
| **Header "Book Now" & Card/Page `#contact` links on Subpages** | `Header.tsx:161`, `Footer.tsx`, `HeroActions.tsx`, `ExperienceList.tsx` | `#contact` -> rewritten by `resolveSectionHref` to **`/#contact`** | **BUG (`src/lib/scroll.ts:160-163`):** Because `homeSectionIds` includes `"contact"`, `AnchorLink` on `/experiences` and `/experiences/[slug]` rewrites `href="#contact"` to `"/#contact"`, **navigating back to the homepage even though `<Contact id="contact" />` is rendered right at the bottom of `/experiences` and `/experiences/[slug]`!** (Only `#enquiry` on detail pages stays in place.) |
| **Hero Scroll Cue** | `HeroScrollIndicator.tsx:19` | `#experiences` | **PARTIAL UX:** Skips `Prologue` and Chapters 01–05 (`#our-story`, `#destinations`, etc.), jumping straight down to Chapter 06. |
| **Experience Cards (`ChapterExperiences` / `ExperienceList` / `Footer`)** | `experiences/index.ts:51-54` | `/experiences/<slug>` (all 9 valid) | **PASS:** All 9 slugs resolve to `200` static SSG pages. |
| **Detail CTA `secondaryCta`** | `experiences/*.ts` (7 of 9 files) | `"/#experiences"` | **PARTIAL:** Bypasses the dedicated `/experiences` index page (unlike `Header` -> `/experiences`). (`houseboat-day` & `houseboat-overnight` cross-link to each other cleanly.) |
| **Fixed Header Scroll Offset** | `src/lib/scroll.ts:33`, `globals.css:50` | `{ offset: 0 }`, `scroll-padding-top: 0` | **PARTIAL:** Sections without extra top padding (e.g. `#our-story`, `#destinations`, `#experiences`, `#gallery`) can have their top edge overlap behind the `52–60px` fixed header after anchor scrolling. |
| **WhatsApp & Instagram Booking (`Contact`)** | `site-content.ts:644-673`, `BookingChannel.tsx:39-45` | `""` (`<span aria-disabled="true">`) | **INCOMPLETE:** Non-functional until `whatsappNumber` and `instagramHandle` are supplied. |
| **Footer Social Links (IG, FB)** | `site-content.ts:688-691`, `Footer.tsx:56-75` | `""` (`<span aria-hidden="true">`) | **INCOMPLETE:** Non-functional until real URLs are provided. |
| **Phone / Email Links** | `Contact.tsx:112`, `Footer.tsx:117` | Plain text `<span>` | **INCOMPLETE:** No `tel:` link (placeholder `+91 00000 00000`) and no `mailto:` link. |

---

## 17. Image SEO and Asset Inventory

**Total Public Footprint:** `88` files across `public/` totaling **`26.74 MB`** (`0` unused files, `0` missing files).

### 17.1 Complete Image & Brand Inventory

| Folder / File | Count & Dimensions | Total / File Size | Used In | Current `alt` Text | `loading` / `priority` / `sizes` | Issues Identified |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/brand/logo.png` | 1 PNG (`379×412`) | `15.1 KB` | `BootLoader.tsx:260` (+ CSS mask) | `""` (decorative) | `next/image`, `priority` | Competes as an extra `priority` request on `/`. |
| `/brand/logo2.png` | 1 PNG (`1362×221`) | `22.7 KB` | `Header`, `HeroBrandReveal`, `RouteLoader`, `Footer` | `"Bougain Kayak"` | `next/image`, `priority` in Header/Hero/RouteLoader, **NO `sizes` prop** | Missing `sizes` causes Next.js to emit `w=3840` in SSR HTML (`home.html`)! |
| `/images/hero/background.png` | 1 PNG (`1672×941`) | **`1,829,933 B` (1.75 MB)** | `HeroCinematic.tsx:124` (`HeroLayer`) | `""` (inside `aria-hidden` `.layers`) | `next/image`, `fill`, `priority`, `sizes="100vw"` | **Unoptimized 1.75 MB PNG**; native `1672×941` is smaller than `SCENE_VIEWBOX` (`2560×1440`); `alt=""` leaves hero with no image alt. |
| `/images/hero/foreground-kayak.png` | 1 PNG (`2560×1440`) | **`870,584 B` (850 KB)** | `HeroCinematic.tsx:153` (`HeroLayer`) | `""` (inside `aria-hidden` `.layers`) | `next/image`, `fill`, `priority`, `sizes="100vw"` | Large PNG with alpha transparency (`850 KB`); convert to compressed WebP/AVIF. |
| `/images/hero/sunset-kayak-master.webp` | 1 WebP (`2560×1440`) | `406,132 B` (397 KB) | `experienceVideo.poster` (`site-content.ts:109,137`) | N/A (`<video poster>`) | Loaded only when modal opens | Unused on initial page load despite being the well-compressed `2560×1440` WebP master. |
| `/images/kayaking/kayaking-01..24.jpg` | 24 JPGs (`960×1280`) | `4.74 MB` (`87–322 KB`) | `story.ts`, `site-content.ts`, `experiences/*`, `GalleryHero`, `photos.ts` | Varied descriptive & generic alts | `next/image`, `fill`, mostly `lazy`, `sizes` `17vw–100vw` | `kayaking-02/03/04` repeat generic alts across multiple files in `photos.ts` (4×, 4×, 3×). |
| `/images/stays/stays-01..46.jpg` | 46 JPGs (`768×1024`, `1280×854`, `1600×1066`, `854×1280`) | `6.02 MB` (`63–261 KB`) | `stays.ts`, `site-content.ts`, `photos.ts` | Heavy generic repetition | `next/image`, `fill`, `lazy` | **6 duplicate pairs (`MD5` identical)** + 38 of 46 photos reuse just 5 generic alt strings (`8×, 8×, 8×, 7×, 7×`)! |
| `/images/houseboat/houseboat-01..04.jpg` | 4 JPGs (`1600×1066`, `1066×1600`) | `666.2 KB` (`121–202 KB`) | `site-content.ts`, `story.ts`, `houseboat-*.ts`, `ExperienceIndexHero`, `photos.ts` | Descriptive | `next/image`, `fill`, `priority` on `ExperienceIndexHero` & `houseboat-day` hero | **All 4 files are byte-identical (`MD5`) to `stays-43, 34, 40, 30.jpg`**! |
| `/images/shikara/shikara-01..03.jpg` | 3 JPGs (`1078×1461`, `1071×1339`, `1064×1294`) | `549.3 KB` | `site-content.ts`, `shikara-boat-ride.ts`, `photos.ts` | Descriptive | `next/image`, `fill`, `lazy` | `shikara-01.jpg` is portrait (`1078×1461`) used in landscape/wide slots too (`ExperienceHero`, `Gallery` `PhotoWheel`). |
| `/images/country-boat/country-boat-01..03.jpg` | 3 JPGs (`960×1280`) | `522.5 KB` | `site-content.ts`, `country-boat-ride.ts`, `sunrise-sunset-kayaking.ts`, `photos.ts` | Descriptive | `next/image`, `fill`, `lazy` | Portrait `960×1280` photos placed in wide hero/landscape slots on detail pages. |
| `/images/canoe/canoe-01..02.jpg` | 2 JPGs (`900×1600`) | `548.1 KB` | `site-content.ts`, `story.ts`, `canoe-ride.ts`, `photos.ts` | Descriptive | `next/image`, `fill`, `lazy` | Tall 9:16 portrait (`900×1600`) placed in full-bleed `ExperienceHero` (`16:9` desktop viewport) — heavy vertical cropping. |

### 17.2 Exact Byte-Identical Duplicates (`MD5` Verified) & Likely LCP Element
- **7 Duplicate File Pairs in `public/images/`:**
  1. `houseboat/houseboat-01.jpg` === `stays/stays-43.jpg`
  2. `houseboat/houseboat-02.jpg` === `stays/stays-34.jpg`
  3. `houseboat/houseboat-03.jpg` === `stays/stays-40.jpg`
  4. `houseboat/houseboat-04.jpg` === `stays/stays-30.jpg`
  5. `stays/stays-01.jpg` === `stays/stays-22.jpg`
  6. `stays/stays-03.jpg` === `stays/stays-10.jpg`
  7. `stays/stays-05.jpg` === `stays/stays-19.jpg`
- **Likely LCP Element on `/` (Static Analysis — Not Lab-Measured):**
  - During boot (`0–2.3s`), `BootLoader` covers 100% of the viewport; once it fades out, the `100vw` `Hero` plates (`background.png` + `foreground-kayak.png`) and centered `logo2.png` become the largest above-the-fold visual elements. Note that 5 images on `/` simultaneously carry `priority` (`BootLoader` `logo.png`, `Header` `logo2.png`, `HeroBrandReveal` `logo2.png`, `Hero` `background.png`, `Hero` `foreground-kayak.png`), diluting `fetchpriority="high"` effectiveness.
- **Optimization Without Visual Change:** Convert `hero/background.png` & `hero/foreground-kayak.png` to lossless/lossy WebP (preserving alpha on `foreground-kayak.png`), add `sizes` on `logo2.png`, remove `priority` from `Header` logo or `BootLoader` competition, deduplicate identical `stays`/`houseboat` files, and write unique descriptive `alt` text for all 82 `galleryPhotos`.

---

## 18. Video SEO Audit

- **Asset Verified:** `public/videos/kerala-backwaters-hero.mp4`
  - **File size:** `11,266,143 B` (`10.74 MB`)
  - **Container / Codecs:** MP4 (`mp42`/`isom`), H.264 (`avc1`) video + AAC (`mp4a`, `128 kbps`) audio, `moov` atom at byte `6353` (fast-start web streaming ready).
  - **Resolution & Duration:** `1280×720`, `00:00:10` (`10s` placeholder clip noted in `site-content.ts:131`).
- **Implementation (`ExperienceVideoModal.tsx:178-193`):**
  - Rendered **only when the user clicks `"Watch Experience"`** (`open={videoOpen}`).
  - Attributes: `playsInline`, `preload="auto"` (only while modal is open), muted initially via `video.muted = true` (`line 130`) so autoplay works, `poster="/images/hero/sunset-kayak-master.webp"`, stops cleanly on unmount via `return () => video.pause()` (`line 134`).
  - **Accessibility gaps:** Custom play/pause/mute/close controls + Tab focus trap + Escape close + focus restoration are implemented, **but `<video>` has no `<track kind="captions">` / `<track kind="descriptions">`** and the progress bar is non-interactive (`aria-hidden`).
- **SEO & Video Search Indexing Assessment:**
  - **Discoverability:** **Not discoverable** without clicking `"Watch Experience"` — `<video>` does not exist in `home.html`.
  - **`VideoObject` Eligibility:** **NOT appropriate right now.** Optimizing video playback performance (on-demand modal, fast-start `moov`, WebP poster) is separate from Google Video Search indexing eligibility, which requires the video to be embedded visibly on a page (ideally a dedicated watch context or prominent main-content player) with real duration, thumbnail, uploadDate, and non-placeholder footage.

---

## 19. Favicon and Brand Assets

| Asset / Endpoint | Location / Status | Findings & Recommendation |
| :--- | :--- | :--- |
| **`/favicon.ico`** | `src/app/favicon.ico` (`26,669 B`, HTTP `200`) | Contains 7 PNG frames (`16×16` to `256×256`), committed in `9990df6`, pixel-verified **100% monochrome black/white (`nonGray: 0`) — still the default Next.js triangle/N favicon!** Must be replaced with Bougain Kayak's emblem (`logo.png` in `#a82748` burgundy on white/transparent). |
| **`/icon.png` / `/icon.svg`** | HTTP `404` | **MISSING.** Add `src/app/icon.png` (`512×512`) or `src/app/icon.svg`. |
| **`/apple-icon.png`** | HTTP `404` | **MISSING.** Add `src/app/apple-icon.png` (`180×180` on solid `#ffffff` or `#a82748` background). |
| **`/manifest.webmanifest`** | HTTP `404` | **MISSING.** Optional PWA manifest (`src/app/manifest.ts`) with `192×192` and `512×512` icons. |
| **`/brand/logo.png`** | `public/brand/logo.png` (`379×412`, `15.1 KB`, HTTP `200`) | White outline monogram `"B"` with crossed paddles; used only in `BootLoader.tsx:17`. |
| **`/brand/logo2.png`** | `public/brand/logo2.png` (`1362×221`, `22.7 KB`, HTTP `200`) | Main burgundy wordmark; used in `Header`, `HeroBrandReveal`, `RouteLoader`, `Footer` with `alt="Bougain Kayak"`. |

---

## 20. Redirect and Error Handling Audit

Tested against a live production build (`next start -p 3111`):

| Probed Path | Status | Content-Type | Cache-Control | Redirect / Notes |
| :--- | :---: | :--- | :--- | :--- |
| `GET /` | `200` | `text/html; charset=utf-8` | `s-maxage=31536000` | Static homepage (`173,293 B`). |
| `GET /experiences` | `200` | `text/html; charset=utf-8` | `s-maxage=31536000` | Static index (`56,069 B`). |
| `GET /experiences/sunrise-sunset-kayaking` | `200` | `text/html; charset=utf-8` | `s-maxage=31536000` | SSG detail (`88,013 B`). |
| `GET /experiences/stays` | `200` | `text/html; charset=utf-8` | `s-maxage=31536000` | SSG detail (`86,865 B`). |
| `GET /experiences/country-boat-ride` | `404` | `text/html; charset=utf-8` | `s-maxage=31536000` | Valid slug is `/experiences/country-boat-village-tour`; add redirect if old slug was ever shared. |
| `GET /gallery` | `200` | `text/html; charset=utf-8` | `s-maxage=31536000` | Static gallery (`181,743 B`). |
| `GET /this-page-does-not-exist` | `404` | `text/html; charset=utf-8` | `private, no-cache, no-store...` | Proper `404` (not soft-404), but uses unbranded default Next.js 404 (no `src/app/not-found.tsx`). |
| `GET /experiences/not-a-real-slug` | `404` | `text/html; charset=utf-8` | `s-maxage=31536000` | Proper `404` via `notFound()` (`[slug]/page.tsx:50`). |
| `GET /experiences/` | `308` | — | — | `Location: /experiences` (automatic trailing-slash normalization). |
| `HEAD /EXPERIENCES` | `404` | `text/html; charset=utf-8` | `private, no-cache...` | Case-sensitive App Router paths. |
| `HEAD /?utm_source=test` | `200` | `text/html; charset=utf-8` | `s-maxage=31536000` | Serves `/` with no canonical tag -> UTM duplicate risk. |
| `GET /robots.txt` & `GET /sitemap.xml` | `404` | `text/html; charset=utf-8` | `private, no-cache...` | **Both missing.** |
| `HEAD /images/*`, `/brand/*`, `/videos/*` | `200` | Correct MIME | `public, max-age=0` | `next start` defaults to `max-age=0`; configure CDN/server caching in production. |

- **Code-Level vs Deployment-Level Separation:** Adding `src/app/not-found.tsx` and `src/app/error.tsx` is code-level; HTTPS enforcement, HSTS, WWW/non-WWW redirects, and CDN edge caching for `/public/` are deployment-level.

---

## 21. Performance and Core Web Vitals Readiness

*(Distinguishing **Observed Measurements** from **Static Code Analysis** — Lighthouse and Playwright are not installed in this workspace, so no CWV/Lighthouse scores are fabricated.)*

### Observed Build & Payload Measurements
- **Initial HTML payloads:** `/` = `173.3 KB`, `/gallery` = `181.7 KB`, `/experiences/sunrise-sunset-kayaking` = `88.0 KB`, `/experiences` = `56.1 KB`.
- **Client JS chunks (`.next/static/chunks/*.js`):** `17` files totaling **`1,178.5 KB`** uncompressed (largest chunks: `223.7 KB`, `168.5 KB`, `163.9 KB`, `155.8 KB`, `110.0 KB`, `102.8 KB`).
- **Hero media payload:** `background.png` (`1,830 KB`) + `foreground-kayak.png` (`871 KB`) = **`2.70 MB` PNG** (before Next.js optimization, still large alpha PNGs even via `_next/image`).

### Static Code Analysis by Core Web Vital
1. **Largest Contentful Paint (LCP) — High Risk:**
   - `BootLoader` (`BootLoader.tsx:27,216`) covers the screen at `z-index: 1000` for at least `1400ms` (`MIN_HOLD`) + `300ms` delay + `900ms` opacity fade, then triggers `Hero.tsx:21` to remount `HeroCinematic`, which runs another `1.4s–4.05s` entrance timeline.
   - `5` images on `/` carry `priority` (including `Header` & `HeroBrandReveal` `logo2.png` without `sizes`, requesting `w=3840`).
2. **Interaction to Next Paint (INP) & Scroll Smoothness — Medium Risk:**
   - **Multiple concurrent rAF/scroll systems:** Lenis continuous `requestAnimationFrame` (`SmoothScroll.tsx:40`), `BootLoader` rAF + `filter: blur(26px)` + `filter: blur(7px)` + 8 bubbles (`BootLoader.module.css`), `HeroWake` SVG `<feGaussianBlur>` (`HeroWake.tsx:55`), `RouteLine` ResizeObserver + SVG `strokeDashoffset`, `ChapterDay` `400svh` pinned SVG arc (`paintSun`), `ChapterExperiences` pinned horizontal strip (`paintThread`), and `Header.tsx:48-62` running `getBoundingClientRect()` on 5 elements per scroll frame.
   - **Heavy `backdrop-filter: blur(...)` layers:** Applied across `Header`, `Hero`, `Button`, `Experiences`, `Destinations`, `GalleryExplorer`, `Lightbox`, `ExperienceSessions`, and `ExperienceVideoModal`.
   - *Good practices already present:* `RouteLine`, `ChapterDay`, and `ChapterExperiences` pre-sample SVG paths into `Float32Array` tables, `Header` caches `--header-height`, and `StepAnimation` lazy-loads `lottie_light` and pauses offscreen.
3. **Cumulative Layout Shift (CLS) — Low–Medium Risk:**
   - Fonts use `display: "swap"` via `next/font/google` and image frames use explicit `aspect-ratio` / `fill`. Watch out for `PhotoWheel` and `GalleryExplorer` `layout` animations on category filter changes and `Hero` remounting (`key={booted}`).

---

## 22. Mobile SEO Audit

Evaluated statically across `1920px`, `1440px`, `1280px`, `1024px`, `768px`, `390px`, and `360px`:

- **Content Parity:** Strong on `/`. Mobile keeps all 9 offerings (`ChapterExperiences` horizontal swipe strip `<1024px`) and all 5 waterway stops (`ChapterWaterways` single-column stack).
- **Horizontal Overflow:** `html, body { max-width: 100%; overflow-x: clip; }` (`globals.css:72-76`) and `.decor { overflow: clip }` protect against decorative blobs overflowing.
- **Identified Mobile Issues:**
  1. **Tiny Text in Hero (`Hero.module.css:136,282,412`):** `HeroLocationLabel` scales down to `0.55rem` (`8.8px`) at `<=640px` (`0.6rem` / `9.6px` for scroll cue at `282`), well below mobile legibility standards (`>=12px`).
  2. **Long Pinned Scroll Tracks on Touch Screens:** `Hero` (`150svh` sticky track at `<=640px`) and `ChapterDay` (`400svh` pinned scene — `500svh`? No, `(COUNT + 1) * 100svh = 400svh` at `ChapterDay.tsx:195`) require long vertical touch swipes on phones.
  3. **`GalleryExplorer` DOM Weight (`181.7 KB`):** Renders all 82 `<SafeImage>` tiles into the mobile DOM simultaneously (`gallery.html`).
  4. **Touch Targets (`PhotoWheel` & `Header`):** `PhotoWheel` circular frames (`20%` of `--size`) and mobile nav close/toggle spacing should be verified in a real `360px` browser viewport (`<=640px` `Hero` CTA stack & `Contact` chips).

---

## 23. Accessibility Audit

*(Separating user accessibility compliance from direct Google search ranking claims)*

| Check | Status | File & Evidence |
| :--- | :---: | :--- |
| `<html lang="en">` | **PASS** | `src/app/layout.tsx:16`. |
| **Skip-to-main-content link** | **MISSING** | None in `layout.tsx` or `Header.tsx`. Keyboard users must tab through header links on every page load. |
| **Heading hierarchy** | **FAIL** | `/` lacks `<h1>`; `/gallery` jumps `<h1>` -> `<h3>`; `ChapterExperiences` cards use `<span>` instead of `<h3>`. |
| **Semantic landmarks** | **PARTIAL** | Single `<main>`, `<header>`, `<footer>`, labelled `<nav>`s; missing `<address>` in `Footer`/`Contact`/`ExperienceMeeting`. |
| **Keyboard focus indicators** | **PASS** | `:focus-visible { outline: 2px solid var(--burgundy); outline-offset: 3px; }` (`globals.css:133-136`). |
| **`ExperienceVideoModal`** | **PARTIAL** | Excellent `Escape` + `Tab` focus trap + focus return (`HeroCinematic.tsx:110`) + `aria-modal="true"`. **Missing `<track kind="captions">`**. |
| **`Lightbox` (`Gallery`)** | **PARTIAL** | Has `role="dialog"`, `aria-modal="true"`, `Escape`, `ArrowLeft`/`ArrowRight`, focus return, **but NO `Tab` focus trap** (`Lightbox.tsx:67-82`) — `Tab` escapes behind the modal backdrop. |
| **Mobile Menu (`Header`)** | **PARTIAL** | Has `aria-expanded`, `aria-controls="mobile-menu"`, `Escape` close, **but NO `Tab` focus trap** and does not move focus into drawer on open (`Header.tsx:86-103`). |
| **`GalleryExplorer` Filter Tabs** | **PARTIAL** | `role="tablist"` + `role="tab"` + `aria-selected` (`GalleryExplorer.tsx:55-80`), missing `role="tabpanel"` / `aria-controls`. |
| **Booking `Contact` Chips** | **PASS** | Native `<button aria-pressed={active}>`; unconfigured `BookingChannel` uses `<span aria-disabled="true">`. |
| **Reduced-Motion Support** | **PASS** | `MotionConfig reducedMotion="user"`, `useReducedMotionSafe`, Lenis disabled, `StaticDay` fallback, `StepAnimation` static frame, CSS override in `globals.css:143-152`. |
| **Color Contrast** | **NOT VERIFIED** | `Footer` `rgba(255,255,255,0.6)` copyright (`Footer.module.css`), `Hero` `0.55rem` location text over sunset sky, and `Contact` rose tone `rgba(255,255,255,0.78)` text on `#a82748` need browser contrast checks against WCAG AA (`4.5:1`). |

---

## 24. Browser and Build Verification Results

Only checks actually executed during this audit are reported:

1. **TypeScript Check (`npx tsc --noEmit --incremental false`):** **PASS** (exit code `0`, zero errors).
2. **ESLint (`npm run lint`):** **PASS** (exit code `0`, zero errors or warnings).
3. **Production Build (`npm run build` / Next.js 16.4.5 Turbopack):** **PASS** (compiled in `1155ms`, TypeScript `3.3s`, generated 15/15 static/SSG pages in `1771ms`), emitting **1 warning**:
   - `⚠ metadataBase property in metadata export is not set for resolving social open graph or twitter images, using "http://localhost:3000".`
4. **Live Production Server (`next start -p 3111`) HTTP & HTML Probe:** **Executed** across 22 routes/assets (results summarized in Sections 7, 8, 15, 19, and 20 above). Key failures: `/robots.txt` (`404`), `/sitemap.xml` (`404`), `/icon.png` (`404`), `/apple-icon.png` (`404`), `/experiences/country-boat-ride` (`404`), `localhost:3000` in OG/Twitter tags, missing `<h1>` on `/`, 93 `opacity:0` nodes in `home.html`, and unmounted tabs/FAQs in `sunrise.html`.
5. **Not Executed (Environment Limitation):** Real headless browser rendering (Playwright), Lighthouse audits, WCAG contrast sampling, and measured Core Web Vitals (LCP/INP/CLS) were **not executed** because neither Playwright, Lighthouse, nor Chrome is installed in `node_modules` or PATH, and audit-only instructions prohibit installing new packages.

---

## 25. Prioritized Technical SEO Issues

| ID | Category | Sev | Status | Current Behaviour | Expected Behaviour | Evidence / Location | SEO / User Impact | Recommended Solution | Complexity | Visual Risk | Biz Info Needed |
| :--- | :--- | :---: | :---: | :--- | :--- | :--- | :--- | :--- | :---: | :---: | :---: |
| **SEO-01** | Metadata / Canonical | **P1** | **FAIL** | `metadataBase` unset; subpage `og:image`/`twitter:image` resolve to `http://localhost:3000/...` and canonicals are relative. | Absolute `https://<domain>` canonicals & social image URLs. | `next build` log; `src/app/layout.tsx:8-12`, `experiences/page.tsx:12`, `[slug]/page.tsx:36`, `gallery/page.tsx:13` | Broken social cards on crawlers; weak canonical signals. | Set `metadataBase: new URL(SITE_URL)` in `layout.tsx`. | Low | None | **Yes** (Domain) |
| **SEO-02** | Headings | **P1** | **FAIL** | Homepage `/` has 29 `<h2>`/`<h3>` tags and **0 `<h1>` tags**. | One clear, meaningful `<h1>` near top of `/`. | `home.html`; `HeroBrandReveal.tsx:21-41` | Weakens primary topic/brand hierarchy on `/` for search & screen readers. | Wrap `HeroBrandReveal` wordmark in `<h1>` with descriptive brand/Kerala alt text (or visible editorial `<h1>`). | Low | None | No |
| **SEO-03** | Metadata / Social | **P1** | **MISSING** | `/` lacks canonical, OG, and Twitter metadata; `/gallery` lacks OG & Twitter tags. | Complete canonical + OG + Twitter metadata on all 12 routes. | `home.html`, `gallery.html`, `layout.tsx:8-12`, `gallery/page.tsx:9-14` | Social shares on homepage/gallery lack rich cards; `/` duplicates with `?utm_*`. | Define default OG/Twitter in `layout.tsx` and explicit `alternates.canonical: "/"` in `page.tsx`. | Low | None | **Yes** (Domain, OG img) |
| **SEO-04** | Crawl / Discovery | **P1** | **MISSING** | `/robots.txt` and `/sitemap.xml` return HTTP `404`. | Valid `/robots.txt` (with `Sitemap:`) & `/sitemap.xml` listing all 12 indexable routes. | Live probe on `next start`; `src/app/` | Search bots lack sitemap discovery for the 9 experience pages & `/gallery`. | Add `src/app/robots.ts` and `src/app/sitemap.ts`. | Low | None | **Yes** (Domain) |
| **SEO-05** | Structured Data | **P1** | **MISSING** | Zero JSON-LD (`application/ld+json`) across the entire site. | Valid `LocalBusiness`/`Organization`, `WebSite`, `Service`, `BreadcrumbList`, `FAQPage` (Schema.org). | `home.html`, `sunrise.html` | Misses entity disambiguation & breadcrumb rich result eligibility. | Add centralized JSON-LD helpers rendered in `page.tsx`, `experiences/page.tsx`, `[slug]/page.tsx`. | Medium | None | **Yes** (Address, Phone, Hours, Socials) |
| **SEO-06** | JavaScript SEO | **P1** | **FAIL** | `ExperienceSessions` non-default tabs & `ExperienceNotes` collapsed FAQ answers (#2–#6) are unmounted from initial SSR DOM. | All tab & FAQ content present in initial HTML DOM (hidden via CSS/disclosure when collapsed). | `sunrise.html` (`Paddling into the gold: false`, `A guide is optional: false`); `ExperienceSessions.tsx:102-137`, `ExperienceNotes.tsx:68` | ~50% of session schedules and 45/54 FAQ answers require JS click events to enter the DOM. | Render all tabs/accordion answers in SSR DOM using CSS visibility/height states or native `<details>`/`<summary>`. | Medium | Low | No |
| **SEO-07** | Performance / LCP | **P1** | **FAIL** | `BootLoader` blocks viewport `>=1.7–2.6s`, then `Hero` remounts via `key={booted}` restarting a `4.05s` timeline over `2.70 MB` of PNGs. | Immediate LCP render of hero above-the-fold without artificial hold or remount. | `BootLoader.tsx:27,216`, `Hero.tsx:20-21`, `background.png` (`1.75 MB`) | Severe LCP penalty & user bounce risk on mobile networks. | Remove/shorten blocking boot hold, avoid `key={booted}` full Hero remount, convert hero PNGs to WebP. | Medium | Medium | No |
| **SEO-08** | JavaScript SEO | **P1** | **FAIL** | 93 elements in `home.html` ship with inline `opacity:0` (`motion` `initial="hidden"`), unaddressed by `<noscript>`. | All content readable without JS (`opacity: 1` fallback). | `home.html`; `layout.tsx:22-26` | Non-JS crawlers or failed JS leaves below-fold copy/images invisible at `opacity:0`. | Add `<noscript>` visibility rule for Motion wrappers or animate transforms while keeping base opacity visible / progressive. | Low | Low | No |
| **SEO-09** | Business / UX | **P1** | **FAIL** | Booking WhatsApp/Instagram & footer socials are unconfigured (`""`); phone is `"+91 00000 00000 (placeholder)"`. | Live `wa.me/`, `ig.me/`, `tel:`, and social URLs. | `site-content.ts:644-691` | Visitors cannot book or verify business NAP consistency. | Populate real WhatsApp, phone, Instagram, Facebook, and add `tel:`/`mailto:` links. | Low | None | **Yes** |
| **SEO-10** | Brand / Icons | **P2** | **FAIL** | `src/app/favicon.ico` is still the default monochrome Next.js icon; `apple-icon.png` (`404`) missing. | Branded Bougain Kayak `favicon.ico`, `icon.png`, `apple-icon.png`. | `favicon.ico` pixel inspection; `HEAD /apple-icon.png` -> `404` | Generic Next.js icon shows in browser tabs, bookmarks & Google SERP favicons. | Generate branded icons from `logo.png` and place in `src/app/`. | Low | None | **Yes** (Approve icon) |
| **SEO-11** | Internal Links | **P2** | **FAIL** | `#contact` on `/experiences` & `/experiences/[slug]` rewrites to `/#contact` despite having `<Contact id="contact" />` on those pages. | Scroll in-page to `#contact` when `#contact` exists on current page. | `src/lib/scroll.ts:160-163`, `AnchorLink.tsx:31` | Unnecessary full-route transition away from the service page the user wanted to book. | Check `document.getElementById(id)` or keep `#contact` local on subpages that render `<Contact />`. | Low | None | No |
| **SEO-12** | Internal Links | **P2** | **PARTIAL** | Header/Footer `"Gallery"` links to `#gallery` instead of `/gallery`; 7 detail CTAs link to `/#experiences` instead of `/experiences`. | Direct crawlable nav links to `/gallery` and `/experiences`. | `site-content.ts:152-153`, `experiences/*.ts` | Weakens PageRank/crawl path to `/gallery` and `/experiences`. | Link Header/Footer or sub-CTAs cleanly to `/gallery` and `/experiences`. | Low | None | No |
| **SEO-13** | Metadata | **P2** | **PARTIAL** | `og:type` is `"article"` on service detail pages; 8/9 detail `metaDescription`s + `/gallery` exceed 160 chars (`163–181`). | `og:type: "website"`, descriptions `<=155–160` chars. | `[slug]/page.tsx:38`, `experiences/*.ts`, `gallery/page.tsx:11` | Misclassified schema/OG type & SERP snippet truncation. | Switch `og:type` to `"website"` and tighten descriptions. | Low | None | No |
| **SEO-14** | Error Handling | **P2** | **MISSING** | No `src/app/not-found.tsx` or `error.tsx`; invalid `/experiences/country-boat-ride` returns unbranded 404. | Branded 404 page with navigation back to `/` and `/experiences` + 301 redirect if old slug existed. | `src/app/`, `GET /experiences/country-boat-ride` -> `404` | Dead-end UX on mistyped URLs. | Add `not-found.tsx`, `error.tsx`, and optional `redirects()` in `next.config.ts`. | Low | Low | No |
| **SEO-15** | Image SEO | **P2** | **PARTIAL** | 7 byte-identical duplicate images (`houseboat-01..04` == `stays-43,34,40,30`, etc.); 82 gallery photos share 34 generic alts; 8 wheel thumbnails use `alt=""`. | Unique non-duplicate images and unique, descriptive alt text per photo. | `MD5` hash check; `src/data/gallery/photos.ts`; `PhotoWheel.tsx:228` | Duplicate image indexing & weak image-search relevance for Stays/Gallery. | Remove duplicate `stays-*` copies (point to shared path) and write distinct alt text. | Medium | None | Optional |
| **SEO-16** | Image Perf | **P2** | **PARTIAL** | `logo2.png` omits `sizes` (`w=3840` emitted); `hero/background.png` (`1672×941`) is `1.75 MB` PNG smaller than `2560×1440` viewBox; portrait photos in landscape hero slots. | Accurate `sizes`, WebP/AVIF hero plates, orientation-matched hero photos. | `home.html` (`w=3840`), `Header.tsx:131`, `HeroBrandReveal.tsx:33`, `canoe-01.jpg` | Oversized image downloads & awkward hero crops on `canoe`/`country-boat` pages. | Add `sizes` to `logo2.png`, optimize hero PNGs to WebP, audit `priority` count. | Low | Low | Optional |
| **SEO-17** | Semantic / A11y | **P2** | **PARTIAL** | Missing skip link & `<address>`; clickable `<div>` in `ExperienceHero`/`ExperienceCta`; `ChapterExperiences` cards lack `<h3>`/`<article>`; `Lightbox` & mobile menu lack `Tab` focus trap; `GalleryExplorer` incomplete ARIA `tablist`. | Full keyboard trap in modals, semantic `<article>`/`<h3>`, skip link, `<address>`. | `ExperienceHero.tsx:185`, `ExperienceCta.tsx:84`, `ChapterExperiences.tsx:251`, `Lightbox.tsx:67`, `Header.tsx:86`, `GalleryExplorer.tsx:55` | Keyboard/screen-reader barriers and diluted heading structure. | Fix markup semantics and add `Tab` trap in `Lightbox` & `Header` drawer. | Medium | None | No |
| **SEO-18** | UX / Navigation | **P2** | **PARTIAL** | `scrollToId` (`offset: 0`) & `scroll-padding-top: 0` allow fixed header to clip section tops; `HeroScrollIndicator` skips Chapters 01–05. | Anchor scroll clears `--header-height`; scroll cue leads to `Prologue`. | `src/lib/scroll.ts:33`, `globals.css:50`, `HeroScrollIndicator.tsx:19` | First lines of anchored sections sit under the fixed header. | Add `scroll-padding-top: var(--header-height)` + Lenis offset, update hero scroll cue target. | Low | None | No |
| **SEO-19** | Video SEO / A11y | **P2** | **PARTIAL** | Modal uses 10s (`10.74 MB`) placeholder clip; `<video>` absent from initial HTML and lacks `<track kind="captions">`. | Final promo clip, `.vtt` captions, and `VideoObject` only if/when prominently embedded. | `site-content.ts:131`, `ExperienceVideoModal.tsx:178` | Video unindexed & inaccessible to deaf/hard-of-hearing users. | Supply final video + `.vtt` captions when available. | Low | None | **Yes** (Video + captions) |
| **SEO-20** | Architecture | **P2** | **PARTIAL** | 6 orphaned section folders (`Destinations`, `Experiences`, `Luxury`, `OurStory`, `Stats`, `Testimonials`) + placeholder reviews remain in `src/`. | Remove or archive unused sections/placeholder testimonials. | `src/components/sections/`, `site-content.ts:343-365` | Dead code confusion; risk of accidental placeholder leakage. | Prune unused section folders & legacy `site-content.ts` blocks once confirmed. | Low | None | **Yes** (Confirm removal) |
| **SEO-21** | Performance / Fonts | **P3** | **PARTIAL** | `Cormorant_Garamond` loads unused `600`/`700` weights; `DM_Sans` loads `700`. | Load only weights actively used (`400, 500` serif; `400, 500, 600` sans). | `src/lib/fonts.ts:7,16` | Extra font subsets downloaded unnecessarily. | Trim unused font weights after CSS audit. | Low | None | No |
| **SEO-22** | Mobile UX | **P3** | **PARTIAL** | `HeroLocationLabel` drops to `0.55rem` (`8.8px`) on mobile (`0.6rem` scroll cue). | Readable label sizing (`>=11–12px`) with high contrast. | `Hero.module.css:136,282,412` | Legibility strain on `360–390px` phones. | Bump mobile minimum font size slightly. | Low | Low | No |
| **SEO-23** | Maintainability | **P3** | **LOW** | `README.md` is stock `create-next-app` Geist template; git has uncommitted deletions/untracked files. | Clean project documentation & committed state. | `README.md`, `git status` | Onboarding confusion. | Update `README.md` & stage/commit intentional changes. | Low | None | No |
| **SEO-24** | Config / Headers | **P3** | **MISSING** | `next.config.ts` is empty; `public/*` serves `Cache-Control: max-age=0` on `next start`. | Explicit `images` formats (`avif`, `webp`) & caching/security headers. | `next.config.ts`, HTTP probe | Suboptimal static asset caching if self-hosted. | Configure `next.config.ts` headers + CDN caching. | Low | None | No |

---

## 26. Technical SEO Scorecard

> **Disclaimer:** These scores represent an **internal code, SSR HTML, and local HTTP audit assessment** based strictly on observed evidence in this repository. They are **not** official Google ranking scores or Lighthouse / CrUX measurements (browser-measured Core Web Vitals remain **NOT VERIFIED** without Playwright/Lighthouse).

| Category | Score (/10) | Evidence-Based Reasoning |
| :--- | :---: | :--- |
| **Metadata** | **3.0 / 10** | Subpages define titles/descriptions, but `metadataBase` is unset (`localhost:3000` in OG/Twitter), `/` & `/gallery` lack OG/Twitter, 8/9 detail descriptions exceed 160 chars, and `og:type` is `"article"`. |
| **Heading Hierarchy** | **4.0 / 10** | Subpages have clean `<h1>`, **but homepage `/` has zero `<h1>` tags**, `/gallery` skips `<h1>` -> `<h3>`, and `ChapterExperiences` cards use `<span>` instead of `<h3>`. |
| **Canonical Configuration** | **2.0 / 10** | Homepage `/` has no canonical (`/?utm_source=test` returns `200` uncanonicalized); subpages emit relative canonicals; no production domain configured. |
| **Crawlability** | **6.5 / 10** | Clean static/SSG HTML on all 12 routes, real `<Link>` navigation, `308` trailing-slash normalization; penalized by `404` `robots.txt`/`sitemap.xml`, `#gallery` nav omission, and `#contact` redirect bug on subpages. |
| **Indexability** | **6.0 / 10** | All 12 routes return `200` with no accidental `noindex`, and invalid slugs return real `404`; lacks staging `noindex` protection and `robots` directives. |
| **Sitemap & Robots** | **0.0 / 10** | Both `/sitemap.xml` and `/robots.txt` return HTTP `404`. |
| **Structured Data** | **0.0 / 10** | Zero JSON-LD (`Organization`, `LocalBusiness`, `WebSite`, `Service`, `BreadcrumbList`, `FAQPage`) anywhere in the project. |
| **Semantic HTML** | **6.5 / 10** | Good `<main>`, `<nav>`, `<dl>`, `<ol>`, `<button>` usage; penalized by clickable `<div>` wrappers, missing `<address>`, missing `<h3>`/`<article>` on homepage cards, and Footer `<h3>` jump. |
| **JavaScript SEO** | **5.5 / 10** | Homepage text for all 9 services & 5 waterways IS in SSR HTML, **but** 93 SSR nodes ship at inline `opacity:0`, and `/experiences/[slug]` unmounts inactive session tabs and 45/54 FAQ answers until click. |
| **Internal Navigation** | **6.0 / 10** | All 9 experience slugs resolve `200`; penalized by `#contact` leaving subpages via `resolveSectionHref`, `/gallery` missing from Header, unconfigured WhatsApp/Instagram/socials, and `offset: 0` scroll clipping. |
| **Image SEO** | **5.0 / 10** | `next/image` used consistently and all 88 files resolve `200`; penalized by `2.70 MB` hero PNGs, missing `sizes` on `logo2.png` (`w=3840`), 7 duplicate JPG pairs, and 34 generic alts across 82 gallery photos. |
| **Video SEO** | **3.5 / 10** | Good fast-start MP4 + WebP poster + on-demand load, **but** 10s placeholder clip is completely hidden inside a modal (zero HTML presence), missing captions, and ineligible for `VideoObject`. |
| **Mobile SEO** | **6.5 / 10** | True content parity on `/`, portrait-tuned hero, zero horizontal overflow; penalized by `8.8px` (`0.55rem`) hero label text, long `150svh`/`400svh` touch-scroll tracks, and 82 DOM tiles on `/gallery`. |
| **Performance Readiness** | **4.5 / 10** | Clean CSS Modules & static prerendering, **but** `BootLoader` (`>=1.4s` hold) + `Hero` remount (`4.05s` timeline) + `2.70 MB` hero PNGs + `1,178.5 KB` JS chunks + multiple rAF/blur layers threaten LCP/INP. |
| **Accessibility** | **6.5 / 10** | Strong `prefers-reduced-motion` support, `:focus-visible`, and `ExperienceVideoModal` focus trap; missing skip link, `Lightbox`/mobile-menu `Tab` traps, video captions, and contrast verification (`NOT VERIFIED`). |
| **Code Architecture** | **7.5 / 10** | Clean App Router organization, strict TypeScript (`0` errors), clean ESLint, centralized data files; penalized by 6 orphaned legacy section folders and uncommitted asset cleanup. |
| **Overall Technical SEO Readiness** | **4.7 / 10** | Strong visual engineering and solid SSG foundation, currently **not ready for production indexing** until domain/metadataBase, homepage `<h1>`, `sitemap`/`robots`, JSON-LD, SSR tab/FAQ/no-JS visibility, and real contact channels are implemented. |

---

## 27. Implementation Checklist

*(Legend: **[A]** Already implemented correctly · **[B]** Implemented but requires correction · **[C]** Completely missing · **[D]** Requires actual business information · **[E]** Requires production deployment · **[F]** Optional / Not applicable)*

- **Metadata:** **[B]** Subpage titles/descriptions exist -> add `metadataBase` (**[D]** domain), `title.template`, OG/Twitter on `/` & `/gallery`, fix `og:type: "website"`, trim >160 char descriptions.
- **Canonical URLs:** **[B/C]** Relative on subpages, **[C]** missing on `/` -> convert all 12 routes to absolute URLs (**[D]** domain).
- **H1, H2, H3 Hierarchy:** **[B]** Subpages have `<h1>`, **[C]** `/` missing `<h1>` -> add `<h1>` to Hero, `<h3>` to `ChapterExperiences` cards, fix `/gallery` -> Footer heading jump.
- **Robots.txt:** **[C]** Missing (`404`) -> create `src/app/robots.ts` (**[D]** domain) + preview `noindex` rule (**[E]**).
- **Sitemap:** **[C]** Missing (`404`) -> create `src/app/sitemap.ts` for all 12 routes (**[D]** domain).
- **Robots Meta Directives:** **[C]** Not configured -> add environment-aware `robots` export in `layout.tsx` (**[E]**).
- **Open Graph & Twitter:** **[B/C]** Broken `localhost:3000` on subpages, missing on `/` & `/gallery` -> configure globally + dedicated `1200×630` image (**[D]**).
- **Structured Data:** **[C]** Completely missing -> implement `LocalBusiness`, `WebSite`, `Service`, `BreadcrumbList`, `FAQPage` (**[D]** address, phone, hours, socials).
- **Semantic HTML:** **[B]** Good landmarks, fix clickable `<div>` wraps, add `<address>`, `<article>`/`<h3>` on cards, `GalleryExplorer` `tabpanel`.
- **Server-Rendered Content:** **[B]** `/` services/destinations are SSR, **but** fix 93 `opacity:0` nodes without JS and SSR-mount all `ExperienceSessions` tabs & `ExperienceNotes` FAQ answers.
- **Internal Navigation:** **[B]** Fix `#contact` cross-page redirect on subpages (`scroll.ts`), add `/gallery` link in nav, `scroll-padding-top: var(--header-height)`, `tel:`/`mailto:`, live WhatsApp/IG (**[D]**).
- **Image SEO:** **[B]** Convert hero PNGs to WebP, add `sizes` to `logo2.png`, deduplicate 7 identical files, write unique alt text for 82 gallery photos.
- **Video SEO:** **[B/F]** Placeholder 10s clip in modal -> add `.vtt` captions; `VideoObject` is **[F]** unless prominently embedded with final footage (**[D]**).
- **Favicon & Apple Touch Icon:** **[B/C]** Replace default Next.js `favicon.ico`, add `icon.png`, `apple-icon.png` (**[D]** brand approval).
- **Custom 404 Handling:** **[C]** Add `src/app/not-found.tsx` and `error.tsx` (optional 301 for `/experiences/country-boat-ride`).
- **Mobile SEO:** **[A/B]** Good content parity; increase `0.55rem` mobile label text and audit mobile pinned scroll length.
- **Performance:** **[B]** Revisit `BootLoader` `1.4s` forced hold + `Hero` `key={booted}` remount, reduce `priority` image contention, trim unused font weights, add CDN cache headers (**[E]**).
- **Accessibility:** **[B/C]** Add skip link, `Lightbox` & mobile-menu `Tab` focus traps, video captions, and verify WCAG contrast in browser.

---

## 28. Recommended Phased Roadmap

1. **Phase 1 — Foundational Technical SEO:**
   - Centralize `SITE_URL` (`NEXT_PUBLIC_SITE_URL`) and `src/lib/seo.ts`; configure `metadataBase`, `title.template`, default OG/Twitter, `robots` directives, and self-referencing canonicals across `/`, `/experiences`, `/experiences/[slug]`, and `/gallery`.
   - Fix `og:type: "website"` on detail pages and trim meta descriptions `<=155` chars.
   - Add `src/app/robots.ts`, `src/app/sitemap.ts` (all 12 routes), `src/app/not-found.tsx`, `src/app/error.tsx`, and branded `favicon.ico` + `icon.png` + `apple-icon.png`.
   - Add `<h1>` to `/` (`HeroBrandReveal`) and fix heading levels (`ChapterExperiences` `<h3>`, Footer `<h2>`/`<h3>`).
2. **Phase 2 — Structured Data & Semantic SEO:**
   - Implement JSON-LD (`Organization`/`LocalBusiness`, `WebSite`, `BreadcrumbList`, `Service`/`TouristTrip`, `FAQPage` Schema.org) once real NAP/domain data is supplied.
   - Fix `resolveSectionHref` `#contact` behavior on subpages, wire `tel:` / `mailto:` / live WhatsApp / Instagram / Facebook URLs, add `/gallery` to navigation, and fix clickable `<div>` wrappers + `<address>`.
3. **Phase 3 — Rendering & Image SEO:**
   - Mount all `ExperienceSessions` tabs and `ExperienceNotes` FAQ answers in initial SSR HTML (visually toggled by CSS/ARIA).
   - Add `<noscript>` fallback (or progressive visibility) so the 93 Motion `opacity:0` nodes remain readable without JS.
   - Convert `hero/background.png` & `foreground-kayak.png` to WebP, add `sizes` to `logo2.png`, deduplicate the 7 identical image pairs, and expand the 34 repeated gallery alt strings into 82 unique descriptions.
4. **Phase 4 — Performance & Accessibility:**
   - Eliminate or streamline `BootLoader`'s `>=1.4s` artificial hold and `Hero` remount (`key={booted}`) so LCP paints immediately; optimize `priority` attributes and trim unused font weights.
   - Add skip-to-main-content link, `Tab` focus traps in `Lightbox` & `Header` mobile menu, `GalleryExplorer` `role="tabpanel"`, `scroll-padding-top`, `HeroLocationLabel` mobile font floor, and `<track kind="captions">` for video.
   - Prune the 6 orphaned legacy section folders (`Destinations`, `Experiences`, `Luxury`, `OurStory`, `Stats`, `Testimonials`) once approved.
5. **Phase 5 — Production Verification:**
   - Configure HTTPS + HSTS, canonical WWW/non-WWW 301/308 redirect, staging `X-Robots-Tag: noindex`, `Cache-Control` headers for `public/` assets, Google Search Console verification, sitemap submission, URL Inspection for all 12 routes, Rich Results Test, PageSpeed Insights, and live `site:` indexing checks.

---

## 29. Missing Business Information

| Item | Present in Project? | Current Code Value | Blocks Implementation? |
| :--- | :---: | :--- | :---: |
| **Production Domain** | **No** | Falls back to `http://localhost:3000` | **Yes** — blocks `metadataBase`, canonicals, `sitemap.ts`, `robots.ts`, OG URLs, JSON-LD. |
| **Official Business Name** | Yes (verify legal) | `"Bougain Kayak"` (`site-content.ts:98`) | Partial — confirm if legal/registered name differs for `Organization` schema. |
| **Business Address & Coordinates** | Partial | `"Nehru Trophy Ward, Alappuzha, Kerala"` (kayaking), `"Rajiv Jetty, Alappuzha, Kerala"` (shikara), `"Alappuzha, Kerala, India"` (footer) | **Yes** (for `LocalBusiness` schema) — need full street address, postal code, and verified lat/long. |
| **Phone Number** | **No** | `"+91 00000 00000 (placeholder)"` (`site-content.ts:683`) | **Yes** — blocks `tel:` links and `LocalBusiness.telephone`. |
| **WhatsApp Number** | **No** | `""` (`bookingChannels.whatsappNumber` at `site-content.ts:646`) | **Yes** — blocks live WhatsApp booking CTA. |
| **Email Address** | **No** | Absent from `site-content.ts` | Partial — needed if email contact or `Organization.email` is desired. |
| **Official Business Hours** | Unverified | `replyNote`: `"7am – 9pm IST"`; kayaking starts `6:00 AM` | **Yes** (for `openingHoursSpecification` schema). |
| **Facebook & Instagram URLs** | **No** | Both `""` (`bookingChannels.instagramHandle` & `socialLinks`) | **Yes** — blocks social links, Instagram DM booking, and JSON-LD `sameAs`. |
| **Service Scope & Pricing** | Needs Confirmation | 9 services (includes `Canoe Ride`); only `country-boat-ride.ts` lists pricing (`₹2,999` / `₹499`) | Partial — confirm whether `Canoe Ride` & multi-page `/experiences/[slug]` routes are final, and confirm pricing/schedule claims across all 9 files. |
| **Genuine Customer Reviews & Verified Stats** | **No** | Orphaned `Sample guest 1–3`; non-numeric `valueHighlights` | No (do not emit `Review`/`AggregateRating` without real reviews). |

---

## 30. Missing Assets

| Asset | Current Status | Specification Needed | Blocks Implementation? |
| :--- | :--- | :--- | :---: |
| **Branded Favicon** | Default Next.js icon in `src/app/favicon.ico` | Multi-size `.ico` (`16×16, 32×32, 48×48`) + `src/app/icon.png` (`512×512`) or `icon.svg` using Bougain Kayak mark | Yes (visual brand consistency in SERPs/tabs). |
| **Apple Touch Icon** | `404` | `src/app/apple-icon.png` (`180×180` PNG, opaque background) | Partial (recommended). |
| **PWA Manifest Icons** | `404` | `192×192` & `512×512` PNGs if adding `manifest.ts` | No (optional). |
| **Dedicated Open Graph Image** | None | `1200×630` JPG or PNG (`public/images/og/bougain-kayak-og.jpg`) | Partial (can temporarily use `houseboat-01.jpg` or `sunset-kayak-master.webp`). |
| **Optimized Hero Plates** | `1672×941` PNG (`1.75 MB`) + `2560×1440` PNG (`850 KB`) | Compressed WebP/AVIF at full `2560×1440` (`background.webp`, `foreground-kayak.webp`) | No (optimization). |
| **Final Promo Video, Thumbnail & Captions** | 10s `10.74 MB` placeholder clip (`site-content.ts:131`), `sunset-kayak-master.webp` poster, no `.vtt` | Final 30–45s compressed MP4/WebM + dedicated poster + WebVTT captions (`.vtt`) | Only blocks `VideoObject` & video accessibility. |
| **Unique Stays / Houseboat Photos** | 7 byte-identical duplicate pairs | Either deduplicate references or supply distinct photos for `houseboat` vs `stays` | No. |

---

## 31. Deployment-Level Tasks

1. **Environment Variable:** Set `NEXT_PUBLIC_SITE_URL=https://<canonical-domain>` in production hosting.
2. **HTTPS & Canonical Host Redirects:** Enforce HTTPS + HSTS and `301`/`308` redirect `www` -> `non-www` (or vice versa) matching `NEXT_PUBLIC_SITE_URL`.
3. **Staging Protection:** Configure `X-Robots-Tag: noindex, nofollow` (or `VERCEL_ENV !== "production"` check in `robots.ts` / `layout.tsx`) so preview URLs never get indexed.
4. **Asset Caching & Security Headers:** Serve `/public/images/*`, `/public/brand/*`, and `/public/videos/*` with long-lived `Cache-Control` headers (`public, max-age=31536000, immutable` for versioned assets or appropriate CDN rules) instead of `max-age=0`.
5. **Search Console & Post-Launch Checks:** Verify ownership in Google Search Console, submit `https://<domain>/sitemap.xml`, run **URL Inspection** on all 12 routes, validate JSON-LD with **Google Rich Results Test**, test mobile/desktop CWV with **PageSpeed Insights**, and test social previews (WhatsApp, Facebook Sharing Debugger, X Card Validator).

---

## 32. Final Recommendations

Before writing any Technical SEO implementation code in the next phase, please confirm **three core decisions**:

1. **Architecture Scope Confirmation:** The repository has already evolved into a **12-route multi-page site** (`/`, `/experiences`, 9 `/experiences/[slug]` pages including `Canoe Ride`, and `/gallery`) with 6 orphaned legacy landing-page sections on disk. Confirm that Phase 1 should optimize **all 12 live routes** and prune the 6 orphaned folders (`Destinations`, `Experiences`, `Luxury`, `OurStory`, `Stats`, `Testimonials`).
2. **Business Identity & Production Domain:** Supply the exact production domain, legal/official address + postal code, phone/WhatsApp number, opening hours, and Facebook/Instagram URLs so `metadataBase`, `sitemap.xml`, `robots.txt`, `LocalBusiness` JSON-LD, and live booking CTAs can be configured accurately in one pass.
3. **LCP & Hero `<h1>` Strategy:** Approve (a) replacing the default Next.js `favicon.ico`, (b) promoting the visible `HeroBrandReveal` wordmark to `<h1>` (preserving the exact cinematic visual design), and (c) trimming or removing `BootLoader`'s `1.4s` forced hold + `Hero` remount so real-user LCP is not artificially delayed.
