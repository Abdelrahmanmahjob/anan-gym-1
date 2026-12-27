# C1 Register — 01 Hero Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, dependency, or Figma mutations; the only repository addition is the verified research Panel asset referenced under Form).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-27.
**Handoff status:** Complete for research. No Hero image assets are required. Implementation still depends on the owner decisions in §11 (notably the verified 2-second looping motion interpretation and composing the mandatory shared Marquee inside a Register Hero frame that has no Marquee frame in Figma).

**Authoritative rules:** `AGENTS.md` and `DESIGN_SYSTEM.md`. The global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must never be re-created inside this Hero. The existing `src/components/design-system/marquee.tsx` must be reused **inside** this Hero; no replacement Marquee or duplicated animation logic is permitted. Every section must receive an intentional animation treatment with `prefers-reduced-motion` support. No horizontal drag interaction exists in Register Hero; `src/hooks/use-horizontal-drag.ts` is not applicable and no custom drag logic may be added. No Concept 2/3 evidence, copy, or assets were inspected or used.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **Register** page, **`01 Hero`** section only, across all 8 referenced variants: EN/AR × Desktop (1440) / Mobile (390) × Dark / Light.
- Hi-Fi page roots: EN page `2:11`, AR page `2:12`. Prototype page: `48:2`.
- Hero layout, typography, exact EN/AR copy, Dark/Light token mapping, breadcrumb, desktop-only vertical text, prototype interaction, verified Figma motion timeline, mandatory shared Marquee composition, responsive/RTL plan, accessibility, and verification requirements.
- The Register Hero has **no photography, icons, or decorative SVG assets** in Figma.

### 1.2 Out of scope

- Register `02 Form` — separate handoff `research/register/register-form.md` (including its verified `public/images/register/register-panel.webp` asset, fields, password eye controls, consent checkbox, submit button, sign-in row, back controls, validation gaps, and Form motion). Note: Hero's mandatory Marquee extension increases Hero section height and therefore shifts Form's vertical start position relative to the raw Figma frame; Form flows naturally after Hero and must not compensate with negative margins.
- Shared `00 Header`, `GlobalCTA`, and `Footer` — mounted once by the shared locale layout; never re-created in Register. The C1 Register frame shows `Header → Hero → Form → Footer` and no separate GlobalCTA band, but the permanent shared-layout rule still mounts GlobalCTA once for every page; do not add or remove shell elements inside Register.
- Shared Marquee internals (`src/components/design-system/marquee.tsx`) — reuse only, do not fork or redesign; its presentation inside Register Hero is a decision in §11 (D-RH2).
- No horizontal dragging exists in Hero; `src/hooks/use-horizontal-drag.ts` is not applicable. No forms are in Hero.
- No Concept 2/3 nodes/copy/assets/interactions; no Figma mutations; no source, config, route, or dependency changes in this research task.

### 1.3 Evidence method

- Figma MCP `use_figma` read-only Plugin API for node geometry, fills/strokes, typography, constraints, prototype reactions, and node trees; C1 Hi-Fi frames on pages `2:11`/`2:12` and their prototype duplicates on page `48:2`.
- All 8 prototype duplicates verified to match Hi-Fi Hero geometry and copy. Prototype-vs-Hi-Fi root differences are limited to frame position/name and shared Header theme-toggle icon state; Hero/Form geometry and copy are identical.
- Light vs Dark geometry and copy parity verified for all Hero variants; theme differences are color bindings only (see §4).
- `get_motion_context` (recursive) run on all 8 Hi-Fi frame roots and all 8 prototype frames: every Register frame has **one** 2000ms looping timeline covering `00 Header`, Hero `Eyebrow`, title line 1, title line 2, `Breadcrumb`, and desktop-only `Vertical text`; **Form nodes have zero animation**. Hero details are recorded in §6.3. No temporary Figma asset URLs are used or recorded.

### 1.4 Hi-Fi page and Hero frame table (all 8 variants)

| Locale / viewport / theme | Hi-Fi page frame | `01 Hero` frame | Hero size | Hero y in page | Vertical text |
| --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:59561` | `4303:59591` | 1440×381 | y=99 | Yes (`4303:59602`) |
| EN Desktop Light | `4303:59715` | `4303:59745` | 1440×381 | y=99 | Yes (structure mirrors Dark) |
| EN Mobile Dark | `4303:59869` | `4303:59878` | 390×225 | y=118 (status 47 + header 71) | None |
| EN Mobile Light | `4303:59998` | `4303:60007` | 390×225 | y=118 | None |
| AR Desktop Dark | `4303:77178` | `4303:77208` | 1440×436 | y=101 | Yes (`4303:77219`) |
| AR Desktop Light | `4303:77332` | `4303:77362` | 1440×436 | y=101 | Yes (structure mirrors Dark) |
| AR Mobile Dark | `4303:77486` | `4303:77495` | 390×258 | y=118 | None |
| AR Mobile Light | `4303:77615` | `4303:77624` | 390×258 | y=118 | None |

**Hi-Fi section wrapper frames:** EN `4303:59560` (contains Desktop Dark `4303:59561`, Desktop Light `4303:59715`, Mobile Dark `4303:59869`, Mobile Light `4303:59998`); AR `4303:77177` (contains Desktop Dark `4303:77178`, Desktop Light `4303:77332`, Mobile Dark `4303:77486`, Mobile Light `4303:77615`).

**Prototype duplicates (page `48:2`):** EN section `4255:5004` → Desktop Dark `4255:5005`, Desktop Light `4255:5185`, Mobile Dark `4255:5345`, Mobile Light `4255:5501`; AR section `4255:11545` → Desktop Dark `4255:11546`, Desktop Light `4255:11726`, Mobile Dark `4255:11886`, Mobile Light `4255:12054`.

### 1.5 Internal Hero node structure (Dark frames; Light mirrors structure)

**EN Desktop Dark `4303:59591`**
- Frame `4303:59591` (1440×381): VERTICAL auto-layout, gap 0, padding 64/80/80/80, fill `#0c0c0c` (`bg/base`).
- Row `4303:59592` (1280×237 at x=80, y=64): HORIZONTAL auto-layout, gap 56, padding 0, counter-axis centered.
  - Col `4303:59593` (1280×237): VERTICAL auto-layout, gap 24, padding 0.
    - Eyebrow `4303:59594` (115×20 at 0,0): `12 — REGISTER`.
    - Title frame `4303:59595` (1280×148 at y=44): VERTICAL auto-layout, gap 0.
      - Title line 1 `4303:59596` (1280×74): `JOIN` (transparent fill, 1.5px outside stroke `#fcfcfc`).
      - Title line 2 `4303:59597` (1280×74): `US.` (fill `#d3fe31`).
    - Breadcrumb `4303:59598` (117×21 at y=216): HORIZONTAL auto-layout, gap 10, counter-axis centered.
      - `Home` `4303:59599` (38×21, fill `#8a8a8a`).
      - `/` `4303:59600` (6×21, fill `#8a8a8a`).
      - `Register` `4303:59601` (53×21, fill `#fcfcfc`).
