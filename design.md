# FORTEX FORGE — DESIGN CONSTITUTION & BRAND SYSTEM (`design.md`)

**Version:** 2.0  
**Custodian:** Fortex Forge Ltd — Brand, Product & Engineering  
**Scope:** Canonical design system governing every Fortex Forge website, web application, mobile app, client portal, editorial publication, and commercial touchpoint.

---

## 1. Design Philosophy: Authority Through Restraint

Fortex Forge exists to bridge the gap between a company's true capability and the conviction a buyer feels in the first five seconds. Every interface we ship must embody the exact promise we deliver to clients: **calm certainty, structural precision, and zero wasted motion**.

Great design feels inevitable—never loud, never decorated, and never insecure.

### Five Governing Principles
1. **Clarity Precedes Ornament:** Typography, spacing, and visual hierarchy must carry complete meaning before a single illustration, gradient, or effect is added. If the black-and-white text skeleton does not command respect, styling cannot save it.
2. **Every Pixel Pays Rent:** No filler badges, decorative status dots, generic stock filler, or competing focal points. Every viewport holds **one dominant visual anchor** and **one primary next action**.
3. **Architectural Honesty:** Hairline borders (`1px`), calibrated negative tracking, clean neutral surfaces, and tactile materials replace artificial glassmorphism, heavy drop shadows, and gimmickry.
4. **Performance Is Brand Luxury:** Speed is perceived as competence. Zero layout shift, instant above-the-fold legibility, GPU-composited motion, and effortless responsiveness on cellular mobile connections are non-negotiable brand traits.
5. **Cross-Device Equivalence:** Mobile is not a shrunken desktop—executives, founders, and buyers evaluate brands on phones first. Every screen must feel composed, airy, thumb-reachable, and proportionally scaled on a `375px` phone and a `1440px` display alike.

---

## 2. Identity, Brand Mark & Chrome Architecture

### The Fortex Forge Mark
- **Monolith Geometry:** Official geometric `BrandIcon` (`viewBox="814 411 231 283"`, `BrandLogo.tsx`) paired cleanly with the `FORTEX FORGE` uppercase geometric wordmark (`font-display font-bold tracking-[0.06em]`).
- **Approved Colorways:**
  - `dark`: `#0D1117` mark + Ink text on `#FFFFFF` / `#F7F8FA` light surfaces (default primary lockup).
  - `blue`: `#1557FF` mark on technical or focused accent moments.
  - `white`: `#FFFFFF` mark + Pure White text on `#0D1117` Obsidian grounds.
- **Clearspace & Discipline:** Minimum icon size `24px × 24px` (`w-6 h-6`) on mobile and `28px × 28px` on desktop. Never stretch, apply drop shadows, rotate, or attach taglines/location badges inside the logo lockup.

### Global Navigation Bar Contract
Every top bar strictly follows a single-row, three-zone layout (`64px` height on mobile, `72px` on desktop, `fixed top-0 inset-x-0 z-50` transitioning to `bg-forge-canvas/95 backdrop-blur-sm border-b border-forge-border shadow-nav` on scroll):

1. **Brand Zone (Left):** `[Mark + FORTEX FORGE]` on one non-wrapping line. Zero subtitles or status pills attached.
2. **Primary Nav (Center):** 4–5 concise 1–2 word links (`whitespace-nowrap shrink-0`), quiet `#5A6270` muted text shifting to `#0D1117` on hover/active with a subtle `4px` `#1557FF` active indicator dot underneath the active route.
3. **Primary Action (Right):** Single high-intent CTA button (`Let's Talk ↗` or context action) on desktop; `44px × 44px` minimum accessible menu trigger on mobile opening a clean full-height drawer.

### Global Footer Contract
- **Quiet Obsidian Anchor (`#0D1117`):** Clean 3-column link directory (`Platform`, `Company`, `Connect` + direct `hello@fortexforge.com`) without promotional wallpaper, newsletter clutter, or faux telemetry bars.
- **Legal Line:** `© {Year} Fortex Forge Ltd. All rights reserved.` alongside `Privacy Policy` and `Terms`.

