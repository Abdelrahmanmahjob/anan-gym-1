# Research Handoff — Blog Page · Hero Section

**Status:** Research complete — ready for implementation
**Mode:** RESEARCH ONLY (no code changes made)
**Target:** ANAN Gym blog page — Hero section (`01 Hero`)
**Concept:** C1 only

---

## 1. Scope and exact Figma node IDs

**Official Figma file:** `ey0NSc6JhioBxCabm4aXux` — Anan Gym Landing Concepts — After changes

**Page:** C1 · Hi-Fi EN (`2:11`) and C1 · Hi-Fi AR (`2:12`)
**Section:** Inner · EN · Blog (`4303:54782`) / Inner · AR · Blog (`4303:72399`)
**Hero frame:** `01 Hero` — inside each Desktop/Mobile × Dark/Light blog frame

| Locale / viewport / theme | Blog frame | Hero node | Frame size |
| --- | --- | --- | --- |
| EN desktop dark | `4303:54783` | `4303:54813` | 1440×584 |
| EN desktop light | `4303:55001` | `4303:55031` | 1440×584 |
| EN mobile dark | `4303:55219` | `4303:55228` | 390×493 |
| EN mobile light | `4303:55416` | `4303:55425` | 390×493 |
| AR desktop dark | `4303:72400` | `4303:72430` | 1440×584 |
| AR desktop light | `4303:72618` | `4303:72648` | 1440×584 |
| AR mobile dark | `4303:72836` | `4303:72845` | 390×526 |
| AR mobile light | `4303:73033` | `4303:73042` | 390×526 |

**Hero internal structure (EN desktop dark, representative):**