- Vertical text `4303:59602` (331×18 at raw x=1396, y=420, rotation −90): `EST. 2026 · RIYADH · ANAN SUSTAINABILITY`.

**EN Mobile Dark `4303:59878`**
- Frame `4303:59878` (390×225 at y=118): padding 28px top, 20px inline, 40px bottom.
- Row: VERTICAL auto-layout, gap 28 (350px content width at 20px inline insets).
- Col: VERTICAL auto-layout, gap 18.
  - Eyebrow `4303:59881` (`12 — REGISTER`; animated node ID verified).
  - Title frame: 350×80, two lines; line 1 `4303:59883` (`JOIN`, 44px / 92%); line 2 `4303:59884` (`US.`, 44px / 92%).
  - Breadcrumb `4303:59885` (`Home` / `/` / `Register`), y≈136 within Col stack.
- No vertical text on mobile.

**AR Desktop Dark `4303:77208`**
- Frame `4303:77208` (1440×436): VERTICAL auto-layout, gap 0, padding 64/80/80/80, fill `#0c0c0c` (`bg/base`).
- Row `4303:77209` (1280×292 at x=80, y=64): HORIZONTAL auto-layout, gap 56, padding 0, counter-axis centered.
  - Col `4303:77210` (1280×292): VERTICAL auto-layout, gap 24, padding 0, counter-axis right (`MAX`).
    - Eyebrow `4303:77211` (83×21 at x=1197, y=0): `12 — التسجيل`; Readex Pro Medium 13/165%, right aligned, fill `#d3fe31`.
    - Title frame `4303:77212` (1280×200 at y=45): VERTICAL auto-layout, gap 0.
      - Title line 1 `4303:77213` (1280×100): `انضم` (transparent fill, 1.5px outside stroke `#fcfcfc`).
      - Title line 2 `4303:77214` (1280×100): `إلينا.` (fill `#d3fe31`).
    - Breadcrumb `4303:77215` (135×23 at x=1145, y=269): HORIZONTAL auto-layout, gap 10, counter-axis centered.
      - Visual Figma child order left→right: current `التسجيل` `4303:77216` (54×23, fill `#fcfcfc`), `/` `4303:77217` (8×23, fill `#8a8a8a`), `الرئيسية` `4303:77218` (53×23, fill `#8a8a8a`). Logical RTL reading order is `الرئيسية` → `/` → `التسجيل`.
- Vertical text `4303:77219` (203×20 at raw x=44, y=420, rotation −90): `تأسس 2026 · الرياض · عنان للاستدامة`.

**AR Mobile Dark `4303:77495`**
- Frame `4303:77495` (390×258 at y=118): padding 28px top, 20px inline, 40px bottom.
- Row: VERTICAL auto-layout, gap 28 (350px content width at 20px inline insets).
- Col: VERTICAL auto-layout, gap 18, right aligned.
  - Eyebrow `4303:77498` (`12 — التسجيل`; animated node ID verified).
  - Title frame `4303:77499` (350×110): line 1 `4303:77500` (`انضم`, 44px / 125%); line 2 `4303:77501` (`إلينا.`, 44px / 125%).
  - Breadcrumb `4303:77502` (`الرئيسية` / `/` / `التسجيل` in logical RTL reading order).
- No vertical text on mobile.

**Known Light nodes:** EN Desktop Light Hero `4303:59745`; EN Mobile Light Hero `4303:60007`; AR Desktop Light Hero `4303:77362`; AR Mobile Light Hero `4303:77624`. Geometry, sizes, spacing, and copy mirror the Dark frames; only theme color bindings differ. Animated child IDs for Light frames are listed in §6.3.

---

## 2. Desktop and Mobile specifications

All values are **direct Figma measurements** unless explicitly identified as a Figma Variable/token. Exact copy strings are in §3.1.

### 2.1 Desktop (1440px)

| Property | EN Desktop (`4303:59591` Dark / `4303:59745` Light) | AR Desktop (`4303:77208` Dark / `4303:77362` Light) |
| --- | --- | --- |
| Section frame | 1440×381; background `bg/base` (Dark `#0c0c0c` / Light `#f4f4f1`, verified bound) | 1440×436; background `bg/base` (Dark `#0c0c0c` / Light `#f4f4f1`, verified bound) |
| Padding | 64px top, 80px inline, 80px bottom (auto-layout) | 64px top, 80px inline, 80px bottom |
| Row | 1280×237 at (80, 64); HORIZONTAL auto-layout; itemSpacing 56; counter-axis centered | 1280×292 at (80, 64); HORIZONTAL auto-layout; itemSpacing 56; counter-axis centered |
| Col | VERTICAL auto-layout; gap 24; width 1280 | VERTICAL auto-layout; gap 24; width 1280; counter-axis right (`MAX`) |
| Eyebrow | `12 — REGISTER`; Space Grotesk Medium 13px / 150%; letter-spacing +16%; LEFT; `accent/text` | `12 — التسجيل`; Readex Pro Medium 13px / 165%; letter-spacing 0; RIGHT; `accent/text` |
| Title | 1280×148; two lines stacked, gap 0; Archivo Black Italic 80px / 92%; LEFT | 1280×200; two lines stacked, gap 0; Alexandria Black 80px / 125%; RIGHT |
| Title line 1 | `JOIN` `4303:59596`; transparent fill with 1.5px **outside** stroke `text/primary` (Dark `#fcfcfc` / Light `#0c0c0c`) | `انضم` `4303:77213`; transparent fill with 1.5px **outside** stroke `text/primary` |
| Title line 2 | `US.` `4303:59597`; solid fill `accent/text` (Dark `#d3fe31` / Light `#0052cc`) | `إلينا.` `4303:77214`; solid fill `accent/text` |
| Breadcrumb | 117×21 at y=216; HORIZONTAL gap 10, centered; Roboto Medium 14px / 150%; `Home` and `/` `text/muted`; current `Register` `text/primary` | 135×23 at (1145, 269); HORIZONTAL gap 10, centered; Readex Pro Medium 14px / 165%; `الرئيسية` and `/` `text/muted`; current `التسجيل` `text/primary`; right aligned |
| Vertical decorative text | `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` `4303:59602`; Space Grotesk Medium 12px / 150%; tracking +20%; `text/muted`; node 331×18, rotation −90, raw node position (1396, 420) | `تأسس 2026 · الرياض · عنان للاستدامة` `4303:77219`; Readex Pro Medium 12px / 165%; tracking 0; `text/muted`; node 203×20, rotation −90, raw node position (44, 420) |