---

## 3. Color System & 60-30-10 Allocation

Our palette uses cool, architectural neutrals tinted with minimal saturation (`<5%`), anchored by a single unmistakable cobalt signal.

### Color Discipline Budget
- **60% Dominant Neutral Canvas:** `#FFFFFF` Canvas & `#F7F8FA` Surface alternating cleanly across sections so boundaries breathe without heavy boxes.
- **30% Structural Surfaces & Typography:** `#EEF1F6` containers, `#E1E5EC` hairlines, `#0D1117` ink, `#3D4657` secondary prose, `#5A6270` muted captions.
- **10% Focused Signal:** `#1557FF` **Forge Blue** reserved strictly for primary CTAs, active selections, critical word emphasis, vertical eyebrow bars, and key interactive metrics.

### Canonical Color Tokens

| Role | Token | Hex | Contrast / Usage Rule |
| :--- | :--- | :--- | :--- |
| **Primary Accent** | `--color-forge-blue` | `#1557FF` | Primary CTAs, active tabs, eyebrow bar, headline accent phrase |
| **Accent Hover** | `--color-forge-blue-hover` | `#0D3FD4` | Button hover & pressed state |
| **Accent Soft Tint** | `--color-forge-blue-soft` | `#E8EFFE` | Subtle tinted active states (`bg-forge-blue/10` or `#E8EFFE`) |
| **Primary Ink** | `--color-forge-ink` | `#0D1117` | Headlines, primary labels, obsidian dark sections, footer |
| **Secondary Prose** | `--color-forge-secondary` | `#3D4657` | Long-form body copy (`> 9:1` contrast on white) |
| **Muted Captions** | `--color-forge-muted` | `#5A6270` | Subheads, metadata, placeholders, navigation links (`> 5.7:1` WCAG AA) |
| **Subtle Metadata** | `--color-forge-subtle` | `#747E91` | Large decorative indices (`≥ 14px` semibold) and input placeholders only |
| **Hairline Border** | `--color-forge-border` | `#E1E5EC` | All `1px` dividers, card outlines, section seams |
| **Primary Canvas** | `--color-forge-canvas` | `#FFFFFF` | Hero canvas, primary cards, odd sections |
| **Stone Surface** | `--color-forge-surface` | `#F7F8FA` | Alternating section surface, input grounds, nested callouts |
| **Neutral Container** | `--color-forge-container` | `#EEF1F6` | Image loading stages, avatar initials, skeleton loaders |

### Semantic Status Tokens
- **Success:** `#16A34A` · **Error:** `#DC2626` · **Warning:** `#D97706` · **Info:** `#1557FF`
- *Accessibility Rule:* Never signal state by hue alone. Always pair color with explicit human text labels and crisp `1.75px`-stroke vector icons (`check`, `cross`, inline `role="alert"` messages).

### Dark / Obsidian Surface Calibration (`#0D1117`)
When rendering dark contrast bands (The Forge Dispatch, Obsidian tickers, Footers, dark case study showcases):
- Raise text luminance cleanly: primary `#FFFFFF`, readable body `rgba(255, 255, 255, 0.72–0.85)`, hairline borders `rgba(255, 255, 255, 0.10–0.18)`.
- Never place low-contrast dark grey text on `#0D1117` or rely on pure `#000000` black voids.

---

## 4. Typography & Editorial Hierarchy

Typography is Fortex Forge's primary visual signature. Every heading must read with editorial confidence and tight geometric poise.

### Font Stack
- **Display & Headings (`--font-display`):** `"Instrument Sans"`, `system-ui`, `sans-serif` (weights `600`, `700` active; tight negative letter-spacing).
- **Body & Interface (`--font-body`):** `"Inter"`, `system-ui`, `sans-serif` (weights `400`, `500`, `600`).
- **Metrics, Coordinates & Indices (`--font-mono`):** `ui-monospace`, `SFMono-Regular`, `Menlo`, `Consolas`, `monospace` paired strictly with `tabular-nums`.

### Desktop & Tablet Type Scale

