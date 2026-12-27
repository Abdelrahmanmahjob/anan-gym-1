# C1 About Us — Hero + Marquee Research Handoff

**Task mode:** RESEARCH ONLY. No source, asset, documentation, dependency, configuration, or Figma changes were made for this handoff.
**Figma file:** `ey0NSc6JhioBxCabm4aXux` — official **Concept 1 (C1)** only.
**Date:** 2026-12-24.
**Handoff status:** Complete for research. Implementation is blocked only by the owner decisions in §11 (primarily how the existing shared Marquee is extended for the About single-band treatment and the production motion choice).

**Authoritative rules:** `AGENTS.md` and `DESIGN_SYSTEM.md`. Permanent owner rules apply: the shared shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must not be duplicated in the About page; `src/components/design-system/marquee.tsx` must be reused inside the Hero of every page; every section must have intentional animation with reduced-motion support. No Concept 2/3 evidence, copy, or assets were inspected or used.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 About Us **01 Hero** frame structure, typography, imagery, duotone treatment, floating tag, vertical text, breadcrumb, responsive Desktop/Mobile variants, EN/AR copy and direction, Dark/Light tokens, accessibility, and animation.
- The immediately adjacent **Marquee** frame because the owner rule requires reusing the existing shared Marquee inside every page Hero. It is delivered as part of this Hero handoff.
- Read-only Prototype interaction/motion verification for the Hero and Marquee nodes.

### 1.2 Out of scope

- Who We Are, Core Values, and all later About sections (separate handoffs: `research/about/about-who-we-are.md`, `research/about/about-core-values.md`).
- Shared `Navbar`, `GlobalCTA`, `SiteFooter`, Home sections, shared design-system primitives, and route architecture. The page must not recreate or duplicate the shared shell.
- Any C2/C3 nodes, copy, assets, or interactions.
- Any Figma mutation. All Figma calls were read-only.

### 1.3 Official C1 pages and frame/node map

Hi-Fi pages: **EN `2:11`**, **AR `2:12`**. Prototype page: **`48:2`** (About Us flow frames include EN Desktop Dark `4247:2181`, EN Desktop Light `4247:2454`, EN Mobile Dark `4247:2707`, EN Mobile Light `4247:2961`, AR Desktop Dark `4247:4743`, AR Desktop Light `4247:5016`, AR Mobile Dark `4247:5269`, AR Mobile Light `4247:5531`). Prototype order confirms `Header → 01 Hero → Marquee → 02 Who we are → 03 Core values`.

| Locale / viewport / theme | About root frame | Hero frame (`01 Hero`) | Marquee frame |
| --- | --- | --- | --- |
| EN Desktop Dark | `4303:48429` | `4303:48459` | `4303:48480` |
| EN Desktop Light | `4303:48681` | `4303:48711` | `4303:48732` |
| EN Mobile Dark | `4303:48933` | `4303:48942` | `4303:48962` |
| EN Mobile Light | `4303:49161` | `4303:49170` | `4303:49190` |
| AR Desktop Dark | `4303:66049` | `4303:66079` | `4303:66100` |
| AR Desktop Light | `4303:66301` | `4303:66331` | `4303:66352` |
| AR Mobile Dark | `4303:66553` | `4303:66562` | `4303:66582` |
| AR Mobile Light | `4303:66781` | `4303:66790` | `4303:66810` |

Hero child nodes verified for EN Desktop Dark unless noted: Row `4303:48460`, Col `4303:48461`, Eyebrow `4303:48462`, Title `4303:48463` (`ABOUT` `4303:48464`, `US.` `4303:48465`), Breadcrumb `4303:48466` (`Home` `4303:48467`, `/` `4303:48468`, `About` `4303:48469`), Visual `4303:48470`, Hero photo `4303:48471`, Lime duotone `4303:48472`, Float tag `4303:48473`, Vertical text `4303:48479`. Mobile equivalents: EN `4303:48942` → Row `4303:48943`, Col `4303:48944`, title lines `4303:48947/48948`, Visual `4303:48953`, photo `4303:48954`, duotone `4303:48955`, Float tag `4303:48956`. AR Desktop Dark: Visual `4303:66081`, photo `4303:66082`, Float tag `4303:66084`, Col `4303:66090`, Eyebrow `4303:66091`, title lines `4303:66093/66094`, Breadcrumb `4303:66095`, Vertical text `4303:66099`. AR Mobile Dark: Col `4303:66564`, Eyebrow `4303:66565`, title `4303:66566`, Breadcrumb `4303:66569`, Visual `4303:66573`, photo `4303:66574`, Float tag `4303:66576`.

**Route integration note:** No About route exists in the current repository. The shared-shell handoff recommends `/[locale]/about` pending owner approval; this section handoff does not create or approve that route. Mount the Hero only inside the approved About page when the page-level implementation task supplies it.

---

## 2. Desktop and Mobile specifications

All sizes/positions below are **direct Figma measurements**; colors are tied to C1 variables where verified. `padding` notation is `[top, right, bottom, left]`.

### 2.1 Desktop Hero — 1440×584