**Vertical text geometry caution (must verify visually in implementation):** both desktop vertical text nodes carry `rotation: -90` in Figma, and the raw node boxes/positions do not map directly to a simple CSS `left/right/top` pair. The rotated bounds audit flagged an out-of-frame/edge anomaly; the parent Hero frame has `clipsContent: true`. The same project pattern in approved inner-page heroes places this decorative line along the page edge (EN right edge, AR left edge) using vertical writing mode. Do **not** copy raw `x=1396` / `x=44`, `y=420` directly or clip the text below the Hero/desktop boundary; reproduce the verified edge-aligned visual placement and verify at 1440/1280/1100 in both locales/themes (see D-RH3).

### 2.2 Mobile (390px)

| Property | EN Mobile (`4303:59878` Dark / `4303:60007` Light) | AR Mobile (`4303:77495` Dark / `4303:77624` Light) |
| --- | --- | --- |
| Section frame | 390×225; `bg/base` | 390×258; `bg/base` |
| Padding | 28px top, 20px inline, 40px bottom | 28px top, 20px inline, 40px bottom |
| Row | 350px width at (20, 28); VERTICAL auto-layout; gap 28 | 350px width at (20, 28); VERTICAL auto-layout; gap 28 |
| Col | VERTICAL gap 18; width 350 | VERTICAL gap 18; width 350; right aligned |
| Eyebrow | `12 — REGISTER`; Space Grotesk Medium 13px / 150%; tracking +16%; `accent/text` | `12 — التسجيل`; Readex Pro Medium 13px / 165%; tracking 0; `accent/text` |
| Title | 350×80; Archivo Black Italic 44px / 92%; line 1 outside stroke 1px `text/primary`; line 2 fill `accent/text` | 350×110; Alexandria Black 44px / 125%; line 1 outside stroke 1px `text/primary`; line 2 fill `accent/text` |
| Breadcrumb | 117×21 at y≈136; same styles/colors as desktop | 135×23 at y≈167, right aligned; same styles/colors as desktop |
| Vertical text | None (omitted from mobile frames and mobile motion timeline) | None |

**Important mobile stacking:** mobile Hero has no visual/photo column; content is only eyebrow → title → breadcrumb inside a single vertical flow (gap 18) within a vertical Row (gap 28). Use natural flow/padding, not fixed heights.

---

## 3. EN and AR differences

### 3.1 Exact copy (authored independently per C1 frame — not mechanically translated)

| Element | English | Arabic |
| --- | --- | --- |
| Eyebrow | `12 — REGISTER` | `12 — التسجيل` |
| Title line 1 | `JOIN` | `انضم` |
| Title line 2 | `US.` | `إلينا.` |
| Breadcrumb home | `Home` | `الرئيسية` |
| Breadcrumb separator | `/` | `/` |
| Breadcrumb current page | `Register` | `التسجيل` |
| Vertical decorative text (desktop only) | `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` | `تأسس 2026 · الرياض · عنان للاستدامة` |

Notes:
- Keep exact punctuation: `US.` and `إلينا.` include the period; `12 — REGISTER` / `12 — التسجيل` use an em dash; vertical text uses middle dots `·`.
- Keep `2026` as Latin digits inside the Arabic vertical copy; do not translate or substitute the authored Arabic wording (`عنان للاستدامة`) or the English brand line `ANAN SUSTAINABILITY`.
- Breadcrumb `Home`/`الرئيسية` is a link to the Home page; `Register`/`التسجيل` is the current page (not a link). In AR, logical DOM order must render `الرئيسية` rightmost → `/` → `التسجيل` leftmost, matching verified Figma child x positions (`التسجيل` x=0 within its 135px breadcrumb, `/` x=64, `الرئيسية` x=82).

### 3.2 Typography and layout differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Eyebrow font | Space Grotesk Medium 13px / 150%, tracking +16% | Readex Pro Medium 13px / 165%, tracking 0 |
| Display font | Archivo Black Italic; 80px desktop / 44px mobile; lh 92%; no uppercase transform applied by CSS (text authored uppercase) | Alexandria Black; 80px desktop / 44px mobile; lh 125% (1.25, directly measured in C1 Register frame — not 1.18); no italic, no uppercase transform, no negative letter-spacing |
| Alignment | LEFT; breadcrumb centered inside its item but Col left | RIGHT; breadcrumb right aligned |
| Title heights | 148px desktop / 80px mobile | 200px desktop / 110px mobile |
| Breadcrumb font | Roboto Medium 14px / 150% | Readex Pro Medium 14px / 165% |
| Vertical text | Page right edge; Space Grotesk Medium 12px / 150%, tracking +20% | Page left edge; Readex Pro Medium 12px / 165%, tracking 0 |
| Section height | 381 desktop / 225 mobile | 436 desktop / 258 mobile (taller because of Arabic display line-height) |

---

## 4. Dark and Light differences

The Register Hero is **theme-aware** in both themes: background and all text/outline colors use semantic theme tokens. Geometry and copy are identical between Dark and Light, verified via Light/Dark frame node fills and variable bindings.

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
- Shared Navbar/Footer mounted by layout remain theme-aware using their approved behavior; do not restyle them for Register.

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
- Allow natural line height/height for Arabic; do not fix the title container to 148px/80px/200px/110px heights that could clip Arabic ascenders/descenders. The measured heights in Figma are outcomes of line-height, not hard constraints.
- Every page has exactly one `<h1>` (this Hero); the shared Navbar does not include an `<h1>`. Form uses section-level headings, not another `<h1>`.