| Role | Class / Token | Size | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- |
| **Display Hero (XL)** | `display-xl` | `4.5rem` (`72px`) | `1.05` | `-0.035em` |
| **Hero Headline (H1)** | `h1` / `display-lg` | `3rem`–`3.5rem` (`48–56px`) | `1.08`–`1.1` | `-0.03em` |
| **Section Heading (H2)** | `h2` | `2.25rem`–`2.6rem` (`36–42px`) | `1.12`–`1.15` | `-0.025em` |
| **Card / Subhead (H3)** | `h3` | `1.375rem`–`1.75rem` (`22–28px`) | `1.22`–`1.25` | `-0.02em` |
| **Lead Copy** | `body-lg` | `1.125rem` (`18px`) | `1.6` | `-0.005em` |
| **Standard Body** | `body-md` | `1rem` (`16px`) | `1.6` | `0` |
| **Long-Form Essay** | `.prose-forge` | `1.0625rem` (`17px`) | `1.75` | `0` (`max-w-[680px]`) |
| **Compact / Meta** | `body-sm` | `0.875rem` (`14px`) | `1.5` | `0` |
| **Eyebrow Kicker** | `eyebrow` | `0.6875rem` (`11px`) | `1.2` | `0.12em`–`0.14em` |

### Apple-Calibrated Mobile Scale (`< 640px`)
Mobile headlines must sit comfortably in a single breath without crowding above the fold or forcing awkward breaks:
- **Hero `h1`:** `clamp(1.5625rem, 6.2vw, 1.875rem)` (`25px–30px`, `line-height: 1.13`).
- **Section `h2`:** `clamp(1.3125rem, 5vw, 1.5625rem)` (`21px–25px`, `line-height: 1.18`).
- **Card `h3`:** `1.0625rem`–`1.25rem` (`17px–20px`, `line-height: 1.25`).
- **Body / Lead Copy:** `0.9375rem` (`15px` crisp sweet spot, `line-height: 1.6`).
- **Essay Prose (`.prose-forge`):** `0.96875rem` (`15.5px`, `line-height: 1.7`).
- **Wide Tracking Compression:** Cap `[tracking-[0.2em]]` on `< 640px` to `0.11em` so labels never wrap needlessly.
- **Anti-Zoom Rule:** Form inputs (`input`, `select`, `textarea`) remain `16px` (`1rem`) minimum on mobile (`< 768px`) to prevent iOS Safari focus zoom.

### Non-Negotiable Typographic Rules
- **No Orphan Headline Words:** Apply `text-balance` (`text-wrap: balance`) and explicit `max-w-*` bounds to every `h1` and `h2`.
- **No Ghost Watermarks:** Never place giant translucent background typography behind content.
- **No Code-Comment Prefixes:** Never label headings with `// 01`, `>_`, or `FEAT_01`. Use pure title-case prose or quiet `01` / `02` editorial indices.
- **Tabular Alignment:** Every number inside metrics (`20+`, `3x`, `90%`), timers, prices, and like/comment counts must carry `tabular-nums`.

---

## 5. Layout, Containers & Spatial Rhythm

### Five Container Widths
- **Standard (`container-standard`):** `80rem` (`1280px`), `px-5 sm:px-8 lg:px-12` — primary marketing pages, nav, footer, multi-column grids.
- **Wide (`container-wide`):** `90rem` (`1440px`), `px-5 sm:px-8 lg:px-12` — portfolio showcases and dense visual galleries.
- **Editorial (`container-editorial`):** `52rem` (`832px`) outer / `680px` inner reading column — long-form Insights essays and reader discussions.
- **Form (`container-form`):** `48rem` (`768px`) — focused Contact / onboarding diagnostic scopes.
- **Narrow (`max-w-narrow`):** `38rem` (`608px`) — centered pull quotes and decision headlines.

