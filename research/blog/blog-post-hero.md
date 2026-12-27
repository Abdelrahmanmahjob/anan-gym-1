# C1 Blog Post — Hero (+ shared Marquee inside Hero) Research Handoff

**Status:** Research complete — ready for implementation pending owner decisions in §11
**Mode:** RESEARCH ONLY (no source, route, or Figma changes made)
**Target:** C1 Blog Post page — `01 Hero` section (individual article page, not the Blog listing page)
**Concept:** C1 only (C2/C3 never inspected, referenced, or used)

---

## 1. Scope and exact Figma node IDs

**Official Figma file:** `ey0NSc6JhioBxCabm4aXux` — *Anan Gym Landing Concepts — After changes*

**Pages:** C1 · Hi-Fi EN (`2:11`), C1 · Hi-Fi AR (`2:12`), and the duplicate `C1 · Prototype` page for verified reactions/motion.

### 1.1 In scope

- `01 Hero` section on the Blog Post / individual article page, in **EN + AR**, **Desktop 1440 + Mobile 390**, **Dark + Light**.
- The mandatory shared `Marquee` reuse **inside** the Hero section (owner rule, `AGENTS.md` §8). Note: the C1 Blog Post page stack contains **no Marquee frame**; this is an owner-rule addition and its presentation is an owner decision (D-BPH3).

### 1.2 Out of scope

- Blog Post `02 Article` section (Article + Sidebar) — covered separately in `research/blog/blog-post-article.md`.
- Blog **listing** page (`Inner · EN · Blog` `4303:54782` / AR equivalent) and existing `research/blog/blog-hero.md` / `blog-posts.md` — do not overwrite or mix with these handoffs.
- `00 Header` (Navbar), `09 Final CTA` (GlobalCTA), `10 Footer` (SiteFooter) — shared shell mounted once in `src/app/[locale]/layout.tsx`; never recreated here.
- Any route, slug, page implementation, or listing/post integration. No source changes are made by this research task.

### 1.3 Frame / Hero node table

