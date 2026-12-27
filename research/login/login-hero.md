# C1 Login — 01 Hero Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, dependency, or Figma changes).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-27.
**Handoff status:** Complete for research. No Hero image assets are required. Implementation still depends on the owner decisions in §11 (notably the verified 2-second looping motion interpretation and composing the mandatory shared Marquee inside a Login Hero frame that has no Marquee frame in Figma).

**Authoritative rules:** `AGENTS.md` and `DESIGN_SYSTEM.md`. The global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must never be re-created inside this Hero. The existing `src/components/design-system/marquee.tsx` must be reused **inside** this Hero; no replacement Marquee or duplicated animation logic is permitted. Every section must receive an intentional animation treatment with `prefers-reduced-motion` support. No horizontal drag interaction exists in Login; `src/hooks/use-horizontal-drag.ts` is not applicable and no custom drag logic may be added. No Concept 2/3 evidence, copy, or assets were inspected or used.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **Login** page, **`01 Hero`** section only, across all 8 referenced variants: EN/AR × Desktop (1440) / Mobile (390) × Dark / Light.
- Hi-Fi page roots: EN page `2:11`, AR page `2:12`. Prototype page: `48:2`.
- Hero layout, typography, exact EN/AR copy, Dark/Light token mapping, breadcrumb, desktop-only vertical text, prototype interaction, verified Figma motion timeline, mandatory shared Marquee composition, responsive/RTL plan, accessibility, and verification requirements.
- The Login Hero has **no photography, icons, or decorative SVG assets** in Figma.

### 1.2 Out of scope

- Login `02 Form` — separate handoff `research/login/login-form.md` (including its verified `public/images/login/login-panel.webp` asset, inputs, checkbox, buttons, links, validation gaps, and form motion).
- Shared `00 Header`, `GlobalCTA`, and `Footer` — mounted once by the shared locale layout; never re-created in Login. Note: the C1 Login frame goes `Header → Hero → Form → Footer` and shows no separate GlobalCTA band, but the permanent shared-layout rule still mounts GlobalCTA once for every page; do not remove or duplicate it inside Login.
- Shared Marquee internals (`src/components/design-system/marquee.tsx`) — reuse only, do not fork or redesign; its presentation inside Login Hero is a decision in §11.
- No horizontal dragging exists in Hero; `src/hooks/use-horizontal-drag.ts` is not applicable. No forms are in Hero.
- No Concept 2/3 nodes/copy/assets/interactions; no Figma mutations; no source, config, route, or dependency changes in this research task.

### 1.3 Evidence method

- Figma MCP `use_figma` read-only Plugin API for node geometry, fills/strokes, typography, variable bindings, prototype reactions, and motion context; C1 Hi-Fi frames on pages `2:11`/`2:12` and their prototype duplicates on page `48:2`.
- Verified prototype duplicates match Hi-Fi Hero geometry and copy. The only prototype-vs-Hi-Fi root differences are frame position/name and shared Header theme-toggle icon state; Hero/Form geometry and copy are identical.
- Verified Light vs Dark geometry/copy parity; theme differences are color bindings only (see §4).
- Recursive `get_motion_context` returned a verified 2-second looping timeline on all 8 Login prototype frames (and on Hi-Fi frames); Hero motion details are recorded in §6.3. No temporary Figma asset URLs are used or recorded.

### 1.4 Hi-Fi page and Hero frame table (all 8 variants)