### Section Vertical Rhythm & Surface Alternation
- **Mobile-to-Desktop Cadence:** `py-14 sm:py-20 md:py-24 lg:py-32` (`80px`–`128px` standard sections; `160px` max for closing moments), separated by subtle `1px solid #E1E5EC` hairlines and alternating `#FFFFFF` Canvas / `#F7F8FA` Surface grounds.
- **Single-Viewport Heroes:** Every flagship page hero (Home, Services, Work, Insights, Contact) must frame its eyebrow, headline, subhead, primary CTA(s), and focal artwork cleanly inside `calc(100svh - 72px)` (`max-h-[800px]`) with zero vertical clipping on desktop or mobile.
- **Mobile Card Compression Rule:** No mobile card or interactive comparison unit should ever force a user to scroll past `1 full screen height` just to finish reading one card. Combine paired comparison columns or compact grids on mobile cleanly.
- **Spatial Padding Law:** Outer container padding must always equal or exceed inner spacing between children. Split columns must use `items-stretch` with balanced visual heights.

---

## 6. Surface Elevation, Radii & Hairline Discipline

### Radius Architecture (Nested Math Preserved)
- `rounded-sm` (`4px`): inline code spans, subtle checkboxes.
- `rounded-md` (`12px`): inputs, compact controls, thumbnails.
- `rounded-lg` / `rounded-xl` (`16px`–`24px`): cards, editorial callouts, panels.
- `rounded-2xl` (`32px`): primary showcase modules and modal/drawer surfaces.
- `rounded-pill` (`9999px`): **strictly interactive CTA buttons** (`Button`)—never static metadata tags.

*Nested Rule:* When placing inner frames inside an outer rounded container, enforce `r_inner = r_outer - padding` so corners stay concentric.

### Shadow System (Single-Elevation Depth)
- `shadow-card`: `0 2px 8px rgba(13, 17, 23, 0.04)` — default resting card depth.
- `shadow-card-hover`: `0 16px 36px rgba(13, 17, 23, 0.06)` — gentle lift on hover (`-translate-y-1`).
- `shadow-ambient`: `0 8px 30px rgba(13, 17, 23, 0.04), 0 1px 3px rgba(13, 17, 23, 0.02)` — floating editorial frames.
- `shadow-cta`: `0 8px 24px rgba(21, 87, 255, 0.28)` — Forge Blue primary actions only.

### Strict Structural Bans
- **Zero Static Metadata Pills:** Categories, read times, dates, statuses, and like/comment totals must be rendered as clean unboxed typography separated by `·` or `/`—never wrapped in rounded chips or bordered pills.
- **Zero Cards-Within-Cards:** Separate internal sections using generous whitespace (`2rem–3rem`) and `1px` hairlines (`divide-y divide-forge-border` / `divide-x`), not nested bordered rounded boxes inside cards.
- **Zero Thick Left Accent Stripes:** Never use `border-l-4` or `border-l-2` callout bars on blockquotes, alert banners, or cards. Use clean all-around `1px` hairline borders (`border-forge-border`) and subtle `#F7F8FA` surface shifts.
- **Zero Decorative Pulsing Dots:** Status dots (`animate-pulse`) are banned on headings, kickers, cards, and navigation. Reserve indicators strictly for real live telemetry if an app explicitly implements streaming status.

---

## 7. Canonical Component Contracts

### Section Eyebrow (`SectionEyebrow`)
- Left-anchored `2px × 12px` vertical `#1557FF` bar paired with `11px` uppercase tracked semibold/bold label (`tracking-[0.14em]`).
- Three tones only: `default` (`#5A6270`), `blue` (`#1557FF`), `light` (`rgba(255,255,255,0.75)`).

### Buttons (`Button`, `ButtonLink`, `ButtonAnchor`)
All action buttons are strictly **single-line** (`whitespace-nowrap shrink-0`), tactile (`active:scale-[0.985]`), and at least **`44px` tall on mobile**:
- `primary`: Solid `#1557FF`, white text, Cobalt glow, `#0D3FD4` hover. Max **1 primary CTA per decision block**.
- `inverse`: Solid `#0D1117`, white text — secondary editorial contrast CTA.
- `ghost`: `#FFFFFF/90` translucent with `backdrop-blur-sm` and `1px` `#E1E5EC` border.
- `text`: Unboxed hairline underline text action (`hover:text-forge-blue`).