| Locale / viewport / theme | Page frame | Page size | `01 Hero` node | Hero size |
| --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:55764` | 1440×3259 | `4303:55794` | 1440×584 |
| EN Desktop Light | `4303:55954` | 1440×3259 | `4303:55984` | 1440×584 |
| EN Mobile Dark | `4303:56144` | 390×3802.8 | `4303:56153` | 390×493 |
| EN Mobile Light | `4303:56313` | 390×3802.8 | `4303:56322` | 390×493 |
| AR Desktop Dark | `4303:73381` | 1440×3348 | `4303:73411` | 1440×584 |
| AR Desktop Light | `4303:73571` | 1440×3348 | `4303:73601` | 1440×584 |
| AR Mobile Dark | `4303:73761` | 390×3823 | `4303:73770` | 390×526 |
| AR Mobile Light | `4303:73930` | 390×3823 | `4303:73939` | 390×526 |

**Page-stack context (Dark page frames; Light mirrors):**

| Page | Stack (y ranges, px) |
| --- | --- |
| EN Desktop `4303:55764` | Header 0–99 · **Hero 99–683 (584)** · Article 683–2106 (1423) · CTA 2106–2693 (587) · Footer 2693–3259 (566) |
| EN Mobile `4303:56144` | Status 0–47 · Header 47–118 · **Hero 118–611 (493)** · Article 611–2429 (1818) · CTA 2429–2859 (430) · Footer 2859–3802.8 |
| AR Desktop `4303:73381` | Header 0–101 · **Hero 101–685 (584)** · Article 685–2131 (1446) · CTA 2131–2766 (635) · Footer 2766–3348 (582) |
| AR Mobile `4303:73761` | Status 0–47 · Header 47–118 · **Hero 118–644 (526)** · Article 644–2380 (1736) · CTA 2380–2821 (441) · Footer 2821–3823 |

No node named Marquee exists between Header, Hero, Article, CTA, or Footer in any Blog Post page frame.

**Prototype duplicates (whole Blog Post page duplicates on `C1 · Prototype`):**
- EN section root `4252:8983` — Desktop Dark `4252:8984`, Desktop Light `4252:9200`, Mobile Dark `4252:9396`, Mobile Light `4252:9592`.
- AR section root `4252:11718` — Desktop Dark `4252:11719`, Desktop Light `4252:11935`, Mobile Dark `4252:12131`, Mobile Light `4252:12339`.
- Prototype hero frames duplicate the Hi-Fi layouts and carry the same verified Hero motion; only breadcrumb links carry prototype reactions (§6.2).

### 1.4 Internal node structure (exact node IDs)

**EN Desktop Dark — Hero `4303:55794` (1440×584):**

- Row `4303:55795` — 1280×440 at (80, 64), HORIZONTAL, gap 56
  - Col `4303:55796` — 664×237 at y=101.5, VERTICAL, gap 24
    - Eyebrow `4303:55797` — `07 — BLOG`
    - Title `4303:55798` — 664×148
      - `DAILY` `4303:55799`
      - `EXERCISE.` `4303:55800`
    - Breadcrumb `4303:55801` — 278×21
      - `Home` `4303:55802` · `/` `4303:55803` · `Blog` `4303:55804` · `/` `4303:55805` · `Benefits of Daily Exercise` `4303:55806`
  - Visual `4303:55807` — 560×440 at x=720
    - Hero photo `4303:55808`; Lime duotone `4303:55809` (560×440)
    - Float tag `4303:55810` — 140×65 at (-36, 344)
      - Icon `4303:55811` — 32×32; bullet `4303:55812` (`•`)
      - Text group `4303:55813` — `1 min` `4303:55814`, `READ TIME` `4303:55815`
- Vertical text `4303:55816` — 331×18 at (1396, 420), `EST. 2026 · RIYADH · ANAN SUSTAINABILITY`

**EN Mobile Dark — Hero `4303:56153` (390×493):**

- Row `4303:56154` — 350×425 at (20, 28), VERTICAL (stacked), gap 28
  - Col `4303:56155` — 350×157, gap 18
    - Eyebrow `4303:56156`; Title `4303:56157` (`DAILY` `4303:56158`, `EXERCISE.` `4303:56159`); Breadcrumb `4303:56160` (`Home` `4303:56161`, `/` `4303:56162`, `Blog` `4303:56163`, `/` `4303:56164`, `Benefits of Daily Exercise` `4303:56165`)
  - Visual `4303:56166` — 350×240 at y=185
    - Hero photo `4303:56167`; Lime duotone `4303:56168`
    - Float tag `4303:56169` — 140×65 at (16, 164): Icon `4303:56170` (bullet `4303:56171`); text `4303:56172` (`1 min` `4303:56173`, `READ TIME` `4303:56174`)
- No vertical text on mobile.

**AR Desktop Dark — Hero `4303:73411` (1440×584):**

- Row `4303:73412` — 1280×440 at (80, 64), gap 56; visual result: **Visual on the left (x=0), Col on the right (x=616)** — see §9 for logical DOM order.
  - Visual `4303:73413` — 560×440 at x=0
    - Hero photo `4303:73414`; Lime duotone `4303:73415`
    - Float tag `4303:73416` — 143×66 at (453, 344): text group `4303:73417` (`دقيقة` `4303:73418`, `مدة القراءة` `4303:73419`); Icon `4303:73420` (bullet `4303:73421`)
  - Col `4303:73422` — 664×292 at (616, 74), gap 24
    - Eyebrow `4303:73423` — `07 — المدونة`
    - Title `4303:73424` — `التمرين` `4303:73425`, `اليومي.` `4303:73426`
    - Breadcrumb `4303:73427` — 282×23 at x=382 (right-aligned inside Col); children in visual left→right order: `فوائد التمرين اليومي` `4303:73428`, `/` `4303:73429`, `المدونة` `4303:73430`, `/` `4303:73431`, `الرئيسية` `4303:73432` (logical RTL reading order is الرئيسية → المدونة → فوائد التمرين اليومي)
- Vertical text `4303:73433` — 203×20 at (44, 420), `تأسس 2026 · الرياض · عنان للاستدامة`

**AR Mobile Dark — Hero `4303:73770` (390×526):**

- Row `4303:73771` — 350×458 at (20, 28), VERTICAL, gap 28
  - Col `4303:73772` — 350×190, gap 18: Eyebrow `4303:73773`; Title `4303:73774` (`التمرين` `4303:73775`, `اليومي.` `4303:73776`); Breadcrumb `4303:73777` (`فوائد التمرين اليومي` `4303:73778`, `/` `4303:73779`, `المدونة` `4303:73780`, `/` `4303:73781`, `الرئيسية` `4303:73782`)
  - Visual `4303:73783` — 350×240 at y=218: Hero photo `4303:73784`; Lime duotone `4303:73785`; Float tag `4303:73786` — 143×66 at (191, 164): text `4303:73787` (`دقيقة` `4303:73788`, `مدة القراءة` `4303:73789`); Icon `4303:73790` (bullet `4303:73791`)
- No vertical text on mobile.

Light variants (`4303:55984`, `4303:56322`, `4303:73601`, `4303:73939`) mirror the structure, geometry, copy, and node order above with Light-frame child IDs; all theme differences are recorded in §4.

**Evidence method:** read-only Figma plugin API queries against the official file, `get_motion_context` exports, prototype reaction inspection, verification of local asset bytes via dimensions/SHA-256. `download_assets` / `get_screenshot` were rejected (file is view-only for this account: "Looks like you don't have edit access to this file"); no Figma mutation occurred. The verified Hero photo was already available locally from prior approved research and was byte-copied (see §7).

---

## 2. Desktop and Mobile specifications

### 2.1 Desktop (1440px, EN and AR)

| Property | EN Desktop | AR Desktop |
| --- | --- | --- |
| Hero frame | 1440×584 | 1440×584 |
| Section padding | 64 top / 80 inline / 80 bottom | 64 top / 80 inline / 80 bottom |
| Row | 1280×440, HORIZONTAL, gap 56 | 1280×440, gap 56; **Col on right, Visual on left** (mirrored from EN) |
| Col | 664×237 at y=101.5, gap 24, left-aligned / text-start | 664×292 at x=616, y=74, gap 24, right-aligned / text-start |
| Visual | 560×440 at x=720 | 560×440 at x=0 |
| Hero photo | 560×440, radius 28, cover, fixed photo + lime multiply duotone | 560×440, radius 28, cover, fixed photo + lime multiply duotone |
| Eyebrow | `07 — BLOG` — Space Grotesk Medium 13px / 150% / tracking +16%; `#d3fe31` Dark, `#0052cc` Light | `07 — المدونة` — Readex Pro Medium 13px / 165% / tracking 0; same accent mapping |
| Title line 1 | `DAILY` — Archivo Black Italic 80px / 92%, transparent fill, 1.5px OUTSIDE outline | `التمرين` — Alexandria Black 80px / 125%, transparent fill, 1.5px OUTSIDE outline |
| Title line 2 | `EXERCISE.` — Archivo Black Italic 80px / 92%, accent text fill | `اليومي.` — Alexandria Black 80px / 125%, accent text fill |
| Breadcrumb | `Home / Blog / Benefits of Daily Exercise` — Roboto Medium 14px / 150%, gap 10 | `الرئيسية / المدونة / فوائد التمرين اليومي` (logical RTL order) — Readex Pro Medium 14px / 165%, gap 10 |
| Vertical text | `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` — Space Grotesk Medium 12px / 150% / tracking +20%, rotated -90 at (1396, 420) | `تأسس 2026 · الرياض · عنان للاستدامة` — Readex Pro Medium 12px / 165% / tracking 0, rotated -90 at (44, 420) |
| Float tag | 140×65 at x=-36, y=344 (protrudes 36px left of Visual); radius 18, border 1; icon left, text right | 143×66 at x=453, y=344 (protrudes 36px right of Visual); radius 18, border 1; text left, icon right |
| Float tag content | `1 min` / `READ TIME`; icon square 32×32 lime, radius 10, `•` glyph; number 20px Archivo Black Italic / 110% primary; label 11px Space Grotesk Medium / 150% / tracking +10% muted | `دقيقة` / `مدة القراءة`; icon square 32×32 lime, radius 10, `•` glyph; number 20px Alexandria Black / 110% primary; label 11px Readex Pro Medium / 165% / tracking 0 muted |

### 2.2 Mobile (390px, EN and AR)

| Property | EN Mobile | AR Mobile |
| --- | --- | --- |
| Hero frame | 390×493 | 390×526 |
| Section padding | 28 top / 20 inline / 40 bottom | 28 top / 20 inline / 40 bottom |
| Row | 350×425 at (20, 28), VERTICAL stack, gap 28 | 350×458 at (20, 28), VERTICAL stack, gap 28 |
| Col (first) | 350×157, gap 18, text-start (left) | 350×190, gap 18, text-start (right) |
| Visual (second) | 350×240, radius 20 | 350×240, radius 20 |
| Eyebrow | 13px Space Grotesk Medium / 150% / +16% | 13px Readex Pro Medium / 165% / 0 |
| Title line 1 / 2 | `DAILY` / `EXERCISE.` 44px Archivo Black Italic / 92%, outline 1px | `التمرين` / `اليومي.` 44px Alexandria Black / 125%, outline 1px |
| Breadcrumb | `Home / Blog / Benefits of Daily Exercise` 14px Roboto Medium / 150%, gap 10; width 278 | `الرئيسية / المدونة / فوائد التمرين اليومي` 14px Readex Pro Medium / 165%, gap 10; width 282, right-aligned at x=68 inside Col |
| Vertical text | None | None |
| Float tag | 140×65 at (16, 164) inside Visual — 16px from inline-start (left), bottom 11px | 143×66 at (191, 164) inside Visual — 16px from inline-start (right), bottom 10px |
| Float tag type/icon | Same 20px/11px type and 32×32 lime icon; icon left, text right | Same 20px/11px type and 32×32 lime icon; text left, icon right |

### 2.3 Verified geometry details