- Frame: 1440×584, vertical auto layout, gap `0`, padding `[64, 80, 80, 80]`, background `bg/base` (`#0c0c0c` Dark / `#f4f4f1` Light). Hero sits directly above Marquee; total Hero + Marquee block is 584 + 145 = 729 px tall before any additional page section.
- Row: 1280×440 horizontal auto layout, gap `56`, items vertically centered in the 440 px height.
- EN row order left→right: Col (x `0`, width `664`, height `237`, y `101.5`) → Visual (x `720`, width `560`, height `440`).
- AR row order visually left→right: Visual (x `0`, width `560`, height `440`) → Col (x `616`, width `664`, height `292`, y `74`). This is the same semantic Col→Visual order under RTL flex; do not hard-code a separate DOM order unless required by visual verification.
- Col auto layout: vertical, gap `24`, text alignment start (EN left / AR right).
- Eyebrow: `01 — ABOUT` (EN) / `01 — من نحن` (AR); 13px, line-height 150% EN / 165% AR, tracking 16% EN (0 in AR), Medium weight; color `accent/text` (`#d3fe31` Dark / `#0052cc` Light). EN font Space Grotesk Medium; AR Readex Pro Medium.
- Title: 80px display, line-height 92% (EN Archivo Black Italic) / 125% (AR Alexandria Black). First line is **outline-only text** with `1.5px` OUTSIDE stroke in `text/primary` (`#fcfcfc` Dark / `#0c0c0c` Light) and no fill; second line is filled `accent/text` (`#d3fe31` Dark / `#0052cc` Light).
  - EN: `ABOUT` (outline) / `US.` (filled), title frame 664×148.
  - AR: `من` (outline) / `نحن.` (filled), title frame 664×200; keep the punctuation and RTL glyph shaping intact. Do not italicize or uppercase Arabic.
- Breadcrumb: row gap `10`, Roboto Medium 14px / line-height 150% EN; Readex Pro 14px / line-height 165% AR. EN items `Home` (`text/muted` `#8a8a8a`) → `/` (`text/muted`) → `About` (`text/primary` `#fcfcfc`). AR items `من نحن` (`text/primary` first) → `/` (`text/muted`) → `الرئيسية` (`text/muted`). Current item uses Medium weight; non-current items Regular/Medium per verified visual. AR uses no tracking, line-height 165%.
- Visual frame: 560×440 at the trailing side; rounded `28px`. Contains:
  - Hero photo: fills 560×440, radius `28`, image asset `public/images/about/hero.webp` (Figma image hash `cbd6e96ece6177a22f64ad9f3a934abe6e21263f`).
  - Lime duotone rectangle `4303:48472`: 560×440, radius inherited/clipped `28`, fill `#d3fe31`, blend mode `MULTIPLY` over the photo. Lime stays `#d3fe31` in both themes; apply with CSS `mix-blend-mode: multiply` (or equivalent) without altering the photo file.