---

## 6. Components and interactions

### 6.1 Reuse, component shape, and mandatory shared elements

- **Global shell:** `Navbar`, `GlobalCTA`, and `SiteFooter` are mounted once in `src/app/[locale]/layout.tsx` for the composed page. Do not render them inside `RegisterHero` or `RegisterForm`. The Navbar's Login/Join controls remain as implemented in the approved shared component; do not modify them for Register.
- **Existing shared Marquee — mandatory inside this Hero:** `src/components/design-system/marquee.tsx` must be reused inside the Register Hero section. Current API verified: `Marquee({ locale, frame = "A", className, variant = "default" })`; `variant="default"` renders a blue band + lime band; `variant="about"` renders only the lime band (with extra repeated lime cycles) matching approved inner-page heroes. It renders `role="group"` with localized `aria-label`, `dir="rtl"` for Arabic, class `c1-marquee` (current shared CSS height 150px desktop / 90px mobile, lime band positioned at top 70px desktop / 42px mobile), and CSS-only drift animations (34s blue / 30s lime, RTL direction reversal) with reduced-motion rules in `design-system.css`.
- **Important C1 Register mismatch:** the Figma Register frames contain **no Marquee frame at all** between Hero and Form. The permanent owner rule (`AGENTS.md` §1/§8, `DESIGN_SYSTEM.md` §6) still requires reusing the existing Marquee inside every page Hero. See D-RH2; provisional plan is to render `<Marquee locale={locale} variant="about" />` inside the Hero `<section>` after the Hero content frame, before Form, adding the shared Marquee height below the 381/436px desktop (225/258px mobile) Hero content. Never fork the Marquee or re-implement its bands/animation.
- **Suggested section files:** `src/components/register/register-hero.tsx` (default server component with typed `en`/`ar` copy) + `src/components/register/register-hero.module.css`. This is a new folder/component pattern; do not alter existing approved sections. If motion requires client behavior, keep only a minimal client island or use CSS keyframes (the verified entrance can be pure CSS; see §6.4).
- **Breadcrumb:** semantic `<nav aria-label>` with localized label (e.g., `Breadcrumb` / `مسار التنقل` as an accessible label; copy is scaffold, not visible text) and an ordered list or inline flow; `Home`/`الرئيسية` as next-intl `Link` to the existing locale Home route (`/` via `@/i18n/navigation`, rendering `/${locale}`), `/` separator `aria-hidden="true"`, current page `aria-current="page"`. Prototype confirms Home navigates to the locale Home frame; use the existing Home route only (no new route invented).
- **Vertical text:** decorative desktop-only text; render as `<p aria-hidden="true">` (or equivalent decorative element) with `writing-mode: vertical-rl` / rotation treatment matching approved inner heroes. It is not an interactive or landmark element.
- **No buttons/icons/photos** exist in this Hero; no `Button`, `next/image`, social, WhatsApp, or currency components are used here.

### 6.2 Verified prototype interactions

All prototype interactions use `NAVIGATE`, transition `DISSOLVE` `0.35s`, easing `EASE_OUT`. Only the breadcrumb Home/`الرئيسية` is wired inside Hero; no other Hero node has a reaction.

| Prototype Hero frame | Clicked node | Destination frame | Destination |
| --- | --- | --- | --- |
| EN Desktop Dark `4255:5005` | Home `4255:5053` | `56:2916` | `▶ Desktop · EN · Dark` Home, 1440×900 |
| EN Desktop Light `4255:5185` | Home `4255:5223` | `56:3428` | `▶ Desktop · EN · Light` Home |
| EN Mobile Dark `4255:5345` | Home `4255:5372` | `61:6259` | `▶ Mobile · EN · Dark` Home |
| EN Mobile Light `4255:5501` | Home (same Hero breadcrumb) | `61:6479` | `▶ Mobile · EN · Light` Home |
| AR Desktop Dark `4255:11546` | الرئيسية (Hero breadcrumb) | `56:3940` | `▶ Desktop · AR · Dark` Home |
| AR Desktop Light `4255:11726` | الرئيسية (Hero breadcrumb) | `56:4452` | `▶ Desktop · AR · Light` Home |
| AR Mobile Dark `4255:11886` | الرئيسية (Hero breadcrumb) | `61:6699` | `▶ Mobile · AR · Dark` Home |
| AR Mobile Light `4255:12054` | الرئيسية (Hero breadcrumb) | `61:6919` | `▶ Mobile · AR · Light` Home |

- The Home locale root route already exists in source (`src/app/[locale]/page.tsx`, plus `src/app/[locale]/home` in the current working tree); link to the existing Home route only. Do not implement the prototype transition animation itself; standard Next.js navigation is sufficient. No Register route or auth behavior is created by this Hero handoff.
- Form-level prototype reactions (Submit `Create account` → Home demo frame; `Sign in` → Login frames; no reactions on back/eye/checkbox/terms/inputs) are documented in `research/register/register-form.md` §6.2 and must not be implemented as real auth/registration without owner approval.

### 6.3 Verified Figma motion timeline (Hero — Figma evidence)

`get_motion_context` verified on all 8 Hi-Fi frame roots and all 8 prototype Register frames: every variant has **one** timeline cohort with `durationMs: 2000` and `loopMode: "loop"`. Animated nodes are `00 Header`, Hero `Eyebrow`, title line 1, title line 2, `Breadcrumb`, and desktop-only `Vertical text`. **Form nodes have zero animation** (Form frames `get_motion_context` returned no nodes; see Form handoff).

All exported variants share the same motion arrays/easing/timing as the C1 Login timeline (verified matching pattern), except mobile omits `Vertical text`. Frame member node IDs (all prefixed `4303:`):