- **Column rhythm:** desktop Col children: Eyebrow 20px (AR 21px) + gap 24 + Title 148px (AR 200px) + gap 24 + Breadcrumb 21px (AR 23px) = 237px EN / 292px AR. Mobile: Eyebrow 20/21 + gap 18 + Title 80/110 + gap 18 + Breadcrumb 21/23 = 157px EN / 190px AR. Do not force fixed pixel heights; these are measured content results.
- **Title lines:** each title line is its own block; EN line box 74px desktop (80×0.92) and 40px mobile (44×0.92); AR line box 100px desktop and 55px mobile (80/44×1.25). Period is part of `EXERCISE.` / `اليومي.`.
- **Meta/breadcrumb colors:** inactive items (Home, Blog in EN; الرئيسية, المدونة in AR) use `text/muted`; current page item (article title) uses `text/primary`. Separators `/` are muted.
- **Float tag internal geometry:** tag radius 18, border 1px; horizontal padding ~17px, vertical centered; icon 32×32 radius 10; gap between icon and text 10px; EN icon at x=17, text group x=59; AR text at x=17, icon at x=94. Text group is two lines, centered vertically.
- **Duotone:** lime `#d3fe31` rectangle over photo clipped to photo radius; rendered with `mix-blend-mode: multiply` (fixed in both themes). Photo/treatment is fixed across Dark/Light; only tag/breadcrumb/text/tokens re-theme.

---

## 3. EN and AR differences (exact copy)

### 3.1 Exact copy (authored independently per C1 locale, not mirrored/translated)

| Element | EN | AR |
| --- | --- | --- |
| Eyebrow | `07 — BLOG` | `07 — المدونة` |
| Title line 1 | `DAILY` | `التمرين` |
| Title line 2 | `EXERCISE.` | `اليومي.` |
| Breadcrumb (logical order) | `Home` / `Blog` / `Benefits of Daily Exercise` | `الرئيسية` / `المدونة` / `فوائد التمرين اليومي` |
| Vertical text | `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` | `تأسس 2026 · الرياض · عنان للاستدامة` |
| Float tag number | `1 min` | `دقيقة` |
| Float tag label | `READ TIME` | `مدة القراءة` |
| Float tag bullet glyph | `•` (Roboto Bold 13.44px / 100%, `#0c0c0c`) | `•` (Readex Pro SemiBold 13.44px / 100%, `#0c0c0c`) |

Copy note: Hero breadcrumb ends with the shortened article label `Benefits of Daily Exercise` / `فوائد التمرين اليومي`, while the Article section title is `Benefits of Daily Exercise for Mental Health` / `فوائد التمرين اليومي للصحة النفسية`. Keep each exactly as authored; do not "correct" the breadcrumb from the article title.

### 3.2 Typography and layout differences

| Area | EN | AR |
| --- | --- | --- |
| Display font/style | Archivo Black Italic (italic, uppercase) | Alexandria Black (normal, no italic, no forced uppercase) |
| Display line height | 92% (0.92) | 125% (1.25) |
| Display tracking | No extra tracking specified; italic display as drawn | 0; no negative tracking |
| Eyebrow | Space Grotesk Medium 13px / 150% / +16% | Readex Pro Medium 13px / 165% / 0 |
| Breadcrumb type | Roboto Medium 14px / 150% | Readex Pro Medium 14px / 165% |
| Vertical text type | Space Grotesk Medium 12px / 150% / +20% | Readex Pro Medium 12px / 165% / 0 |
| Tag number / label | Archivo Black Italic 20px / 110%; Space Grotesk Medium 11px / 150% / +10% | Alexandria Black 20px / 110%; Readex Pro Medium 11px / 165% / 0 |
| Col height (content result) | 237px desktop / 157px mobile | 292px desktop (+55) / 190px mobile (+33) |
| Desktop row | Col left / Visual right | Visual left / Col right; tag overhang goes right toward Col |
| Mobile stack | Col then Visual | Col then Visual (content first in both) |
| Breadcrumb visual order | left→right: muted Home, `/`, muted Blog, `/`, primary current | left→right: primary current, `/`, muted المدونة, `/`, muted الرئيسية (RTL reading starts on the right) |
| Tag order | icon left / text right | text left / icon right |

---

## 4. Dark and Light differences

Colors consume the semantic tokens defined in `src/app/globals.css`; the Light palette is verified from the C1 Light frames, not inferred from Dark. Hero photo, duotone, and icon square remain fixed.

| Element | Dark (verified) | Light (verified) | Token / handling |
| --- | --- | --- | --- |
| Section background | `#0c0c0c` | `#f4f4f1` | `--bg-base` |
| Eyebrow | `#d3fe31` | `#0052cc` | `--accent-text` |
| Title line 1 outline (`DAILY` / `التمرين`) | `#fcfcfc` stroke, transparent fill | `#0c0c0c` stroke, transparent fill | `--text-primary` |
| Title line 2 fill (`EXERCISE.` / `اليومي.`) | `#d3fe31` | `#0052cc` | `--accent-text` |
| Breadcrumb inactive (Home/Blog; الرئيسية/المدونة) | `#8a8a8a` | `#6b6b6b` | `--text-muted` |
| Breadcrumb current (article label) | `#fcfcfc` | `#0c0c0c` | `--text-primary` |
| Breadcrumb separators `/` | `#8a8a8a` | `#6b6b6b` | `--text-muted` (decorative) |
| Vertical text | `#8a8a8a` | `#6b6b6b` | `--text-muted` |
| Float tag background | `#161616` | `#ffffff` | `--bg-surface` |
| Float tag border 1px | `#3d3d3d` | `#c9c9c2` | `--border-strong` |
| Tag number (`1 min` / `دقيقة`) | `#fcfcfc` | `#0c0c0c` | `--text-primary` |
| Tag label (`READ TIME` / `مدة القراءة`) | `#8a8a8a` | `#6b6b6b` | `--text-muted` |
| Tag icon square | `#d3fe31` | `#d3fe31` | Fixed `--accent-lime`; do not switch to accent-text |
| Tag bullet glyph | `#0c0c0c` | `#0c0c0c` | Fixed `--accent-on-lime` |
| Photo lime duotone | `#d3fe31` | `#d3fe31` | Fixed lime multiply overlay |
| Hero photo | Same file both themes | Same file both themes | Fixed image + duotone |

Theme note: Light changes accent text from lime to blue `#0052cc`, including the icon square? No — the icon square and duotone stay `#d3fe31` in both themes. Only eyebrow and filled second title line switch from `#d3fe31` to `#0052cc`. Scope any explicit theme override in the module with `:global(html[data-theme="light"])`; semantic tokens should cover nearly all values.

---

## 5. Layout and typography

### 5.1 Token vs direct measurement

