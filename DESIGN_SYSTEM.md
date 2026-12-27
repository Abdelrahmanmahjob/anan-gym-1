# ANAN Gym — C1 Design System (Visual Source of Truth)

> **Read with `AGENTS.md`.** `AGENTS.md` defines how work is researched, implemented, verified, and handed off. This file defines **what the approved Concept 1 (C1) design is**. Concept 2 and Concept 3 are out of scope everywhere.

**Evidence labels used in this file**

- **Variable** — a value from a Figma variable collection (Color `21:2`, Type `21:19`, Radius & Space `21:23`). Only these are tokens.
- **Direct** — a measurement, color, effect, or style read from a inspected Figma frame/layer/component. Direct values are **not** promoted to tokens.
- **Implementation** — a code decision in this repository (responsive behavior, accessibility, motion, file bindings). It is documented so agents stay consistent, but it is **not** Figma evidence unless cross-referenced.
- **Owner decision** — a permanent, mandatory project-wide rule issued by the owner. Owner decisions are not Figma evidence and do not create tokens; they are binding architecture/design/motion requirements even where Figma or Prototype is silent.

Never invent tokens, measurements, or copy. When evidence is missing it is listed in §12 rather than guessed.

---

## 1. Official source and evidence map

- **Official Figma file:** [Anan Gym Landing Concepts — After changes](https://www.figma.com/design/ey0NSc6JhioBxCabm4aXux/Anan-Gym-Landing-Concepts---After-changes--) — file key `ey0NSc6JhioBxCabm4aXux`.
- **Only Concept 1 (C1):**
  - C1 Design System canvas root: `22:2` (1680×4019)
  - C1 Hi-Fi EN page: `2:11`
  - C1 Hi-Fi AR page: `2:12`
  - Sitemap page: `14:2`
  - Prototype page: `48:2`
- **Design tokens (Figma variable collections):**
  - Color collection `21:2` — mode Dark `21:0`, mode Light `21:1`
  - Type collection `21:19` — mode EN `21:2`, mode AR `21:3`
  - Radius & Space collection `21:23` — mode `21:4`
- **Evidence method:** variable definitions were cross-checked against C1 token sections (`22:30`, swatches `22:33`–`22:78`; types `22:81`, text `22:83`–`22:100`) and the C1 Hi-Fi frames; structured Figma contexts and node metadata were inspected for every listed frame/section. Prototype section roots were queried recursively for motion; all returned empty node lists, so there are no exported Figma keyframes/timelines in these sources. No temporary Figma asset URLs are used at runtime. Permanent owner decisions documented in §6 (global shared shell, mandatory Marquee reuse in every Hero, mandatory section animation, reuse-only horizontal drag hook) are binding requirements even where Figma/Prototype supplies no corresponding evidence.

### C1 component and foundation node index

| Foundation | Figma node | Key facts |
| --- | --- | --- |
| Logo | Symbol `22:9` | Total 159×48; mark 34×48; wordmark 113×30; 12px gap. Figma describes it as a placeholder for the official logo. |
| Button set | `22:29` | Primary / Outline / Inverse; LTR/RTL; default label “Join now”; arrow shown; component ~152×57 (outline ~155×60). |
| Color Tokens | `22:30` | Semantic swatches under `22:32` (individual swatches `22:33`–`22:78`). |
| Type Scale | `22:81` | Display/body/label specimens at nodes `22:83`–`22:100`. |
| Interactive Components | `42:2` | Section structure for interactive components. |
| Social button | `42:32` | Instagram, X, TikTok, YouTube variants; 44×44, radius 22, icon 18×18. |
| WhatsApp button | `42:33` | Floating contact control; 60×60, radius 30, 24px icon, green fill + shadow (direct). |
| Navigation item | `42:45` | Label “Classes”; states Default / Hover / Active. |
| Navigation set | `42:239` | EN/AR × active destinations None, Classes, Trainers, Plans, App, FAQ. |
| Marquee EN | `42:609` | Frame A/B; 1440×150 viewport; blue royal + lime bands. |
| Marquee AR | `101:916` | Frame A/B; 1440×150 viewport; Arabic copy. |
| Saudi Riyal glyph | `30:2` | Official currency symbol, 24×24 symbol reference; card usage 16px desktop / 13px mobile. |

### C1 Hi-Fi reference frames (all four states per locale)

| Locale / viewport / theme | Page frame |
| --- | --- |
| EN desktop dark | `23:2` |
| EN desktop light | `46:1029` |
| EN mobile dark | `29:102` |
| EN mobile light | `61:3272` |
| AR desktop dark | `34:2` |
| AR desktop light | `46:2667` |
| AR mobile dark | `34:586` |
| AR mobile light | `61:4282` |

Section-level node IDs for these frames are listed in §7.

---

## 2. Color system and design tokens

### Color variables — collection `Color` (`21:2`) {#color-variables}

| Variable | Dark (`21:0`) | Light (`21:1`) | Verified C1 use |
| --- | --- | --- | --- |
| `bg/base` | `#0c0c0c` | `#f4f4f1` | Page/background base |
| `bg/surface` | `#161616` | `#ffffff` | Surface |
| `bg/elevated` | `#1f1f1f` | `#eaeae5` | Elevated surface |
| `bg/inverse` | `#fcfcfc` | `#0c0c0c` | Inverse button/background |
| `text/primary` | `#fcfcfc` | `#0c0c0c` | Primary text |
| `text/secondary` | `#b5b5b5` | `#4a4a4a` | Secondary text |
| `text/muted` | `#8a8a8a` | `#6b6b6b` | Muted text |
| `text/inverse` | `#0c0c0c` | `#fcfcfc` | Text on inverse background |
| `accent/lime` | `#d3fe31` | `#d3fe31` | Lime brand accent; primary button fill and active navigation indicator |
| `accent/on-lime` | `#0c0c0c` | `#0c0c0c` | Foreground on lime |
| `accent/text` | `#d3fe31` | `#0052cc` | Theme-specific text accent |
| `accent/blue` | `#0066ff` | `#0066ff` | Blue accent |
| `accent/royal` | `#0c38a6` | `#0c38a6` | Royal blue marquee band |
| `accent/on-blue` | `#fcfcfc` | `#fcfcfc` | Foreground on blue |
| `border/subtle` | `#2a2a2a` | `#e0e0da` | Subtle border |
| `border/strong` | `#3d3d3d` | `#c9c9c2` | Strong border |

All 16 variables are verified against the Figma variable definitions and C1 color swatches. The Figma file re-themes frames by changing the frame Color mode; the website mirrors these values via `html[data-theme="dark"|"light"]`.

### Direct layer colors and effects (not tokens)

- **Button:** primary uses `accent/lime` fill + `accent/on-lime` text; inverse uses `bg/inverse` + `text/inverse`; outline uses a 1.5px `text/primary` stroke and text (`22:29`).
- **Navigation item (`42:45`):** default label `text/secondary`; hover/active label `text/primary`; active indicator `accent/lime`; hover indicator `text/primary` at 50% opacity; indicator 3px tall, radius 2px.
- **Marquee bands:** royal blue band `accent/royal` + `accent/on-blue`; lime band `accent/lime` + `accent/on-lime`.
- **WhatsApp (`42:33`):** direct green fill ≈ RGB `(0.145, 0.827, 0.400)` (implementation uses `#25d366`); 60×60, radius 30; shadow `0 10px 24px rgb(0 0 0 / 35%)`; 24px icon. This green is not a named C1 color variable.
- **Hero image overlays:** direct effects — brand tint `accent/text` at 55% opacity with Color blend; black match `bg/base` with Lighten blend; horizontal/bottom fades and mobile vertical fade are direct gradients.
- **Services cards:** dark surface `#171717` with 1px white at 7% border; light surface `#ffffff` with shadow `0 10px 30px rgb(13 13 26 / 10%)` (direct, not variables).
- **Global CTA and Hero:** verified to remain dark across both page themes (see §8).

### CSS / semantic implementation mapping

The implementation maps the 16 Figma color variables 1:1 to CSS custom properties in `src/app/globals.css` and exposes Tailwind aliases (`--color-bg-base`, `--color-text-primary`, etc.) through `@theme inline`. See §11 for the binding table.

---

## 3. Typography

### Font roles — Type collection `21:19` (EN `21:2`, AR `21:3`)

| Role | English | Arabic | Evidence |
| --- | --- | --- | --- |
| Display | **Archivo**, Black Italic (900 italic) | **Alexandria**, Black (900) | `font/display`, `font/display-style`; EN/AR mode examples |
| Body | **Roboto** | **Readex Pro** | `font/body` in EN/AR modes; Regular/Medium/Bold usage in Hi-Fi |
| Labels | **Space Grotesk**, Medium (500) | **Readex Pro**, Medium (500) | C1 type specimens and component labels |
| Special UI | **Inter**, Semi Bold (600) | Not separately specified for Arabic | Component/Hi-Fi text inspection (e.g., logo wordmark text in implementation) |

- The logo is an asset/text lockup, not typeset body copy.
- English labels are authored uppercase where shown; a global `text-transform: uppercase` is **not** specified.
- Implementation loads these families with `next/font/google` in `src/app/[locale]/layout.tsx`: Archivo 900 italic, Roboto 400/500/700, Space Grotesk 500, Alexandria 900, Readex Pro 400/500/700, Inter 600; self-hosted at build time with `display: "swap"`. No font files are committed.

### Verified type measurements (specimens `22:81`, `22:83`–`22:100`)

| Specimen | Size | Line height | Style |
| --- | ---: | ---: | --- |
| Display XL | 160px | 92% | Archivo Black Italic |
| Display L | 96px | 92% | Archivo Black Italic |
| Display M | 56px | 92% | Archivo Black Italic |
| Body L | 22px | 150% | Roboto Regular (EN); Arabic body role uses Readex Pro |
| Body | 17px | 150% | Roboto Regular (EN); Arabic body role uses Readex Pro |
| Label | 14px | 150% | Space Grotesk Medium; 12% tracking (1.68px) |

### Direct Hi-Fi and section typography (not variables)

| Element | English | Arabic | Source |
| --- | --- | --- | --- |
| Hero heading | 112px desktop / 66px mobile, 88% line height (Archivo Black Italic) | 72px desktop / 43px mobile, 118% line height (Alexandria Black) | Hero section frames |
| Section heading (generic example) | 104px at 88% | 62px at 118% | Hi-Fi frames |
| Services heading | 104px desktop / 44px mobile, 88% | 62px desktop / 29px mobile, 118% | Services frames |
| Classes heading | 104px desktop / 41px mobile, 88% | 62px desktop / 29px mobile, 118% | Classes frames |
| App heading | 104px desktop / 32px mobile; AR 53px desktop / 24px mobile, 118% | — | App frames |
| Reviews / FAQ headings | 104px desktop EN / 62px desktop AR | — | Reviews/FAQ frames |
| Global CTA title | EN 124px desktop / 34px mobile; AR 74px desktop / 27px mobile | — | CTA frames |
| Marquee lime words | 46px at 118% | — | `42:609`, `101:916` |
| Marquee separators | 26px | — | `42:609`, `101:916` |
| Marquee blue-band label | 16px, 0.12em tracking | Space Grotesk → Readex Pro, tracking removed | implementation/evidence |
| Navigation item | 16px Roboto Medium (default), Bold when active; 6px label/indicator gap; 3px underline | 16px Readex Pro Medium | `42:45`, `42:239` |
| Button label | 16px Roboto Bold, 0.32px tracking; arrow 18px | Readex Pro via body variable | `22:29` / implementation |
| Products/services body examples | 19px / 1.5 description; 22px bold card title; 16px card description; 30px price; 13px price label | Readex Pro body; cards 18px bold title, 16px description | Services frames |

- Mobile marquee (implementation-derived from 390px frames): height 90px, bands 48px, blue label 9.6px, lime 27.6px, separator 15.6px, gaps 21.6px.
- Arabic letter-spacing is reset to `0` and uppercase transforms removed where English shows them; Arabic display headings use `line-height: 1.18`.
- **Project implementation typography variables:** `--type-display-xl: 160px`, `--type-display-l: 96px`, `--type-display-m: 56px`, `--type-body-large: 22px`, `--type-body: 17px`, `--type-label: 14px`; locale hero/section vars `--type-hero`, `--type-section-heading` with `--type-hero-line-height`/`--type-section-line-height`. These bind to `html[lang="en"]` and `html[lang="ar"]` in `globals.css`.

---

## 4. Spacing, radius, containers, grid, and responsive layout

### Figma Radius & Space variables — collection `21:23` (mode `21:4`) {#spacing-variables}

| Variable | Value |
| --- | ---: |
| `radius/sm` | 8px |
| `radius/md` | 16px |
| `radius/lg` | 28px |
| `radius/pill` | 999px |
| `space/section` | 140px |
| `space/gutter` | 80px |

These six variables are the only named spacing/radius tokens in the inspected collection.

### Direct measurements (not variables)

- C1 Design System canvas: 1680×4019px; root content begins 120px from its top/left (specimen layout, not website page gutter).
- Hi-Fi desktop frame width: **1440px**; mobile frame width: **390px**.
- Desktop page margin is **80px** in the inspected Home sections. Mobile page margin is **24px** in the inspected Home sections; Figma does not define it as a single shared token.
- Button: 28px horizontal / 18px vertical padding, 10px content gap; outline border 1.5px.
- Navigation item: 6px label/indicator gap, 6px top inset; indicator 3px tall, 2px radius.
- Social control: 44×44, radius 22, icon 18×18. WhatsApp: 60×60, radius 30. Saudi Riyal icon: symbol reference 24×24; card examples render 16px desktop / 13px mobile.
- Marquee artboards: EN `42:609` 1482×362 and AR `101:916` 1480×360; component viewport 1440×150; mobile Hi-Fi marquee viewport 390×90.

### Containers and grids

- **Figma evidence:** the inspected C1 Design System and Hi-Fi frames expose **no `layoutGrids`**; the 240px guide lines seen in desktop frames are manual guides, not a grid definition. Figma defines no shared container max-width, column count, or responsive grid. These are open design decisions (§12).
- **Implementation convention (derived, not Figma tokens):**
  - Home sections use a centered `max-width: 1440px` content wrapper with `padding-inline: 80px` at desktop reference, `24px` at mobile (`≤767px`), and intermediate insets where a section needs them (e.g., Services 40px at 768–1100px).
  - Services grid: 3 columns desktop, 2 columns mobile (164px cards, 14px gap), 40px column gap on desktop.
  - Classes: desktop expanding deck; mobile horizontal snap carousel (details in §7).
  - Trainers/Plans: horizontal snap carousels with inline-start padding and pagination dots.
  - No formal shared `Container`/`Grid` component exists yet; do not introduce one without an approved task.

### Responsive/breakpoint conventions in the current implementation (not Figma tokens)

| Range | Current implementation use |
| --- | --- |
| `≤ 767px` | Mobile boundary used across sections, typography, marquee, cards, hero, footer |
| `768px–1099px` / `768px–1100px` | Tablet intermediate layouts (Hero, Services, Classes, Trainers, Plans); App/Reviews/FAQ use `768px–1199px` |
| `≤ 1099px` | Navbar switches to mobile controls/menu |
| `≤ 1240px` | Navbar desktop spacing/gap reduction |
| `≥ 1100px` | Desktop layouts begin; `1100px–1439px` refinement (e.g., Hero stats) |
| `≥ 1440px` | Figma desktop reference width; wrappers capped at 1440px |
| `≤ 360px` | Narrow-mobile guard in Navbar spacing/control sizes |

Fluid typography uses `clamp()` in Hero (EN `clamp(52px, 16.923vw, 66px)` mobile; AR `clamp(36px, 11.026vw, 43px)` mobile), tablet headings, and intermediate section headings. These responsive derivations are implementer decisions because Figma supplies only Desktop/Mobile.

---

## 5. Borders, radii, shadows, and effects

### Radii

- Tokens: `radius/sm` 8, `radius/md` 16, `radius/lg` 28, `radius/pill` 999.
- Direct component/card radii: Buttons pill (999px); Services cards 20px desktop / 14px mobile; Classes cards 20px; social buttons 22px; WhatsApp 30px; navigation indicator 2px.
- Implementation also uses 20px for Services cards desktop/14px mobile, 20px for Classes cards, and pill buttons per C1; other section radii are direct layer measurements recorded with their sections in §7.

### Borders

- Outline button: 1.5px `text/primary`.
- Desktop Navbar bottom edge: 1px `border/subtle` at y=95 (`23:3` etc.).
- Services dark card: 1px white at 7% opacity.
- Mobile Navbar trigger: 1px `border/strong`; menu close 44×44; focus-visible outline is implementation accessibility styling (2px `accent/lime`, offset 4px).

### Shadows

- Services light card: `0 10px 30px rgb(13 13 26 / 10%)`.
- WhatsApp button: `0 10px 24px` black at 35% opacity (`42:33`).

### Effects and overlays (direct)

- **Hero:** brand tint (`accent/text`, 55%, Color blend), black match (`bg/base`, Lighten blend), desktop horizontal gradient fade, desktop bottom gradient fade, mobile vertical gradient fade. Desktop image layer 1060×900, mobile 560×420.
- **Global CTA:** photographic background with dark treatment across both themes; implementation adds a dark overlay.
- **Cards with photography:** Classes/Trainers use dark overlays/gradients over photos so white text remains legible; Reviews alternate inverse cards (`data-inverse` on odd index in implementation); App is structured UI, no image asset.
- **Theme-aware monochrome graphics:** brand mark and social icons use masks/currentColor so they follow the theme; multicolor payment marks are never filtered.

---

## 6. Reusable components and patterns

### Shared global shell components (owner decision — mandatory ALL pages)

> **Owner decision (permanent):** `Navbar`, `GlobalCTA`, and `SiteFooter` are reusable shared components mounted once in the shared locale layout `src/app/[locale]/layout.tsx` around every page's content in the order `Navbar > children > GlobalCTA > SiteFooter`. Every C1 page — Home, inner pages, content pages, and all other pages in Figma scope — must include them consistently through that layout. Never independently recreate them inside individual pages and never duplicate them when composing page layouts. Preserve their approved design, responsive behavior, theme behavior, and EN/AR support. This is an architecture rule, not optional guidance.

| Component | Source | Verified visual specifications | Usage / current behavior |
| --- | --- | --- | --- |
| **Navbar / Header** | `src/components/layout/navbar.tsx` + `navbar.module.css` | Desktop 1440×96; mobile 390×64; bottom border 1px `border/subtle` at y=95; desktop logo slot 159×48 at 80px from leading edge; centered navigation set `42:239` (EN ~359px / AR ~424px, 36px gap); desktop actions language control, 36×36 theme toggle, Log in, Join now (EN ~124×55, AR ~139×56) with 24px gap; mobile controls 40×40 with 6px gaps, menu trigger 40×40 with 1px `border/strong` and 18×2 bars; mobile menu frames have full-screen `bg/base`, 44×44 close control, numbered rows (EN 73px/34px Archivo Black Italic; AR 62px/25px Alexandria Black). Theme-aware, RTL-aware. | Props: optional `activeSection`, `onJoinNow`, `onLogin`. Mounted once at the top of the shared locale layout for every page. Login/Join are callbacks because destinations are not exposed in C1 (§12). Sticky approved header; mobile menu switches at `max-width: 1099px` (implementation). Never re-render inside a page. Detailed nav/menu specs follow below. |
| **Global CTA** | `src/components/layout/global-cta.tsx` + `global-cta.module.css` | Shared dark CTA section across both themes over local photo `public/images/shared/cta/cta-background.webp` with dark overlay; CTA title EN 124px desktop / 34px mobile, AR 74px desktop / 27px mobile; EN desktop frame 1440×820 / AR root 1440×710.26 (background 820px); EN mobile 390×560 / AR root 390×528.32 (background 560px); localized heading, description, Join now primary button, Book a free trial outline button; `dir` set by locale; guarded by `hasPublicAsset`. | Props: `{ locale: AppLocale }`. Mounted once after `{children}` in the shared locale layout for every page. Do not place a page-local CTA duplicate. Join/trial destinations are not exposed in C1 and remain unbound; button labels/copy live in the shared component. |
| **Footer** | `src/components/layout/site-footer.tsx` + `site-footer.module.css` | EN/AR desktop 1440×560, mobile 390×632; desktop columns Brand, Visit, Contact, Explore; mobile stacks content and omits Explore; brand mark via theme-aware mask (supplied `public/brand/anan-gym-mark.svg` at 34×48), social icons via theme-aware CSS masks, payment marks rendered unfiltered as multicolor `<Image>` at 60×38; legal labels and Back to top (`#top`) present; `dir` set by locale. | Props: `{ locale: AppLocale }`. Mounted once after `GlobalCTA` in the shared locale layout for every page. Do not recreate in pages. Social/profile and legal destinations are not exposed in C1; socials/legal currently render as non-link spans and Explore uses section anchors. Known footer SVG filename/content mismatches are recorded in §10/§12; do not silently rename assets. |

### Existing Marquee — shared component for ALL page Heroes (owner decision)

> **Owner decision (permanent):** The existing reusable component `src/components/design-system/marquee.tsx` MUST be reused inside the Hero section of every page. Do not create another Marquee component or duplicate its animation logic. Inspect its current implementation, props, styling, and behavior before use; adapt its configuration and presentation to the individual page Hero when necessary through the existing component, preserve design-system conventions, and avoid unnecessary forks. The Researcher must document this requirement in every relevant Hero handoff; the Implementer must reuse the existing component.

- **Source path:** `src/components/design-system/marquee.tsx`; styles are the global `.c1-marquee*` classes in `src/components/design-system/design-system.css`.
- **Component API (verified current implementation):** `Marquee({ locale, frame = "A", className })` where `locale: AppLocale`, optional `frame?: "A" | "B"`, optional `className?: string`. If a Hero needs additional capability, extend the shared component rather than forking it.
- **Content/accessibility:** localized EN/AR copy lives inside the component (blue-band phrases and lime-band `MOVE / LIFT / SWEAT / BREATHE / REPEAT` equivalents); root is a labelled `role="group"` with `dir={locale === "ar" ? "rtl" : "ltr"}`; decorative bands/tracks are `aria-hidden`.
- **Visual specs (verified C1 + current component):** two angled bands — royal blue (`accent/royal` + `accent/on-blue`) and lime (`accent/lime` + `accent/on-lime`); component viewport 1440×150 desktop / 390×90 mobile; bands ~80px desktop / 48px mobile; rotations −3° blue, +2° lime; blue band uses dash-like separators, lime band uses `✦`; lime display type 46px at 118% (desktop), blue label 16px/0.12em tracking in EN and Readex Pro with tracking removed in AR; mobile sizes per §3.
- **Motion/RTL (implementation CSS, not a Figma timeline):** blue track 34s linear infinite, lime track 30s; Frame B reverses direction; RTL reverses direction with Frame-B double reversal handled in CSS; `prefers-reduced-motion` disables animation. Retain this behavior when reusing.
- **Current Home note:** `src/app/[locale]/page.tsx` currently renders the existing shared `<Marquee />` immediately after `<Hero />` in the page section order. The owner decision requires the existing Marquee inside every page Hero; any scoped Hero/page work must compose it within Hero without creating a replacement. This documentation task does not modify source.

### Existing shared horizontal-drag interaction primitive (owner decision — reuse only)

- **Canonical path:** `src/hooks/use-horizontal-drag.ts` (spelled `horizontal`; the repository has no `use-horizantal-drag.ts`). Existing consumers: Trainers, Plans, and Reviews.
- **Exported API:** `useHorizontalDrag(isRtl: boolean)` returns `{ dragHandlers, isDragging }` with pointer handlers (`onPointerDown`, `onPointerMove`, `onPointerUp`, `onPointerCancel`, `onLostPointerCapture`); `scrollToInlineStart(viewport, target, isRtl, behavior?)` aligns a target at the inline-start edge using computed `scroll-padding-inline-start`.
- **Behavior:** pointer-event based mouse/touch dragging for primary pointers; ignores interactive children (`button, a, input, textarea, select, [data-no-drag]`); captures pointer and cleans up on `pointerup`, `pointercancel`, `lostpointercapture`, and window `blur`; detects browser RTL `scrollLeft` model (`negative`/`reverse`/`default`) once and normalizes inline position in one place; approved RTL gesture: pointer moving left→right advances to the next inline-start sequence.
- **Mandatory usage:** this hook is the standard/sole solution wherever horizontal dragging is needed (carousels and horizontally draggable content). Inspect and reuse it; do not implement separate custom pointer/mouse/touch drag logic in sections, do not create alternative horizontal-drag hooks, and do not duplicate RTL normalization or drag behavior. If functionality is missing, propose extending this shared hook instead of forking. Researcher handoffs must identify every section requiring horizontal dragging and document this requirement; Implementer must reuse the hook. Detailed RTL rules are in §9.3.

### Animation philosophy and implementation conventions (owner decision)

> **Owner decision (permanent):** Animations are a major part of the ANAN Gym experience. Every page and section must receive an intentional animation treatment appropriate to its content, layout, and purpose — even where Figma provides no explicit animation specifications. Missing Figma motion specifications are NOT a reason to leave a section static.

- **Evidence precedence:** when Figma provides verified animation/prototype evidence, follow that verified behavior. When Figma provides no animation details, the Implementer owns designing and implementing an appropriate motion treatment. Motion invented for Figma-silent sections is an **Implementation** decision, never presented as verified Figma motion. The inspected Prototype roots currently returned no timelines/keyframes (see §1 and section notes); existing CSS menu/marquee/hover interactions are implementation behavior.
- **Tools:** use suitable tools for the task. GSAP / ScrollTrigger are owner-endorsed for scroll-driven storytelling, pinned sections, scrub animations, complex timelines, and coordinated sequences. Framer Motion is owner-endorsed for component entrances, transitions, interactive states, and suitable UI animations. Inspect existing dependencies and project conventions before choosing; neither GSAP nor Framer Motion is currently installed in `package.json`. Avoid unnecessary animation libraries, duplicated animation systems, and excessive effects. Adding dependencies still follows the owner-approval/justification rule in `AGENTS.md` §13.
- **Section-specific craft:** each section's animation must fit its content, layout, and purpose. Do not apply the same generic entrance animation to every section. Use meaningful timing, easing, stagger, and scroll behavior; preserve intended visual hierarchy; keep motion smooth and performant.
- **Lifecycle and performance:** clean up animation contexts, event listeners, tweens, timelines, and ScrollTriggers on unmount/re-run; avoid duplicate triggers, memory leaks, unnecessary re-renders, hydration mismatches, and layout shifts. Prefer transform/opacity-based motion; keep content visible/usable if JavaScript or animation fails; keep browser motion in minimal `"use client"` islands.
- **Reduced motion:** every animation must support `prefers-reduced-motion` with an appropriate static or reduced treatment while keeping content visible and usable.
- **Responsive and RTL/Arabic:** animations must work across all screen sizes and in RTL layouts with Arabic content. Direction-aware motion/scroll/reveal behavior must respect RTL direction and avoid clipping or overlap.
- **Verification expectation:** when implementing a section/page, verify motion in EN and AR, Dark and Light, Desktop/Mobile/intermediate widths, with reduced-motion enabled and disabled, with cleanup/console checks. Do not claim motion completion from a single locale/viewport.

### C1 foundation components (verified structure + current project status)

| Component | Figma source and verified structure | States/variants | Project implementation status |
| --- | --- | --- | --- |
| Button | Set `22:29`; primary/outline/inverse; LTR/RTL variants; ~152×57 (outline ~155×60); default label “Join now”, arrow shown | Primary, Outline, Inverse; LTR, RTL. No disabled or separate hover/pressed variant found in Figma. | `src/components/design-system/button.tsx` + `.c1-button*` classes. Props: `variant`, `direction`, `label`, `showArrow`, optional `href`, `className`; `ButtonContent` places arrow after label in LTR and before label in RTL. |
| Logo | Symbol `22:9`; total 159×48; mark 34×48; wordmark 113×30; 12px gap | Theme-colored mark/wordmark | `Logo` reserves 159×48 slot and accepts children. Navbar renders supplied mark + stacked text `ANAN` / `SUSTAINABILITY`; footer uses mark via theme-aware mask. |
| Social button | Set `42:32`; 44×44; radius 22; icon 18×18 | Instagram, X, TikTok, YouTube | `SocialButton` accepts `href`, `label`, `platform`, `icon`; used by footer via mask spans. |
| WhatsApp button | Symbol `42:33`; 60×60; radius 30; 24px icon; green + shadow | Single observed treatment | `WhatsAppButton` component exists; official WhatsApp icon asset is not yet in `public/`. |
| Navigation item | Set `42:45`; label “Classes”; 16px | Default, Hover, Active | `NavigationItem` renders label + indicator; used by Navbar. |
| Navigation set | Set `42:239`; EN/AR with active destinations | Locale × destination | Composed into approved `Navbar` (desktop + mobile menu). |
| Marquee | EN `42:609`, AR `101:916`; A/B frames; two angled bands; viewport 1440×150; mobile 390×90 | EN/AR; Frame A/B | Existing `src/components/design-system/marquee.tsx` + `.c1-marquee*`; repeats C1 copy; reduced-motion disables animation; RTL reverses direction. **Must be reused inside every page Hero — see shared Marquee mandate above.** |
| Saudi Riyal glyph | Symbol `30:2`; 24×24 symbol reference; cards 16px desktop / 13px mobile | Single symbol | Supplied `public/icons/saudi-riyal.svg` exists and is used by Services and Plans. |

### Site Navbar / Header (approved, composed; global shared component on ALL pages)

Node references: Hi-Fi header instances — EN desktop dark `23:3`, EN desktop light `46:1030`, EN mobile dark `29:106` (all within page frames listed in §1), plus mirrored AR header nodes `34:3` / `46:2668` / `34:590` / `61:4285`. Sizes: desktop 1440×96; mobile 390×64. This approved header is a global shared component mounted once in `src/app/[locale]/layout.tsx` for every page; never recreate it per page.

- **Desktop:** logo slot 159×48 at 80px from locale-leading edge; centered Nav component set `42:239` (desktop EN ~359px wide, AR ~424px; item gap 36px). Nav labels EN: Classes, Trainers, Plans, App, FAQ; AR: الكلاسات، المدربون، الباقات، التطبيق، الأسئلة. 1px `border/subtle` bottom edge at y=95.
- **Desktop actions:** language control, theme toggle (36×36), Log in / دخول, Join now / اشترك الآن primary button (EN ~124×55; AR ~139×56), gaps 24px; AR mirrors order per its frame. Current implementation Login/Join are callbacks (`onLogin`, `onJoinNow`) because destinations were not exposed.
- **Mobile:** header 64px; logo slot 119.25×36 with 20px outer inset; mobile controls 40×40 except language pill (EN specimen 62px, AR 49px), 6px gaps; menu trigger 40×40 with 1px `border/strong` and three 18×2 bars. Navbar switches to mobile at `max-width: 1099px` (implementation).
- **Mobile menu source frames:** EN dark `48:235`, AR dark `48:508`, EN light `61:6157`, AR light `61:6217`. Full-screen `bg/base` surface, logo, 44×44 close control, six numbered rows, CTA/Log in buttons. EN row height 73px / Archivo Black Italic 34px; AR row height 62px / Alexandria Black 25px; numbers use `accent/text`. Menu labels EN: Services, Classes, Trainers, Plans, App, FAQ; AR: الخدمات، الكلاسات، المدربون، الباقات، التطبيق، الأسئلة.
- **Sitemap mapping (`14:2`):** single landing page with anchored sections and sticky header: Services/الخدمات → `#about`; Classes/الكلاسات → `#classes`; Trainers/المدربون → `#trainers`; Plans/الباقات → `#plans`; App/التطبيق → `#app`; FAQ/الأسئلة → `#faq`. Desktop nav uses the five values from `42:239`; mobile menu includes Services too.
- **Behavior:** Figma prototype frames identify menu/auth overlays but expose no transition timing/easing. Current menu uses a short CSS transition and respects reduced motion; focus trap, Escape, inert/aria-hidden, body scroll lock, and focus return are implementation accessibility behavior.
- **Icons:** theme/account/close controls use Lucide React (`Sun`, `Moon`, `UserRound`, `X`); menu trigger is CSS bars. Supplied dark logo mark is used; mark inverted in Dark theme.

### Marquee pattern (shared component — mandatory in every page Hero)

- **Source path:** `src/components/design-system/marquee.tsx`; props `locale: AppLocale`, optional `frame?: "A" | "B"`, optional `className?: string`; global styles `.c1-marquee*` in `src/components/design-system/design-system.css`. Reuse this component inside the Hero of every page; do not fork it or duplicate its animation logic.
- Two angled bands: royal blue (`accent/royal`, `accent/on-blue`) and lime (`accent/lime`, `accent/on-lime`).
- Component frame viewport 1440×150; mobile 390×90. Bands are ~80px tall desktop / 48px mobile; rotations −3° blue, +2° lime.
- Motion durations in the current CSS are **project CSS values**, not extracted Figma timelines: blue band 34s linear infinite, lime band 30s; Frame B reverses direction; RTL reverses direction with Frame-B double reversal handled in CSS. `prefers-reduced-motion` disables the animation.
- Marquee copy is in `src/components/design-system/marquee.tsx`; blue band uses comma-like dash separators, lime band uses `✦` separators (verification from component copy).
- **Current Home placement note:** `src/app/[locale]/page.tsx` currently renders `<Marquee />` after `<Hero />`; owner rule requires the shared Marquee inside every page Hero, so scoped Hero/page work must compose it within Hero. See shared mandate above.

### Card patterns (verified per-section; these are page/component frames, not a shared card component set)

- **Services cards:** desktop 3 columns, 400px cards, 40px gap; mobile 2 columns, 164px cards, 14px gap. Image frame 400×300 desktop / 164×156 mobile; radius 20 desktop / 14 mobile; dark fill `#171717` + 1px white 7%, light white + shadow. Card height example desktop 400×479 (EN), AR 400×446. Desktop shows title/description/price + section CTA; mobile hides description and section CTA. Price uses official Riyal SVG (16px desktop / 13px mobile).
- **Classes cards:** desktop 460px tall, 20px gap, 20px radius; inactive 210px wide, active 602px; active card has 3px lime edge; default selected is HIIT. Mobile card windows 250×340 inside 390×416 viewport, 12px gap, 4 navigation dots; horizontal snap carousel. Section shows Sunday schedule rows; details in §7.
- **Trainers cards:** desktop 408×520, 28px gaps; mobile 260×360, 12px gap; 5 cards, 5 pagination dots; experience badge, full-bleed photo, lower dark gradient, name, role. Component instances named `Coaches` / `Coach card` in Figma but represent Trainers section content.
- **Plans cards:** desktop 4 carousel cards 408px wide, 28px gap; mobile 306px wide, 12px gap; Pro highlighted. Billing toggle Monthly/Yearly with −15% (شهري/سنوي وخصم 15%); plans and perks content in §7; no photography.
- **Reviews cards:** desktop 408×394; mobile 342×246, 18px gap; horizontal swipeable carousel; rating 4.9 / 380+ reviews; five desktop reviews, four exposed on mobile (Yazeed quote differs on mobile).
- **FAQ rows:** six desktop / five mobile questions; only the first answer was actually present in the inspected layouts (mobile wording slightly shorter). Current implementation gives every question a complete localized answer, using safe contact guidance for unspecified rows (implementation decision; see §12).

### Forms and inputs

- **No input component set was found in the inspected C1 Design System.** No verified text field, select, checkbox, radio, validation, error, or form layout specification exists.
- Do not invent form styles or tokens. Any future form requires C1 research and/or an explicit owner decision and must be listed as an open decision in §12. There are no forms in the current Home page.

---

## 7. Home page section references (C1 Hi-Fi, Desktop & Mobile)

All Home frames are inside C1 Hi-Fi pages EN `2:11` / AR `2:12`; every listed variant exists in Dark and Light page frames per §1 unless noted. All sizes below are **direct** frame/layer measurements unless marked as variables.

### 7.1 Hero

| Locale / viewport / theme | Hi-Fi frame | Hero node | Frame size |
| --- | --- | --- | --- |
| EN desktop dark | `23:2` | `23:28` | 1440×680 |
| EN desktop light | `46:1029` | `46:1041` | 1440×680 |
| EN mobile dark | `29:102` | `29:123` | 390×804 |
| EN mobile light | `61:3272` | `61:3289` | 390×804 |
| AR desktop dark | `34:2` | `34:19` | 1440×680 |
| AR desktop light | `46:2667` | `46:2679` | 1440×680 |
| AR mobile dark | `34:586` | `34:597` | 390×834 |
| AR mobile light | `61:4282` | `61:4299` | 390×834 |

- Image layers: desktop EN `23:36` / light `46:1047` at x=380, 1060×900; AR `34:25` / light `46:2685` at x=0, 1060×900. Mobile EN `29:124` at x=-130, 560×420; AR `34:598` at x=-40, 560×420.
- Typography: EN heading Archivo Black Italic 112px/.88 desktop, 66px mobile; AR Alexandria Black 72px/1.18 desktop, 43px mobile. EN body Roboto 20px desktop / 16px mobile; AR body Readex Pro 18px desktop / 16px mobile.
- Layout/direct measurements: desktop margins 80px; EN headline/body/actions at x=72 / y=361 / y=445; AR content right edge x=1360, headline/body/actions y=66/334/412. Stats start x=820/y=445 (EN), x=232/y=412 (AR). Mobile body/actions inset 24px; EN title x=18/y=260; AR title right edge 366/y=282. Hero heights 804px EN / 834px AR mobile. These are frame/layer values, not shared variables.
- Theme: Hero remains dark in both page themes; its effective dark variable values (`bg/base #0c0c0c`, `accent/text #d3fe31`, `text/primary #fcfcfc`, `text/secondary #b5b5b5`, `text/muted #8a8a8a`, `border/subtle #2a2a2a`) are scoped locally in implementation so Navbar stays theme-aware.
- Visual treatment: direct brand tint/black-match/fades described in §2/§5; the second heading line has transparent fill with an outline (stroke width not explicitly surfaced in metadata; implementation uses 1.5px EN/1px AR based on visual match).
- Prototype frames (EN desktop `56:2928` / light `56:3440`; AR desktop `56:3952` / light `56:4464`; EN mobile `61:6276` / light `61:6496`; AR mobile `61:6716` / light `61:6936`): recursive motion query returned empty nodes; CTA destinations not exposed by prototype. No Hero animation was exported. Under the owner animation decision (§6), missing Figma motion still requires the Implementer to design an appropriate Hero animation treatment.
- **Shared Marquee requirement (owner decision):** every page Hero must reuse the existing `src/components/design-system/marquee.tsx` inside the Hero; document the reuse/config adaptation in the Hero research handoff, never create another Marquee. Current Home renders the shared component immediately after `<Hero />` in `page.tsx`; scoped Hero work must compose it within Hero.

### 7.2 Marquee + Services

| Locale / viewport / theme | Page frame | Marquee instance | Services frame | Services size |
| --- | --- | --- | --- | --- |
| EN desktop dark | `23:2` | `45:303` | `24:15` | 1440×1573 |
| EN desktop light | `46:1029` | `46:1075` | `46:1076` | 1440×1573 |
| EN mobile dark | `29:102` | `45:447` | `29:166` | 390×1083 |
| EN mobile light | `61:3272` | `61:3301` | `61:3302` | 390×1083 |
| AR desktop dark | `34:2` | `46:257` | `34:109` | 1440×1432.54 |
| AR desktop light | `46:2667` | `46:2713` | `46:2714` | 1440×1432.54 |
| AR mobile dark | `34:586` | `46:401` | `34:636` | 390×1074.32 |
| AR mobile light | `61:4282` | `46:4311` | `61:4312` | 390×1074.32 |

- Marquee viewport desktop 1440×150, mobile 390×90; motion details in §6/§11.
- Services measurements:

| Property | EN desktop | EN mobile | AR desktop | AR mobile |
| --- | --- | --- | --- | --- |
| Section size | 1440×1573 | 390×1083 | 1440×1432.54 | 390×1074.32 |
| Page inset | 80px | 24px | 80px | 24px |
| Card grid | 3 columns; 400px cards, 40px column gap | 2 columns; 164px cards, 14px gap | 3 columns; 400px cards | 2 columns; 164px cards |
| Card image frame | 400×300 | 164×156 | 400×300 | 164×156 |
| Card corner radius | 20px | 14px | 20px | 14px |
| Card surface/border | Dark: `#171717` + 1px white 7%; Light: white + shadow `0 10px 30px rgb(13 13 26 / 10%)` | Same treatment | Same | Same |

- Dark frame variables (EN `24:15`, AR `34:109`): `bg/base #0c0c0c`, `text/primary #fcfcfc`, `text/secondary #b5b5b5`, `accent/text #d3fe31`; expected locale fonts. Light (EN `46:1076`, AR `46:2714`): `bg/base #f4f4f1`, `text/primary #0c0c0c`, `text/secondary #4a4a4a`, `accent/text #0052cc`. Card fills/shadows are direct, not variables.
- Desktop EN heading Archivo Black Italic 104px/.88 at x≈74; eyebrow Space Grotesk Medium 14px; description Roboto Regular 19px/1.5. Desktop cards 400×479; image 400×300; title Roboto Bold 22px/1.5; description Roboto Regular 16px/1.5; amount 30px; label 13px Space Grotesk Medium. Desktop CTA: Outline 210×60 “Explore services”.
- Mobile EN heading 44px/.88; intro 16px/1.5 with shorter copy; desktop CTA hidden; 2-column cards with 164×156 image frames, 17px title, 15px amount; card descriptions hidden.
- Desktop AR heading Alexandria Black 62px/1.18; eyebrow Readex Pro Medium 14px; description 19px/1.5; cards 400×446, title 18px Readex Pro Bold, description 16px Regular; CTA Outline “اكتشف الخدمات” on the left side of the header. Mobile AR heading 29px/1.18; intro 16px Readex Pro/1.5; titles 17px Bold; descriptions and CTA hidden. RTL places first card on the right.
- Copy and card labels are encoded in `src/components/home/services.tsx`; Arabic is independently authored, not mirrored. Prices use the official Riyal glyph. Six service photos are present at local paths in §10; rule: `object-fit: cover; object-position: center top` on actual image elements.
- Prototype roots checked (EN desktop dark/light `56:2962`/`56:3474`, EN mobile `61:6289`/`61:6509`, AR desktop `56:3986`/`56:4498`, AR mobile `61:6729`/`61:6949`): empty motion nodes; no CTA target exposed. Current desktop CTA remains unbound.

### 7.3 Classes

| Variant | Classes node | Size |
| --- | --- | --- |
| EN desktop Dark | `24:51` | 1440×1560 |
| EN desktop Light | `46:1110` | 1440×1560 |
| EN mobile Dark | `29:190` | 390×1026 |
| EN mobile Light | `61:3326` | 390×1026 |
| AR desktop Dark | `34:143` | 1440×1433 |
| AR desktop Light | `46:2748` | 1440×1433 |
| AR mobile Dark | `34:660` | 390×1003.32 |
| AR mobile Light | `61:4336` | 390×1003.32 |

- Prototype motion roots checked (EN desktop `56:2996`/`56:3508`, AR desktop `56:4020`/`56:4532`, EN mobile `61:6313`/`61:6533`, AR mobile `61:6753`/`61:6973`): all empty; no exported animation timing/easing or action destination. Added section motion in code is CSS interaction behavior, not Figma-specified animation.
- Desktop cards: 460px tall, 20px gap, 20px radius; inactive 210px wide, open HIIT 602px; selected card has 3px lime edge; photography fills card. Default/rendered selection starts on HIIT. Labels: Boxing / 45 MIN · ALL LEVELS; HIIT / 30 MIN · INTERMEDIATE; Cycle / 45 MIN · ALL LEVELS; Strength / 60 MIN · BEGINNER+ (Arabic labels/details separately in `classes-data.ts`).
- Mobile card viewport 390×416; card windows 250×340; 12px gap; four dots; horizontal snap carousel. Figma mobile variant shows the first three schedule entries.
- Typography: EN desktop heading Archivo Black Italic 104px/.88; eyebrow Space Grotesk Medium 14px; summary Roboto 19px/1.5. AR desktop title Alexandria Black 62px/1.18; eyebrow Readex Pro Medium 14px; summary Readex Pro 19px/1.5. EN mobile heading 41px/.88; AR mobile Alexandria Black 29px/1.18. Summary paragraph hidden on mobile.
- Theme values on frames: Dark `bg/base #0c0c0c`, `text/primary #fcfcfc`, `text/secondary #b5b5b5`, `text/muted #6b6b6b` (light) / `#8a8a8a` (dark), `accent/text #d3fe31`, `accent/lime #d3fe31`; Light `bg/base #f4f4f1`, primary `#0c0c0c`, secondary `#4a4a4a`, muted `#6b6b6b`, `accent/text #0052cc`, `accent/lime #d3fe31`. EN fonts Archivo Black Italic/Roboto; AR Alexandria Black/Readex Pro. Card overlay, white card text, and lime outline are direct frame styles.
- Schedule content: Sunday is the only day with rows in the inspected design — 06:00 Morning HIIT (Omar, 4 spots), 07:30 Strength Basics (Saad, 8 spots), 18:00 Boxing (Faisal, 2 spots), 20:00 Cycle Night (Saad, full/waitlist). Arabic content is independently transcribed. Weekday selector dates 06–12 are shown but no Mon–Sat class data was surfaced. No booking route/reservation behavior was provided; booking/waitlist buttons are UI-only pending destination/behavior spec.
- Images: four card sources, listed in §10; each image element uses cover with top-center positioning.

### 7.4 Trainers + Plans

| Locale / viewport / theme | Trainers node | Plans node |
| --- | --- | --- |
| EN desktop dark | `25:27` | `25:53` |
| EN desktop light | `46:1176` | `46:1222` |
| EN mobile dark | `29:247` | `31:128` |
| EN mobile light | `61:3362` | `61:3367` |
| AR desktop dark | `34:209` | `34:235` |
| AR desktop light | `46:2814` | `46:2860` |
| AR mobile dark | `34:711` | `34:727` |
| AR mobile light | `61:4372` | `61:4377` |

**Trainers**

- Component instances are named `Coaches` / `Coach card` in Figma and sit inside page section `04 Trainers` / `04 — المدربون`; they are the same content implemented as Trainers and `#trainers`.
- Desktop carousel instances: EN `111:2008`, AR `112:2283`; five profile cards 408×520, 28px gaps. Mobile instances: EN `61:1122`, AR `61:2682`; five cards 260×360, 12px gap, five pagination dots. Source layout: experience badge, full-height photo + lower dark gradient, name, role.
- Section frame sizes: EN 1440×1160 desktop / 390×658 mobile; AR 1440×1061 desktop / 390×635.32 mobile.
- Verified profiles (EN name / role / experience; AR name / role / experience):
  - Faisal Al-Harbi / Boxing & conditioning / 9 years; فيصل الحربي / ملاكمة ولياقة / خبرة 9 سنوات.
  - Saad Al-Otaibi / Strength & cycling / 7 years; سعد العتيبي / قوة ودراجات / خبرة 7 سنوات.
  - Omar Haddad / HIIT & functional / 6 years; عمر حداد / HIIT وتمارين وظيفية / خبرة 6 سنوات.
  - Majed Al-Shehri / Boxing & MMA / 11 years; ماجد الشهري / ملاكمة وفنون قتالية / خبرة 11 سنة.
  - Yousef Al-Dosari / Mobility & stretching / 5 years; يوسف الدوسري / مرونة وإطالة / خبرة 5 سنوات.
- Typography: EN display Archivo Black Italic; AR Alexandria Black; role text Roboto EN / Readex Pro AR. Shared C1 theme variables; card text/gradient treatments direct. Five trainer photos and local paths in §10.

**Plans**

- Desktop carousel: EN `111:1598`, AR `112:1789`; four 408px cards, 28px gaps; Pro highlighted. Mobile: EN `61:1603`, AR `61:3163`; four 306px cards, 12px gap; Pro is the first highlighted card. Section frames EN 1440×1220 desktop / 390×904 mobile; AR 1440×1138.54 desktop / 390×877.32 mobile.
- Plan data in localized `plans-data.ts`: Basic/أساسية 199, Pro/برو 299, Elite/النخبة 449, Student/طلاب 149, each monthly in the source variant. Feature labels, highlighted Pro state, and Choose/اختر CTAs come from carousel contexts. Billing toggle labels Monthly/Yearly and −15% (شهري/سنوي وخصم 15%). Annual displayed price is an implementation calculation from source monthly amounts + stated discount; Figma did not expose a separate annual amount.
- English lower perks: no joining fee, no long-term contract, freeze up to 30 days, Mada/Visa/Apple Pay. Arabic has the same four claims in localized text. No Plans photography.
- Frame variables use the global Light/Dark palette; Arabic frames use Alexandria/Readex Pro. Card surface, highlighted fill, and typography measurements are direct layer values, not token variables.
- Prototype motion roots (EN desktop `56:3062`/`56:3574`, AR desktop `56:4086`/`56:4598`, EN mobile `61:6349`/`61:6569`, AR mobile `61:6789`/`61:7009`): empty; carousel drag/hover transitions in code are UI behavior, not exported Figma keyframes. CTA destinations absent.

### 7.5 App, Reviews, FAQ, Global CTA, Footer

| Locale / viewport / theme | App | Reviews | FAQ | Global CTA | Footer |
| --- | --- | --- | --- | --- | --- |
| EN desktop dark | `26:33` | `26:118` | `28:36` | `28:77` | `28:90` |
| EN desktop light | `46:1341` | `46:1426` | `46:1451` | `46:1489` | `46:1498` |
| EN mobile dark | `31:194` | `31:233` | `31:245` | `31:279` | `31:291` |
| EN mobile light | `61:3378` | `61:3417` | `61:3429` | `61:3461` | `61:3469` |
| AR desktop dark | `34:330` | `34:415` | `34:440` | `34:478` | `34:487` |
| AR desktop light | `46:2979` | `46:3064` | `46:3089` | `46:3127` | `46:3136` |
| AR mobile dark | `34:787` | `34:826` | `34:838` | `34:870` | `34:878` |
| AR mobile light | `61:4388` | `61:4427` | `61:4439` | `61:4471` | `61:4479` |

- **App:** structured UI reproduces phone mockup; Figma has no separate photographic app asset. EN desktop 1440×1000 with four-line 104px display title; mobile 390×803 with two-line 32px title and 260×420 phone. AR desktop 1440×838.46, Alexandria 53px/1.18; mobile 390×789.6 with 24px title and same phone size. Desktop EN phone 360×740, right aligned, rotated +4°; desktop AR phone left aligned, rotated −4°. Three benefit labels, phone labels, screen UI transcribed per locale. No retrieved motion/interaction data. Mobile phone visuals/labels hide some desktop details (see implementation `app-section.tsx`).
- **Reviews:** EN desktop 1440×880 with 104px display heading and 408×394 cards; AR desktop 1440×798.54 with 62px Arabic heading. EN mobile 390×520; AR mobile 390×497.32; horizontal cards 342×246, 18px spacing. Rating 4.9 / 380+ reviews. Five desktop reviews present; mobile frame exposes four; mobile Yazeed quote differs from desktop and has a separate string. Carousel is swipeable; no prototype timeline/autoplay spec returned. Implementation uses alternating inverse cards, mobile rating line, localized aria labels, and shared drag hook; no autoplay.
- **FAQ:** EN desktop 1440×1211, AR desktop 1440×1129.54; EN mobile 390×763, AR mobile 390×728.32. Six desktop questions and five mobile questions. Only the first answer is actually present in inspected EN/AR layouts (mobile wording slightly shorter); the other five answers are absent from Figma. Implementation supplies complete localized answers, using safe club-team contact guidance for unspecified rows; do not treat these as Figma copy. Implementation accordion opens one item at a time (first open initially), uses accessible button/region semantics and reduced motion.
- **Global CTA:** displayed with the dark treatment in all inspected theme variants over a photographic background. EN desktop title 124px, mobile 34px; AR desktop 74px, mobile 27px. Figma desktop CTA frame sizes differ by locale: EN 1440×820; AR root 1440×710.26 while background layer is 820px high; mobile roots EN 390×560, AR 390×528.32 while background is 560px. Join/free-trial button labels present; actual destinations not exposed. CTA variable definitions resolve to the same dark text/surface/lime values in Light and Dark selections, confirming intentional dark treatment. **Owner decision:** the shared `GlobalCTA` component is mounted once per locale layout for EVERY page; never recreate or duplicate it inside pages. Motion for the CTA where Figma provides no timeline is Implementer-owned under §6.
- **Footer:** EN/AR desktop 1440×560, mobile 390×632. Desktop has Brand, Visit, Contact, Explore columns; mobile stacks content and omits Explore. Social/payment marks appear as vector artwork. Source exposes no social profile URLs or legal destinations; controls currently render without fabricated destinations (socials as non-link icon spans, legal labels as spans, Explore links to anchors; Back to top links `#top`). Existing local brand mark reused via mask. **Owner decision:** the shared `SiteFooter` component is mounted once per locale layout for EVERY page after `GlobalCTA`; never recreate or duplicate it inside pages.
- **Prototype/motion:** Prototype page `48:2` and relevant App/Reviews/FAQ/CTA/Footer section roots queried recursively; all returned empty node lists — no keyframe timelines/destinations/interaction rules beyond visible components. Review swipe and FAQ toggle are supported; no other unsupported behavior inferred.
- **Visual evidence:** structured Figma MCP contexts, metadata, and variable definitions only; no Figma screenshot export was used for this consolidation.

---

## 8. Dark and Light theme rules

- **Color modes:** Color collection `21:2` Dark `21:0`, Light `21:1`. The Light palette is present and verified across C1 Hi-Fi desktop/mobile frames; it is not inferred from Dark.
- **Switching:** Figma re-themes a frame by changing its Color mode. The implementation mirrors this with `html[data-theme="dark"|"light"]` overriding the 16 semantic CSS variables; Tailwind aliases and component CSS consume the variables. Locale (`lang`/`dir`) and theme (`data-theme`) are independent; switching language preserves theme and vice versa.
- **Theme-aware sections:** Navbar, Services, Classes, Trainers, Plans, App, Reviews, FAQ, Footer and marquee follow the global Light/Dark palette (with direct section surface treatments where noted).
- **Fixed-dark treatments verified in C1:**
  - **Hero** stays dark in both theme variants (its scoped values listed in §7.1; Navbar remains theme-aware).
  - **Global CTA** keeps dark treatment in all inspected variants over its photo background; its variables resolve to the same dark/lime values in both modes.
- **Initial theme preference:** Figma does not specify a website initial theme. Implementation uses server-rendered `data-theme="dark"` fallback until client preference is read, then `localStorage` key `anan-theme` if saved, otherwise OS `prefers-color-scheme` (light → light, otherwise dark). This is an implementation fallback, not a Figma default (open decision §12).
- **Themeable artwork:** brand mark and monochrome social icons are theme-aware via CSS masks/inversion so they remain visible; multicolor payment marks are preserved as-is. Services light theme applies `brightness(0)` to the white-stroke Riyal glyph; do not change the asset itself.
- **Selection/focus:** `::selection` uses `accent/lime` + `accent/on-lime`; focus-visible outline uses `accent/lime` (implementation accessibility styling).
- **Light-mode surfaces:** e.g., Services cards switch from dark `#171717` + 7% white border to white + shadow; number badge in Services uses `bg-base` in light theme. Keep direct section treatments scoped and documented; do not convert them into global tokens without Figma/owner evidence.

---

## 9. English vs Arabic differences and RTL design rules

Arabic is a first-class design target, not a translation or simple mirror of English. Arabic and English copy are transcribed/authored separately from their own C1 frames.

### 9.1 Verified typography and copy differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Display font | Archivo Black Italic (900 italic) | Alexandria Black (900, normal style) |
| Body/label font | Roboto / Space Grotesk Medium | Readex Pro (Regular/Medium/Bold) |
| Display line height | 92% scale (`0.88` in Hi-Fi headings/hero) | 118% (`1.18`) |
| Display tracking | Negative tracking (e.g., `-0.035em` hero/section) | `0` / no negative tracking |
| Uppercase | Authored uppercase where Figma shows it | No uppercase transform; Arabic glyphs unaffected |
| Hero heading | 112px desktop / 66px mobile | 72px desktop / 43px mobile |
| Section headings | e.g., 104px desktop / 44px or 41px mobile | 62px desktop / 29px mobile |
| App heading | 104px desktop / 32px mobile | 53px desktop / 24px mobile |
| CTA title | 124px desktop / 34px mobile | 74px desktop / 27px mobile |
| Marquee | Blue label Space Grotesk tracking 0.12em; lime Archivo display | Blue label Readex Pro with letter-spacing 0; lime Alexandria display; copy reversed/locale-specific |
| Nav labels | Classes, Trainers, Plans, App, FAQ | الكلاسات، المدربون، الباقات، التطبيق، الأسئلة |
| Mobile menu labels/rows | Services + 5 nav items; 73px row / 34px Archivo Black Italic | الخدمات + 5 items; 62px row / 25px Alexandria Black |
| Buttons | Join now / Book a free trial, etc. | اشترك الآن / احجز تجربة مجانية, etc.; arrow uses `←` leading in RTL |

- Copy differences are not limited to translation: some sections show different copy lengths or mobile variants per locale (e.g., Services mobile descriptions, Reviews mobile Yazeed quote, App heading line breaks, Global CTA sizes). Always transcribe each locale from its own frame.
- **Arabic glyph safety:** use natural wrapping and generous vertical spacing; avoid fixed heights that clip ascenders/descenders or overlap content; keep line-height 1.18 for Arabic headings, and verify long Arabic section headings at desktop/mobile/intermediate widths (Reviews/FAQ/App/Trainers Arabic headings required specific implementation adjustments — see §12).

### 9.2 Verified layout differences (not a simple mirror)

- **Hero:** EN desktop image at x=380 (right side), AR at x=0 (left side); EN mobile image x=-130 vs AR x=-40; AR content is right-aligned at edge x=1360 / title right edge 366; EN/AR actions and stats positions differ (see §7.1). AR hero is 30px taller on mobile (834 vs 804). English outline uses visual stroke ~1.5px; AR implementation uses 1px for its display size.
- **Services:** English desktop heading 104px vs AR 62px; AR card height 446 vs EN 479; AR CTA sits on the left side of the desktop header; AR mobile heading 29px; RTL places first card on the right. Mobile description/card descriptions/CTA differences apply by locale.
- **Navbar:** AR desktop presents mirrored order of actions with Arabic labels and different CTA width (~139×56 vs EN 124×55); nav labels/translations and widths differ; mobile menu row heights/type sizes differ.
- **Marquee:** AR uses its own artboard/text; direction/motion reversed in RTL with Frame A/B handling (§6).
- **Other sections:** App phone alignment/rotation switches sides (−4° AR left vs +4° EN right); Arabic headings use smaller display sizes where verified (App 53px, Reviews/FAQ 62px, CTA 74px); Footer columns order follows RTL naturally with logical properties; Plans chosen CTA labels and feature text localized.
- Do not "fix" these differences to be symmetric; they are verified C1 Arabic designs.

### 9.3 RTL implementation rules (design-specific)

- HTML direction comes from locale: `dir="rtl"` for Arabic, `ltr` for English; sections/components also set `dir` where needed for inline behavior (e.g., `Button`, carousels, `Marquee`, sections).
- Prefer logical properties throughout: `margin-inline`, `padding-inline`, `inset-inline-start/end`, `border-inline-*`, `text-align: start`; keep physical positioning only for absolute Figma compositions where intentional, and verify both locales separately.
- **Text and mixed content:** right-align Arabic copy per frames; isolate/keep LTR for English abbreviations (`HIIT`, `QR`, `Apple Pay`, emails, phone numbers `+966…`) where mixing could reorder; verify footer phone/email in RTL; use localized aria labels and alt text.
- **Icons/directional graphics:** C1 RTL button puts arrow on leading left side and uses left arrow (`←`); do not mirror the brand logo, payment logos, or non-directional icons; decorative slashes/angles mirror only as verified (Hero slashes rotate −20° in AR vs 20° EN). Lucide UI icons such as theme/account/close remain semantically identifiable in both directions.
- **Carousels/sliders and RTL scroll model:** reuse only the shared `src/hooks/use-horizontal-drag.ts` primitive (`useHorizontalDrag` / `scrollToInlineStart`; see §6). It detects browser `scrollLeft` model (`negative`, `reverse`, `default`) once and normalizes inline positions; supports mouse/touch; ignores secondary/non-primary pointers; lets interactive children opt out via `[data-no-drag]`/closest button/link/input/select/textarea; sets pointer capture and clears on `pointerup`, `pointercancel`, `lostpointercapture`, and window `blur`. Approved RTL gesture behavior: moving the pointer from left to right advances to the next sequence (LTR natural); `scrollToInlineStart` aligns the target card from the inline-start edge based on scroll-padding; active dots are derived from nearest card to the inline-start edge. Do not add per-section RTL inversions, custom drag handlers, or alternative hooks; extend the shared hook if needed.
- **Keyboard/touch:** carousels/dots are focusable with localized labels; respect `prefers-reduced-motion` for scrolling/animations/snap; avoid direction-specific scroll assumptions in new code.
- **Animation in RTL:** direction-aware motion must animate correctly for RTL layouts and Arabic content; verify reveal/scroll/pin/scrub/stagger direction, text clipping/wrapping, and layout at Desktop and Mobile in both Arabic and English. Do not assume LTR motion works unchanged in RTL.
- **Testing:** inspect Desktop and Mobile independently in Arabic and English, Dark and Light; verify alignment/order/overflow/wrapping, mixed strings, button arrows, and drag/snap/pagination behavior. Do not claim RTL done from English or one viewport.

---

## 10. Verified asset inventory and usage

**Audit date: 2026-12-24.** All referenced local paths below exist in the repository (unlike earlier project notes). Actual intrinsic dimensions/hashes were audited directly. The implementation gates optional media with an existence check (`hasPublicAsset` / `existsSync`) so missing files do not cause broken requests.

### Brand, currency, and fallback files

| Local path | Purpose | Verified actual file |
| --- | --- | --- |
| `public/brand/anan-gym-mark.svg` | Official supplied brand mark for Navbar and Footer | SVG, viewBox `0 0 603.2 837.22`, 15,316 bytes; Navbar renders it at 34×48 desktop / 25.5×36 mobile; footer uses a 34×48 mask. Dark theme white via inversion/mask, Light theme black via filter/mask; shape preserved. |
| `public/icons/saudi-riyal.svg` | Official Saudi Riyal currency glyph | SVG, width 13 height 14 (viewBox `0 0 13 14`), 445 bytes, white stroke `#FCFCFC`; used by Services 16px desktop / 13px mobile and by Plans (CSS-sized). Never replace with `SAR`/`ر.س` text. Figma symbol `30:2` is referenced at 24×24 symbol size; card renders differ. |
| Wordmark (no file) | No wordmark SVG was supplied | Navbar/Footer render stacked text `ANAN` / `SUSTAINABILITY`; do not draw or invent a wordmark SVG. |
| `public/icons/...` WhatsApp icon | None supplied | `WhatsAppButton` component exists but no official WhatsApp vector file is in `public/`; footer social list currently maps only X, TikTok, YouTube via existing SVG files. |
| Other root `public/*.svg` (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`) | Next.js scaffold leftovers | Not referenced by site components; preserve unless a cleanup task explicitly scopes them. |

### Home photography (current local files)

| Local path | Purpose | Actual intrinsic size | Figma display slot / note |
| --- | --- | ---: | --- |
| `public/images/home/hero.webp` | Shared Hero photo for EN/AR, desktop/mobile | 1060×680 | Desktop image layer 1060×900; mobile 560×420; largest display slot 1060×900. One shared source; cover + overlays. |
| `public/images/home/services/personal-training.webp` | Services card | 448×560 | 400×300 desktop / 164×156 mobile; at least 400×300 recommended. Byte-identical to `trainers/faisal-al-harbi.webp`. |
| `public/images/home/services/group-classes.webp` | Services card | 448×560 | same service slots; byte-identical to `classes/hiit.webp`. |
| `public/images/home/services/boxing-combat.webp` | Services card | 448×560 | same; byte-identical to `classes/boxing.webp`. |
| `public/images/home/services/strength-program.webp` | Services card | 448×560 | same; byte-identical to `classes/strength.webp`. |
| `public/images/home/services/indoor-cycling.webp` | Services card | 448×560 | same; byte-identical to `classes/cycle.webp`. |
| `public/images/home/services/recovery-zone.webp` | Services card | 840×560 | same; byte-identical to `shared/cta/cta-background.webp`. |
| `public/images/home/classes/boxing.webp` | Classes card | 448×560 | 210×460 inactive desktop / 602×460 active; 250×340 mobile; 500×920 recommended at 2×. |
| `public/images/home/classes/hiit.webp` | Classes card | 448×560 | same class slot. |
| `public/images/home/classes/cycle.webp` | Classes card | 448×560 | same class slot. |
| `public/images/home/classes/strength.webp` | Classes card | 448×560 | same class slot. |
| `public/images/home/trainers/faisal-al-harbi.webp` | Trainer portrait | 448×560 | 408×520 desktop / 260×360 mobile; 816×1040 recommended at 2×. |
| `public/images/home/trainers/saad-al-otaibi.webp` | Trainer portrait | 448×560 | same trainer slot. |
| `public/images/home/trainers/omar-haddad.webp` | Trainer portrait | 448×560 | same trainer slot. |
| `public/images/home/trainers/majed-al-shehri.webp` | Trainer portrait | 448×560 | same trainer slot. |
| `public/images/home/trainers/yousef-al-dosari.webp` | Trainer portrait | 448×560 | same trainer slot. |
| `public/images/shared/cta/cta-background.webp` | Shared Global CTA background | 840×560 | Used across EN/AR, both themes and responsive sizes; 1440×820 desktop frame, 2880×1640 recommended at 2×; current intrinsic is smaller than 2× recommendation and identical to `services/recovery-zone.webp`. |

- **App section:** no external image is required; phone and UI are structured layers rendered in code.
- **Image element rule:** `next/image` with `fill` or explicit dimensions; `object-fit: cover`, `object-position: center top` for card/photo elements; Hero uses cover with its own Figma layer geometry and overlays. Do not add remote image URLs or generated substitutes.

### Shared footer vector assets

| Local path | Intended purpose | Verified actual content | Issue / implementation note |
| --- | --- | --- | --- |
| `public/images/shared/footer/instagram.svg` | Footer Instagram icon | 16×18 SVG containing a **TikTok-style note glyph** (`#FCFCFC`) | Misnamed; no genuine Instagram artwork exists locally. Footer currently maps this file to the **TikTok** label/glyph. Genuine Instagram asset still needed. |
| `public/images/shared/footer/tiktok.svg` | Footer TikTok icon | 18×18 SVG containing the **X logo** (`#FCFCFC`) | Misnamed; footer currently maps this file to the **X** label/glyph. |
| `public/images/shared/footer/youtube.svg` | Footer YouTube icon | 18×13 SVG containing YouTube play mark (`#FCFCFC`) | Used for YouTube; correct shape. |
| `public/images/shared/footer/x.svg` | Footer X icon | 18×13 SVG byte-identical to `youtube.svg` (YouTube play mark) | Not X artwork; duplicates YouTube; currently unused by footer (footer maps X to `tiktok.svg`). Supply genuine X/Instagram assets before renaming/remapping. |
| `public/images/shared/footer/payment-mada.svg` | mada payment mark | 60×38 multicolor SVG | Correct, unfiltered multicolor artwork. |
| `public/images/shared/footer/payment-visa.svg` | Visa payment mark | 60×38 multicolor SVG | Same. |
| `public/images/shared/footer/payment-mastercard.svg` | Mastercard mark | 60×38 multicolor SVG | Same. |
| `public/images/shared/footer/payment-apple-pay.svg` | Apple Pay mark | 60×38 multicolor SVG | Same. |

- **Theme handling:** monochrome social SVGs are applied as CSS masks (`mask-image` with `background-color: var(--text-primary)`) in footer so they follow theme; payment marks are rendered as `<Image>` unfiltered. Brand mark uses mask/filter only to preserve shape. Never apply destructive filters to multicolor payment marks or official logos.
- **Known duplicate content audit (informational, not an instruction to change):**
  - `classes/boxing.webp` = `services/boxing-combat.webp`
  - `classes/hiit.webp` = `services/group-classes.webp`
  - `classes/cycle.webp` = `services/indoor-cycling.webp`
  - `classes/strength.webp` = `services/strength-program.webp`
  - `services/personal-training.webp` = `trainers/faisal-al-harbi.webp`
  - `services/recovery-zone.webp` = `shared/cta/cta-background.webp`
  - `x.svg` = `youtube.svg`
- These duplicates and smaller-intrinsic sizes are recorded in §12 as owner decisions. Do not silently swap, regenerate, or delete assets.

---

## 11. Implementation bindings and file map

### Tokens and theme (`src/app/globals.css`)

- Figma Color variables → CSS vars under `:root[data-theme="dark"]` and `:root[data-theme="light"]`:
  - `--bg-base`, `--bg-surface`, `--bg-elevated`, `--bg-inverse`
  - `--text-primary`, `--text-secondary`, `--text-muted`, `--text-inverse`
  - `--accent-lime`, `--accent-on-lime`, `--accent-text`, `--accent-blue`, `--accent-royal`, `--accent-on-blue`
  - `--border-subtle`, `--border-strong`
- Tailwind `@theme inline` aliases: `--color-bg-*`, `--color-text-*`, `--color-accent-*`, `--color-border-*`, `--font-display/body/label/special`, `--text-display-*`/`--text-hero`/`--text-section-heading`/`--text-body*`/`--text-label`, `--radius-sm/md/lg`, `--spacing-section/gutter`.
- Radius/space variables: `--radius-sm: 8px`, `--radius-md: 16px`, `--radius-lg: 28px`, `--radius-pill: 999px`, `--space-section: 140px`, `--space-gutter: 80px`.
- Type specimen variables: `--type-display-xl: 160px`, `--type-display-l: 96px`, `--type-display-m: 56px`, `--type-body-large: 22px`, `--type-body: 17px`, `--type-label: 14px`.
- Locale setup: `html[lang="en"]` → `--font-display-family: var(--font-display-en)`, body `--font-body-en`, label `--font-label-en`, `--type-hero: 112px` (line-height 0.88), `--type-section-heading: 104px` (0.88); `html[lang="ar"]` → display `--font-display-ar`, body `--font-body-ar`, label = body family (Readex Pro), hero 72px (1.18), section heading 62px (1.18); `html[lang="ar"]` at `max-width: 767px` hero 43px; EN mobile hero 66px. `--font-special-family` maps `--font-special-en` (Inter).
- Base body: `font-family: var(--font-body-family)`, 17px/1.5, background `var(--bg-base)`, color `var(--text-primary)`. Focus-visible outline 2px `var(--accent-lime)` offset 4px; `::selection` lime/on-lime.

### Core files and responsibilities

| File / area | Responsibility |
| --- | --- |
| `src/app/[locale]/layout.tsx` | Global page shell for every page: fonts via `next/font/google`; validates locale; `<html lang dir data-theme="dark">`; wraps `ThemeProvider` → `NextIntlClientProvider` → `Navbar` → `{children}` → `GlobalCTA` → `SiteFooter`; metadata title “ANAN Gym”. Never duplicate shell components in pages. |
| `src/app/[locale]/page.tsx` | Home section composition in order inside `<main id="main-content">`. Currently renders the shared `<Marquee />` immediately after `<Hero />`; owner rule requires the existing Marquee inside every page Hero, to be applied in scoped Hero/page work. |
| `src/app/globals.css` | Global tokens, Tailwind aliases, base element styles, focus/selection. |
| `src/components/design-system/design-system.css` | Global `c1-*` classes for Button, nav item, logo slot, social, WhatsApp, marquee + reduced-motion/mobile marquee rules. |
| `src/components/design-system/button.tsx` | `Button` variants primary/outline/inverse; direction-aware arrow placement; optional `href`. |
| `src/components/design-system/logo.tsx` | Logo slot (159×48 via `.c1-logo-slot`; callers can override size). |
| `src/components/design-system/nav-item.tsx` | Navigation item states `default|hover|active`, `aria-current` when active. |
| `src/components/design-system/marquee.tsx` | Existing shared Marquee: `locale`, optional `frame: "A" | "B"`, optional `className`; EN/AR copy, two bands, accessible group label, CSS animation/RTL/reduced-motion behavior. **Mandatory reuse inside every page Hero; never fork or duplicate its animation logic.** |
| `src/components/design-system/social-button.tsx` | Accessible external social link wrapper with icon slot. |
| `src/components/design-system/whatsapp-button.tsx` | Accessible external WhatsApp link wrapper with icon slot. |
| `src/components/layout/navbar.tsx` / `.module.css` | Approved responsive sticky header, desktop nav/actions, mobile menu dialog, locale/theme controls, callbacks. Global shared component mounted once in locale layout for all pages. |
| `src/components/layout/global-cta.tsx` / `.module.css` | Shared dark CTA section with optional local background image and EN/AR copy/buttons. Global shared component mounted once after page children in locale layout for all pages. |
| `src/components/layout/site-footer.tsx` / `.module.css` | Shared footer with brand, visit/contact/explore columns, social/payment marks, legal labels, back-to-top. Global shared component mounted once after `GlobalCTA` in locale layout for all pages. |
| `src/components/theme/theme-provider.tsx` | `Theme = "dark"|"light"`, `useTheme`, `setTheme`, `toggleTheme`; persistence key `anan-theme`; system preference fallback; SSR snapshot `"dark"`. |
| `src/components/home/hero.tsx` / `.module.css` | Hero with local image presence guard, overlays, EN/AR copy, stats, buttons, responsive rules. |
| `src/components/home/services.tsx` / `.module.css` | Services section + card data/images, price + Riyal icon, optional CTA, theme-specific card treatments. |
| `src/components/home/classes.tsx`, `classes-interactive.tsx`, `classes-data.ts`, `.module.css` | Classes interactive deck/mobile carousel, weekdays + Sunday schedule data, aria/reduced-motion behavior. |
| `src/components/home/trainers.tsx`, `trainers-interactive.tsx`, `trainers-data.ts`, `.module.css` | Trainers carousel, 5 profile data records, drag/dots, images. |
| `src/components/home/plans.tsx`, `plans-data.ts`, `.module.css` | Plans client billing toggle (monthly/yearly ×0.85), 4 plans/perks, carousel + dots, Riyal icon. |
| `src/components/home/app-section.tsx` / `.module.css` | Structured phone UI + localized benefits/title lines; no external image. |
| `src/components/home/reviews.tsx`, `reviews-carousel.tsx`, `reviews-data.ts`, `.module.css` | Reviews layout + drag carousel, 5 localized reviews, mobile quote override, mobile rating. |
| `src/components/home/faq.tsx`, `faq-accordion.tsx`, `faq-data.ts`, `.module.css` | FAQ heading/contact + accordion with complete localized answers and safe contact-guidance rows. |
| `src/hooks/use-horizontal-drag.ts` | Sole shared horizontal-drag primitive: pointer drag handlers, browser RTL scroll-model normalization, `scrollToInlineStart`, pointer-capture/window-blur cleanup. Must be reused for all applicable horizontal dragging; no custom per-section drag logic or alternative hooks. |
| `src/i18n/routing.ts`, `request.ts`, `navigation.ts` | Locales `en`/`ar`, default fallback `en`, `localePrefix: "always"`, next-intl request messages, navigation helpers. |
| `src/proxy.ts` | next-intl middleware matcher. |
| `package.json` | Current dependencies do not include GSAP, ScrollTrigger, Framer Motion, or another animation library. Those are owner-endorsed candidate tools for the mandatory animation rule in §6; inspect installed dependencies/conventions before choosing, avoid unnecessary/duplicated systems, and follow dependency approval/justification in `AGENTS.md` §13 before adding packages. |
| `src/app/[locale]/design-system-preview/` | Legacy dev-only QA route guarded by `NODE_ENV !== "development"` → 404; not linked; do not add new preview routes. |
| `public/**` | All local assets listed in §10; no runtime Figma URLs. |

- **No page/Hero/Navbar foundation claim from the old doc remains true:** the Design System foundations, Navbar, and Home page are now implemented as described above. Preserve them unless a task explicitly scopes changes.
- **Mandatory architecture alignment note:** the shared shell is already integrated in `layout.tsx`, and the shared Marquee/hook exist and are reused by Home. The owner decisions now require every page to use the shared shell, every page Hero to contain the existing Marquee, every section to carry intentional animation, and all horizontal dragging to reuse the shared hook. Current Home still places Marquee after Hero and does not yet have full every-section motion; apply these rules in approved scoped work without duplicating/forking shared primitives. This documentation update does not modify source code.

---

## 12. Evidence gaps and owner decisions

These items are **not verified C1 facts** or are missing/ambiguous in Figma/Prototype. They require owner decisions before dependent work. The Implementer must not silently decide them; see `AGENTS.md` §7 for the question/provisional-assumption protocol.

| # | Gap / question | Verified evidence / current provisional state | Options / recommendation / impact |
| --- | --- | --- | --- |
| 1 | Default locale | C1 does not prescribe a default; implementation `defaultLocale: "en"` with `localePrefix: "always"` and `/en`/`/ar` routes. | Keep `en` fallback / change to `ar` or locale detection. Affects route redirects/SEO; change is isolated to `routing.ts` + tests. |
| 2 | Shared container max-width, mobile gutter, column grid | Figma has no `layoutGrids`; desktop 1440 frame and 80px margin / mobile 390 frame and 24px margin were observed per-section, not shared tokens. Current wrappers cap at 1440px with per-section insets. | Keep section-derived wrappers / define a formal container/grid token. Affects every section; do not invent Figma tokens. |
| 3 | Tablet layouts and intermediate breakpoints | Figma provides Desktop+Mobile only; current breakpoint ranges are implementation derivations (§4) with responsive review pending. | Keep current derivations / owner specifies new breakpoint rules. Affects responsive layout across sections; validate with owner. |
| 4 | Form/input components | No input component set found in C1 Design System; no forms implemented. | Research a new form design / owner supplies Figma or direction. Required before any form work; do not invent styles. |
| 5 | Button disabled/pressed/focus component states | Figma set `22:29` has variants Primary/Outline/Inverse × LTR/RTL only; no disabled/pressed/focus states. Current focus-visible outline is implementation accessibility treatment. | Keep accessibility focus style / owner supplies state designs. Affects interactive states; preserve accessibility minimum regardless. |
| 6 | Destinations and behavior for controls | Prototype returned no destinations for Log in, Join now, Global CTA, plan Choose, class Book/Waitlist, FAQ WhatsApp contact, footer social profiles, legal pages. Current implementation leaves them callbacks/unbound/spans and does not invent routes. | Owner provides real URLs/behaviors / keep non-navigating placeholders until supplied. Affects routing, analytics, accessibility semantics; do not create fake pages. |
| 7 | FAQ answers beyond first | Only first answer exists in inspected EN/AR layouts (mobile wording slightly shorter); remaining 5 rows absent. Current implementation uses complete localized answers with safe team-contact guidance for unspecified rows. | Owner supplies verified answers / keep safe guidance. Affects legal/policy accuracy; all accordion rows currently open reliably. |
| 8 | Mon–Sat class schedule | Figma shows only Sunday rows + weekday selector 06–12; other days currently show localized “no details” message. | Owner supplies schedule / keep no-data message / hide unpopulated days. Affects content and layout; no fabricated classes. |
| 9 | Plans yearly price amount/format | Figma exposes monthly prices (199/299/449/149) and “Yearly −15%”; no separate annual amount. Implementation computes `monthly × 12 × 0.85` and formats with `en-US` 2 decimals. | Owner confirms annual pricing/rounding/locale formatting / keep computed display. Affects pricing accuracy and Arabic number display. |
| 10 | Reviews/carousel motion/autoplay timing | Prototype motion queries returned empty nodes; current Home has swipe/drag + dots with no autoplay. Under the mandatory owner animation decision (§6), missing motion evidence requires Implementer-designed intentional motion in scoped work, not a static section. | Implementer designs section-appropriate motion (entrance/reveal/interaction/etc.) with reduced-motion support; any autoplay/pause behavior requires owner approval and accessible pause/reduced-motion handling. No Figma timeline exists to copy. Affects motion design and accessibility; never present invented timing as Figma evidence. |
| 11 | Carousel behavior details (drag, snap, pagination) | Figma identifies swipeable/review carousel and desktop/mobile card layouts but not gesture mechanics; RTL drag follows owner follow-up behavior (rightward pointer advances sequence). | Keep shared hook behavior / owner specifies changes. Affects all sliders; never duplicate RTL inversion. |
| 12 | Initial theme default | Figma does not specify site initial theme; implementation SSR `dark` fallback then saved `anan-theme` or OS preference (light → light else dark). | Keep system-following / force default dark or light. Affects first paint/theme toggle behavior. |
| 13 | Hero outline stroke width | Screenshots showed outline on line 2 but metadata did not surface stroke width; implementation uses 1.5px EN / 1px AR based on visual cross-check. | Confirm via Figma/dev inspection / keep current. Affects hero typography fidelity. |
| 14 | Arabic section heading/long-copy adjustments | Implementation QA adjusted some Arabic sizes/spacing to prevent overlap (e.g., Reviews/FAQ Arabic headings at 62px desktop instead of inheriting 104px; Trainer/App/Plans spacing/alignment fixes). These are implementation refinements atop verified Arabic type specs; verify during owner acceptance. | Owner approves current Arabic rendering / supplies further Arabic specs. Affects RTL visual fidelity. |
| 15 | Social/footer SVG artwork | Files mismatched: `instagram.svg` contains TikTok-like glyph; `tiktok.svg` contains X glyph; `x.svg` equals `youtube.svg`; footer maps by actual artwork; genuine Instagram and X artwork missing. | Owner/Researcher supplies genuine Instagram, X (and verify TikTok/YouTube) SVG files; then align filenames/mapping. Affects footer social icons and alt labels. |
| 16 | WhatsApp icon asset | `WhatsAppButton` component exists (`42:33` style), but no official WhatsApp SVG is in `public/`. | Owner supplies official vector and approved link/behavior before using the button in a section. Affects footer/floating contact availability. |
| 17 | Current photography resolution/duplication | Current local images exist but several are byte-identical across unrelated slots (list §10) and intrinsic sizes are below 2× recommendations (e.g., CTA 840×560 vs 2880×1640; trainers/classes/services 448×560 vs 816×1040/500×920; hero 1060×680 vs 1060×900 slot). | Owner confirms these are final or supplies higher-resolution/proper per-slot images at same or updated paths; update docs/code together. Affects sharpness/proportions/asset ownership. |
| 18 | Official Riyal SVG geometry vs Figma symbol | Supplied `public/icons/saudi-riyal.svg` has viewBox 13×14/white stroke; Figma symbol `30:2` is referenced as 24×24 with card sizes 16px/13px. Current implementation sizes CSS per context and filters white→black in light theme. | Keep supplied asset as official / owner supplies alternate official export if needed. Affects price rendering; never replace with text. |
| 19 | Legacy dev preview route | `/[locale]/design-system-preview` exists from foundation QA, dev-only (404 in production), not linked. `AGENTS.md` forbids adding new preview routes. | Keep as dev QA / owner may request removal later. Affects repo cleanliness, not site nav. |
| 20 | Hero/CTA imagery and animation | Prototype provided no Hero/CTA motion or destinations; Hero/CTA overlays/dark treatment are verified direct styles. Current Home does not yet include dedicated Hero/CTA motion. Under the mandatory owner animation decision (§6), missing Figma motion requires the Implementer to design appropriate Hero/CTA motion in scoped work rather than leaving them static. | Implementer designs motion that respects the verified Hero/CTA visual composition, theme treatment, reduced motion, RTL/Arabic, responsive behavior, and performance; do not claim Figma-specified keyframes or invent destinations. Affects experience and implementation planning. |

---

*This file consolidates all verified C1 design evidence. Keep it as the single visual source of truth; keep generic workflow rules only in `AGENTS.md`.*