| Locale / viewport / theme | Hi-Fi page frame | `01 Hero` frame | Hero size | Hero y in page | Vertical text |
| --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:58940` | `4303:58970` | 1440×381 | y=99 | Yes (`4303:58981`) |
| EN Desktop Light | `4303:59076` | `4303:59106` | 1440×381 | y=99 | Yes |
| EN Mobile Dark | `4303:59212` | `4303:59221` | 390×225 | y=118 (status 47 + header 71) | None |
| EN Mobile Light | `4303:59323` | `4303:59332` | 390×225 | y=118 | None |
| AR Desktop Dark | `4303:76557` | `4303:76587` | 1440×436 | y=101 | Yes (`4303:76598`) |
| AR Desktop Light | `4303:76693` | `4303:76723` | 1440×436 | y=101 | Yes |
| AR Mobile Dark | `4303:76829` | `4303:76838` | 390×258 | y=118 | None |
| AR Mobile Light | `4303:76940` | `4303:76949` | 390×258 | y=118 | None |

**Prototype duplicates (page `48:2`):** EN root `4255:4444` → Desktop Dark `4255:4445`, Desktop Light `4255:4607`, Mobile Dark `4255:4749`, Mobile Light `4255:4887`; AR root `4255:10973` → Desktop Dark `4255:10974`, Desktop Light `4255:11136`, Mobile Dark `4255:11278`, Mobile Light `4255:11428`.

### 1.5 Internal Hero node structure (Dark frames; Light mirrors structure)

**EN Desktop Dark `4303:58970`**
- Row `4303:58971` → Col `4303:58972`
  - Eyebrow `4303:58973`
  - Title frame `4303:58974`: line 1 `MEMBER` `4303:58975`; line 2 `LOGIN.` `4303:58976`
  - Breadcrumb `4303:58977`: `Home` `4303:58978`, `/` `4303:58979`, `Login` `4303:58980`
- Vertical text `4303:58981`

**EN Mobile Dark `4303:59221`**
- Row `4303:59222` → Col `4303:59223`
  - Eyebrow `4303:59224`
  - Title frame `4303:59225`: line 1 `MEMBER` `4303:59226`; line 2 `LOGIN.` `4303:59227`
  - Breadcrumb `4303:59228`: `Home` `4303:59229`, `/` `4303:59230`, `Login` `4303:59231`
- No vertical text.

**AR Desktop Dark `4303:76587`**
- Row `4303:76588` → Col `4303:76589`
  - Eyebrow `4303:76590`
  - Title frame `4303:76591`: line 1 `دخول` `4303:76592`; line 2 `الأعضاء.` `4303:76593`
  - Breadcrumb `4303:76594`: visual left→right children `تسجيل الدخول` `4303:76595`, `/` `4303:76596`, `الرئيسية` `4303:76597` (logical reading order right→left is `الرئيسية` → `/` → `تسجيل الدخول`)
- Vertical text `4303:76598`

**AR Mobile Dark `4303:76838`**
- Row `4303:76839` → Col `4303:76840`
  - Eyebrow `4303:76841`
  - Title frame `4303:76842`: line 1 `دخول` `4303:76843`; line 2 `الأعضاء.` `4303:76844`
  - Breadcrumb `4303:76845`: `تسجيل الدخول` `4303:76846`, `/` `4303:76847`, `الرئيسية` `4303:76848`
- No vertical text.

**Known Light child nodes (verified):** EN Desktop Light Hero root `4303:59106`; AR Desktop Light Hero root `4303:76723`; EN Mobile Light Hero root `4303:59332`; AR Mobile Light Hero root `4303:76949`. Light child structure, sizes, spacing, and copy mirror the Dark frames; only theme color bindings differ.

---

## 2. Desktop and Mobile specifications

All values are **direct Figma measurements** unless explicitly identified as a Figma Variable/token. Exact copy strings are in §3.1.

### 2.1 Desktop (1440px)

| Property | EN Desktop (`4303:58970` Dark / `4303:59106` Light) | AR Desktop (`4303:76587` Dark / `4303:76723` Light) |
| --- | --- | --- |
| Section frame | 1440×381; background `bg/base` (Dark `#0c0c0c` / Light `#f4f4f1`, verified bound) | 1440×436; background `bg/base` (Dark `#0c0c0c` / Light `#f4f4f1`, verified bound) |
| Padding | 64px top, 80px inline, 80px bottom (auto-layout) | 64px top, 80px inline, 80px bottom |
| Row | 1280×237 at (80, 64); HORIZONTAL auto-layout; itemSpacing 56 | 1280×292 at (80, 64); HORIZONTAL auto-layout; itemSpacing 56; content right aligned |
| Col | VERTICAL auto-layout; gap 24; width 1280 | VERTICAL auto-layout; gap 24; width 1280; primary/counter MIN/MAX (right aligned) |
| Eyebrow | `11 — LOGIN`; Space Grotesk Medium 13px / 150%; letter-spacing +16%; LEFT; `accent/text` | `11 — تسجيل الدخول`; Readex Pro Medium 13px / 165%; letter-spacing 0; RIGHT; `accent/text` |
| Title | 1280×148; two lines stacked, gap 0; Archivo Black Italic 80px / 92%; LEFT | 1280×200; two lines stacked, gap 0; Alexandria Black 80px / 125%; RIGHT |
| Title line 1 | `MEMBER` `4303:58975`; transparent fill with 1.5px **outside** stroke `text/primary` (Dark `#fcfcfc` / Light `#0c0c0c`) | `دخول` `4303:76592`; transparent fill with 1.5px outside stroke `text/primary` |
| Title line 2 | `LOGIN.` `4303:58976`; solid fill `accent/text` (Dark `#d3fe31` / Light `#0052cc`) | `الأعضاء.` `4303:76593`; solid fill `accent/text` |
| Breadcrumb | 99×21 at y=216; HORIZONTAL gap 10, centered; Roboto Medium 14px / 150%; `Home` and `/` `text/muted`; current `Login` `text/primary` | 175×23 at (1105, 269); HORIZONTAL gap 10, centered; Readex Pro Medium 14px / 165%; `الرئيسية` and `/` `text/muted`; current `تسجيل الدخول` `text/primary`; right aligned |
| Vertical decorative text | `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` `4303:58981`; Space Grotesk Medium 12px / 150%; tracking +20%; `text/muted`; node width 331×18, rotation −90, raw node position (1396, 420) | `تأسس 2026 · الرياض · عنان للاستدامة` `4303:76598`; Readex Pro Medium 12px / 165%; tracking 0; `text/muted`; node width 203×20, rotation −90, raw node position (44, 420) |

**Vertical text geometry caution (must verify visually in implementation):** both desktop vertical text nodes carry `rotation: -90` in Figma, and the raw node boxes/positions do not map directly to a simple CSS `left/right/top` pair. The EN node’s rotated bounds audit flagged an out-of-frame/edge anomaly; the parent Hero frame has `clipsContent: true`. The same project pattern in approved inner-page heroes places this decorative line along the page edge (EN right edge, AR left edge) using vertical writing mode. Do **not** copy raw `x=1396` / `x=44`, `y=420` directly or clip the text below the Hero/desktop boundary; reproduce the verified edge-aligned visual placement and verify at 1440/1280/1100 in both locales/themes (see D-LH3).

### 2.2 Mobile (390px)

| Property | EN Mobile (`4303:59221` Dark / `4303:59332` Light) | AR Mobile (`4303:76838` Dark / `4303:76949` Light) |
| --- | --- | --- |
| Section frame | 390×225; `bg/base` | 390×258; `bg/base` |
| Padding | 28px top, 20px inline, 40px bottom | 28px top, 20px inline, 40px bottom |
| Row | 350×157 at (20, 28); VERTICAL auto-layout; gap 28 | 350×190 at (20, 28); VERTICAL auto-layout; gap 28 |
| Col | VERTICAL gap 18; width 350 | VERTICAL gap 18; width 350; right aligned |
| Eyebrow | `11 — LOGIN`; Space Grotesk Medium 13px / 150%; tracking +16%; `accent/text` | `11 — تسجيل الدخول`; Readex Pro Medium 13px / 165%; tracking 0; `accent/text` |
| Title | 350×80; Archivo Black Italic 44px / 92%; line 1 outside stroke 1px `text/primary`; line 2 fill `accent/text` | 350×110; Alexandria Black 44px / 125%; line 1 outside stroke 1px `text/primary`; line 2 fill `accent/text` |
| Breadcrumb | 99×21 at y=136; same styles/colors as desktop | 175×23 at y=167, right aligned; same styles/colors as desktop |
| Vertical text | None (omitted from mobile frames and mobile motion timeline) | None |

**Important mobile stacking:** mobile Hero has no visual/photo column; content is only eyebrow → title → breadcrumb inside a single vertical flow (gap 18) within a vertical Row (gap 28). The Row height exceeds the summed content height by the bottom/section padding; use natural flow/padding rather than fixed heights.

---

## 3. EN and AR differences

### 3.1 Exact copy (authored independently per C1 frame — not mirrored/translated)

| Element | English | Arabic |
| --- | --- | --- |
| Eyebrow | `11 — LOGIN` | `11 — تسجيل الدخول` |
| Title line 1 | `MEMBER` | `دخول` |
| Title line 2 | `LOGIN.` | `الأعضاء.` |
| Breadcrumb home | `Home` | `الرئيسية` |
| Breadcrumb separator | `/` | `/` |
| Breadcrumb current page | `Login` | `تسجيل الدخول` |
| Vertical decorative text (desktop only) | `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` | `تأسس 2026 · الرياض · عنان للاستدامة` |