| Hi-Fi Register frame (root) | Page slot | Header | Eyebrow | Title line 1 | Title line 2 | Breadcrumb | Vertical text |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EN Desktop Dark `4303:59561` | 1440×381 | `4303:59562` | `4303:59594` | `4303:59596` (`JOIN`) | `4303:59597` (`US.`) | `4303:59598` | `4303:59602` |
| EN Desktop Light `4303:59715` | 1440×381 | `4303:59716` | `4303:59748` | `4303:59750` | `4303:59751` | `4303:59752` | `4303:59756` |
| EN Mobile Dark `4303:59869` | 390×225 | `4303:59872` | `4303:59881` | `4303:59883` | `4303:59884` | `4303:59885` | none |
| EN Mobile Light `4303:59998` | 390×225 | `4303:60001` | `4303:60010` | `4303:60012` | `4303:60013` | `4303:60014` | none |
| AR Desktop Dark `4303:77178` | 1440×436 | `4303:77179` | `4303:77211` | `4303:77213` (`انضم`) | `4303:77214` (`إلينا.`) | `4303:77215` | `4303:77219` |
| AR Desktop Light `4303:77332` | 1440×436 | `4303:77333` | `4303:77365` | `4303:77367` | `4303:77368` | `4303:77369` | `4303:77373` |
| AR Mobile Dark `4303:77486` | 390×258 | `4303:77489` | `4303:77498` | `4303:77500` | `4303:77501` | `4303:77502` | none |
| AR Mobile Light `4303:77615` | 390×258 | `4303:77618` | `4303:77627` | `4303:77629` | `4303:77630` | `4303:77631` | none |

**Prototype duplicates (page `48:2`):** EN Desktop Dark `4255:5005`, EN Desktop Light `4255:5185`, EN Mobile Dark `4255:5345`, EN Mobile Light `4255:5501`, AR Desktop Dark `4255:11546`, AR Desktop Light `4255:11726`, AR Mobile Dark `4255:11886`, AR Mobile Light `4255:12054`. All have the same 2s looping cohort.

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

**Critical interpretation:** the export uses `repeat: Infinity`, which would replay from opacity 0 every 2 seconds and make the Hero heading/breadcrumb blink/disappear continuously. That is unsuitable for a registration page's primary heading and conflicts with content always remaining visible/usable. D-RH1 asks the owner to confirm one-shot entrance vs literal loop.

### 6.4 Implementer-owned motion execution (of verified Hero timeline)

- **Header timeline is NOT Hero scope.** The `00 Header` animated node belongs to the approved shared `Navbar` mounted by layout. Do not animate, clone, or reimplement the Navbar from `RegisterHero`; preserve the approved shared-shell behavior. Implement only the in-scope Hero nodes (eyebrow → title lines → breadcrumb → vertical text).
- **Recommended execution (pending D-RH1):** play the verified Hero keyframes **once** on mount using CSS animations (opacity + translateY only, transform/translate GPU-friendly), with `animation-fill-mode: both` or equivalent final state so content ends fully visible. Do not introduce a dependency (GSAP/Framer Motion are not installed; adding one requires owner approval under `AGENTS.md` §13). If a tiny client island is needed for replay/visibility control, keep it minimal and clean up timers/observers on unmount; pure CSS is preferred for this entrance.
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
- `/ar` breadcrumb and title content must remain intact for assistive tech: `انضم إلينا.` / `التسجيل`; keep `2026` numeric in vertical text (decorative `aria-hidden`).

---

## 7. Asset inventory with verified local paths

**Hero requires no image, icon, font-file, video, or SVG assets.** Typography comes from `next/font` families already loaded in `src/app/[locale]/layout.tsx` (`Archivo` italic display, `Roboto`, `Space_Grotesk`, `Readex_Pro`, `Alexandria`). The Marquee is code/CSS only.

| Item | Figma slot / evidence | Local path / status |
| --- | --- | --- |
| Hero photography/icons | None in any of the 8 Hero frames | Not applicable — do not add imagery or icons |
| Hero decorative vertical text | Text node only (`4303:59602` / `4303:77219`, etc.) | Text content, no asset |
| Shared Marquee | Shared design-system component, not a Figma Hero asset | Reuse `src/components/design-system/marquee.tsx` + existing `design-system.css`; no new asset |
| Register Panel photo (Form only) | Desktop Form Panel image hash `cbd6e96ece6177a22f64ad9f3a934abe6e21263f`; documented in `register-form.md` §7 | `public/images/register/register-panel.webp` verified exists (copied byte-identically from `public/images/about/hero.webp` during research): WebP, **1536×1024**, **212,510 bytes**, no alpha, sRGB; SHA-256 `766f8b61f72078e50d01e3364541a477efe995547f7f210d9e831ac6aa6f7927`; **not a Hero asset** |
| Stray Header/Footer logo mask image | Image fill hash `20a3e22f5b18c9f978ba893d0fe34c6be8ac2db1`; shared Header/Footer logo mask instances (`#keep Logo/Mark/Mask/Rectangle`, `#keep Logo/Wordmark/Mask/Rectangle`) | Not a Register Hero or Form asset; ignore |
| Hero-like decorative image hashes in C1 | Register Panel uses `cbd6e96...`, the same hash already documented for About/Contact/Membership/Terms hero photos; byte-identical local files exist under About/Terms and a semantic Register copy now exists | Do not substitute `public/images/login/login-panel.webp` (different hash `02ed...`); `cbd6e96...` original Figma image is PNG 1536×1024, 2,364,721 bytes; local WebP copy is verified |

- No Hero asset is missing, and no owner-supplied asset is needed for Hero. Temporary Figma asset URLs are not used. The `public/images/register/` directory was created during this research only for the verified Form Panel asset; no source files were modified.

---

## 8. Responsive behavior

Figma supplies Desktop (1440) and Mobile (390) only; tablet/intermediate values below are deliberate **derived implementation decisions (non-token)**, building on existing Hero conventions (`≤767` mobile, `768–1099` tablet, `≥1100` desktop split). Exact reference specs remain §2.