| Category | Values |
| --- | --- |
| Semantic tokens (`globals.css`) | `--bg-base`, `--bg-surface`, `--text-primary`, `--text-secondary`, `--text-muted`, `--accent-lime`, `--accent-text`, `--accent-on-lime`, `--border-strong`; existing font variables for Space Grotesk, Archivo Black Italic, Roboto, Readex Pro, Alexandria |
| Direct Figma measurements (scoped in CSS module; not new global tokens) | Desktop padding 64 / 80 / 80; Row 1280, gap 56; Col 664, gap 24; Visual 560×440, radius 28; title 80px, outline 1.5px; mobile padding 28 / 20 / 40; Row width 350, gap 28; Col gap 18; Visual 350×240, radius 20; title 44px, outline 1px; breadcrumb gap 10; float tag dimensions 140×65 EN / 143×66 AR, radius 18, border 1, icon 32×32 radius 10, tag offsets/overhang 36 desktop, inset 16 mobile; vertical text 12px tracked rotated -90, desktop-only |
| Verified Figma variables | Color modes and typography roles listed in `DESIGN_SYSTEM.md`; C1 component set does not contain a Hero/Navbar-specific component for this section |

### 5.2 Layout and typography behavior

- Hero fills width with inner wrapper capped at 1440px and centered on wider viewports; desktop row uses two columns 664fr / 560fr with 56px gap and vertical centering (`align-items: center`), producing the EN Col y=101.5 vs AR Col y=74 offsets from taller Arabic content.
- **Logical column order:** DOM order [Col, Visual] in both locales. Under LTR this puts Col left/Visual right; under RTL it puts Col right/Visual left — matching both verified desktop frames and the mobile stack order (Col first, Visual second). Do not use physical `order` swaps or RTL-specific DOM reordering.
- Title lines are block-level spans and must not be constrained by fixed heights; `white-space` normally wraps only if needed at narrow widths. Preserve outline glyphs without clipping by leaving enough inline/block space (avoid `overflow: hidden` on title/Col).
- Breadcrumb is a single row at reference widths with `gap: 10px`; allow wrapping below 360px or with larger localized glyphs instead of clipping.
- Float tag is absolutely positioned within the Visual; desktop overhang is 36px past Visual's inline-start edge (toward the Col) using `inset-inline-start: -36px`, and the row/page must not show a horizontal scrollbar because the overhang sits in the 56px gap/gutter. On mobile it sits inside the Visual at `inset-inline-start: 16px`.
- Vertical text is absolute on desktop only, anchored to the outer frame's inline-end side: EN at x≈1396 (right), AR at x≈44 (left), rotated -90°. It must be hidden or repositioned if it collides at intermediate widths (provisional: hide below 1100px).
- Font loading uses existing `next/font/google` variables in `layout.tsx`; do not add raw `@font-face`, CDN fonts, or duplicate loaders.

---

## 6. Components and interactions

### 6.1 Reusable components, global shell, and mandatory Marquee

- **Global shared shell (owner rule):** `Navbar`, `GlobalCTA`, and `SiteFooter` are mounted once in `src/app/[locale]/layout.tsx` (`Navbar > children > GlobalCTA > SiteFooter`). Never recreate, import, or duplicate them inside the Hero or Blog Post page.
- **Shared Marquee inside Hero (mandatory owner rule, `AGENTS.md` §8):**
  - Reuse `src/components/design-system/marquee.tsx` **inside** the Hero section. Do not create another Marquee component or duplicate its animation logic.
  - Existing signature: `Marquee({ locale, frame = "A", className, variant = "default" })`. For this Hero, provisional config is `<Marquee locale={locale} variant="about" />` rendered inside the Hero `<section>` directly after the Hero Row, matching the approved inner-page Hero pattern already used by About, Classes, Timetable, and the Blog listing Hero (`variant="about"` renders the single lime band, 145px desktop / 88px mobile, with EN `MOVE / LIFT / SWEAT / BREATHE / REPEAT` and the existing Arabic copy, `role="group"`, localized `aria-label`, `dir` per locale, and reduced-motion handling).
  - **Important evidence distinction:** C1 Blog Post pages contain **no Marquee node** in the page stack (Header → Hero → Article → CTA → Footer). The Marquee placement/variant is therefore not Figma-specified; it is mandated by owner rule and recorded as D-BPH3. Do not claim a Figma Marquee frame for this page, and do not add a second page-level Marquee sibling.
  - Preserve existing shared Marquee CSS/behavior; do not fork or alter default Home two-band variant. If a new shared capability is truly required, extend the shared component in a separate approved scope.
- **Breadcrumb:** use `Link` from `@/i18n/navigation` for Home and Blog items with localized labels and locale preservation; current article label is a plain span with `aria-current="page"`. Slashes are decorative (`aria-hidden="true"`). Keep logical DOM order Home → `/` → Blog → `/` → current in both locales; `dir="rtl"` renders Arabic right-to-left matching Figma. Home/Blog use existing approved routes (`/` and the Blog listing `/blog`); do not invent a Blog Post route or slug here. Current item is not linked.
- **Hero photo:** `next/image` with local verified file `/images/blog/blog-post/hero.webp`; `fill` + `priority` (above-the-fold), container-appropriate `sizes`, `alt` per D-BPH2, CSS `object-fit: cover; object-position: center top` consistent with the approved project image rule (Figma image fill defaults to center; confirm visual crop against Figma during browser QA). Rounded via wrapper `overflow: hidden` + radius; lime multiply overlay as absolutely positioned pseudo-element/rectangle clipped to the same radius, decorative `aria-hidden="true"`.
- **Float tag:** static metadata, not a button. Compose `<span>`/`div` with decorative icon square (`•` glyph or text bullet; `aria-hidden="true"` on the glyph), number, and label; provide a readable accessible name via normal text order (`1 min READ TIME` / `دقيقة مدة القراءة` or localized label). The tag is not focusable.
- **Vertical text:** decorative brand flourish; render as text with `aria-hidden="true"` (recommended to avoid duplicated ambient reading) or leave readable if owner prefers; visually desktop-only.
- **Icons/arrows:** float-tag bullet is a text glyph, not an SVG asset. Breadcrumb slashes are text. No supplied SVGs required for this Hero.
- **Typography:** title outline via transparent fill + `-webkit-text-stroke` (`1.5px` desktop / `1px` mobile; Figma OUTSIDE stroke approximated). Arabic title must use Alexandria Black normal (not italic), line-height 125%, no letter-spacing/uppercase. Verify descenders/dots are not clipped at all widths.

### 6.2 Prototype interactions (verified)

- All Hi-Fi Hero frames contain **zero reactions**.
- On `C1 · Prototype` duplicates, only the **Home** and **Blog** breadcrumb items have `ON_CLICK → NODE` navigation with `DISSOLVE` 0.35s transition:

| Locale / viewport / theme | Home item → destination | Blog item → destination |
| --- | --- | --- |
| EN Desktop Dark | `4252:9032` → `56:2916` (`Desktop · EN · Dark` flow root) | `4252:9034` → `4252:8088` (`Desktop · EN · Dark · Blog` listing frame) |
| EN Desktop Light | `4252:9238` → `56:3428` | `4252:9240` → `4252:8332` |
| EN Mobile Dark | `4252:9423` → `61:6259` | `4252:9425` → `4252:8556` |
| EN Mobile Light | `4252:9609` → `61:6479` | `4252:9611` → `4252:8780` |
| AR Desktop Dark | `الرئيسية` `4252:11767` → `56:3940` | `المدونة` `4252:11769` → `4252:10811` (`Desktop · AR · Dark · Blog`) |
| AR Desktop Light | `الرئيسية` `4252:11986` → `56:4452` | `المدونة` `4252:11984` → `4252:11055` |
| AR Mobile Dark | `الرئيسية` `4252:12158` → `61:6699` | `المدونة` `4252:12160` → `4252:11279` |
| AR Mobile Light | `الرئيسية` `4252:12360` → `61:6919` | `المدونة` `4252:12358` → `4252:11515` |