### Filter Tabs & Segmented Controls
- Render filter bars (e.g., Work & Insights category tabs) as crisp individual bordered buttons (`rounded-lg border px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap`) switching cleanly between `#0D1117` active fill and `#FFFFFF` resting border—never cram buttons inside a redundant outer pill wrapper when individual tabs breathe cleaner on mobile.

### Client Trust Signals & Partner Logos (`ClientRosterStrip`)
- Continuous single-line `left-to-right` marquee (`32s linear infinite`) with soft CSS mask feathering (`transparent 0% -> #000 8% -> #000 92% -> transparent 100%`).
- Pauses immediately on hover or keyboard focus (`group-hover:[animation-play-state:paused]`), and falls back to a clean wrapped static grid under `prefers-reduced-motion: reduce`.
- **Logo Craft:** Render authentic partner vector emblems (`currentColor` `18px–20px` marks with balanced optical stroke weight) paired with brand-accurate wordmark typography at muted `75%` ink, shifting smoothly to full brand contrast on hover. Never invent generic placeholder icons for partners without official marks.

### Interactive Metrics, Reviews & Social Proof
- Keep proof adjacent (`<= 1 section` distance) to the capability claim it validates.
- Google reviews must cite exact verifiable text, client full name, role/company, and star rating—auto-rotating gently with accessible manual controls and zero fabricated claims.

### Commercial & Multi-Currency Design (Contact / Pricing)
- For cross-border audiences (e.g. Nigerian / African brands alongside international teams), auto-detect local currency context gracefully while giving an explicit, unmistakable currency switcher (`NGN ₦` / `USD $`) calibrated to real regional commercial tiers rather than naive raw FX conversion.

---

## 8. Motion, Physics & Technical Craft

- **Canonical Curve:** `--ease-forge: cubic-bezier(0.22, 1, 0.36, 1)` — fast initial departure, decisive weighted settle with zero cheap bounce.
- **Timing Windows:**
  - Micro-states (hover, focus, button tap): `150ms`.
  - Standard transitions (cards, drawers, dropdowns): `250ms`.
  - Architectural reveals (`.forge-reveal`): `550ms` max, `translate3d(0, 16px, 0)` -> `0`.
- **Compositor-Only Rule:** Animate strictly `transform`, `opacity`, and `filter`. Never animate `width`, `height`, `top`, `left`, or `margin`.
- **Zero-Latency First Paint:** Hero typography (`hero-enter-1..4`) animates immediately (`0ms–180ms` stagger) without waiting for `IntersectionObserver`.
- **Reduced Motion Compliance:** Every animation collapses cleanly to `0.01ms` and reveals immediately under `@media (prefers-reduced-motion: reduce)`.

---

## 9. Photography, Tactile 3D & Art Direction

Fortex Forge's visual world blends **architectural materiality** (carved slate monoliths, warm travertine stone, brushed anodized metal) with **sunlit minimalist workspaces** and **editorial device photography**.

### Visual Rules
1. **Natural Daylight & Honest Surfaces:** Favor crisp natural side-lighting, subtle studio shadows, clean white/limestone studio surfaces, and real architectural textures over neon cyber gradients or plastic 3D blobs.
2. **Communicate Concept Clearly:** Use bespoke product/process illustrations wherever abstract stone metaphors could confuse visitors (e.g., Approach & Process sequences), reserving carved monoliths for iconic brand thesis moments.
3. **Measured Contrast Scrims:** Whenever text sits over studio photography, apply directional soft radial or linear white scrims (`rgba(255,255,255,0.92) -> transparent`) or obsidian dark scrims (`rgba(13,17,23,0.8) -> transparent`) calibrated separately for mobile top-framing and desktop split-framing so copy always clears `4.5:1` contrast without obscuring the focal object.
4. **Asset Hygiene:** Always render crisp raster assets bundled locally (`import` or `/assets/...`) with explicit aspect ratios (`16:9`, `4:3`, `21:9`), `decoding="async"`, `fetchPriority="high"` on heroes only, and clean neutral container backgrounds (`bg-forge-container`) while loading.