| Range | Layout | Typography / details |
| --- | --- | --- |
| ≥1440 (wide) | Section background full-bleed; inner content wrapper `max-width: 1440px` centered; padding `64px 80px 80px`; Row max-width 1280, single content column; desktop vertical edge text shown (EN right / AR left); Marquee full-width inside Hero | Exact desktop: eyebrow 13px; title 80px; breadcrumb 14px; vertical 12px |
| 1100–1439 (fluid desktop) | Inline padding `clamp(40px, 5.55vw, 80px)`; content max-width 1280 fluid; keep top/bottom `64px/80px`; vertical text kept only if it fits at edge without horizontal scroll/clipping (hide below 1100 if edge placement is unsafe — verify) | Title `clamp(56px, 5.56vw, 80px)` for both locales (retain AR 1.25 line-height and EN 0.92); eyebrow 13px; breadcrumb 14px |
| 768–1099 (tablet derived) | Single column centered with max-width ~800px; padding `48px 40px 64px`; no vertical text; Marquee inside Hero remains full-width | Title `clamp(48px, 6.5vw, 64px)` EN (0.92) / AR (1.25); eyebrow 13px; breadcrumb 14px; content left EN / right AR |
| ≤767 (mobile reference 390) | Exact mobile spacing: padding `28px 20px 40px`; content width `min(350px, 100%)` at 20px inline insets; VERTICAL stack gap 28, Col gap 18; vertical text hidden; Marquee composes below content inside Hero | Exact mobile: eyebrow 13px; title 44px / 0.92 EN and 44px / 1.25 AR; breadcrumb 14px; no vertical text |
| ≤360 (narrow guard) | Keep single-column; inline padding `clamp(16px, 5.13vw, 20px)`; allow natural wrapping/height growth; no fixed hero height; breadcrumb may wrap with gap | Title `clamp(38px, 11.3vw, 44px)` EN (verify `JOIN` does not overflow), AR keep 44px or clamp only if needed with lh 1.25; verify no clipped Arabic glyphs |

- **Height & Marquee:** do not hard-code Figma section heights (381/436/225/258) as `height`. The Hero content uses padding and natural flow; composing the mandatory shared Marquee inside Hero adds the shared component's own height (current `.c1-marquee`: 150px desktop / 90px mobile), so total Hero height exceeds the Figma Hero frame and Form starts lower. This is the permanent owner-rule consequence (D-RH2), not a bug. Do not compensate by negative-margin overlapping Form.
- **No overflow:** apply `overflow-x: clip` on Hero/section wrapper if needed for vertical edge text/Marquee rotated bands; ensure vertical edge text never creates page-level horizontal scrolling and never clips glyphs.
- **Content order** is always eyebrow → title → breadcrumb; breadcrumb stays readable/wrappable in narrow widths; no hidden title lines.
- **Marquee shared behavior:** its internal height/directions/RTL/reduced-motion are controlled by `design-system.css`; do not add per-section overrides except optional scoped `className` for placement if approved.

---

## 9. RTL requirements

- Root (`html`) and section use `dir="rtl"` for Arabic; CSS uses logical properties (`padding-inline`, `margin-inline`, `text-align: start/end`, `inset-inline-*`) except where verified Figma positioning requires edge-specific values (EN right edge vs AR left edge vertical text).
- **Arabic layout is not a mechanical mirror:** Eyebrow/title/breadcrumb are right aligned; AR title uses Alexandria Black 80/125% desktop and 44/125% mobile (not italic/uppercase); AR vertical text sits at the left page edge (`x=44` raw node) and reads in its intended vertical orientation. Verify rendered reading direction visually, not just CSS mirroring.
- **Breadcrumb RTL:** data/logical order is `الرئيسية` (Home link) → `/` → `التسجيل` (current). With RTL flow, `الرئيسية` appears at the right (x≈82 in the 135px breadcrumb frame) and `التسجيل` at the left (x=0). The `/` is decorative `aria-hidden`; ensure no bidi reordering of slash/words. AR breadcrumb text is Readex Pro Medium 14px / 1.65, current `text/primary`, inactive/separator `text/muted`.
- **Mixed content:** `2026` in Arabic vertical text stays numeric and in order inside `تأسس 2026 · الرياض · عنان للاستدامة` (wrap/isolate digits if browser bidi shifts them; do not translate brand/city names); AR eyebrow includes number `12` before the em dash — keep `12` at the right reading start (`12 — التسجيل`) exactly as authored. If needed, use `<bdi dir="ltr">`/`unicode-bidi: isolate` around Latin/digits without altering visible copy.
- **Arabic typography constraints:** no italic display, no forced uppercase, no negative letter-spacing; use Readex Pro for labels/body and Alexandria for display; preserve 1.25 line-height on AR display per verified Register frames and allow natural height so glyphs/descenders are not clipped.
- **Motion in RTL:** verified Hero animation uses opacity and vertical `y` only; it is direction-neutral, so it works unchanged in RTL. Stagger order remains logical content order (eyebrow → title line 1 → title line 2 → breadcrumb → vertical text). No horizontal slide that could look inverted or clip; test clipping at desktop/mobile in Arabic.
- **Marquee in RTL:** shared Marquee receives `locale="ar"`, sets `dir="rtl"`, reverses track animation direction per its CSS, includes Arabic copy; do not add a second direction reversal in Register. Verify its one/two bands and edge rotation do not cause clipping/overflow.
- **Vertical text:** decorative `aria-hidden`; desktop only; EN right edge `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` tracking +20%; AR left edge `تأسس 2026 · الرياض · عنان للاستدامة` tracking 0; verify writing-mode orientation and text direction in both locales.
- **Focus/navigation:** breadcrumb Home link is the only focusable Hero control; focus outline must be visible in RTL at the right side without clipping by section overflow.

---

## 10. Implementation notes

- **Files:** create Register section files only when implementation is approved: `src/components/register/register-hero.tsx` (server component; typed `en`/`ar` copy) and `src/components/register/register-hero.module.css`. Page route/component (`src/app/[locale]/register/page.tsx` candidate) is **not** created in research (`src/app/[locale]/register` does not exist) and remains blocked on route owner decision (see `register-form.md` §11 and shared-shell route decision). When approved, the page renders Hero + Form inside `<main id="main-content">`; shared layout already supplies Navbar/GlobalCTA/SiteFooter once. Current working tree contains an untracked `src/app/[locale]/login/page.tsx` and `src/components/login/*` from concurrent owner/other-session work; do not modify or assume ownership of it. `src/app/[locale]/{terms,privacy}` also exist in the untracked working tree; not part of this Hero scope.
- **Do not duplicate shared shell:** never render `Navbar`, `GlobalCTA`, or `SiteFooter` in RegisterHero/Register page. Note the C1 Register frame shows Header → Hero → Form → Footer with no visible GlobalCTA band, while the permanent layout rule still mounts GlobalCTA once; do not remove it from layout or duplicate it.
- **Marquee integration:** inside the Hero `<section>`:
  - render the Hero content wrapper (`.frame`) first, then `<Marquee locale={locale} variant="about" />` (provisional; see D-RH2). Use existing component import `@/components/design-system/marquee`; do not copy CSS bands/animations into the Register module. Its `className` may be used only if a scoped presentation need is approved; default shared styling preserves brand treatment.
  - Confirm effective height (150px desktop / 90px mobile) and no overlap with Form; share this assumption with `register-form.md`.