- No prototype reaction exists for the current breadcrumb item (`Benefits of Daily Exercise` / `فوائد التمرين اليومي`), nor on the eyebrow, title, float tag, photo/duotone, vertical text, or a Marquee (none exists on the page). No hover, pressed, active, loading, or focus states are specified for these elements; preserve the global `:focus-visible` style (2px lime outline, 4px offset) and accessible focus on links. Do not expose the current item as an interactive link. Do not create dead links or fake routes.

### 6.3 Verified Hero motion (Figma `get_motion_context`)

All 8 Hero variants (and prototype duplicates) carry a **2000ms looping timeline cohort** (`durationMs: 2000`, `loopMode: "loop"`, infinite repeat). Elements begin hidden (`opacity: 0`), text/breadcrumb translate vertically 24px → 0, Visual starts `opacity: 0` and `scale: 1.06` → 1, vertical text fades opacity only. Easing is linear → ease-out → linear; keyframe times are normalized to the 2s timeline.

**Base timing pattern (EN Desktop/Mobile):**

| Element | Opacity keyframes (time fractions) | Transform keyframes (time fractions) | Visible start (approx.) |
| --- | --- | --- | --- |
| Eyebrow | `[0, 0.075, 0.375, 1]` → `[0, 0, 1, 1]` | translateY 24→0: `[0, 0.075, 0.425, 1]` | ~0.15s |
| Title line 1 (`DAILY`) | `[0, 0.115, 0.415, 1]` | translateY 24→0: `[0, 0.115, 0.465, 1]` | ~0.23s |
| Title line 2 (`EXERCISE.`) | `[0, 0.155, 0.455, 1]` | translateY 24→0: `[0, 0.155, 0.505, 1]` | ~0.31s |
| Breadcrumb | `[0, 0.195, 0.495, 1]` | translateY 24→0: `[0, 0.195, 0.545, 1]` | ~0.39s |
| Visual | `[0, 0.235, 0.535, 1]` | scale 1.06→1: `[0, 0.235, 0.685, 1]` | ~0.47s |
| Vertical text (desktop only) | `[0, 0.275, 0.575, 1]` | none | ~0.55s |

**Order differences verified per variant:**

- **EN Desktop Dark** members: Eyebrow `4303:55797`, `DAILY` `4303:55799`, `EXERCISE.` `4303:55800`, Breadcrumb `4303:55801`, Visual `4303:55807`, Vertical text `4303:55816` — order: Eyebrow → title 1 → title 2 → Breadcrumb → Visual → Vertical text.
- **EN Mobile Dark**: Eyebrow `4303:56156`, `DAILY` `4303:56158`, `EXERCISE.` `4303:56159`, Breadcrumb `4303:56160`, Visual `4303:56166` — same order without Vertical text (5 members).
- **AR Desktop Dark**: Visual `4303:73413` first (opacity `[0, 0.075, 0.375, 1]`, scale `[0, 0.075, 0.525, 1]`), then Eyebrow `4303:73423` (0.115), `التمرين` `4303:73425` (0.155), `اليومي.` `4303:73426` (0.195), Breadcrumb `4303:73427` (0.235), Vertical text `4303:73433` (0.275). Order: **Visual → Eyebrow → title 1 → title 2 → Breadcrumb → Vertical text**.
- **AR Mobile Dark**: Eyebrow `4303:73773` (0.075), `التمرين` `4303:73775` (0.115), `اليومي.` `4303:73776` (0.155), Breadcrumb `4303:73777` (0.195), Visual `4303:73783` (0.235) — **EN-like text-first order**, 5 members, no Vertical text.

**Light variant member IDs (same structure/order):**

| Variant | Members in timeline order |
| --- | --- |
| EN Desktop Light | `4303:55987`, `4303:55989`, `4303:55990`, `4303:55991`, `4303:55997`, `4303:56006` (Eyebrow → title1 → title2 → Breadcrumb → Visual → Vertical) |
| EN Mobile Light | `4303:56325`, `4303:56327`, `4303:56328`, `4303:56329`, `4303:56335` |
| AR Desktop Light | `4303:73603` (Visual), `4303:73613`, `4303:73615`, `4303:73616`, `4303:73617`, `4303:73623` (Vertical) |
| AR Mobile Light | `4303:73942`, `4303:73944`, `4303:73945`, `4303:73946`, `4303:73952` |

**Prototype duplicates** also carry 2000ms loop timelines; representative members: EN Desktop Dark `4252:9027/9029/9030/9031/9037/9046`; AR Desktop Dark `4252:11772/11762/11764/11765/11766/11781`; EN Mobile Dark `4252:9418/9420/9421/9422/9428`.

**Marquee motion:** no Figma motion node is associated with a Blog Post Marquee (there is no Marquee frame). The shared `marquee.tsx` owns its approved continuous CSS track animation and reduced-motion behavior; do not describe it as Figma-specified for this page.

### 6.4 Motion implementation direction (Implementer-owned execution of verified motion)

- **Reproduce the verified entrance:** stagger order/delays, opacity, translateY 24px, and Visual scale 1.06→1 with the ~2s timeline, including the **AR Desktop Visual-first order** versus **AR Mobile / EN text-first order**. CSS keyframes/transforms/opacity only; no new animation dependency.
- **Loop vs one-shot:** the exported timeline loops every 2s, which would repeatedly hide and re-reveal Hero content. Owner decision D-BPH1; provisional implementation is **play once on initial load**, holding the final visible state, isolated so it can switch to literal looping if the owner chooses.
- **Visibility safety:** content must be visible and usable if animation is unsupported/disabled or JS fails; use CSS animations with final-visible fallback and `@media (prefers-reduced-motion: reduce)` to render every Hero element at final state (opacity 1, no translate/scale); shared Marquee becomes static via its existing reduced-motion rule. Do not gate visibility on JavaScript. Avoid layout shifts (transform/opacity only; reserve image aspect space). Clean up any JS listeners/observers if an alternative animation is introduced; CSS-only needs no cleanup.
- **RTL:** verified entrance uses vertical translate/fade/scale, which is direction-neutral; preserve AR desktop stagger order. No horizontal translation that could read backwards in RTL; verify no clipped Arabic glyphs during animated scale/opacity.

---

## 7. Asset inventory with verified local paths

All required content images now exist locally and were verified by WebP header/dimensions, byte size, and SHA-256; no Hero asset is missing. Figma `download_assets`/`get_screenshot` were unavailable due view-only access; verified existing project conversions with identical official C1 image hashes were byte-copied to blog-specific paths.