Notes:
- Keep exact punctuation: `LOGIN.` and `الأعضاء.` include the period; `11 — LOGIN` / `11 — تسجيل الدخول` use an em dash; vertical text uses middle dots `·`.
- Breadcrumb `Home`/`الرئيسية` is a link to the Home page; `Login`/`تسجيل الدخول` is the current page (not a link). In AR, logical DOM order must render `الرئيسية` rightmost → `/` → `تسجيل الدخول` leftmost, matching verified Figma x positions (`تسجيل الدخول` x=0 left, `/` x=104, `الرئيسية` x=122 right in the 175px frame).
- AR `2026` is Latin-digit numeric content inside Arabic copy; keep bidi-safe (e.g., isolate digits if needed) and do not translate/reorder the brand string.

### 3.2 Typography and layout differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Eyebrow font | Space Grotesk Medium 13px / 150%, tracking +16% | Readex Pro Medium 13px / 165%, tracking 0 |
| Display font | Archivo Black Italic; 80px desktop / 44px mobile; lh 92%; no uppercase transform applied by CSS (text authored uppercase) | Alexandria Black; 80px desktop / 44px mobile; lh 125% (1.25, as directly measured in C1 Login frame — not 1.18); no italic, no uppercase transform, no negative letter-spacing |
| Alignment | LEFT; breadcrumb centered inside its item but Col left | RIGHT; breadcrumb right aligned |
| Title heights | 148px desktop / 80px mobile | 200px desktop / 110px mobile |
| Breadcrumb font | Roboto Medium 14px / 150% | Readex Pro Medium 14px / 165% |
| Vertical text | Page right edge; Space Grotesk Medium 12px / 150%, tracking +20% | Page left edge; Readex Pro Medium 12px / 165%, tracking 0 |
| Section height | 381 desktop / 225 mobile | 436 desktop / 258 mobile (taller because of Arabic display line-height) |

---

## 4. Dark and Light differences

The Login Hero is **theme-aware** in both themes (unlike fixed-dark section treatments elsewhere): its background and all text/outline colors use tokens. Geometry and copy are identical between Dark and Light. Verified via Dark/Light node fills and variable bindings.

| Element | Dark | Light | Token / evidence |
| --- | --- | --- | --- |
| Section background | `#0c0c0c` | `#f4f4f1` | `bg/base` (Variable `VariableID:21:3`) |
| Eyebrow | `#d3fe31` | `#0052cc` | `accent/text` (Variable `VariableID:21:13`) |
| Title line 1 outline stroke | `#fcfcfc` | `#0c0c0c` | `text/primary` (Variable `VariableID:21:7`) |
| Title line 2 fill | `#d3fe31` | `#0052cc` | `accent/text` |
| Breadcrumb home & separator | `#8a8a8a` | `#6b6b6b` | `text/muted` (Variable `VariableID:21:9`) |
| Breadcrumb current page | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Vertical text | `#8a8a8a` | `#6b6b6b` | `text/muted` |

- Theme switching must not alter locale/direction, and locale switching must not alter theme; both are independent providers/attributes.
- Shared Navbar/Footer mounted by layout remain theme-aware using their approved behavior; do not restyle them for Login.

---

## 5. Layout and typography

### 5.1 Token vs direct measurement

| Item | Classification | Value |
| --- | --- | --- |
| Hero background | Figma Variable/token | `bg/base` |
| Eyebrow, title line 2 | Figma Variable/token | `accent/text` |
| Title line 1 stroke, current breadcrumb | Figma Variable/token | `text/primary` |
| Inactive breadcrumb, vertical text | Figma Variable/token | `text/muted` |
| Section padding | Direct measurement | 64px 80px 80px desktop; 28px 20px 40px mobile |
| Content width / Row | Direct measurement | 1280px desktop; 350px mobile (390 frame with 20px inline padding) |
| Row gap | Direct measurement | 56px desktop; 28px mobile |
| Col gap | Direct measurement | 24px desktop; 18px mobile |
| Desktop vertical text | Direct measurement | 12px, lh 150% EN / 165% AR; tracking 20 EN / 0 AR; desktop only |
| Eyebrow | Direct typography + token color | 13px, lh 150% EN / 165% AR; tracking 16% EN / 0 AR |
| Title | Direct typography + tokens | Archivo Black Italic / Alexandria Black; 80px desktop, 44px mobile; lh 92% EN / 125% AR |
| Breadcrumb | Direct typography + tokens | 14px Roboto Medium / Readex Pro Medium; lh 150% / 165%; gap 10px |
| Title outline stroke | Direct measurement | 1.5px desktop (EN & AR), 1px mobile (EN & AR); outside stroke with transparent fill |

### 5.2 Typography summary

| Element | EN desktop | EN mobile | AR desktop | AR mobile |
| --- | --- | --- | --- | --- |
| Eyebrow | Space Grotesk Medium 13px / 1.5, tracking +0.16em | Same | Readex Pro Medium 13px / 1.65, tracking 0 | Same |
| Title line 1 | Archivo Black Italic 80px / 0.92, stroke `text/primary` | 44px / 0.92, stroke `text/primary` | Alexandria Black 80px / 1.25, stroke `text/primary` | 44px / 1.25 |
| Title line 2 | Archivo Black Italic 80px / 0.92, fill `accent/text` | 44px / 0.92, fill `accent/text` | Alexandria Black 80px / 1.25, fill `accent/text` | 44px / 1.25 |
| Breadcrumb | Roboto Medium 14px / 1.5 | Same | Readex Pro Medium 14px / 1.65 | Same |
| Vertical text | Space Grotesk Medium 12px / 1.5, tracking +0.2em | None | Readex Pro Medium 12px / 1.65, tracking 0 | None |

- Implement the title as one semantic `<h1>` containing two styled spans (outline line 1, accent fill line 2) so screen readers announce the complete heading. Use `-webkit-text-stroke` / `paint-order` or an equivalent reliable outline technique; verify stroke remains visible in both themes. Do not use a global uppercase transform for English (copy is authored uppercase), and never apply uppercase/italic to Arabic.
- Allow natural line height/height for Arabic; do not fix the title container to 148px/80px heights that could clip Arabic ascenders/descenders. The measured heights in Figma are outcomes of line-height, not hard constraints.
- Every page has exactly one `<h1>` (this Hero); the shared Navbar does not include an `<h1>`. Form uses section-level headings, not another `<h1>`.

---

## 6. Components and interactions

### 6.1 Reuse, component shape, and mandatory shared elements