- **Styling/tokens:** use `var(--bg-base)`, `var(--accent-text)`, `var(--text-primary)`, `var(--text-muted)` and existing font vars (`--font-display-family`, `--font-body-family`, `--font-label-family` or exact locale-specific families already loaded; inspect `globals.css` aliases before choosing). Scope direct values (padding 64/80/80, gap 56/28/24/18, title sizes 80/44, lh 0.92/1.25, tracking 16%/20%/0, stroke 1.5/1px, mobile 28/20/40) in the CSS module; do not promote to global tokens. Use `:global(html[lang="ar"])` / `[dir="rtl"]` overrides consistent with existing components.
- **Title outline technique:** transparent text fill + `-webkit-text-stroke` (or supported equivalent) with `paint-order`/line-height; verify in Chromium/other browsers and both themes. Ensure screen-reader text is intact (no aria-hidden on title). For Arabic, stroke thickness may render visually differently; verify against the AR frame without clipping glyph edges.
- **Vertical text placement:** use approved inner-hero pattern (`writing-mode: vertical-rl`, rotation/position at page edge; EN right, AR left), not raw Figma x/y blindly; ensure it remains within/along Hero edge without causing horizontal scroll or clipping (D-RH3). Hide on mobile and (derived) below 1100/where edge placement cannot be safe.
- **Motion implementation:** implement verified in-scope keyframes (eyebrow, title line 1, title line 2, breadcrumb, vertical text) with pure CSS keyframes/transitions (no new dependency) recommended as one-shot; never animate shared Header. Use `@media (prefers-reduced-motion: reduce)` to disable animations and show final visible state immediately. Clean up any JS timers/observers if used. Do not leave content invisible if CSS animation fails; base styles should be final-visible, with animation starting from initial keyframes (`animation-fill-mode: both` but no permanent `opacity: 0` base).
- **Interaction:** breadcrumb Home is a next-intl `Link` to `/` (locale Home). No other Hero controls; no forms; no drag hook import; no custom pointer/touch logic. Prototype transition animation is not implemented; standard navigation only. Do not add fake Register/Login/Forgot routes in this Hero.
- **Accessibility:** section labeled; one `<h1>`; breadcrumb `<nav>` with localized label and `aria-current`; vertical text `aria-hidden`; focus-visible retained; contrast checked both themes; RTL logical layout; reduced motion respected.
- **Do not touch:** shared shell/Navbar/Footer/GlobalCTA/ThemeProvider/Marquee implementation, existing approved pages/sections, `globals.css` tokens, dependencies/lockfiles, config, generated artifacts, or concurrent uncommitted owner work. Do not add preview/demo routes.
- **Verification commands after implementation:** `npm run lint`, `npx tsc --noEmit`, `npm run build`; because the Register route/page is not yet approved/created, the owning implementation task must confirm route availability before browser QA. Record exact outcomes and any sandbox/environment failures honestly.

---

## 11. Unresolved owner decisions

### D-RH1 — Verified 2-second looping Hero timeline: play once or loop?

**Verified fact:** Figma `get_motion_context` exports `durationMs: 2000`, `repeat: Infinity` / `loopMode: "loop"` for `00 Header`, eyebrow, both title lines, breadcrumb, and desktop vertical text on all 8 Hi-Fi and all 8 prototype Register frames. Looping would reset opacity to 0 every 2 seconds, making the `<h1>`/breadcrumb disappear/flicker continuously on a registration page. The Header node also belongs to shared Navbar, not Hero.

**Options:**
1. **Recommended:** Play only the in-scope Hero keyframes **once** on mount (matching exported timing/easing/arrays for one 2s cycle), ending with all content fully visible; leave shared Header/Navbar behavior to its approved shared implementation.
2. Literal loop of all exported nodes (including Header) exactly as Figma exports — continuous 2s repetition/flicker; poor usability/accessibility; would require reimplementing shared Header (not allowed).
3. Loop only Hero non-heading nodes — still makes heading vanish every 2s; not recommended.
4. No Hero entrance and keep static — conflicts with mandatory animation rule and ignores verified evidence.

**Provisional assumption:** Option 1 (one-shot verified Hero entrance; shared Header untouched).
**Impact:** animation behavior/usability/accessibility; one-shot keeps content stable while honoring verified motion.

### D-RH2 — Mandatory shared Marquee presentation inside a Register Hero with no Figma Marquee frame

**Verified fact:** Figma Register frames contain `Header → Hero → Form → Footer` and no Marquee frame anywhere in Register. Permanent owner rule (`AGENTS.md` §1/§8, `DESIGN_SYSTEM.md` §6) requires reusing existing `Marquee` inside every page Hero. Shared component currently supports `variant="default"` (blue+lime bands) and `variant="about"` (single lime band) and fixed `.c1-marquee` height 150px desktop / 90px mobile.

**Options:**
1. **Recommended:** Compose existing `<Marquee locale={locale} variant="about" />` inside Register Hero after the Hero content frame, before Form (single lime band, same as approved inner-page heroes), adding the shared Marquee height to the Hero/page (Register page becomes taller than the Figma Register frame by the Marquee height). No fork/new component.
2. Use existing `variant="default"` (blue+lime bands) inside Hero — stronger brand band but differs from inner-page Hero convention; still not in Figma Register frame.
3. Defer Register Marquee until owner provides a Register-specific Marquee frame/composition — would violate current permanent owner rule if shipped without any Marquee; not recommended.
4. Overlay/offset Marquee to keep exact Figma page height — risks overlap/clipping with Form and distorts shared band; not recommended.

**Provisional assumption:** Option 1 with `variant="about"` and default `frame="A"`, placed inside Hero after content frame.
**Impact:** visual match to Figma Register height, page vertical rhythm, shared Marquee consistency; must be coordinated with `register-form.md` responsive flow and owner acceptance.

### D-RH3 — Desktop vertical text raw Figma geometry anomaly/clipping