- `4303:54813` Hero frame (1440×584)
  - `4303:54814` Row (1280×440, HORIZONTAL auto-layout, itemSpacing 56)
    - `4303:54815` Col (664×237, VERTICAL, itemSpacing 24)
      - `4303:54816` Eyebrow TEXT — "07 — BLOG"
      - `4303:54817` Title frame (664×148)
        - `4303:54818` "LATEST" TEXT (Archivo Black Italic, 80px, white stroke)
        - `4303:54819` "POSTS." TEXT (Archivo Black Italic, 80px, lime fill #d3fe31)
      - `4303:54820` Breadcrumb frame (93×21)
        - `4303:54821` "Home" TEXT (Roboto Medium, 14px, #8a8a8a)
        - `4303:54822` "/" TEXT (Roboto Regular, 14px, #8a8a8a)
        - `4303:54823` "Blog" TEXT (Roboto Medium, 14px, #fcfcfc)
    - `4303:54824` Visual frame (560×440, NONE layout)
      - `4303:54825` Hero photo frame (560×440, IMAGE fill)
        - `4303:54826` Lime duotone RECTANGLE (#d3fe31 overlay)
      - `4303:54827` Float tag frame (163×65)
        - `4303:54828` Icon frame (32×32, lime fill, contains "•")
        - `4303:54830` Frame (87×39)
          - `4303:54831` "03" TEXT
          - `4303:54832` "NEW ARTICLES" TEXT
  - `4303:54833` Vertical text TEXT — "EST. 2026 · RIYADH · ANAN SUSTAINABILITY" (#8a8a8a, 12px)

**Hero internal structure (AR desktop dark, representative):**

- `4303:72430` Hero frame (1440×584)
  - `4303:72431` Row (1280×440, HORIZONTAL, itemSpacing 56) — **RTL order: Visual first, then Col**
    - `4303:72432` Visual frame (560×440)
    - `4303:72441` Col (664×292, VERTICAL, itemSpacing 24) — taller than EN (237px) due to Arabic glyphs
      - `4303:72442` Eyebrow TEXT — "07 — المدونة" (Readex Pro Medium, 13px, lime)
      - `4303:72443` Title frame
        - `4303:72444` "أحدث" TEXT (Alexandria Black, 80px, white stroke)
        - `4303:72445` "المقالات." TEXT (Alexandria Black, 80px, lime fill #d3fe31)
      - `4303:72446` Breadcrumb frame — **RTL order: الرئيسية / المدونة**
        - `4303:72449` "الرئيسية" TEXT (Readex Pro Medium, 14px, #8a8a8a) — Home, leading
        - `4303:72448` "/" TEXT (Readex Pro Regular, 14px, #8a8a8a)
        - `4303:72447` "المدونة" TEXT (Readex Pro Medium, 14px, #fcfcfc) — current, trailing
  - `4303:72450` Vertical text TEXT — "تأسس 2026 · الرياض · عنان للاستدامة" (Readex Pro Medium, 12px, #8a8a8a)

**Out of scope:** Blog Post individual article page (section `4303:55763` EN / `4303:73380` AR), Final CTA, Footer, Navbar/GlobalCTA/SiteFooter (shared shell via layout).

---

## 2. Desktop and Mobile specifications

### Desktop (1440×584 hero frame)

| Property | EN | AR |
| --- | --- | --- |
| Hero frame | 1440×584 | 1440×584 |
| Row width | 1280px | 1280px |
| Row layout | HORIZONTAL, itemSpacing 56 | HORIZONTAL, itemSpacing 56 (Visual first, Col second — RTL) |
| Col width | 664px | 664px |
| Col height | 237px | 292px (taller for Arabic) |
| Visual width | 560px | 560px |
| Visual height | 440px | 440px |
| Eyebrow | "07 — BLOG", Space Grotesk Medium, 13px, #d3fe31 | "07 — المدونة", Readex Pro Medium, 13px, #d3fe31 |
| Title line 1 | "LATEST", Archivo Black Italic, 80px, 0.88 lh, white outline stroke | "أحدث", Alexandria Black, 80px, 1.18 lh, white outline stroke |
| Title line 2 | "POSTS.", Archivo Black Italic, 80px, #d3fe31 fill | "المقالات.", Alexandria Black, 80px, #d3fe31 fill |
| Breadcrumb | Home / Blog | الرئيسية / المدونة (RTL order) |
| Vertical text | "EST. 2026 · RIYADH · ANAN SUSTAINABILITY", #8a8a8a, 12px | "تأسس 2026 · الرياض · عنان للاستدامة", #8a8a8a, 12px |
| Float tag | "03 NEW ARTICLES" with lime bullet icon | "03 مقالات جديدة" with lime bullet icon |
| Hero image | 560×440, IMAGE fill, lime duotone overlay | 560×440, IMAGE fill, lime duotone overlay |
| Page margins | 80px (desktop) | 80px (desktop) |

### Mobile (390×493 hero frame EN / 390×526 AR)

| Property | EN | AR |
| --- | --- | --- |
| Hero frame | 390×493 | 390×526 |
| Row layout | VERTICAL, itemSpacing 28 (stacked) | VERTICAL (stacked) |
| Row width | 350px | 350px |
| Col | 350×157 (content first) | 350×~190 (content first) |
| Visual | 350×240 (image second, below content) | 350×240 |
| Page margins | 24px | 24px |

### Intermediate/Tablet (implementer-derived, not Figma tokens)

- Between 768px–1099px: reduce row width from 1280px, use percentage/fluid widths, reduce itemSpacing, potentially switch Col/Visual to stacked before 768px
- Use `clamp()` for typography between mobile and desktop sizes
- Hero image scales fluidly with `max-width: 100%` and `object-fit: cover`

---

## 3. EN and AR differences

**Copy (authored independently per locale — not mirrored):**

| Element | EN | AR |
| --- | --- | --- |
| Eyebrow | "07 — BLOG" | "07 — المدونة" |
| Title line 1 | "LATEST" | "أحدث" |
| Title line 2 | "POSTS." | "المقالات." |
| Breadcrumb | Home / Blog | الرئيسية / المدونة |
| Vertical text | "EST. 2026 · RIYADH · ANAN SUSTAINABILITY" | "تأسس 2026 · الرياض · عنان للاستدامة" |
| Float tag | "03 NEW ARTICLES" | "03 مقالات جديدة" |

**Typography:**
- EN display: Archivo Black Italic; AR display: Alexandria Black (normal style, no italic)
- EN display line height: 0.88; AR display line height: 1.18
- EN tracking: negative (-0.035em on display); AR tracking: 0
- EN uppercase where shown; AR no uppercase transform
- EN eyebrow font: Space Grotesk Medium; AR eyebrow font: Readex Pro Medium
- Arabic heading sizes smaller where verified (title 80px both, but AR col taller at 292px vs EN 237px)

**Layout (not a simple mirror):**
- EN Hero Row: Col first (left), Visual second (right)
- AR Hero Row: Visual first (right in RTL = leading), Col second (left in RTL = trailing)
- EN breadcrumb: Home → / → Blog (LTR order); AR: الرئيسية → / → المدونة (RTL order, current page trailing)
- All text `text-align`: EN left, AR right
- Arabic col is 55px taller (292 vs 237) to accommodate taller glyphs and line-height 1.18
- Float tag arrow/direction: AR uses RTL-aware ordering

**Mixed content:** "Anan Sustainability" in vertical text remains Latin in AR; dates/numbers use bidi isolation as needed.

---

## 4. Dark and Light differences

| Property | Dark | Light |
| --- | --- | --- |
| Hero background | #0c0c0c (bg/base) | #f4f4f1 (bg/base) |
| Eyebrow fill | #d3fe31 (lime) | #0052cc (accent/text — blue) |
| Title line 1 stroke | #fcfcfc (white) | #0c0c0c (dark) |
| Title line 2 fill | #d3fe31 (lime) | #0052cc (accent/text — blue) |
| Breadcrumb "Home"/"/" | #8a8a8a (text/muted) | #6b6b6b (text/muted light) |
| Breadcrumb "Blog"/"المدونة" | #fcfcfc (white) | #0c0c0c (dark) |
| Vertical text | #8a8a8a | #6b6b6b |
| Float tag "03" | #fcfcfc (white) | #121212 (dark) |
| Float tag "NEW ARTICLES"/"مقالات جديدة" | #8a8a8a | #6b6b6b |
| Float tag bullet/icon | #d3fe31 (lime) | #121212 (dark) |

**Hero stays dark in both themes?** No — unlike the Home Hero, the Blog Hero follows the global Light/Dark palette. The implementation should scope theme variables locally so the hero background and text switch with the theme.

---

## 5. Layout and typography

**Containers:** 1280px content row centered within 1440px frame; 80px page margins desktop, 24px mobile.

**Grid:** No Figma `layoutGrids` on this section (per DESIGN_SYSTEM §4). Row uses HORIZONTAL auto-layout with `itemSpacing: 56` desktop / `itemSpacing: 28` mobile (vertical stack). Posts layout (separate section) uses `itemSpacing: 48` desktop / `32` mobile.

**Typography variables (from DESIGN_SYSTEM §3):**
- `--type-hero`: EN 112px / AR 72px (this blog uses 80px — a direct section measurement, not a token)
- Display font: EN Archivo Black Italic; AR Alexandria Black
- Label font: EN Space Grotesk Medium; AR Readex Pro Medium

**Direct measurements (not tokens):**
- Eyebrow: 13px (EN/AR)
- Title: 80px (EN/AR), line-height 0.88 EN / 1.18 AR
- Breadcrumb: 14px (EN/AR)
- Vertical text: 12px (EN/AR)
- Float tag number: 20px (EN/AR); label: 11px (EN/AR)

**Layout directions:** Logical properties (`margin-inline`, `padding-inline`, `text-align: start`) used throughout; physical `left`/`right` only where verified AR frame intentionally differs (e.g., breadcrumb order, visual/col swap).

---

## 6. Components and interactions

**Reusable components:**
- `Button` — not used in Hero (no buttons)
- `Marquee` — **MANDATORY**: `src/components/design-system/marquee.tsx` must be reused inside the Blog Hero. The blog Marquee frame (`4303:54834` EN / AR equivalent) contains the lime band "MOVE ✦ LIFT ✦ SWEAT ✦ BREATHE ✦ REPEAT" repeated twice at 34px. Use `<Marquee locale={locale} />` inside the Hero section, consistent with About/Services inner page Heroes.
- `Link` (next-intl) — for breadcrumb "Home" link (`/home`)
- `Image` (next/image) — for hero photo (IMAGE fill on `4303:54825`)

**Variants/states:**
- No hover/active states on hero text (static display)
- Breadcrumb "Home" is a link; "Blog" is current page (`aria-current="page"`)

**Interactions:**
- None beyond standard link navigation for breadcrumb

**Motion:**
- **No exported Figma motion** for this Hero (Prototype roots returned empty nodes per DESIGN_SYSTEM §1)
- Under the mandatory owner animation decision (AGENTS.md §8), the Implementer must design an intentional Hero animation treatment (entrance/reveal for eyebrow, title lines, breadcrumb, image, vertical text, float tag)
- Must support `prefers-reduced-motion` with static fallback
- Must respect RTL/Arabic direction (reveal direction should not cause clipping/overlap in AR)

**Shared Marquee requirement (owner decision):**
- Existing `src/components/design-system/marquee.tsx` MUST be reused inside the Blog Hero
- Props: `locale: AppLocale`, optional `frame`, optional `className`
- Do not fork or duplicate the Marquee component

**Horizontal drag:** Not applicable to Hero (no carousel/draggable content).

---

## 7. Asset inventory with verified local paths

| Asset | Purpose | Figma slot | Local path | Status |
| --- | --- | --- | --- | --- |
| Hero photo | Blog hero background image | `4303:54825` Hero photo | `public/images/blog/blog-post/recent-post-nutrition.webp` | 1536×1024 WebP, verified C1 asset reused |
| Lime duotone overlay | CSS overlay on hero photo | `4303:54826` RECTANGLE (#d3fe31) | N/A (CSS) | Available via CSS |
| Brand mark | Not used in blog hero | N/A | `public/brand/anan-gym-mark.svg` | Exists (unused in this section) |

**Image source:** Reuses the verified C1 image documented in `blog-post-article.md` with imageHash `02ed2b1002160d4352ca5e20f51496052ba201c1`. The visible barbell photo matches the listing Hero inspected in Figma. Direct export remains disabled.

**Image rule:** `next/image` with `fill`, `object-fit: cover`, `object-position: center top`, `priority` for above-the-fold hero. Guard with `hasPublicAsset`/`existsSync` so missing files don't cause broken requests.

---

## 8. Responsive behavior

**Breakpoints (project conventions, not Figma tokens):**
- `≤ 767px`: Mobile — stacked vertical layout, 24px insets, hero 493px EN / 526px AR
- `768px–1099px`: Tablet intermediate — fluid row width, reduced spacing, clamp typography
- `≥ 1100px`: Desktop — 1280px row, 80px insets, 1440px cap
- `≤ 360px`: Very narrow guard

**Stacking plan:**
- Desktop: Col + Visual side by side (EN: Col left, Visual right; AR: Visual right-leading, Col left-trailing)
- Mobile: Col stacked above Visual (content first in both locales)
- Posts sidebar stacks below posts on mobile

**Fluid values:** Use `clamp()` for hero heading between mobile (66px EN / 43px AR equivalent) and desktop (80px). Use percentage widths for row/col to avoid overflow at intermediate widths.

**Overflow prevention:** `min-width: 0` on flex/grid items, `max-width: 100%` on images, wrapping allowed for long Arabic headings, no fixed heights that clip Arabic ascenders/descenders.

---

## 9. RTL requirements

- `dir="rtl"` on `<html>` for Arabic; `dir="ltr"` for English; section sets `dir` via locale
- Logical CSS properties throughout (`margin-inline`, `padding-inline`, `text-align: start`, `border-inline-*`)
- **Visual/Col swap in AR:** On desktop, AR Hero Row places Visual before Col (verified RTL order). Do not mirror the brand logo or non-directional icons.
- **Breadcrumb RTL:** Arabic order is "المدونة / الرئيسية" (current page first/trailing per RTL), verified in frame `4303:72446`
- **Arabic typography:** Alexandria Black for display, Readex Pro for labels; line-height 1.18 for Arabic headings; no negative tracking; no forced uppercase; natural wrapping; avoid fixed heights
- **Mixed content:** "Anan Sustainability" stays Latin in vertical text; use `<bdi dir="ltr">` for numbers/dates where needed
- **Float tag:** Arrow/direction indicators respect RTL (left arrow `←` on leading side in AR, consistent with C1 button RTL rule)
- Verify Desktop and Mobile separately in AR, both themes, and intermediate widths

---

## 10. Implementation notes

**File conventions:**
- Section component: `src/components/blog/blog-hero.tsx` + `blog-hero.module.css`
- Page: `src/app/[locale]/blog/page.tsx` (new page, does not exist yet)
- Follow the About/Services inner-page Hero pattern: `<section dir={...}>`, breadcrumb with `Link`, `Marquee` inside Hero, `next/image` for photo

**Reuse:**
- Global shared shell (`Navbar`, `GlobalCTA`, `SiteFooter`) mounted once in `layout.tsx` — never recreate in page
- `Marquee` (`variant="default"`) inside Hero — matches About/Services pattern (`<Marquee locale={locale} variant="about" />`)
- `Link` from `@/i18n/navigation` for breadcrumb
- `Button` not used in Hero

**Theme:** Blog Hero follows global Light/Dark palette (unlike Home Hero which stays dark). Scope theme variables locally via CSS module with `:global(html[data-theme="light"])`.

**Animation:** Implementer-owned motion design (no Figma timeline). Recommended: staggered entrance reveal on eyebrow → title lines → breadcrumb → image → vertical text → float tag, using opacity/transform. Reduced-motion static fallback.

**Preserve:** Do not modify Home Hero, About Hero, Services Hero, or shared Marquee. Do not create a new Marquee component.

**Do not touch:** Navbar, GlobalCTA, SiteFooter, Figma file, C2/C3 nodes.

---

## 11. Unresolved owner decisions

| # | Decision/question | Options | Recommended | Provisional assumption | Impact of changing |
| --- | --- | --- | --- | --- | --- |
| 1 | Blog hero photo asset — export from Figma or owner-supplied? | (a) Researcher exports from Figma, (b) Owner supplies file | (a) if exportable, else (b) | Asset at `public/images/blog/hero.webp`, exists via `hasPublicAsset` guard | Missing image = broken layout slot; path change requires code + docs update |
| 2 | Blog route path | (a) `/blog`, (b) `/journal`, (c) `/articles` | (a) `/blog` | Route `src/app/[locale]/blog/page.tsx` | Route/URL change affects nav, breadcrumbs, SEO |
| 3 | Marquee variant for blog | (a) `variant="default"`, (b) `variant="about"` | (a) `default` | `variant="default"` | Copy changes (lime band words); visual differs |
| 4 | Blog hero animation library | (a) CSS-only, (b) GSAP/ScrollTrigger, (c) Framer Motion | (a) CSS-only (no deps installed) | CSS transforms/opacity in client island | Adding a dep requires owner approval per §13 |
| 5 | Mobile hero image height | (a) 240px (Figma), (b) fluid/clamped | (a) 240px | 240px fixed | Visual proportions on mobile |

---

## 12. Acceptance criteria

- [ ] Hero renders in EN/AR, Dark/Light, Desktop/Mobile/intermediate widths
- [ ] Copy matches Figma exactly per locale (eyebrow, title lines, breadcrumb, vertical text, float tag)
- [ ] Typography: EN Archivo Black Italic / AR Alexandria Black; correct sizes, line-heights, tracking
- [ ] RTL: Visual/Col swap on desktop, breadcrumb order, text alignment, no clipping of Arabic glyphs
- [ ] Theme: Dark and Light color mappings match verified values
- [ ] Shared Marquee rendered inside Hero (not after it), correct locale/direction
- [ ] `next/image` hero photo with `priority`, `object-fit: cover`, `object-position: center top`
- [ ] Missing image handled gracefully via `hasPublicAsset` guard (no broken request)
- [ ] Intentional animation on all interactive/entrance elements; `prefers-reduced-motion` respected
- [ ] No horizontal overflow at any width (320–2560px)
- [ ] Breadcrumb "Home" link navigates to `/home`; "Blog" marked `aria-current="page"`
- [ ] `npm run lint` passes, `npx tsc --noEmit` passes, `npm run build` passes (or env failures documented)
- [ ] Shared shell (Navbar/GlobalCTA/SiteFooter) present exactly once via layout, not duplicated in page

**Verification commands:** `npm run lint`, `npx tsc --noEmit`, `npm run build`

**Manual owner testing needed:** Browser inspection of Hero at 320/360/375/390/414/430/768/820/1024/1280/1440/1920px, EN/AR × Dark/Light, reduced-motion on/off, animation cleanup, image rendering/proportions, RTL breadcrumb and visual/col order.