---

## 10. Editorial Voice & Copywriting Standards

### Tone of Voice
- **Composed, Direct, Commercial:** Write like a senior creative director advising a founder across an oak conference table—never like an eager SaaS landing-page template.
- **Banned Clichés:** Never use *"supercharge"*, *"empower"*, *"unlock potential"*, *"elevate your brand"*, *"seamless synergy"*, or *"game-changing"*. State concrete transformations (*"Make high-value buyers trust you before the first call"*).
- **Insight Essays:** Ground every article in a real commercial tension, include concrete diagnostic questions or numbered architectural shifts, protect `680px` reading measure, and pair essays with genuine interactive reader dialogue (likes + thoughtful comments) whenever persistence is configured.

---

## 11. Extending the System to Web & Mobile Applications

When building web apps, client portals, SaaS dashboards, or mobile tools under the Fortex Forge banner:
- **App Chrome:** Keep top workspaces clean (single brand mark + workspace context + focused primary action); move filters and view switches into hairline toolbars below.
- **Data & Tables:** Enforce `tabular-nums`, crisp `1px` `divide-forge-border` row hairlines, muted `#F7F8FA` header bands, and generous cell padding (`py-3 px-4`).
- **Interactive States:** Every async surface must explicitly implement:
  1. Geometry-matched neutral skeleton loading (`bg-forge-container animate-pulse`, no pulsing status dots),
  2. Calm, dignified empty states with one clear next action,
  3. Actionable error states with human-readable recovery (`Retry`), never exposing raw JSON, stack traces, or environment variable names to users.
- **Security & Privacy Default:** Public browser config uses environment variables with safe graceful degradation if unconfigured; zero PII stored in public documents; strict input length/pattern validation shared verbatim between client forms and database security rules.

---

## 12. Creative Director Pre-Ship Audit (12 Gates)

Before any Fortex Forge website, app, or feature ships, verify every gate passes:

1. [ ] **5-Second Verdict:** Does the first viewport answer *what it is, who it serves, and why trust it* at a glance on both `375px` mobile and `1440px` desktop?
2. [ ] **Zero Viewport Clipping:** Are hero copy, primary CTAs, and main artwork visible above the fold without awkward clipping or horizontal overflow (`overflow-x: hidden`)?
3. [ ] **Mobile Typography Sweet Spot:** Do `h1` (`25–30px`), `h2` (`21–25px`), body (`15px`), and inputs (`16px` min) read effortlessly without oversized fatigue or pinch-zoom?
4. [ ] **Touch & Single-Line Discipline:** Are all interactive controls `min-h-[44px]` on mobile and `whitespace-nowrap shrink-0` without two-line button wraps?
5. [ ] **Zero-Pill & Zero-Stripe Compliance:** Are static categories, dates, and counts free of pill capsules, and are callouts free of `border-l-4` accent bars?
6. [ ] **60-30-10 Restraint:** Is `#1557FF` reserved strictly for focus/action points, with `#FFFFFF` / `#F7F8FA` surfaces carrying the space?
7. [ ] **Single Dominant Anchor:** Does every band have one clear visual anchor and at most one primary CTA?
8. [ ] **Proof Adjacency:** Are metrics, client logos, and attributable reviews anchored directly beside the claims they substantiate?
9. [ ] **Tabular & Real Data Hygiene:** Do all numerals use `tabular-nums`, and are all empty, loading, and failure states handled gracefully?
10. [ ] **Compositor Motion & Reduced Motion:** Are transitions `150ms–250ms` using `--ease-forge`, transform/opacity only, and disabled cleanly under `prefers-reduced-motion`?
11. [ ] **Visual Asset Authenticity:** Are all imagery and partner logos crisp, locally hosted, high-resolution, and contrast-scrimmed cleanly?
12. [ ] **Zero Build & Security Debt:** Do TypeScript, linting, security rules, and production builds pass with zero errors and zero hardcoded secrets?