| Asset | Purpose / Figma slot | Local path | Verified facts |
| --- | --- | --- | --- |
| Blog Post Hero photo | Hero `Hero photo` `4303:55808` (all EN/AR Desktop/Mobile, Dark/Light); also same image hash in Article main image | `public/images/blog/blog-post/hero.webp` | WebP, **1536×1024**, **187,554 bytes**, no alpha; SHA-256 `2231d32713ea3d4e9127018718851fbc9c761ed0cc9c44b3e8e6ca8226061e57`; official C1 imageHash `04061e2a26e4f6030924f9b84d2547c6a03c2682`. Byte-identical copy of the verified local `public/images/timetable/hero.webp` / `public/images/service-details/more-services/flexibility.webp` conversions. |

**Asset notes:**

- The Hero photo is fixed for both themes and both locales; lime multiply overlay (`#d3fe31`) creates the duotone. Display slot is 560×440 desktop (radius 28) and 350×240 mobile (radius 20), so `object-fit: cover` crops the 1536×1024 source. Source 1536px width is ~1.82× the 844px desktop Article display (slightly under 2×), but is the verified existing conversion; do not upscale, substitute, or fetch another copy.
- Intentionally stored under `public/images/blog/blog-post/` to avoid colliding with the Blog listing handoff's expected `public/images/blog/hero.webp` and `public/images/blog/posts/` assets. Do not move the listing assets or overwrite those existing handoffs.
- No additional image, SVG, font, or video asset is required for Hero. The float-tag bullet (`•`), breadcrumb slashes (`/`), dashes (`—`), middle dot (`·`), and arrows are text glyphs, not supplied SVGs. The mandatory Marquee uses existing shared component assets/copy; no new asset.
- Never use temporary Figma URLs or runtime remote assets in code.

---

## 8. Responsive behavior

Figma supplies only 1440px Desktop and 390px Mobile references. Intermediate widths below are **derived implementation decisions (non-token)** following project conventions (`AGENTS.md` §11) and existing inner-page Hero patterns; keep exact reference match at 1440 and 390 and verify all widths in §12.

| Range | Layout | Typography / tag / vertical text | Marquee |
| --- | --- | --- | --- |
| ≥1440 (wrapper max 1440 centered) | Exact desktop: padding 64/80/80; Row 1280 = Col 664 + gap 56 + Visual 560×440; EN Col left/Visual right; AR Col right/Visual left; `align-items: center` | Exact §2.1: title 80px, stroke 1.5px; tag EN 140×65 / AR 143×66 overhanging 36px; vertical text desktop visible | Shared `variant="about"` single lime band (145px desktop) per D-BPH3; centered/full-width band as shared component allows |
| 1100–1439 (fluid desktop) | Inline padding `clamp(40px, 5.55vw, 80px)`; block padding 64 top / 80 bottom; Row columns `minmax(0, 664fr) minmax(0, 560fr)`, gap `clamp(32px, 3.9vw, 56px)`; Visual keeps aspect ratio ~560/440 (or height clamped proportionally); tag overhang stays within gutter without page scroll | Title `clamp(56px, 5.56vw, 80px)` (or equivalent safe fluid value); stroke 1.5px; eyebrow/tag desktop sizes; hide vertical text below 1100px (provisional prevention of collision; see derived note) or keep only where measured clear | Shared 145px |
| 768–1099 (tablet derived) | Keep two columns as long as copy fits (match existing inner-page pattern): padding `56px clamp(32px, 4.5vw, 40px) 64px`; Row columns ~`minmax(0, 1fr) minmax(0, 0.85fr)`, gap `clamp(24px, 3.2vw, 32px)`; Visual aspect ratio 560/440, radius 28; EN Col left/AR Col right | Title `clamp(44px, 6.5vw, 64px)` (verify `EXERCISE.` and `التمرين` fit without overflow; stack earlier if a width cannot fit); stroke clamp 1–1.5px; Col gap 20–24; tag desktop overhang 36 only if inside row/gutter; prefer inset-inline-start 0–16 on tablet if overhang risks clipping; horizontal/vertical text hidden | Shared 145px |
| ≤767 (mobile reference 390) | Exact mobile: padding 28 top / 20 inline / 40 bottom; Row width 100%, VERTICAL stack, gap 28; Col full width gap 18; Visual full width aspect 350/240, radius 20; Col first in both locales; no vertical text | Exact §2.2: title 44px, outline 1px; EN 0.92 / AR 1.25; tag EN 140×65 at inset-inline-start 16 / AR 143×66 at inset-inline-start 16, bottom ~10–11px; breadcrumb wraps safely if needed | Shared 88px mobile band |
| ≤360 / 320 narrow guard | Same mobile stack with 20px inline padding (inner 280 at 320); Visual aspect 350/240 scales to ~192px high; tag fits at inset 16 (EN 16+140 < 280; AR 16+143 < 280); breadcrumb allowed to wrap to two lines; no page horizontal scroll | Title `clamp(34px, 11.28vw, 44px)` (or equivalent that keeps `EXERCISE.`/`التمرين` unclipped at 320); preserve AR line-height 1.25 even if wrapping; tag stays on one line; breadcrumb font may reduce slightly or wrap with row-gap | Shared 88px |