- **Global shell:** `Navbar`, `GlobalCTA`, and `SiteFooter` are mounted once in `src/app/[locale]/layout.tsx` for the composed page. Do not render them inside `LoginHero` or `LoginForm`. The Navbar's Login/Join controls remain unbound callbacks until route wiring is approved (see shared-shell research and Login Form decisions).
- **Existing shared Marquee — mandatory inside this Hero:** `src/components/design-system/marquee.tsx` must be reused inside the Login Hero section. Current API: `Marquee({ locale, frame = "A", className, variant = "default" })`; `variant="default"` renders a blue band + lime band; `variant="about"` renders only the lime band (with extra repeated lime cycles) matching approved inner-page heroes. It renders `role="group"` with localized `aria-label`, `dir="rtl"` for Arabic, class `c1-marquee` (CSS height 150px, lime band 80px at top 70px), and CSS-only drift animations (`34s` blue / `30s` lime, RTL direction reversal) with reduced-motion rules in `design-system.css`.
- **Important C1 Login mismatch:** the Figma Login frames contain **no Marquee frame at all** between Hero and Form. The permanent owner rule still requires the existing Marquee inside every page Hero. See D-LH2 for options; provisional plan is to render `<Marquee locale={locale} variant="about" />` inside the Hero `<section>` after the Hero content frame, before Form, adding the shared Marquee height below the 381px/436px desktop (225px/258px mobile) Hero content. Never fork the Marquee or re-implement its bands/animation.
- **Suggested section files:** `src/components/login/login-hero.tsx` (default server component with typed `en`/`ar` copy) + `src/components/login/login-hero.module.css`. This is a new folder/component pattern; do not alter existing approved sections. If motion requires client behavior, keep only a minimal client island or use CSS keyframes (the verified entrance can be pure CSS; see §6.4).
- **Breadcrumb:** semantic `<nav aria-label>` with an ordered list or inline flow; `Home`/`الرئيسية` as next-intl `Link` to the existing locale Home route (`/` via `@/i18n/navigation`, rendering `/${locale}`), `/` separator `aria-hidden="true"`, current page `aria-current="page"`. Prototype confirms Home navigates to the locale Home frame; use existing Home route only (no new route invented).
- **Vertical text:** decorative desktop-only text; render as `<p aria-hidden="true">` (or equivalent decorative element) with `writing-mode: vertical-rl` / rotation treatment matching approved inner heroes. It is not an interactive or landmark element.
- **No buttons/icons/photos** exist in this Hero; no `Button`, `next/image`, social, WhatsApp, or currency components are used here.

### 6.2 Verified prototype interactions

All prototype interactions use `NAVIGATE`, transition `DISSOLVE` `0.35s`, easing `EASE_OUT`. Only the breadcrumb `Home`/`الرئيسية` is wired; no other Hero node has a reaction.

| Prototype Hero frame | Clicked node | Destination frame | Destination |
| --- | --- | --- | --- |
| EN Desktop Dark `4255:4445` | Home `4255:4493` | `56:2916` | `▶ Desktop · EN · Dark` Home, 1440×900 |
| EN Desktop Light `4255:4607` | Home `4255:4645` | `56:3428` | `▶ Desktop · EN · Light` Home |
| EN Mobile Dark `4255:4749` | Home `4255:4776` | `61:6259` | `▶ Mobile · EN · Dark` Home |
| EN Mobile Light `4255:4887` | Home `4255:4904` | `61:6479` | `▶ Mobile · EN · Light` Home |
| AR Desktop Dark `4255:10974` | الرئيسية `4255:11022` | `56:3940` | `▶ Desktop · AR · Dark` Home |
| AR Desktop Light `4255:11136` | الرئيسية `4255:11176` | `56:4452` | `▶ Desktop · AR · Light` Home |
| AR Mobile Dark `4255:11278` | الرئيسية `4255:11305` | `61:6699` | `▶ Mobile · AR · Dark` Home |
| AR Mobile Light `4255:11428` | الرئيسية `4255:11447` | `61:6919` | `▶ Mobile · AR · Light` Home |

- The Home locale root route already exists in source (`src/app/[locale]/page.tsx`); link to it. Do not implement the prototype transition animation itself; standard Next.js navigation is sufficient. No Login route or auth behavior is created by this Hero handoff.

### 6.3 Verified Figma motion timeline (Hero — Figma evidence)

`get_motion_context` verified on all 8 prototype frames and on Hi-Fi frames (e.g., Hi-Fi EN Desktop Dark root `4303:58940` returned the same cohort). Every Login variant has **one** timeline cohort with `durationMs: 2000` and `loopMode: "loop"`. Animated nodes are `00 Header`, Hero `Eyebrow`, title line 1, title line 2, `Breadcrumb`, and (desktop only) `Vertical text`. **The Form section has zero animation nodes** (see form handoff).

All exported variants share the same motion arrays/easing/timing, except mobile omits `Vertical text`. Frame member node IDs:

| Prototype frame (root) | Page slot | Header | Eyebrow | Title line 1 | Title line 2 | Breadcrumb | Vertical text |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EN Desktop Dark `4255:4445` | 1440×381 | `4255:4446` | `4255:4488` | `4255:4490` | `4255:4491` | `4255:4492` | `4255:4496` |
| EN Desktop Light `4255:4607` | 1440×381 | `4255:4608` | `4255:4640` | `4255:4642` | `4255:4643` | `4255:4644` | `4255:4648` |
| EN Mobile Dark `4255:4749` | 390×225 | `4255:4752` | `4255:4771` | `4255:4773` | `4255:4774` | `4255:4775` | none |
| EN Mobile Light `4255:4887` | 390×225 | `4255:4890` | `4255:4899` | `4255:4901` | `4255:4902` | `4255:4903` | none |
| AR Desktop Dark `4255:10974` | 1440×436 | `4255:10975` | `4255:11017` | `4255:11019` (`دخول`) | `4255:11020` (`الأعضاء.`) | `4255:11021` | `4255:11025` |
| AR Desktop Light `4255:11136` | 1440×436 | `4255:11137` | `4255:11169` | `4255:11171` | `4255:11172` | `4255:11173` | `4255:11177` |
| AR Mobile Dark `4255:11278` | 390×258 | `4255:11281` | `4255:11300` | `4255:11302` | `4255:11303` | `4255:11304` | none |
| AR Mobile Light `4255:11428` | 390×258 | `4255:11431` | `4255:11440` | `4255:11442` | `4255:11443` | `4255:11444` | none |

**Exported keyframes** (duration 2000ms; all arrays repeat infinitely in the Figma export). Times are fractions of 2000ms; `ease` segments apply between keyframes.