**Verified fact:** Desktop-only vertical text nodes are rotated `-90` with raw node positions (EN `4303:59602`: x=1396, y=420, 331×18; AR `4303:77219`: x=44, y=420, 203×20) inside frames with `clipsContent: true`; the rotated bounds audit flagged out-of-frame/edge inconsistency, and node y-position appears inherited from taller inner-page Hero templates. No Figma screenshot/export was available due view-only permissions to visually confirm rendered placement.

**Options:**
1. **Recommended:** Use the proven approved inner-page Hero implementation pattern: place decorative vertical text along the page edge (EN right edge, AR left edge), vertically oriented/readable, within a safe visible area of the Hero; hide below desktop/below 1100 if edge placement cannot be guaranteed without clipping; verify visually against C1 frames during implementation QA with owner acceptance.
2. Reproduce raw Figma node coordinates/rotation literally — risks clipping/out-of-frame text or horizontal overflow; not recommended.
3. Omit desktop vertical text entirely — loses a verified decorative element present in all 4 desktop variants; not recommended.

**Provisional assumption:** Option 1 (edge-aligned decorative text from same copy/fonts/colors; desktop only; `aria-hidden`).
**Impact:** visual fidelity of desktop Hero edges; if owner supplies a rendered reference/screenshot, adjust exact placement accordingly.

### Reference — Shared-shell / Register route decision (not Hero-internal)

The Register route candidate `/${locale}/register` does not exist in `src/app/[locale]` at research time; the actual registration/auth flow remains blocked on shared-shell route decision and Register Form decisions in `research/register/register-form.md` §11 (D-RF2, D-RF4). This Hero handoff does not create or approve a route; the existing Home route (`/${locale}` via `/`) is used only for the breadcrumb link.

---

## 12. Acceptance criteria

- [ ] **C1-only coverage:** Hero implemented for EN/AR × Desktop/Mobile × Dark/Light from C1 Register frames (`4303:59591`/`4303:59745`/`4303:59878`/`4303:60007`/`4303:77208`/`4303:77362`/`4303:77495`/`4303:77624`); no C2/C3 evidence, copy, or assets.
- [ ] **Exact copy:** eyebrow `12 — REGISTER` / `12 — التسجيل`; title `JOIN` + `US.` / `انضم` + `إلينا.` (including periods); breadcrumb `Home` / `/` / `Register` / `الرئيسية` / `/` / `التسجيل`; desktop vertical `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` / `تأسس 2026 · الرياض · عنان للاستدامة`; AR authored words/punctuation exact.
- [ ] **Layout specs:** Desktop Hero content padding `64px 80px 80px`, Row gap 56, Col gap 24; Mobile padding `28px 20px 40px`, Row gap 28, Col gap 18; widths 1280 desktop / 350 mobile at 20px inline padding; section heights naturally match measured content (EN 381/225, AR 436/258 for content frame before shared Marquee extension).
- [ ] **Typography:** EN Archivo Black Italic 80/0.92 desktop & 44/0.92 mobile; AR Alexandria Black 80/1.25 desktop & 44/1.25 mobile; eyebrow Space Grotesk Medium 13/1.5 +16% tracking EN vs Readex Pro Medium 13/1.65 tracking 0 AR; breadcrumb Roboto Medium 14/1.5 vs Readex Pro Medium 14/1.65; vertical text 12px tracking 20/0 desktop only; no italic/uppercase/negative tracking on Arabic.
- [ ] **Title treatment:** line 1 transparent fill with outside stroke `text/primary` (1.5px desktop, 1px mobile EN & AR); line 2 fill `accent/text`; legible/visible in Dark and Light; one semantic `<h1>`.
- [ ] **Theme:** Hero background `bg/base` `#0c0c0c` Dark / `#f4f4f1` Light; eyebrow/title line 2 `accent/text` `#d3fe31` Dark / `#0052cc` Light; outline `text/primary`; inactive breadcrumb/vertical `text/muted` `#8a8a8a` / `#6b6b6b`; current breadcrumb `text/primary`; geometry/copy unchanged between themes.
- [ ] **Breadcrumb:** semantic `<nav>` localized label; Home link navigates to existing locale Home route; separator decorative; current has `aria-current="page"`; AR renders `الرئيسية` rightmost, `/` middle, `التسجيل` leftmost; focus-visible visible in both locales/themes.
- [ ] **Mandatory Marquee:** existing `src/components/design-system/marquee.tsx` reused **inside** Hero (not after it, not forked), with `locale`, RTL direction, reduced-motion behavior, and owner-approved presentation (D-RH2); no duplicated bands/animation logic; no overlap with Form.
- [ ] **Global shared shell:** Navbar/GlobalCTA/SiteFooter only via `src/app/[locale]/layout.tsx`; no duplicates in Hero/page; approved shared shell preserved.
- [ ] **Motion:** in-scope Hero entrance uses verified keyframes/timing/easing (D-RH1: one-shot recommended) without reimplementing shared Header; meaningful stagger and no permanent hidden content; `prefers-reduced-motion` renders static fully visible content; animation cleanup/no console errors; no new dependencies.
- [ ] **RTL:** `dir="rtl"` and logical CSS; AR alignment/typography/breadcrumb order/vertical edge placement correct; mixed `2026`/`12` bidi-safe; EN unaffected; tested independently at Desktop and Mobile in both themes.
- [ ] **Responsive:** no horizontal scroll, overlap, clipped text/glyphs, or broken layout at 320/360/375/390/414/750/768/820/1024/1100/1280/1366/1440/1920+ in EN/AR and Dark/Light; vertical text hides safely on mobile/intermediate as planned; Marquee extension does not break page rhythm.
- [ ] **Assets/accessibility:** no Hero assets missing; typography from existing next/font; decorative vertical text `aria-hidden`; contrast checked in both themes; focus-visible preserved; no horizontal drag hook/custom drag logic added; Form Panel copy at `public/images/register/register-panel.webp` exists and is not substituted by Login's different image.
- [ ] **Verification evidence recorded:** `npm run lint`, `npx tsc --noEmit`, `npm run build` exact results (or honest environment failures); browser/manual inspection widths/locales/themes/motion/reduced-motion; owner resolves D-RH1–D-RH3 and route/shared-shell dependencies before implementation acceptance.