- Float tag (overlays Visual, both themes):
  - EN: 211×65 at x `-36`, y `344` relative to Visual (overhangs the Visual's inline-start edge by 36 px); border-radius `18`, horizontal layout, gap `10`, padding `12px 16px`, fill `bg/surface` (`#161616` Dark / `#ffffff` Light), 1px stroke `border/strong` (`#3d3d3d` Dark / `#c9c9c2` Light).
  - AR: 162×66 at x `434`, y `344` relative to Visual (overhangs the Visual's inline-start/right edge by 36 px); same fill/stroke/radius/padding/gap. Use logical anchoring: inline-start `-36px`, block-end `31px` (EN) / `30px` (AR) from Visual bottom; allow overflow visible inside the Visual/Row so it is not clipped.
  - Content EN (tile first, then stacked text): 32×32 lime (`#d3fe31`) tile, radius `10`, centered `★` Roboto Bold 13.44px, line-height 100%, color `#0c0c0c`; text stack `10+` Archivo Black Italic 20px / line-height 110% in `text/primary` (`#fcfcfc`/`#0c0c0c`), over `YEARS OF EXPERIENCE` Space Grotesk Medium 11px / line-height 150% / letter-spacing 10% in `text/muted` (`#8a8a8a` Dark / `#6b6b6b` Light).
  - Content AR (stack first visually left, tile right in RTL): `10+` Alexandria Black 20px / line-height 110% in `text/primary`, over `سنوات من الخبرة` Readex Pro Medium 11px / line-height 165% in `text/muted` (no added Latin tracking); 32×32 lime tile radius `10` with `★` Readex Pro SemiBold 13.44px / line-height 100% `#0c0c0c`. Text is start-aligned (right in RTL). Isolate `10+` with LTR/bidi isolation so it does not reorder.
- Vertical text (EN and AR Desktop only, both themes): absolute, rotated `-90deg`, in `text/muted` `#8a8a8a` Dark / `#6b6b6b` Light. EN: `EST. 2026 · RIYADH · ANAN SUSTAINABILITY`, Space Grotesk Medium 12px / line-height 150% / tracking 20%, node 331×18 at x `1396`, y `420`. AR: `تأسس 2026 · الرياض · عنان للاستدامة`, Readex Pro Medium 12px / line-height 165%, no added tracking, node 203×20 at x `44`, y `420` (inline-end side in RTL). Numeric `2026` should be isolated so bidi does not reorder it. Decorative orientation element; mark `aria-hidden="true"` (text is repeated context, not a unique label).

### 2.2 Mobile Hero — 390×493 EN / 390×526 AR

- Frame: vertical auto layout, padding `[28, 20, 40, 20]` (20px inline gutters), background `bg/base` Dark `#0c0c0c` / Light `#f4f4f1`.
- Row: width `350`, vertical auto layout, gap `28`; EN height `425`, AR height `458`.
- Order: Col then Visual on both locales (stacked), text start-aligned (EN left / AR right).
- Col: width `350`; EN height `157` gap `18`; AR height `190` gap `18`.
- Eyebrow: same typography/colors as Desktop (13px; EN 150% / 16% tracking, AR 165% / 0 tracking).
- Title: 44px, line-height 92% EN / 125% AR. First line is outline-only with **1px** OUTSIDE stroke (`text/primary`), second line filled `accent/text`. EN `ABOUT` / `US.`; AR `من` / `نحن.`. Title frame 350×80 EN, 350×110 AR. Allow natural line-height; do not clip Arabic ascenders/descenders.
- Breadcrumb: same item order, fonts, sizes, weights, and colors as desktop; EN 102×21, AR 131×23.
- Visual: width `350`, height `240`, radius `20`, photo fills 350×240, same `hero.webp` image hash, lime `#d3fe31` multiply overlay clipped to radius `20`. No vertical text on mobile.
- Float tag:
  - EN 211×65 at x `16`, y `164` relative to Visual (inside photo; 11 px above bottom edge).
  - AR 162×66 at x `172`, y `164` relative to Visual (inside photo; 10 px above bottom edge).
  - Both are anchored `inset-inline-start: 16px`, `inset-block-end: 11px/10px` from Visual; same colors, radius `18`, border, padding, tile, typography, and content order as Desktop.
- Hero section ends after Visual; do not add extra CTA/buttons or invented content.

### 2.3 Marquee — Desktop 1440×145 / Mobile 390×88

The About Marquee is a **single straight lime band** in Figma (no blue second band, no rotation, no `-5%` offset in the source frame):

- Desktop frame: 1440×145, vertical padding `[36, 0, 36, 0]`, background `bg/base` Dark `#0c0c0c` / Light `#f4f4f1`, clips content.
- Desktop band (`#keep Band`): 1440×73 at y `36`, horizontal auto layout, gap `36`, padding `[18, 0, 18, 24]`, fill `accent/lime` `#d3fe31`, clips content. First item starts at x `24`; no rotation/transform.
- Mobile frame: 390×88, vertical padding `[20, 0, 20, 0]`, same theme background, clips.
- Mobile band: 390×48 at y `20`, horizontal auto layout, gap `22`, padding `[12, 0, 12, 24]`, lime `#d3fe31`, clips. First item starts at x `24`.
- EN sequence repeated: `MOVE` `✦` `LIFT` `✦` `SWEAT` `✦` `BREATHE` `✦` `REPEAT` `✦` … Words: Archivo Black Italic 34px desktop / 22px mobile, line-height 110%, `#0c0c0c`; separators `✦`: Roboto Bold 20px desktop / 14px mobile, line-height 150%, `#0c0c0c`.
- AR sequence repeated: `تحرّك` `✦` `ارفع` `✦` `اعرق` `✦` `تنفّس` `✦` `كرّر` `✦` … Words: Alexandria Black 34px desktop / 22px mobile, line-height 110%, `#0c0c0c`; separators `✦`: Readex Pro SemiBold 20px desktop / 14px mobile, line-height 165%, `#0c0c0c`.
- AR band frame verified with the same `[18, 0, 18, 24]` desktop / `[12, 0, 12, 24]` mobile padding and first item at x `24`; rely on the existing shared Marquee's `dir="rtl"` and RTL animation-direction handling for the moving track rather than writing new direction logic.
- The shared component currently renders **two rotated bands** (royal blue 80px + lime 80px) with an overall viewport 150px desktop / 90px mobile, continuous 30s/34s drift, and `.c1-marquee` brand copy. About needs a **single lime band** at 145px desktop / 88px mobile. See §6 and §11 D1 for the required extension of `src/components/design-system/marquee.tsx`; do not fork or duplicate it.

---

## 3. EN and AR differences

| Aspect | EN (LTR) | AR (RTL) |
| --- | --- | --- |
| Hero Row | Col left (664) → Visual right (560), gap 56 | Visual left (560) → Col right (664), gap 56; semantic DOM Col→Visual with RTL flex |
| Hero Col vertical position | y 101.5, height 237, width 664 | y 74, height 292, width 664; right-aligned |
| Eyebrow copy | `01 — ABOUT` | `01 — من نحن` |
| Title copy / font | `ABOUT` outline / `US.` fill; Archivo Black Italic 80px (92% lh) desktop, 44px mobile | `من` outline / `نحن.` fill; Alexandria Black 80px (125% lh) desktop, 44px mobile; no italic/uppercase/tracking |
| Title stroke | 1.5px desktop / 1px mobile OUTSIDE, `text/primary` | Same stroke sizes/direction (`OUTSIDE`), `text/primary` |
| Breadcrumb copy/order | `Home / About` (About primary/current) | `من نحن / الرئيسية` (current `من نحن` first/right, slash, secondary `الرئيسية`); do not mechanically mirror the EN order |
| Float tag | 211×65; tile left + text stack right; desktop x -36, mobile x 16 | 162×66; text stack left + tile right; desktop x 434 (overhang right 36), mobile x 172; labels `10+` / `سنوات من الخبرة`; right/start-aligned |
| Tag typography | `10+` Archivo Black Italic 20px; label Space Grotesk Medium 11px/150%, 10% tracking; `★` Roboto Bold 13.44px | `10+` Alexandria Black 20px; label Readex Pro Medium 11px/165%, no tracking; `★` Readex Pro SemiBold 13.44px |
| Vertical text (desktop only) | `EST. 2026 · RIYADH · ANAN SUSTAINABILITY`, Space Grotesk Medium 12px/150%, 20% tracking; x 1396 | `تأسس 2026 · الرياض · عنان للاستدامة`, Readex Pro Medium 12px/165%, no tracking; x 44; same -90° rotation |
| Marquee copy | `MOVE / LIFT / SWEAT / BREATHE / REPEAT`; Archivo Black Italic + Roboto Bold `✦` | `تحرّك` / `ارفع` / `اعرق` / `تنفّس` / `كرّر`; Alexandria Black + Readex Pro SemiBold `✦` |
| Mobile height | Hero 493 + Marquee 88 = 581 | Hero 526 + Marquee 88 = 614 |
| Body/line-height rule | EN 92% display, 150% labels/body | AR 125% hero display, 165% labels/body where specified; allow taller natural line boxes |

**Mixed content handling:** AR body and tag copy contain Latin digits/plus signs; isolate `10+` and `2026` (`<bdi dir="ltr">` or equivalent unicode isolation) while preserving the verified string order. Do not translate or reverse the verified Arabic copy.

---

## 4. Dark and Light theme differences

| Element | Dark | Light | Token mapping |
| --- | --- | --- | --- |
| Section/Marquee background | `#0c0c0c` | `#f4f4f1` | `bg/base` |
| Primary text (title stroke, tag value, breadcrumb current) | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Secondary/muted (breadcrumb non-current, vertical text) | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Accent text (eyebrow, filled title line) | `#d3fe31` | `#0052cc` | `accent/text` |
| Hero lime duotone and Marquee band | `#d3fe31` | `#d3fe31` | `accent/lime` |
| Float tag fill | `#161616` | `#ffffff` | `bg/surface` |
| Float tag stroke | `#3d3d3d` | `#c9c9c2` | `border/strong` |
| Tag tile fill / glyph | `#d3fe31` / `#0c0c0c` | `#d3fe31` / `#0c0c0c` | `accent/lime` / `accent/on-lime` |
| Marquee words/separators | `#0c0c0c` on lime | `#0c0c0c` on lime | `accent/on-lime` on `accent/lime` |
| Hero photo/duotone | Same image, same multiply lime | Same image, same multiply lime | Section-specific fixed treatment (lime `#d3fe31` is theme-invariant) |

Dark and Light have identical geometry, typography, and motion; only the token values above change. The lime duotone rectangle and lime Marquee band remain fixed in both themes.

---

## 5. Layout and typography

- **Container:** Desktop content row is `1280px` wide inside `80px` inline padding within a `1440px` max-width frame; Mobile content is `350px` inside `20px` gutters within `390px`. For wider screens center the 1440px frame with full-bleed section background; do not stretch the row to edge-to-edge.
- **Desktop grid proportions:** Col `664 / 1280`; gap `56`; Visual `560 / 1280`. The desktop row is vertically centered in 440px; text column heights vary by locale (237 EN / 292 AR) because of line-height and two-line display copy.
- **Title scale:** 80px desktop / 44px mobile; EN 92% line-height, AR 125% line-height. First line is a transparent-fill outlined text treatment with `-webkit-text-stroke` (or equivalent), second line filled `accent/text`. Direct measurement: 1.5px / 1px OUTSIDE stroke is not a token.
- **Labels/body:** Eyebrow 13px (150% EN / 165% AR); breadcrumb 14px (150% EN / 165% AR); tag value 20px; tag label 11px; vertical text 12px; Marquee 34px desktop / 22px mobile with 20px/14px `✦` separators.
- **Spacing:** Hero desktop `[64, 80, 80, 80]`; Mobile `[28, 20, 40, 20]`; Col gap 24 desktop / 18 mobile; Title↔breadcrumb gap 24 desktop / 18 mobile; Hero→Marquee is visually contiguous with no extra inter-frame margin (Hero bottom padding 80 sits above Marquee's own top padding 36).
- **Radii:** Visual 28 desktop / 20 mobile; Float tag 18; tile 10. Use verified values as local section measurements where not shared tokens (`--radius-lg` is 28px; 20/18/10 are direct measurements).
- **Overflow:** Desktop Float tag extends 36px outside Visual into the 56px row gap; do not clip it with `overflow: hidden` on Visual/Row. The photo/duotone itself must clip to its rounded frame. Marquee viewport must clip horizontally without causing page horizontal scrolling.

---

## 6. Components and interactions

### 6.1 Reusable components and required reuse

- **Shared shell:** Do not render `Navbar`, `GlobalCTA`, or `SiteFooter` inside the About page; they are already mounted once by `src/app/[locale]/layout.tsx` (`Navbar > children > GlobalCTA > SiteFooter`).
- **Shared Marquee (mandatory):** Reuse `src/components/design-system/marquee.tsx` inside the Hero of the About page. Current API:
  - `Marquee({ locale: AppLocale; frame?: "A" | "B"; className?: string })`
  - Renders `role="group"` with localized `aria-label` (`ANAN Gym highlights` / `أبرز مزايا أنان جيم`), `dir={locale === "ar" ? "rtl" : "ltr"}`, `data-frame`, two bands (`blue`, `lime`), duplicated cycles, `aria-hidden="true"` bands.
  - Existing `.c1-marquee*` CSS in `src/components/design-system/design-system.css`: viewport 150px desktop / 90px mobile; two bands, blue `#0c38a6`/`#fcfcfc` royal token and lime `#d3fe31`/`#0c0c0c`; rotations −3° / +2°; continuous drift 34s/30s; `frame="B"` reverse; RTL reverses animation direction; `prefers-reduced-motion: reduce` disables track animations (all content remains visible).
  - **Gap vs About Figma:** About's Figma Marquee is a single straight lime band 145px desktop / 88px mobile with no blue band. Extend the existing component with an explicit reversible presentation configuration (for example a new optional prop such as `variant="about" | "default"` or `singleBand`), keeping the same component, existing copy, EN/AR sequences, RTL handling, reduced-motion CSS, and accessible group label. Never fork, copy, or create a second marquee. Do not remove or change Home's existing default dual-band behavior. See §11 D1.
  - Hero composition: place `<Marquee … />` inside the Hero section component after the hero content (visually Hero frame 584 then Marquee 145 on desktop; 493/526 then 88 on mobile). The Hero section wrapper should own the shared background so Hero and Marquee backgrounds match seamlessly.
- **Button/logo/nav primitives:** None appear in Hero/Marquee; do not introduce buttons or links.
- **Breadcrumb:** Non-Figma destinations (0 interactions). Recommend semantic `<nav aria-label="...">` + ordered list or equivalent; if destinations remain unapproved, render breadcrumb text/current span with `aria-current="page"` on `About`/`من نحن` and no `href`. If owner approves navigation, `Home` links to locale Home and `About` remains current. Do not invent routes.

### 6.2 Interactions

- Read-only `get_interaction_context` on all eight Hero frames returned **0 interactions**; Marquee is non-interactive. No hover, click, press, or focus states exist in Figma for these nodes. There are no buttons/tabs/accordions/sliders here. If breadcrumb links are later approved, use the global visible focus style (2px lime outline, 4px offset) and preserve keyboard order.
- Do not add clickable CTAs, anchors, or invented behavior.

### 6.3 Verified Figma motion

Prototype motion was inspected read-only for all variants. Hero and EN Desktop Dark Marquee contain verified motion; Hero motion is **2-second looping timelines** (`repeat: Infinity`) with ease arrays `["linear", "easeOut", "linear"]`:

- **EN Desktop Dark Hero `4303:48459`:** initial opacity 0; y offsets 28px (Visual 48px); opacity 0→1 and y→0 at staggered normalized times across the 2s timeline:
  - Eyebrow `4303:48462`: opacity `[0, .05, .35, 1]`, y `[0, .05, .4, 1]`.
  - `ABOUT` `4303:48464`: opacity `.1→.4`, y `.1→.45`.
  - `US.` `4303:48465`: opacity `.15→.45`, y `.15→.5`.
  - Breadcrumb `4303:48466`: opacity `.2→.5`, y `.2→.55`.
  - Visual `4303:48470`: y 48→0 at `.25→.55` / `.25→.6`.
  - Vertical text `4303:48479`: opacity `.3→.6`.
- **EN Desktop Light Hero `4303:48711`:** initial y 24. Visual opacity `.075→.375`, scale `1.06→1` at `.075→.525`; Eyebrow `.075→.375` / y `.075→.425`; ABOUT `.115→.415` / `.115→.465`; US. `.155→.455` / `.155→.505`; Breadcrumb `.195→.495` / `.195→.545`; Vertical text opacity `.275→.575`.
- **AR Desktop Dark `4303:66079` and Light `4303:66331`:** Visual opacity `.075→.375`, scale `1.06→1` `.075→.525`; Eyebrow `.115→.415` / y `.115→.465`; `من` `.155→.455` / `.155→.505`; `نحن.` `.195→.495` / `.195→.545`; Breadcrumb `.235→.535` / `.235→.585`; Vertical text opacity `.275→.575`.
- **EN Mobile Dark `4303:48942`, Light `4303:49170`, and AR Mobile Dark `4303:66562`, Light `4303:66790`:** same 2s loop; Visual scale `1.06→1`; headline lines start y 24 with opacity/y steps: Eyebrow `.075→.375` / `.075→.425`; first title line `.115→.415` / `.115→.465`; second title line `.155→.455` / `.155→.505`; Breadcrumb `.195→.495` / `.195→.545`; Visual opacity `.235→.535`, scale `.235→.685`. Mobile has no vertical text.
- **Marquee:** only EN Desktop Dark node `4303:48481` `#keep Band` returned a motion timeline: initial x `-160`, animate x `[-160, -160, 0, 0]` over 2s, times `[0, .1, .9, 1]`, ease `["linear", "easeOut", "linear"]`, repeat Infinity. All other Marquee variants returned no motion nodes. This is a band entrance/reset animation, separate from the shared Marquee's continuous drift animation.
- **Who We Are / Core Values:** out of scope here; separate handoffs document their verification.

### 6.4 Implementation motion recommendation

- **Safest implementation shape:** server-render the Hero content and CSS keyframes (no new dependency or always-on client JS). Use opacity/transform only, `animation-fill-mode: both`, and ensure reduced-motion CSS sets `animation: none` with final visible state. If the owner selects a one-time-intersection variant (§11 D2), isolate it in a minimal `"use client"` island with IntersectionObserver cleanup, or use CSS with a pre-hydration visible fallback; never leave content hidden if JS fails.
- **Reduced motion:** under `prefers-reduced-motion: reduce`, disable all Hero entrance/loop animations and Marquee drift; keep content visible, allowed overflow behavior, and legible static layout. No content should depend on animation to appear.
- **RTL:** animation direction for the Hero is opacity/y/scale (direction-neutral); the shared Marquee must retain its existing RTL reversal and reduced-motion rules. Verify AR text does not clip during scale/translate.
- **Cleanup:** if any JS-driven motion is used, disconnect observers/listeners/tweens/timelines on unmount and dependency change. Prefer CSS animation so there is no JS cleanup burden.

---

## 7. Asset inventory with verified local paths

| Asset | Purpose / Figma slot | Local verified path | Intrinsic / verified metadata |
| --- | --- | --- | --- |
| About Hero photo | `Hero photo` `4303:48471` / `4303:48954` / `4303:66082` / `4303:66574`; fills desktop 560×440 and mobile 350×240 | `public/images/about/hero.webp` | WebP, 1536×1024, 212,510 bytes, no alpha; converted from official Figma image hash `cbd6e96ece6177a22f64ad9f3a934abe6e21263f`; SHA-256 prefix `766f8b61f72078e5` |
| Who We Are photo 1 (for next section) | Not used in Hero; tracked in Who We Are handoff | `public/images/about/who-we-are-photo-1.webp` | Prepared in this research; see Who We Are handoff |
| Who We Are photo 2 (for next section) | Not used in Hero; tracked in Who We Are handoff | `public/images/about/who-we-are-photo-2.webp` | Prepared in this research; see Who We Are handoff |
| Core Values eye icon | Not used in Hero; tracked in Core Values handoff | `public/icons/about/eye.svg` | Prepared in this research; see Core Values handoff |
| Core Values Instagram icon | Not used in Hero; tracked in Core Values handoff | `public/icons/about/instagram.svg` | Prepared in this research; see Core Values handoff |

- No additional Hero-specific raster/SVG assets are required. The `★` and `✦` symbols are text glyphs rendered by the specified fonts, not asset files. The lime duotone is a CSS/color overlay, not a separate image.
- Use `next/image` with the local `hero.webp`, `sizes` matched to the responsive layout, `priority` for this above-the-fold Hero image, and typical `object-fit: cover; object-position: center top` per project image rules. Never use temporary Figma URLs. No missing Hero assets are known.

---

## 8. Responsive behavior

Figma supplies only Desktop 1440 and Mobile 390 frames. All intermediate/tablet behavior below is **Implementer research derivation**, not a Figma token. Mobile boundary follows project convention `max-width: 767px`; test at least 320, 360/375/390/414/430, 768/820/1024, 1280/1366/1440, 1920, and 2560 px.

- **0–320–767px:** use the verified mobile layout (single column, text first, visual second) with fluid inline gutters (`clamp(16px, 5.13vw, 20px)` or fixed 20px where width permits), `padding-block: 28px 40px`, title fluid around 38–44px (no smaller than 36px unless needed to avoid overflow), visual aspect ratio `350 / 240` with width 100%, tag inside visual at inline-start 16px and block-end 11/10px, scaled down only if it would overflow very narrow content. Hide vertical text. Marquee uses the mobile 88px viewport/48px band, single-line no-wrap clipping, 22px words / 14px separators flowing at reduced font size as needed at 320.
- **768–1023px (tablet, derived):** stack in one column (same order Col→Visual) within a centered max-width around 720px; inline padding `40px`; block padding approximately `56px 56px`; title fluid `clamp(44px, 6.2vw, 56px)` (EN 92%, AR 125%); visual max-width `560px`, aspect ratio `35 / 24` or `14 / 11` with tag anchored logically and `overflow: visible`; keep tag inside the visual slot or preserve at most a small overhang if it does not collide with text. Marquee desktop band sizing can start at 768 with 34px words, or use fluid `clamp(24px, 3.2vw, 34px)`; keep band one line and clipped. Padding top/bottom between 36–48px.
- **1024–1199px (small laptop, derived):** switch to two columns with inline padding `clamp(40px, 5vw, 64px)`, row gap `clamp(32px, 4vw, 48px)`, Col/Visual fluid (Col `minmax(0, 1.15fr)`, Visual `minmax(0, 0.9fr)`), title `clamp(52px, 6vw, 72px)`, visual aspect ratio `14 / 11`; tag `scale`/offset may be reduced if needed so it stays inside the 56px gap without overlapping text; hide vertical text below 1240px to avoid collision at narrow widths.
- **1200–1439px:** fluid desktop interpolation: inline padding `clamp(56px, 5.55vw, 80px)`, gap `48–56px`, title `clamp(72px, 5.56vw, 80px)`, Visual width `minmax(440px, 560px)`; restore vertical text only when there is clear edge space (≥1240px recommended). Keep Hero/Marquee backgrounds continuous.
- **≥1440px:** center the 1440px max-width frame; section background bleeds full width; row max-width 1280 with 80px gutters; Hero and Marquee heights follow desktop specs. At ultrawide widths do not scale type proportionally beyond 80px/34px.
- **Overflow prevention:** no horizontal page scroll from tag overhang or Marquee track; use `min-width: 0` on text/visual columns, natural wrapping, `overflow-x: clip` only at an outer wrapper if needed (never clip the Desktop tag against its inside gap); verify long Arabic strings and tag contents at all widths.
- **Theme/locale independence:** test EN/AR × Dark/Light independently at all listed widths; theme toggle must not alter alignment and locale switch must not alter theme.

---

## 9. RTL requirements

- Document direction comes from `html[lang="ar"][dir="rtl"]` in the shared layout. Use logical properties (`padding-inline`, `margin-inline`, `inset-inline-start/end`, `text-align: start/end`) for both locales; the verified AR frame is not a simple mirrored EN copy.
- **Layout order:** Row DOM should be Col then Visual; under RTL flex the Col naturally occupies the inline-start/right side and Visual the inline-end/left side, matching the AR frame (Visual left, Col right). Align all AR text to the start/right. Avoid physical `left/right` except where reproducing an absolute Figma composition (e.g., rotated vertical text) with a documented logical equivalent.
- **Title/breadcrumb:** AR title lines are `من` outline and `نحن.` filled with 80px/44px Alexandria Black at 125% line-height, right-aligned. AR breadcrumb must be the verified order `من نحن / الرئيسية`, not a literal mirrored translation; current item `من نحن` is primary and first/right.
- **Tag:** Use same DOM `tile` then `text-stack` order with flex under `dir=rtl` so the text stack appears left of the tile on the right, matching AR frame. Keep `10+` isolated LTR; label is Readex Pro Medium, no tracking, right-aligned; tag anchor is inline-start `-36px` desktop / `16px` mobile (which resolves to the right side in RTL). At 390 px the AR tag width 162 fits within the 350px visual at x 172.
- **Vertical text:** AR text `تأسس 2026 · الرياض · عنان للاستدامة` at the inline-end/left edge (x 44), rotated `-90deg`, 203×20 intrinsic, Readex Pro Medium 12px/165%; isolate `2026` with bidi handling. Hide with mobile/tablet below the desktop threshold.
- **Marquee:** Reuse existing Marquee `locale="ar"` and `dir="rtl"`; preserve its approved reversal and cycle layout. The extended single-band variant must apply Arabic fonts (Alexandria Black words, Readex Pro SemiBold `✦`), copy, 110%/165% line-heights, and no tracking changes, while maintaining RTL drag/animation direction. Verify no Arabic glyph clipping at mobile band height 48px and line-height 110% with descenders; allow the CSS/line box to breathe only if Figma metrics stay matched.
- **Mixed content:** AR copy containing Latin/digits (`10+`, `2026`, future brand name if used in this section) needs isolation so bidi doesn't move plus signs or digits; do not break strings with incorrect Unicode characters. Keep exact verified Arabic copy including punctuation and letter forms.
- **Keyboard/focus:** No interactive controls are currently in Hero/Marquee; if breadcrumb links are approved, ensure logical Tab order and visible 2px lime focus ring in both themes. Marquee content is decorative (`aria-hidden` on bands); group has localized `aria-label`.
- **Motion in RTL:** Hero opacity/y/scale is direction-neutral; shared Marquee reversal must remain intact. Reduced-motion disables animations in both directions; verify AR scaling doesn't clip top/bottom glyphs.

---

## 10. Implementation notes

### 10.1 Suggested file/component shape

- Add the About Hero under a page-specific component folder following the existing Home convention, e.g. `src/components/about/hero.tsx` (server component), optional `hero-data.ts` for localized copy, and `hero.module.css` for layout, theme overrides, and CSS motion. No source changes are made in this research task; the exact file names can follow the Implementer's approved About-page structure.
- Keep the Hero server-rendered by default. The verified timelines are CSS-expressible (opacity/transform + keyframe delays); only add a `"use client"` island if the owner selects a scroll-triggered/one-time behavior that needs IntersectionObserver. Never add GSAP/Framer or other dependencies without owner approval (§7/§13 AGENTS).
- Reuse `next/image` with `/images/about/hero.webp`; apply the lime multiply overlay as a CSS pseudo-element or sibling overlay inside the rounded Visual container. Add `aria-hidden="true"` to the overlay, decorative tile/glyph, vertical text, and Marquee bands.
- Compose the shared `<Marquee locale={locale} … />` inside the Hero section; extend `src/components/design-system/marquee.tsx` and `.c1-marquee*` CSS for a single-band About presentation only if approved by D1, preserving existing Home behavior. The Marquee wrapper must be inside the Hero component/section, even though Figma names them as adjacent frames. Keep the section background continuous (`bg/base`).
- Do not add the shared shell (`Navbar`, `GlobalCTA`, `SiteFooter`) here; layout.tsx already mounts it once. Do not modify Home Hero or existing shared primitives unless explicitly scoped.
- Use semantic heading hierarchy: Hero `h1` contains the displayed title lines with accessible text (`ABOUT US.` / `من نحن.`), decorative outline/fill spans marked as appropriate; eyebrow is a non-heading label; breadcrumb sits in a labelled `nav`; Visual/photo has descriptive localized `alt` (not supplied in Figma; see §11 D4) or is marked decorative if owner decides. Ensure the photo and text are in reading order in DOM.
- **Theme CSS:** scope overrides using existing patterns (`:global(html[data-theme="light"])` / token variables). Prefer semantic variables from `globals.css`; local direct measurements include radius 20/18/10, stroke 1.5/1, specific tag shadow/stroke and 145/88 Marquee sizes. Do not add global tokens unless owner approves a reusable rule.

### 10.2 Preserved approved areas / boundaries

- Never re-render `Navbar`, `GlobalCTA`, or `SiteFooter` inside the About page; they are owned by `src/app/[locale]/layout.tsx`.
- Preserve Home sections, Home Hero, shared Button/Logo/NavigationItem/SocialButton/WhatsAppButton, existing Marquee defaults and `frame="A"|"B"` behavior, and `src/hooks/use-horizontal-drag.ts` (no horizontal drag in Hero).
- No new routes, demo/preview pages, external asset URLs, or Figma runtime URLs. No edits to `AGENTS.md`/`DESIGN_SYSTEM.md` in this research task.

### 10.3 Verification commands / checks after future implementation

- Run `npm run lint`, `npx tsc --noEmit`, `npm run build` (record exact results and any environment failures; never report a failed build as passing).
- Browser-inspect EN/AR × Dark/Light at 320, 360, 375, 390, 414, 430, 768, 820, 1024, 1280, 1366, 1440, 1920, 2560 widths for layout, text wrapping/clipping, tag overhang collision, Marquee single-band fit, overflow, title outline rendering, and correct EN/AR copy.
- Verify shared shell appears exactly once on the About page; verify the existing Marquee component is rendered inside Hero and only one Marquee instance exists; verify reduced-motion disables both Hero timelines and Marquee drift while content stays visible; verify animation cleanup/console errors.

---

## 11. Unresolved owner decisions

Each item separates verified facts from choices requiring approval. Provisional assumptions are reversible and must stay isolated in one component/config.

### D1 — Shared Marquee presentation for About (blocking for Hero/Marquee implementation)

**Verified facts:** Owner rule requires reusing `src/components/design-system/marquee.tsx` inside every Hero and forbids a new Marquee/fork. Current shared Marquee renders two rotated bands (royal blue + lime) at 150px desktop / 90px mobile with continuous drift; C1 About Figma Marquee is a single straight lime band at 145px desktop / 88px mobile with no blue band, same required word sequence. Hero's shared-component reuse is mandatory; no second Marquee may be created.

**Options:**
- **A (recommended):** Extend the existing shared component with an optional presentation prop (e.g., `variant="about"` / `singleBand`) that renders the existing lime sequence/copy in one straight band with About sizing, retaining existing default dual-band behavior, RTL handling, accessible group label, and reduced-motion CSS.
- **B:** Reuse the current dual-band Marquee unchanged, deviating from the About Figma layout by showing blue + lime bands.
- **C:** Build a separate About marquee (not allowed under the owner rule; listed only to show the rejected path).

**Recommendation:** A.
**Provisional assumption:** None in this research deliverable; for isolated implementation, add the optional single-band variant behind a prop and keep default `"default"` behavior unchanged.
**Impact of changing:** B changes visual design/height significantly (150px two-band vs 145px single-band) and fails Figma parity; C violates the permanent owner decision and risks duplicated motion/RTL logic.

### D2 — Production motion treatment for Hero/Marquee

**Verified facts:** Figma Prototype provides 2s looping Hero timelines on all eight Hero variants (opacity 0→1, y 24/28/48→0, Visual scale 1.06→1 on most non-dark-EN variants, looping `repeat: Infinity`) and one EN Desktop Dark Marquee band x transition (2s, repeat Infinity). Existing shared Marquee uses continuous 30/34s drift, not the Figma band entrance. The project rule says follow verified Figma motion where available and respect `prefers-reduced-motion`.

**Options:**
- **A (recommended per evidence rule):** Reproduce the verified 2s Hero timelines (with exact stagger/scale) and the verified Marquee entrance where applicable, with a complete reduced-motion static fallback.
- **B:** Use the verified Hero sequence once on mount/scroll entry, then a gentler continuous Marquee drift (avoid repeated full-section intro loops).
- **C:** Use a one-time entrance and no continuous Hero loop; Marquee uses existing shared continuous drift.

**Recommendation:** A if the Figma loop is intended as final production behavior; B if owner judges the 2s repeated loop distracting. Keep the timeline duration/easing values from Figma if A/B are chosen.
**Provisional assumption:** Implement CSS keyframes matching the verified 2s timings with `prefers-reduced-motion` disabling them; do not add JS animation dependencies. Keep motion isolated so switching A/B/C is a CSS/attribute-level change.
**Impact of changing:** Visual feel and brand energy differ; B/C are less literal to the Prototype; A is most faithful but needs careful reduced-motion and performance QA. Existing Marquee drift must remain unchanged for Home.

### D3 — Hero Float tag desktop overhang and tablet behavior

**Verified facts:** Desktop tag overhangs Visual by 36px on the inline-start side (EN x −36; AR x 434 in a 560px Visual; both sit within the 56px row gap at 1440). At 390 mobile it sits fully inside the photo (EN x 16; AR x 172, 162px wide). Figma supplies no tablet frame.

**Options:**
- **A (recommended):** Preserve the exact 36px overhang at desktop widths with `overflow: visible` on the Visual/Row; use logical anchor properties; at tablet widths clamp/scale the tag so it never overlaps text or causes page overflow.
- **B:** Clamp the tag fully inside the Visual at all desktop widths (safer containment, small visual deviation).
- **C:** Hide the tag below a tablet breakpoint (largest deviation; not recommended).

**Recommendation:** A, with clipping only on the photo/duotone layers.
**Provisional assumption:** Implement logical anchor `inset-inline-start: -36px` at ≥1200px and `16px` on mobile, with `min()`/clamp overrides for intermediate widths; verify at 768–1199px.
**Impact of changing:** B/C reduce visual brand detail and differ from Figma; A requires careful overflow testing in both RTL and LTR.

### D4 — Breadcrumb destinations, hero photo alt text, and page route

**Verified facts:** Hero/Breadcrumb have **0 interactions** in Figma. Figma supplies no alt text. No About route exists in the repo; prior shell research recommends `/[locale]/about` pending owner approval.

**Options:**
- **A (recommended):** Keep breadcrumb non-interactive spans until the About route is approved, mark current `About`/`من نحن` with `aria-current="page"`; after route approval, make only `Home`/`الرئيسية` a link to locale Home. Use a localized descriptive alt for the hero photo (or mark decorative if owner decides it conveys no unique information). Approve `/[locale]/about` as the route when the page task is scoped.
- **B:** Implement both breadcrumb items as links immediately using the proposed route; supply alt copy from owner/content team later.
- **C:** Render no breadcrumb navigation landmark (visual text only) and leave route unresolved.

**Recommendation:** A.
**Provisional assumption:** No links inside this section yet; breadcrumb uses a labelled semantic nav with span/list text and current state; hero photo alt is a concise localized description pending owner approval (do not invent business facts).
**Impact of changing:** Affects navigation routes/SEO/accessibility and screen-reader output; linking before routes exist would create dead links (forbidden by AGENTS).

---

## 12. Acceptance criteria

- [ ] C1 About Hero and adjacent Marquee are implemented using only the verified nodes/copy/assets above (EN/AR, Desktop 390/1440 references, Dark/Light).
- [ ] Shared shell (`Navbar`, `GlobalCTA`, `SiteFooter`) remains mounted once in `src/app/[locale]/layout.tsx`; no duplicate shell or page re-creation.
- [ ] Existing `src/components/design-system/marquee.tsx` is reused inside the Hero; only one Marquee exists; no forked marquee/animation logic; About single-band presentation (or approved D1 option) matches Figma height 145/88 and lime band; Home default behavior unchanged.
- [ ] EN/AR Hero geometry, typography, outline/fill title, eyebrow, breadcrumb order, float tag position/content, vertical text, hero photo, lime multiply duotone, and AR RTL alignment match §2–§4 at reference widths.
- [ ] Hero title outline stroke renders cleanly (1.5px desktop, 1px mobile) in both themes; Arabic title uses 125% line-height and does not clip; mixed numerals/`10+`/`2026` remain correctly ordered.
- [ ] Hero photo uses `next/image` + `/images/about/hero.webp`; `priority` appropriate; no runtime Figma URLs; verified asset path exists; alt/decorative decision applied.
- [ ] Marquee words/separators use verified EN/AR copy, fonts, sizes, line heights, spacing, and colors; no page horizontal overflow; top/bottom padding and band clipping match.
- [ ] Owner-approved motion is implemented with exact stagger/easing if following Figma; reduced-motion disables Hero and Marquee animation while keeping all content visible; no hidden-by-JS content, no hydration mismatch, no console errors; cleanup if any JS motion is used.
- [ ] Responsive verification passes across 320–2560px (Desktop/Mobile references plus tablet/intermediate/ultrawide) with EN/AR × Dark/Light; no overlap, clipped text, horizontal scroll, or tag collisions.
- [ ] Keyboard/accessibility: semantic heading hierarchy, labelled breadcrumb/group, localized aria labels where interactive, focus style preserved for any approved links, decorative graphics hidden from assistive tech, adequate contrast per C1 tokens.
- [ ] Verification commands pass or failures are reported honestly: `npm run lint`, `npx tsc --noEmit`, `npm run build`; browser verification records exact widths/locales/themes and remaining owner decisions.