| Element | Initial | Opacity keyframes (times → values) | Y keyframes (times → values) | Easing segments |
| --- | --- | --- | --- | --- |
| `00 Header` | opacity 0, y −16 | `[0, 0.25, 1]` → `[0, 1, 1]` | `[0, 0.25, 1]` → `[-16, 0, 0]` | `easeOut`, `linear` |
| `Eyebrow` | opacity 0, y 24 | `[0, 0.075, 0.375, 1]` → `[0, 0, 1, 1]` | `[0, 0.075, 0.425, 1]` → `[24, 24, 0, 0]` | `linear`, `easeOut`, `linear` |
| Title line 1 | opacity 0, y 24 | `[0, 0.115, 0.415, 1]` → `[0, 0, 1, 1]` | `[0, 0.115, 0.465, 1]` → `[24, 24, 0, 0]` | `linear`, `easeOut`, `linear` |
| Title line 2 | opacity 0, y 24 | `[0, 0.155, 0.455, 1]` → `[0, 0, 1, 1]` | `[0, 0.155, 0.505, 1]` → `[24, 24, 0, 0]` | `linear`, `easeOut`, `linear` |
| `Breadcrumb` | opacity 0, y 24 | `[0, 0.195, 0.495, 1]` → `[0, 0, 1, 1]` | `[0, 0.195, 0.545, 1]` → `[24, 24, 0, 0]` | `linear`, `easeOut`, `linear` |
| `Vertical text` | opacity 0 | `[0, 0.235, 0.535, 1]` → `[0, 0, 1, 1]` (no Y motion) | — | `linear`, `easeOut`, `linear` |

Converted absolute times (ms) for implementation: Eyebrow opacity begins at 150ms and completes at 750ms, Y completes at 850ms; Title line 1 starts 230ms, opacity completes 830ms, Y 930ms; Title line 2 starts 310ms, opacity 910ms, Y 1010ms; Breadcrumb starts 390ms, opacity 990ms, Y 1090ms; Vertical text starts 470ms, opacity completes 1070ms. Header would start immediately (0ms), opacity 500ms, y 500ms. All settle by ~2s before the looping export restarts.

**Critical interpretation:** the export uses `repeat: Infinity`, which would replay from opacity 0 every 2 seconds and make the Hero heading/breadcrumb blink/disappear continuously. That is unsuitable for a login page's primary heading and conflicts with content always remaining visible/usable. D-LH1 asks the owner to confirm one-shot entrance vs literal loop.

### 6.4 Implementer-owned motion execution (of verified Hero timeline)

- **Header timeline is NOT Hero scope.** The `00 Header` animated node belongs to the approved shared `Navbar` mounted by layout. Do not animate, clone, or reimplement the Navbar from `LoginHero`; preserve the approved shared-shell behavior. Implement only the in-scope Hero nodes (eyebrow → title lines → breadcrumb → vertical text).
- **Recommended execution (pending D-LH1):** play the verified Hero keyframes **once** on mount using CSS animations (opacity + translateY only, `transform`/`translate` GPU-friendly), with `animation-fill-mode: both` or equivalent starting/ending states so content ends fully visible. Do not introduce a dependency (GSAP/Framer Motion are not installed; adding one requires owner approval under `AGENTS.md` §13). If a tiny client island is needed for replay/visibility control, keep it minimal and clean up timers/observers on unmount; pure CSS is preferred for this entrance.
- **Reduced motion:** under `@media (prefers-reduced-motion: reduce)`, remove the entrance animations entirely and render all Hero content visible in its final state (opacity 1, translate 0). No looping/flashing; Marquee's existing reduced-motion treatment remains owned by the shared Marquee component.
- **RTL/responsive safety:** animate opacity/vertical translate only (no horizontal slide), so RTL/Arabic and EN behave identically; ensure transforms do not cause overflow/clipping of Arabic glyphs; keep content visible if animations fail to load (`animation-fill-mode`/base styles must not leave invisible content permanently). Marquee shared CSS handles its own RTL direction and reduced-motion behavior.
- **No Figma motion claims beyond the exported Hero timeline.** The Header timeline is reported as verified evidence but is out of scope to reimplement; any additional flourishes are implementation choices, not Figma-specified.

### 6.5 Accessibility requirements

- Use semantic `<section aria-labelledby>` (or equivalent) with the single page `<h1>` in the Hero; heading order starts at `<h1>` on the page. The Form follows with section-level heading(s), not another `<h1>`.
- Breadcrumb: `<nav aria-label>` with localized label; current page has `aria-current="page"`; separator `/` is `aria-hidden="true"`; Home is a real keyboard-focusable link with global focus-visible style preserved.
- Vertical text: decorative, `aria-hidden="true"`; mobile absent.
- Marquee inside Hero: shared component already exposes `role="group"` and localized `aria-label`; it is decorative marketing motion but accessible as a labeled group; do not duplicate hidden tracks for screen readers (shared component handles `aria-hidden` bands).
- Contrast: verify `text/muted` (`#8a8a8a` on `#0c0c0c`, `#6b6b6b` on `#f4f4f1`), accent text, and outline stroke in both themes. Do not lower existing focus-visible outline (`2px solid var(--accent-lime)`, offset 4px); verify visible against both Hero backgrounds.
- Motion: respect `prefers-reduced-motion`; never hide core heading/navigation permanently behind animation or JS failure.
- Keyboard: only the Home breadcrumb is interactive in Hero; tab order reaches it naturally in logical order in both EN/AR.

---

## 7. Asset inventory with verified local paths

**Hero requires no image, icon, font-file, video, or SVG assets.** Typography comes from `next/font` families already loaded in `src/app/[locale]/layout.tsx` (`Archivo` italic display, `Roboto`, `Space_Grotesk`, `Readex_Pro`, `Alexandria`). The Marquee is code/CSS only.

| Item | Figma slot / evidence | Local path / status |
| --- | --- | --- |
| Hero photography/icons | None in any of the 8 Hero frames | Not applicable — do not add imagery or icons |
| Hero decorative vertical text | Text node only (`4303:58981` / `4303:76598` etc.) | Text content, no asset |
| Shared Marquee | Shared design-system component, not a Figma Hero asset | Reuse `src/components/design-system/marquee.tsx` + existing `design-system.css`; no new asset |
| Login Panel photo (Form only) | Desktop Form Panel image hash `02ed2b1002160d4352ca5e20f51496052ba201c1`; documented in `login-form.md` | `public/images/login/login-panel.webp` verified exists (WebP 1536×1024, 74,790 bytes, SHA-256 `f05706c138c0bd70db7f10c4d6d414ab97aca40c0db68ba9e17a492d61e5a28b`); **not a Hero asset** |