- Do not hard-code fixed Hero/Col heights; Section height should emerge from padding + content (584 desktop; 493 EN mobile / 526 AR mobile at references). Extra text growth/wrapping must expand naturally.
- **Derived decisions (non-token, not Figma-specified):** fluid type clamps, hiding vertical text at ≤1099 or when collision occurs, tablet tag overhang adjustment, and narrow-screen breadcrumb wrapping. Record/verify in implementation report; these are not C1 token changes.
- **Overflow prevention:** test at 320, 360, 375, 390, 414, 430, 768, 820, 1024, 1280, 1366, 1440, 1920, 2560; no horizontal scroll, no clipped outline/Arabic descenders, no hidden controls. Remember the desktop tag overhang must stay within section/gutter or be clipped by section `overflow: clip` without creating a scroll container (verify it doesn't clip the tag itself; if needed keep section overflow-x clip and ensure row has enough gutter).
- Shared Marquee remains full-width via existing component; verify its responsive breakpoints at all widths.

---

## 9. RTL requirements

- **Direction source:** `<html lang="ar" dir="rtl">`; Hero section may receive `dir={locale === "ar" ? "rtl" : "ltr"}` consistent with existing pattern. Use logical CSS (`margin-inline`, `padding-inline`, `inset-inline-*`, `text-align: start`, `border-inline`) rather than physical left/right, except where a verified rotation coordinate or overhang requires documented physical positioning (vertical text rotation/edge).
- **DOM and column flow:** keep DOM order `[Col, Visual]` in both locales. In LTR, Col is left and Visual right; in RTL, Col is right (inline-start) and Visual left (inline-end), matching AR Desktop frame (Col x=616..1280, Visual x=0..560) and mobile stack Col above Visual. Do not set physical `order` or duplicate markup per locale.
- **Text alignment:** EN text-start = left; AR text-start = right for eyebrow, title, breadcrumb, tag text. Float tag text group right-aligned in AR.
- **Breadcrumb (critical):** keep logical DOM order Home → `/` → Blog → `/` → current (`الرئيسية` → `/` → `المدونة` → `/` → `فوائد التمرين اليومي`). With `dir="rtl"`, flex/grid inline flow places `الرئيسية` at the right and current at the left, matching AR desktop visual x order (`فوائد...` leftmost, `المدونة`, `الرئيسية` rightmost) and AR mobile x=68..350. Right-align the breadcrumb container. Slashes are decorative `aria-hidden`; never mirror or replace `/`. Current item has no link/reaction; only `الرئيسية` and `المدونة` are links in AR.
- **Float tag:** desktop anchored with `inset-inline-start: -36px` on the Visual so EN protrudes left toward Col and AR protrudes right toward Col (AR x=453..596 inside 560-wide Visual); mobile `inset-inline-start: 16px` yields EN x=16 and AR x=191..334 (16px from right edge). Tag uses `dir` inherited; icon at inline-start (left in EN, right in AR), text group on the other side. In AR the text group sits left (x=17) and icon right (x=94). Number/label line stack should align physically to the text-start side (right in AR), matching node positions.
- **Vertical text:** desktop only. EN x=1396 (far right), AR x=44 (far left) → anchor to outer frame `inset-inline-end` (right in LTR, left in RTL) with `y=420`, `rotate(-90deg)`, `writing-mode`/transform as verified. Do not mirror rotation to +90 unless Figma evidence says so (both are rotated -90 in frames). Keep `2026` bidi-readable; wrap digit year in `<bdi dir="ltr">` or isolate if browser reorders it. Arabic copy must not receive letter-spacing, italic, uppercase, or negative tracking.
- **Mixed content/bidi:** Eyebrow `07 — المدونة` combines digits `07`, an em dash, and Arabic. Keep digits and dash in correct visual order using normal inline text/bidi isolation if needed; do not flip them. Vertical brand text contains `2026`; isolate digits. Bullet `•` is direction-neutral.
- **RTL motion:** verified AR Desktop order is Visual → Eyebrow → title 1 → title 2 → Breadcrumb → Vertical (different from EN desktop); AR Mobile matches EN text-first order. The motion itself is fade/vertical translate/scale (no horizontal direction); verify no text clipping or overflow during RTL animation and reduced-motion final state. Shared Marquee handles its own `dir="rtl"` copy/fonts and existing track behavior; preserve shared behavior without per-section overrides.
- Verify Arabic and English **separately** at Desktop and Mobile in Dark and Light plus intermediate widths; do not approve RTL from a mirrored English screenshot.

---

## 10. Implementation notes

- **Suggested files (only after explicit implementation approval):** `src/components/blog/blog-post-hero.tsx` + `blog-post-hero.module.css` (distinct from the existing listing `src/components/blog/blog-hero.tsx`). Keep it a Server Component; verified Hero entrance can be pure CSS with no `"use client"` needed unless a browser-only enhancement is added. Do not create/modify any route until owner scopes the Blog Post route/slug.
- **Page composition:** future Blog Post page renders `<BlogPostHero locale={locale} />` then Article; `Navbar`, `GlobalCTA`, `SiteFooter` remain solely in `src/app/[locale]/layout.tsx`. Compose `<Marquee locale={locale} variant="about" />` inside the Hero `<section>` after the Hero Row (subject to D-BPH3). Do not add a page-level Marquee sibling.
- **Global shell:** never import/recreate Navbar/GlobalCTA/SiteFooter in Hero or page; preserve shared shell behavior and layout mounting order.
- **Tokens/CSS:** use semantic variables from `globals.css`; scope direct measurements locally in the CSS module; do not add global tokens without owner/design-system update. Use `isolation: isolate` on Visual/photo wrapper, clipped multiply overlay, `min-width: 0`, logical properties, `:global(html[lang="ar"])` for Arabic type/layout overrides, and semantic theme variables (Light overrides only where needed).
- **Photo:** `next/image` `src="/images/blog/blog-post/hero.webp"`, `fill`, `priority`, `sizes="(max-width: 767px) 100vw, (max-width: 1099px) 45vw, 560px"` (tune to actual column), wrapper aspect-ratio 560/440 desktop / 350/240 mobile, `object-fit: cover; object-position: center top`, `alt` per D-BPH2. Verified local path exists; no runtime Figma URLs. Keep `hasPublicAsset` guard pattern only if useful; asset is present.
- **Breadcrumb:** `Link` from `@/i18n/navigation` for Home and Blog (`/` and `/blog`), `aria-label` localized on `<nav>`, current `<span aria-current="page">`, separators `aria-hidden`. Do not create dead links for the current item or future article route.
- **Motion:** CSS keyframes implementing §6.3 timings/stagger and AR-desktop order, provisional one-shot per D-BPH1, final state visible without animation/JS, reduced-motion static. Keep animation transform/opacity only; no layout animation, no new dependency, no duplicated Marquee animation. If any JS/observer is used, clean up on unmount/dependency change.
- **Accessibility:** one `h1` per page; Hero title is the `h1` with two block spans (line 1 outline, line 2 accent). `<section aria-labelledby>` referencing the title; breadcrumb `<nav>` landmark with localized label; float tag readable metadata with decorative bullet hidden; photo `alt` per D-BPH2; duplicate/ambient vertical text decorative `aria-hidden` recommended; preserve global `:focus-visible`; verify contrast in Dark/Light; keyboard-operable links only; reduced motion honored.
- **No horizontal drag:** Blog Post Hero has no carousel, slider, or horizontal-drag interaction verified in Figma. The shared `src/hooks/use-horizontal-drag.ts` is **not applicable** here; do not add drag handlers or custom pointer logic. If a future owner scope adds draggable Hero content, reuse the existing shared hook only.
- **Do not touch:** global shared shell (`Navbar`, `GlobalCTA`, `SiteFooter`), `src/app/[locale]/layout.tsx` mounting order, shared `Marquee`/`design-system.css` defaults, approved Home sections, Blog listing implementation/handoffs, existing assets under other paths, Figma file, C2/C3 nodes. No new dependencies, preview/demo routes, or routes from research.
- **Research-only status:** this task changed only local Blog Post assets under `public/images/blog/blog-post/` (verified byte copies) and wrote this handoff + the Article handoff. No source or config was edited; no dev server/browser QA was run.

---

## 11. Unresolved owner decisions

### D-BPH1 — Hero entrance loop vs one-shot (verified 2s looping timeline)

**Verified:** all 8 Hero variants and prototype duplicates export a 2000ms looping stagger (`loopMode: "loop"`): opacity 0→1, translateY 24px→0, Visual scale 1.06→1, with AR Desktop Visual-first order, AR Mobile/EN text-first order.
- **Options:** (A) literal infinite 2s loop (content re-hides/re-animates continuously); (B) **recommended** play once on initial load with exact keyframes/stagger/timings and hold final visible state; (C) play once when Hero enters viewport (above-the-fold; may delay content or be skipped).
- **Recommendation:** B. **Provisional assumption:** B, implemented as isolated CSS animation class; reduced-motion always renders final static state.
- **Impact of changing:** motion feel/fidelity only; no copy, layout, or asset impact.

### D-BPH2 — Hero photo alt treatment

**Verified:** Figma image fill has empty alt; page message is carried by eyebrow, title, breadcrumb, and read-time tag; photo is the official C1 image shared with Article.
- **Options:** (a) **recommended** decorative `alt=""` (matches Figma empty alt); (b) localized descriptive alt text (e.g., describing the exercise photo; require owner-approved EN/AR wording); (c) decorative `alt=""` + `aria-hidden="true"`.
- **Recommendation:** (a). **Provisional assumption:** decorative `alt=""` (not aria-hidden, so it behaves as a standard decorative image).
- **Impact of changing:** screen-reader verbosity/description only.

### D-BPH3 — Shared Marquee presentation inside Blog Post Hero (no Figma Marquee frame on this page)

**Verified:** owner rule mandates reusing `src/components/design-system/marquee.tsx` inside every page Hero. The C1 Blog Post page stack has no Marquee frame between Hero and Article; existing inner-page Heroes (About, Classes, Timetable, Blog listing) reuse `<Marquee locale={locale} variant="about" />` (single lime band, 145px desktop / 88px mobile). Home keeps default two-band variant.
- **Options:** (A) **recommended** reuse `<Marquee locale={locale} variant="about" />` inside the Hero section directly after the Hero Row (single lime band; consistent with approved inner-page pattern); (B) reuse `<Marquee locale={locale} />` default two-band variant inside Hero (blue + lime bands; differs from inner-page pattern and adds more visual weight absent from C1 frame); (C) owner supplies a specific placement/frame/config for a Blog Post Marquee and approves any shared Marquee extension. Under all options, never fork the Marquee or duplicate it at page level.
- **Recommendation:** A (minimal, consistent, adds one lime band not present in C1 Blog Post frame). **Provisional assumption:** A, isolated inside Hero composition so it can be reconfigured/removed only by owner instruction; rule itself is mandatory.
- **Impact of changing:** page height increases by the shared Marquee band height (and blue band if B), visual rhythm below Hero, and page total height vs C1; no Hero copy/photo changes. Also affects scroll position of Article section below.

### D-BPH4 — Blog Post route/slug and breadcrumb link integration

**Verified:** prototype only links Home and Blog; current breadcrumb item has no reaction. No Blog Post route/slug exists in the current app (existing `src/app/[locale]/blog/page.tsx` is the listing placeholder), and C1 sitemap does not expose individual post URLs/slugs.
- **Options:** (A) **recommended** build Hero as a reusable component with Home → existing localized `/` and Blog → existing localized `/blog` links, current item as non-link `aria-current="page"`, and defer mounting until owner approves the Blog Post route/slug (e.g., future `/blog/[slug]`); (B) owner specifies a concrete Blog Post route/slug now and Hero links to it; (C) keep all breadcrumb items unbound callbacks until routing is decided.
- **Recommendation:** A. **Provisional assumption:** A — no route is created and no dead links are rendered.
- **Impact of changing:** route structure, SEO/canonical URLs, breadcrumb links, and whether Article “back/next” links can resolve; changing later requires route and data updates.

### D-BPH5 — Hero photo alt localization if descriptive option chosen (only if D-BPH2 changes)

- If owner selects descriptive alt, provide approved EN/AR wording; do not machine-translate. Provisional remains `alt=""`. Impact: accessibility copy only.

---

## 12. Acceptance criteria

- [ ] C1 Blog Post Hero matches 1440 and 390 references in EN/AR and Dark/Light: exact copy (`07 — BLOG`, `DAILY` / `EXERCISE.`, `Home / Blog / Benefits of Daily Exercise`, `1 min` / `READ TIME`, vertical text; Arabic equivalents), two-line outline/accent title, desktop 584px height, mobile EN 493px / AR 526px, Col/Visual placement, float-tag geometry and 36px desktop overhang.
- [ ] Hero photo renders from `public/images/blog/blog-post/hero.webp` via `next/image` with `priority`, appropriate `sizes`, cover crop, radius 28/20, clipped lime multiply duotone; verified local path; no broken request, no runtime Figma URL, no duplicated/renamed asset conflicting with Blog listing paths.
- [ ] Typography matches C1 roles and locale rules: EN Archivo Black Italic 80/44px 92% with 1.5/1px outline, AR Alexandria Black 80/44px 125% normal no italic/negative tracking/uppercase; Space Grotesk/Roboto in EN; Readex Pro/Alexandria in AR; breadcrumb no wrap at references and safe wrapping at 320–360; Arabic descenders/dots not clipped.
- [ ] Dark/Light tokens match §4 for background, eyebrow, title outline/fill, breadcrumb, vertical text, float tag surface/border/text/icon; fixed lime duotone/icon square stay `#d3fe31`; both themes visually checked at Desktop and Mobile.
- [ ] Breadcrumb is a semantic `<nav>` with localized label, Home and Blog links using project localized routes, current item `aria-current="page"` non-interactive, decorative slashes hidden, keyboard focus visible, logical RTL order matching AR frame; no invented route/slug/dead links.
- [ ] Shared `Marquee` from `src/components/design-system/marquee.tsx` is reused once **inside** the Hero section (not duplicated at page level), configured per D-BPH3 (provisional `variant="about"`), preserving existing EN/AR copy, `dir`/RTL behavior, single lime band, reduced-motion disable, and unchanged Home default; no fork or shared CSS edits.
- [ ] Verified Hero motion implemented per §6.3: correct stagger/timings/opacity/translate/scale, AR Desktop Visual-first vs AR Mobile/EN text-first order; loop/one-shot per D-BPH1 (provisional one-shot holding final state); content visible if animation/JS unavailable; reduced-motion static; no layout shift; no new dependency; cleanup if any JS added.
- [ ] RTL verified independently in AR Desktop + AR Mobile, Dark + Light: Col right/Visual left on desktop, stacked Col above Visual on mobile, right-aligned text/breadcrumb, float tag mirrored (text left/icon right, overhang/protrusion toward Col, mobile 16px from right), vertical text at far left rotated -90, breadcrumb logical order and Arabic copy correct; EN verified separately.
- [ ] Responsive verification shows no horizontal page scroll, overlap, clipped text/tag/outline, or hidden controls at 320, 360, 375, 390, 414, 430, 768, 820, 1024, 1280, 1366, 1440, 1920, 2560 (tablet/fluid derived layouts intentional); vertical text hidden where it would collide; shared Marquee remains intact.
- [ ] Global shared shell (`Navbar`, `GlobalCTA`, `SiteFooter`) remains mounted exactly once via `src/app/[locale]/layout.tsx`; Hero/page does not duplicate shell landmarks/components.
- [ ] Accessibility: one `h1` (Hero title) with two block spans; section labelled; breadcrumb nav/current state; float tag readable with decorative bullet hidden; photo `alt` per D-BPH2; vertical text decorative handling; focus-visible and contrast verified in both themes/locales; reduced motion honored; no horizontal drag hook/custom drag logic added (not applicable).
- [ ] Implementation verification (after approval): `npm run lint`, `npx tsc --noEmit`, `npm run build` all pass or exact environment failure recorded; browser/manual checks across the width/locale/theme/animation matrix above; report completed work vs remaining owner decisions and wait for approval before next section.