- No Hero asset is missing, and no owner-supplied asset is needed for Hero. Temporary Figma asset URLs are not used.

---

## 8. Responsive behavior

Figma supplies Desktop (1440) and Mobile (390) only; tablet/intermediate values below are deliberate **derived implementation decisions (non-token)**, building on existing Hero conventions. Exact reference specs remain those in §2.

| Range | Layout | Typography / details |
| --- | --- | --- |
| ≥1440 (wide) | Section background full-bleed; inner content wrapper `max-width: 1440px` centered; padding `64px 80px 80px`; Row max-width 1280, single content column; desktop vertical edge text shown (EN right / AR left); Marquee full-width inside Hero | Exact desktop: eyebrow 13px; title 80px; breadcrumb 14px; vertical 12px |
| 1100–1439 (fluid desktop) | Inline padding `clamp(40px, 5.55vw, 80px)`; content max-width 1280 fluid; keep top/bottom `64px/80px`; vertical text kept only if it fits at edge without horizontal scroll/clipping (existing inner hero patterns often hide vertical text below 1100; hiding in 1100–1439 is acceptable if edge placement is unsafe — verify) | Title `clamp(56px, 5.56vw, 80px)` for both locales (retain AR 1.25 line-height and EN 0.92); eyebrow 13px; breadcrumb 14px |
| 768–1099 (tablet derived) | Single column centered with max-width ~800px; padding `48px 40px 64px`; no vertical text; Marquee inside Hero remains full-width | Title `clamp(48px, 6.5vw, 64px)` EN (0.92) / AR (1.25); eyebrow 13px; breadcrumb 14px; content left EN / right AR |
| ≤767 (mobile reference 390) | Exact mobile spacing: padding `28px 20px 40px`; content width `min(350px, 100%)` at 20px inline insets; VERTICAL stack gap 28, Col gap 18; vertical text hidden; Marquee composes below content inside Hero | Exact mobile: eyebrow 13px; title 44px / 0.92 EN and 44px / 1.25 AR; breadcrumb 14px; no vertical text |
| ≤360 (narrow guard) | Keep single-column; inline padding `clamp(16px, 5.13vw, 20px)`; allow natural wrapping/height growth; no fixed hero height | Title `clamp(38px, 11.3vw, 44px)` EN (still avoids overflow for `MEMBER`); AR keep 44px or clamp only if needed with lh 1.25; verify no clipped Arabic glyphs |

- **Height & Marquee:** do not hard-code Figma section heights (381/436/225/258) as `height`. The Hero content uses padding and natural flow; composing the mandatory shared Marquee inside Hero adds the shared component's own height (`c1-marquee` current CSS height 150px, lime band 80px), so the total Hero section will be taller than the Figma Hero frame and Form starts that much lower. This is the permanent owner-rule consequence (D-LH2), not a bug. Do not compensate by negative-margin overlapping Form.
- **No overflow:** `overflow-x: clip` on Hero/section wrapper if needed for edge vertical text/Marquee rotated bands; ensure vertical edge text never creates page-level horizontal scrolling and never clips glyphs.
- **Content order** is always eyebrow → title → breadcrumb; breadcrumb stays readable/wrappable in narrow widths; no hidden title lines.
- **Marquee shared behavior:** its internal height/directions/RTL/reduced-motion are controlled by `design-system.css`; do not add per-section overrides except optional scoped `className` for placement if approved.

---

## 9. RTL requirements

- Root (`html`) and section use `dir="rtl"` for Arabic; CSS uses logical properties (`padding-inline`, `margin-inline`, `text-align: start/end`, `inset-inline-*`) except where verified Figma positioning requires edge-specific values (EN right edge vs AR left edge vertical text).
- **Arabic layout is not a mechanical mirror:** Eyebrow/title/breadcrumb are right aligned; AR title uses Alexandria Black 80/125% desktop and 44/125% mobile (not italic/uppercase); AR vertical text sits at the left page edge (`x=44` raw node) and reads in its intended vertical orientation. Verify rendered reading direction visually, not just CSS mirroring.
- **Breadcrumb RTL:** data/logical order is `الرئيسية` (Home link) → `/` → `تسجيل الدخول` (current). With RTL flow, `الرئيسية` appears at the right (x≈122 in Figma frame) and `تسجيل الدخول` at the left (x≈0). The `/` is decorative `aria-hidden`; ensure no bidi reordering of slash/words. AR breadcrumb text is Readex Pro Medium 14px / 1.65, current `text/primary`, inactive/separator `text/muted`.
- **Mixed content:** `2026` in Arabic vertical text stays numeric and in order inside `تأسس 2026 · الرياض · عنان للاستدامة` (wrap/isolate digits if browser bidi shifts them; do not translate brand/city names); AR eyebrow includes Latin-style number `11` before the em dash — keep `11` at right start reading direction (`11 — تسجيل الدخول`) exactly as authored.
- **Arabic typography constraints:** no italic display, no forced uppercase, no negative letter-spacing; use Readex Pro for labels/body and Alexandria for display; preserve 1.25 line-height on AR display per verified Login frames and allow natural height so glyphs/descenders are not clipped.
- **Motion in RTL:** verified Hero animation uses opacity and vertical `y` only; it is direction-neutral, so it works unchanged in RTL. Stagger order remains logical content order (eyebrow → title line 1 → title line 2 → breadcrumb → vertical text). No horizontal slide that could look inverted or clip; test clipping at desktop/mobile in Arabic.
- **Marquee in RTL:** shared Marquee receives `locale="ar"`, sets `dir="rtl"`, reverses track animation direction per its CSS, includes Arabic copy; do not add a second direction reversal in Login. Verify its two/one bands and edge rotation do not cause clipping/overflow.
- **Vertical text:** decorative `aria-hidden`; desktop only; EN right edge `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` tracking +20%; AR left edge `تأسس 2026 · الرياض · عنان للاستدامة` tracking 0; verify writing-mode orientation and text direction in both locales.
- **Focus/navigation:** breadcrumb Home link is the only focusable Hero control; focus outline must be visible in RTL at the right side without clipping by section overflow.

---

## 10. Implementation notes

- **Files:** create Login section files only when implementation is approved: `src/components/login/login-hero.tsx` (server component; typed `en`/`ar` copy; can use `existsSync` only if an asset guard were needed — not needed for Hero) and `src/components/login/login-hero.module.css`. Page route/component (`src/app/[locale]/login/page.tsx` candidate) is **not** created in research and remains blocked on route owner decision (see shared-shell D1 and `login-form.md` §11). When approved, page renders Hero + Form inside `<main id="main-content">`; shared layout already supplies Navbar/GlobalCTA/SiteFooter once.
- **Do not duplicate shared shell:** never render `Navbar`, `GlobalCTA`, or `SiteFooter` in LoginHero/Login page. Note the C1 Login frame shows Form followed directly by Footer with no visible GlobalCTA band, while the permanent layout rule still mounts GlobalCTA once; do not remove it from layout or duplicate it.
- **Marquee integration:** inside Hero `<section>`:
  - render Hero content wrapper (`.frame`) first, then `<Marquee locale={locale} variant="about" />` (provisional; see D-LH2). Use existing component import `@/components/design-system/marquee`; do not copy CSS bands/animations into Login module. Its `className` may be used only if a scoped presentation need is approved; default shared styling preserves brand treatment.
  - The existing `Marquee` `variant="about"` hides the blue band and renders only lime; `frame="A"` is default. Confirm effective height and no overlap with Form; share this assumption with `login-form.md`.
- **Styling/tokens:** use `var(--bg-base)`, `var(--accent-text)`, `var(--text-primary)`, `var(--text-muted)` and existing font vars (`--font-display-family`, `--font-body-family`, `--font-label-family` or exact locale-specific families already loaded; inspect `globals.css` aliases before choosing). Scope direct values (padding 64/80/80, gap 56/28/24/18, title sizes 80/44, lh 0.92/1.25, tracking 16%/20%/0, stroke 1.5/1px, mobile 28/20/40) in the CSS module; do not promote to global tokens. Use `:global(html[lang="ar"])` / `[dir="rtl"]` overrides consistent with existing components.
- **Title outline technique:** transparent text fill + `-webkit-text-stroke` (or supported equivalent) with `paint-order`/line-height; verify in Chromium/other browsers and both themes. Ensure screen-reader text is intact (no aria-hidden on title). For Arabic, stroke thickness may render visually differently; verify against AR frame without clipping glyph edges.
- **Vertical text placement:** use approved inner-hero pattern (`writing-mode: vertical-rl`, rotation/position at page edge; EN right, AR left), not raw Figma x/y blindly; ensure it remains within/along Hero edge without causing horizontal scroll or clipping (D-LH3). Hide on mobile and (derived) below 1100/where edge placement cannot be safe.
- **Motion implementation:** implement verified in-scope keyframes (eyebrow, title line 1, title line 2, breadcrumb, vertical text) with pure CSS keyframes / transitions (no new dependency) recommended as one-shot; never animate shared Header. Use `@media (prefers-reduced-motion: reduce)` to disable animations and show final visible state immediately. Clean up any JS timers/observers if used. Do not leave content invisible if CSS animation fails; base styles should be final-visible with animation defined to start from initial keyframe (`animation-fill-mode: both` but no permanent `opacity:0` base).
- **Interaction:** breadcrumb Home is a next-intl `Link` to `/` (locale Home). No other Hero controls; no forms; no drag hook import; no custom pointer/touch logic. Prototype transition animation is not implemented; standard navigation only.
- **Accessibility:** section labeled; one `<h1>`; breadcrumb `<nav>` with localized label and `aria-current`; vertical text `aria-hidden`; focus-visible retained; contrast checked both themes; RTL logical layout; reduced motion respected.
- **Do not touch:** shared shell/Navbar/Footer/GlobalCTA/ThemeProvider/Marquee implementation, existing approved pages/sections, `globals.css` tokens, dependencies/lockfiles, config, generated artifacts, or concurrent uncommitted owner work. Do not add preview/demo routes or fake Login/Register/Forgot routes.
- **Verification commands after implementation:** `npm run lint`, `npx tsc --noEmit`, `npm run build`; because Login route/page is not yet approved/created, the owning implementation task must confirm route availability before browser QA. Record exact outcomes and any sandbox/environment failures honestly.

---

## 11. Unresolved owner decisions

### D-LH1 — Verified 2-second looping Hero timeline: play once or loop?

**Verified fact:** Figma `get_motion_context` exports `durationMs: 2000`, `repeat: Infinity` / `loopMode: "loop"` for `00 Header`, eyebrow, both title lines, breadcrumb, and desktop vertical text on all 8 Login frames. Looping would reset opacity to 0 every 2 seconds, making the `<h1>`/breadcrumb disappear/flicker continuously on a functional login page. The Header node also belongs to shared Navbar, not Hero.

**Options:**
1. **Recommended:** Play only the in-scope Hero keyframes **once** on mount (matching exported timing/easing/arrays for one 2s cycle), ending with all content fully visible; leave shared Header/Navbar behavior to its approved shared implementation.
2. Literal loop of all exported nodes (including Header) exactly as Figma exports — continuous 2s repetition/flicker; poor usability/accessibility; would require reimplementing shared Header (not allowed).
3. Loop only Hero non-heading nodes — still makes heading vanish every 2s; not recommended.
4. No Hero entrance and keep static — conflicts with mandatory animation rule and ignores verified evidence.

**Provisional assumption:** Option 1 (one-shot verified Hero entrance; shared Header untouched).
**Impact:** animation behavior/usability/accessibility; one-shot keeps content stable while honoring verified motion.

### D-LH2 — Mandatory shared Marquee presentation inside a Login Hero with no Figma Marquee frame

**Verified fact:** Figma Login frames contain `Header → Hero → Form → Footer` and no Marquee frame anywhere in Login. Permanent owner rule (`AGENTS.md` §1/§8, `DESIGN_SYSTEM.md` §6) requires reusing existing `Marquee` inside every page Hero. Shared component currently supports `variant="default"` (blue+lime bands) and `variant="about"` (single lime band) and fixed `.c1-marquee` height 150px.

**Options:**
1. **Recommended:** Compose existing `<Marquee locale={locale} variant="about" />` inside Login Hero after the Hero content frame, before Form (single lime band, same as approved inner-page heroes), adding the shared Marquee height to the Hero/page (Login page becomes taller than the Figma Login frame by the Marquee height). No fork/new component.
2. Use existing `variant="default"` (blue+lime bands) inside Hero — stronger brand band but differs from inner-page Hero convention; still not in Figma Login frame.
3. Defer Login Marquee until owner provides a Login-specific Marquee frame/composition — would violate current permanent owner rule if shipped without any Marquee; not recommended.
4. Overlay/offset Marquee to keep exact Figma page height — risks overlap/clipping with Form and distorts shared band; not recommended.

**Provisional assumption:** Option 1 with `variant="about"` and default `frame="A"`, placed inside Hero after `.frame`.
**Impact:** visual match to Figma Login height, page vertical rhythm, shared Marquee consistency; must be coordinated with `login-form.md` responsive flow and owner acceptance.

### D-LH3 — Desktop vertical text raw Figma geometry anomaly/clipping

**Verified fact:** Desktop-only vertical text nodes are rotated `-90` with raw node positions (EN 1396,420 width331×18; AR 44,420 width203×20) inside frames with `clipsContent: true`; the rotated bounds audit flagged out-of-frame/edge inconsistency, and the node y-position appears inherited from taller inner-page Hero templates. No Figma screenshot/export was available due view-only permissions to visually confirm rendered placement.

**Options:**
1. **Recommended:** Use the proven approved inner-page Hero implementation pattern: place decorative vertical text along the page edge (EN right edge, AR left edge), vertically oriented/readable, within a safe visible area of the Hero; hide below desktop/below 1100 if edge placement cannot be guaranteed without clipping; verify visually against C1 frames during implementation QA with owner acceptance.
2. Reproduce raw Figma node coordinates/rotation literally — risks clipping/out-of-frame text or horizontal overflow; not recommended.
3. Omit desktop vertical text entirely — loses a verified decorative element present in all 4 desktop variants; not recommended.

**Provisional assumption:** Option 1 (edge-aligned decorative text from same copy/fonts/colors; desktop only; `aria-hidden`).
**Impact:** visual fidelity of desktop Hero edges; if owner supplies a rendered reference/screenshot, adjust exact placement accordingly.

### Reference — Shared-shell route decision (not Hero-internal)

The Login route candidate `/${locale}/login` and the actual auth flow remain blocked on shared-shell owner decision D1 and Login Form decisions in `research/login/login-form.md` §11. This Hero handoff does not create or approve a route; the existing Home route (`/${locale}`) is used only for the breadcrumb link.

---

## 12. Acceptance criteria

- [ ] **C1-only coverage:** Hero implemented for EN/AR × Desktop/Mobile × Dark/Light from C1 Login frames (`4303:58970`/`4303:59106`/`4303:59221`/`4303:59332`/`4303:76587`/`4303:76723`/`4303:76838`/`4303:76949` etc.); no C2/C3 evidence, copy, or assets.
- [ ] **Exact copy:** eyebrow `11 — LOGIN` / `11 — تسجيل الدخول`; title `MEMBER` + `LOGIN.` / `دخول` + `الأعضاء.` (including periods); breadcrumb `Home` / `/` / `Login` / `الرئيسية` / `/` / `تسجيل الدخول`; desktop vertical `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` / `تأسس 2026 · الرياض · عنان للاستدامة`; AR authored words/punctuation exact.
- [ ] **Layout specs:** Desktop Hero content padding `64px 80px 80px`, Row gap 56, Col gap 24; Mobile padding `28px 20px 40px`, Row gap 28, Col gap 18; widths 1280 desktop / 350 mobile at 20px inline padding; section heights naturally match measured content (EN 381/225, AR 436/258 for content frame before optional shared Marquee extension).
- [ ] **Typography:** EN Archivo Black Italic 80/0.92 desktop & 44/0.92 mobile; AR Alexandria Black 80/1.25 desktop & 44/1.25 mobile; eyebrow Space Grotesk Medium 13/1.5 +16% tracking EN vs Readex Pro Medium 13/1.65 tracking 0 AR; breadcrumb Roboto Medium 14/1.5 vs Readex Pro Medium 14/1.65; vertical text 12px tracking 20/0 desktop only; no italic/uppercase/negative tracking on Arabic.
- [ ] **Title treatment:** line 1 transparent fill with outside stroke `text/primary` (1.5px desktop, 1px mobile EN & AR); line 2 fill `accent/text`; legible/visible in Dark and Light; one semantic `<h1>`.
- [ ] **Theme:** Hero background `bg/base` `#0c0c0c` Dark / `#f4f4f1` Light; eyebrow/title line 2 `accent/text` `#d3fe31` Dark / `#0052cc` Light; outline `text/primary`; inactive breadcrumb/vertical `text/muted` `#8a8a8a` / `#6b6b6b`; current breadcrumb `text/primary`; geometry/copy unchanged between themes.
- [ ] **Breadcrumb:** semantic `<nav>` localized label; Home link navigates to existing locale Home route; separator decorative; current has `aria-current="page"`; AR renders `الرئيسية` rightmost, `/` middle, `تسجيل الدخول` leftmost; focus-visible visible in both locales/themes.
- [ ] **Mandatory Marquee:** existing `src/components/design-system/marquee.tsx` reused **inside** Hero (not after it, not forked), with `locale`, RTL direction, reduced-motion behavior, and owner-approved presentation (D-LH2); no duplicated bands/animation logic; no overlap with Form.
- [ ] **Global shared shell:** Navbar/GlobalCTA/SiteFooter only via `src/app/[locale]/layout.tsx`; no duplicates in Hero/page; approved shared shell preserved.
- [ ] **Motion:** in-scope Hero entrance uses verified keyframes/timing/easing (D-LH1: one-shot recommended) without reimplementing shared Header; meaningful stagger and no permanent hidden content; `prefers-reduced-motion` renders static fully visible content; animation cleanup/no console errors; no new dependencies.
- [ ] **RTL:** `dir="rtl"` and logical CSS; AR alignment/typography/breadcrumb order/vertical edge placement correct; mixed `2026`/`11` bidi-safe; EN unaffected; tested independently at Desktop and Mobile in both themes.
- [ ] **Responsive:** no horizontal scroll, overlap, clipped text/glyphs, or broken layout at 320/360/375/390/414/750/768/820/1024/1100/1280/1366/1440/1920+ in EN/AR and Dark/Light; vertical text hides safely on mobile/intermediate as planned; Marquee extension does not break page rhythm.
- [ ] **Assets/accessibility:** no Hero assets missing; typography from existing next/font; decorative vertical text `aria-hidden`; contrast checked in both themes; focus-visible preserved; no horizontal drag hook/custom drag logic added.
- [ ] **Verification evidence recorded:** `npm run lint`, `npx tsc --noEmit`, `npm run build` exact results (or honest environment failures); browser/manual inspection widths/locales/themes/motion/reduced-motion; owner resolves D-LH1–D-LH3 and route/shared-shell dependencies before implementation.
