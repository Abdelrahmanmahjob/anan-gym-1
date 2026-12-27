# C1 Forgot Password — 01 Hero Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, dependency, or Figma mutations; the only repository additions for this two-section handoff are the two research handoff files under `research/forgot-password/` and the verified local Form Panel asset listed in `research/forgot-password/forgot-password-form.md` §7).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-27.
**Handoff status:** Complete for research. No Hero image assets are required. Implementation remains blocked on the owner decisions in §11 (notably the verified 2-second looping motion interpretation, composing the mandatory shared Marquee inside a Forgot Password Hero that has no Marquee frame in Figma, and the route/shared-shell decisions referenced in `research/forgot-password/forgot-password-form.md` §11).

**Authoritative rules:** `AGENTS.md` and `DESIGN_SYSTEM.md`. The global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must never be re-created inside this Hero. The existing `src/components/design-system/marquee.tsx` must be reused **inside** this Hero; no replacement Marquee or duplicated animation logic is permitted. Every section must receive an intentional animation treatment with `prefers-reduced-motion` support. No horizontal drag interaction exists in Forgot Password Hero; `src/hooks/use-horizontal-drag.ts` is not applicable and no custom drag logic may be added. No Concept 2/3 evidence, copy, or assets were inspected or used.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **Forgot Password** page, **`01 Hero`** section only, across all 8 referenced variants: EN/AR × Desktop (1440) / Mobile (390) × Dark / Light.
- Hi-Fi pages: EN page `2:11`, AR page `2:12`. Prototype page: `48:2`.
- Hero layout, typography, exact EN/AR copy, Dark/Light token mapping, breadcrumb, desktop-only vertical text, prototype interaction, verified Figma motion timeline, mandatory shared Marquee composition, responsive/RTL plan, accessibility, and verification requirements.
- The Forgot Password Hero has **no photography, icons, or decorative SVG assets** in Figma.

### 1.2 Out of scope

- Forgot Password `02 Form` — separate handoff `research/forgot-password/forgot-password-form.md` (desktop Panel image/intro/back pill + Card form; mobile folded Card intro + back row; verified `public/images/forgot-password/forgot-password-panel.webp` asset; prototype submit/back interactions; zero Form motion data; owner decisions D-RFF1–D-RFF8). Note: Hero's mandatory Marquee extension increases Hero section height and therefore shifts Form's vertical start position relative to the raw Figma frame; Form flows naturally after Hero and must not compensate with negative margins.
- Shared `00 Header`, `GlobalCTA`, and `Footer` — mounted once by the shared locale layout; never re-created in Forgot Password. The C1 Forgot Password frame shows `Header → Hero → Form → Footer` and no separate GlobalCTA band, but the permanent shared-layout rule still mounts the shared shell for every page; see §6.1 and D-RFF5 in the Form handoff for the observed `RouteGlobalCTA` behavior.
- Shared Marquee internals (`src/components/design-system/marquee.tsx`) — reuse only, do not fork or redesign; its presentation inside Forgot Password Hero is a decision in §11 (D-RFH2).
- No horizontal dragging exists in Hero; `src/hooks/use-horizontal-drag.ts` is not applicable. No forms are in Hero.
- No Concept 2/3 nodes/copy/assets/interactions; no Figma mutations; no source, config, route, or dependency changes in this research task.

### 1.3 Evidence method

- Figma MCP `use_figma` read-only Plugin API for exact node trees, geometry, fills/strokes, typography, prototype reactions, and node IDs in C1 only.
- C1 Hi-Fi frames on pages `2:11` / `2:12` and their prototype duplicates on page `48:2`.
- All 8 prototype duplicates verified to match Hi-Fi Hero geometry and copy; prototype-vs-Hi-Fi differences are limited to root position/name/theme-toggle state, not Hero/Form structure or copy.
- Light vs Dark structural parity verified for all Hero variants: zero geometry/typography/copy differences; theme differences are color bindings only (see §4).
- `get_motion_context` (recursive) run on all 8 Hi-Fi root frames and all 8 prototype frames: every Forgot Password frame has **one** 2000ms looping timeline covering `00 Header`, Hero `Eyebrow`, title line 1, title line 2, `Breadcrumb`, and desktop-only `Vertical text`; **Form nodes have zero animation** (recorded in `research/forgot-password/forgot-password-form.md`). Hero details are in §6.3.
- Figma `download_assets` / `get_screenshot` were unavailable with view-only access ("Looks like you don't have edit access to this file"); the Form Panel image fill hash `97b984e7f8958deecedaf47c1fe3627dec0292d1` was verified through `getImageByHash` (PNG 1024×1024, 8-bit RGB, 1,595,237 bytes) and matched to a verified local WebP conversion copied into `public/images/forgot-password/` (Form handoff §7). No temporary Figma asset URLs are recorded or used.
- No temporary Figma URLs, no Concept 2/3 evidence, no Figma writes.

### 1.4 Hi-Fi pages and Hero frame table (all 8 variants)

| Locale / viewport / theme | Hi-Fi root frame (size) | `01 Hero` frame | Hero size | Hero y in root | Vertical text |
| --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:60254` (1440×1846) | `4303:60284` | 1440×381 | y=99 | Yes (`4303:60295`) |
| EN Desktop Light | `4303:60378` (1440×1846) | `4303:60408` | 1440×381 | y=99 | Yes (structure mirrors Dark; animated node `4303:60419`) |
| EN Mobile Dark | `4303:60502` (390×1876.8) | `4303:60511` | 390×225 | y=118 (status 47 + header 71) | None |
| EN Mobile Light | `4303:60601` (390×1876.8) | `4303:60610` | 390×225 | y=118 | None |
| AR Desktop Dark | `4303:77871` (1440×1919) | `4303:77901` | 1440×436 | y=101 | Yes (`4303:77912`) |
| AR Desktop Light | `4303:77995` (1440×1919) | `4303:78025` | 1440×436 | y=101 | Yes (structure mirrors Dark; animated node `4303:78036`) |
| AR Mobile Dark | `4303:78119` (390×1970.8) | `4303:78128` | 390×258 | y=118 | None |
| AR Mobile Light | `4303:78218` (390×1970.8) | `4303:78227` | 390×258 | y=118 | None |

**Hi-Fi section wrapper frames:** EN `4303:60253` (contains EN Desktop Dark/Light and EN Mobile Dark/Light roots above); AR `4303:77870` (contains AR Desktop Dark/Light and AR Mobile Dark/Light roots above).

**Prototype duplicates (page `48:2`):** EN section `4255:5636`; AR section `4255:12189`.

| Variant | Prototype root | Hero frame | Form frame |
| --- | --- | --- | --- |
| EN Desktop Dark | `4255:5637` | `4255:5677` | `4255:5689` |
| EN Desktop Light | `4255:5787` | `4255:5817` | `4255:5829` |
| EN Mobile Dark | `4255:5917` | `4255:5936` | `4255:5947` |
| EN Mobile Light | `4255:6043` | `4255:6052` | `4255:6063` |
| AR Desktop Dark | `4255:12190` | `4255:12230` | `4255:12242` |
| AR Desktop Light | `4255:12340` | `4255:12370` | `4255:12382` |
| AR Mobile Dark | `4255:12470` | `4255:12489` | `4255:12500` |
| AR Mobile Light | `4255:12608` | `4255:12617` | `4255:12628` |

### 1.5 Internal Hero node structure (Dark frames; Light mirrors structure)

**EN Desktop Dark `4303:60284`**
- Frame `4303:60284` (1440×381): VERTICAL auto-layout, gap 0, padding 64 top / 80 inline / 80 bottom, fill `#0c0c0c` (`bg/base`).
- Row `4303:60285` (1280×237 at x=80, y=64): HORIZONTAL auto-layout, gap 56, padding 0, counter-axis centered.
  - Col `4303:60286` (1280×237): VERTICAL auto-layout, gap 24, padding 0.
    - Eyebrow `4303:60287` (191×20 at 0,0): `13 — FORGOT PASSWORD`.
    - Title frame `4303:60288` (1280×148 at y=44): VERTICAL auto-layout, gap 0.
      - Title line 1 `4303:60289` (1280×74): `RESET` (transparent fill, 1.5px **outside** stroke `#fcfcfc`).
      - Title line 2 `4303:60290` (1280×74): `PASSWORD.` (fill `#d3fe31`).
    - Breadcrumb `4303:60291` (170×21 at y=216): HORIZONTAL auto-layout, gap 10, counter-axis centered.
      - `Home` `4303:60292` (38×21, fill `#8a8a8a`).
      - `/` `4303:60293` (6×21, fill `#8a8a8a`).
      - `Forgot password` `4303:60294` (106×21, fill `#fcfcfc`).
- Vertical text `4303:60295` (331×18 at raw x=1396, y=420, rotation −90): `EST. 2026 · RIYADH · ANAN SUSTAINABILITY`.

**EN Mobile Dark `4303:60511`**
- Frame `4303:60511` (390×225 at y=118): VERTICAL auto-layout, gap 0, padding 28 top / 20 inline / 40 bottom, fill `#0c0c0c` (`bg/base`).
- Row `4303:60512` (350×157 at x=20, y=28): VERTICAL auto-layout, gap 28, padding 0.
  - Col `4303:60513` (350×157): VERTICAL auto-layout, gap 18, padding 0.
    - Eyebrow `4303:60514` (191×20): `13 — FORGOT PASSWORD`.
    - Title frame `4303:60515` (350×80 at y=38): VERTICAL auto-layout, gap 0.
      - Title line 1 `4303:60516` (350×40): `RESET` (transparent fill, 1px **outside** stroke `#fcfcfc`).
      - Title line 2 `4303:60517` (350×40): `PASSWORD.` (fill `#d3fe31`).
    - Breadcrumb `4303:60518` (170×21 at y=136): HORIZONTAL gap 10, centered.
      - `Home` `4303:60519` (38×21), `/` `4303:60520` (6×21), `Forgot password` `4303:60521` (106×21).
- No vertical text on mobile.

**AR Desktop Dark `4303:77901`**
- Frame `4303:77901` (1440×436): VERTICAL auto-layout, gap 0, padding 64 top / 80 inline / 80 bottom, counter-axis right (`MAX`), fill `#0c0c0c` (`bg/base`).
- Row `4303:77902` (1280×292 at x=80, y=64): HORIZONTAL auto-layout, gap 56, padding 0, counter-axis centered.
  - Col `4303:77903` (1280×292): VERTICAL auto-layout, gap 24, padding 0, counter-axis right (`MAX`).
    - Eyebrow `4303:77904` (138×21 at x=1142, y=0): `13 — نسيت كلمة المرور`; right aligned.
    - Title frame `4303:77905` (1280×200 at y=45): VERTICAL auto-layout, gap 0.
      - Title line 1 `4303:77906` (1280×100): `إعادة تعيين` (transparent fill, 1.5px **outside** stroke `#fcfcfc`).
      - Title line 2 `4303:77907` (1280×100): `كلمة المرور.` (fill `#d3fe31`).
    - Breadcrumb `4303:77908` (194×23 at x=1086, y=269): HORIZONTAL auto-layout, gap 10, counter-axis centered.
      - Visual Figma child order left→right: current `نسيت كلمة المرور` `4303:77909` (113×23 at x=0, fill `#fcfcfc`), `/` `4303:77910` (8×23 at x=123, fill `#8a8a8a`), `الرئيسية` `4303:77911` (53×23 at x=141, fill `#8a8a8a`). Logical RTL reading order is `الرئيسية` → `/` → `نسيت كلمة المرور`.
- Vertical text `4303:77912` (203×20 at raw x=44, y=420, rotation −90): `تأسس 2026 · الرياض · عنان للاستدامة`.

**AR Mobile Dark `4303:78128`**
- Frame `4303:78128` (390×258 at y=118): VERTICAL auto-layout, gap 0, padding 28 top / 20 inline / 40 bottom, counter-axis right (`MAX`), fill `#0c0c0c`.
- Row `4303:78129` (350×190 at x=20, y=28): VERTICAL auto-layout, gap 28, counter-axis right (`MAX`).
  - Col `4303:78130` (350×190): VERTICAL auto-layout, gap 18, counter-axis right (`MAX`).
    - Eyebrow `4303:78131` (138×21 at x=212): `13 — نسيت كلمة المرور`.
    - Title frame `4303:78132` (350×110 at y=39): VERTICAL auto-layout, gap 0.
      - Title line 1 `4303:78133` (350×55): `إعادة تعيين` (transparent fill, 1px **outside** stroke `#fcfcfc`).
      - Title line 2 `4303:78134` (350×55): `كلمة المرور.` (fill `#d3fe31`).
    - Breadcrumb `4303:78135` (194×23 at x=156, y=167): HORIZONTAL gap 10, centered.
      - `نسيت كلمة المرور` `4303:78136` (113×23, x=0), `/` `4303:78137` (8×23, x=123), `الرئيسية` `4303:78138` (53×23, x=141). Logical RTL reading order is `الرئيسية` → `/` → `نسيت كلمة المرور`.
- No vertical text on mobile.

**Known Light Hero frames:** EN Desktop Light `4303:60408`; EN Mobile Light `4303:60610`; AR Desktop Light `4303:78025`; AR Mobile Light `4303:78227`. Geometry, sizes, spacing, and copy mirror the Dark frames; only theme color bindings differ (§4). Light animated node IDs are listed in §6.3.

---

## 2. Desktop and Mobile specifications

All values are **direct Figma measurements** unless explicitly identified as a Figma Variable/token. Exact copy strings are in §3.1.

### 2.1 Desktop (1440px)

| Property | EN Desktop (`4303:60284` Dark / `4303:60408` Light) | AR Desktop (`4303:77901` Dark / `4303:78025` Light) |
| --- | --- | --- |
| Section frame | 1440×381 at y=99 in root; background `bg/base` (Dark `#0c0c0c` / Light `#f4f4f1`, verified bound); VERTICAL auto-layout, padding 64px top / 80px inline / 80px bottom, gap 0 | 1440×436 at y=101 in root; background `bg/base`; VERTICAL auto-layout, padding 64px top / 80px inline / 80px bottom, gap 0, counter-axis right |
| Row | `4303:60285` 1280×237 at (80, 64); HORIZONTAL, itemSpacing 56; counter-axis centered | `4303:77902` 1280×292 at (80, 64); HORIZONTAL, itemSpacing 56; counter-axis centered |
| Col | `4303:60286` 1280×237; VERTICAL gap 24; counter-axis left | `4303:77903` 1280×292; VERTICAL gap 24; counter-axis right |
| Eyebrow | `13 — FORGOT PASSWORD`; Space Grotesk Medium 13px / 150%; letter-spacing +16%; LEFT; `accent/text` (Dark `#d3fe31` / Light `#0052cc`) | `13 — نسيت كلمة المرور`; Readex Pro Medium 13px / 165%; letter-spacing 0; RIGHT; `accent/text` |
| Title | Frame 1280×148 at y=44; two lines stacked, gap 0; Archivo Black Italic 80px / 92%; LEFT; widths 1280, heights 74 each | Frame 1280×200 at y=45; two lines stacked, gap 0; Alexandria Black 80px / 125%; RIGHT; widths 1280, heights 100 each |
| Title line 1 | `RESET` `4303:60289`; transparent fill with 1.5px **outside** stroke `text/primary` (Dark `#fcfcfc` / Light `#0c0c0c`) | `إعادة تعيين` `4303:77906`; transparent fill with 1.5px **outside** stroke `text/primary` |
| Title line 2 | `PASSWORD.` `4303:60290`; solid fill `accent/text` (Dark `#d3fe31` / Light `#0052cc`) | `كلمة المرور.` `4303:77907`; solid fill `accent/text` |
| Breadcrumb | `4303:60291` 170×21 at y=216; HORIZONTAL gap 10, counter-axis centered; Roboto Medium 14px / 150%; `Home` and `/` `text/muted` (Dark `#8a8a8a` / Light `#6b6b6b`); current `Forgot password` `text/primary` | `4303:77908` 194×23 at (1086, 269); HORIZONTAL gap 10, centered; Readex Pro Medium 14px / 165%; `الرئيسية` and `/` `text/muted`; current `نسيت كلمة المرور` `text/primary`; right aligned |
| Vertical decorative text | `4303:60295`; `EST. 2026 · RIYADH · ANAN SUSTAINABILITY`; Space Grotesk Medium 12px / 150%; tracking +20%; `text/muted`; node 331×18, rotation −90, raw node position (1396, 420) | `4303:77912`; `تأسس 2026 · الرياض · عنان للاستدامة`; Readex Pro Medium 12px / 165%; tracking 0; `text/muted`; node 203×20, rotation −90, raw node position (44, 420) |

**Vertical text geometry caution (must verify visually in implementation):** both desktop vertical text nodes carry `rotation: -90` in Figma, and the raw node boxes/positions do not map directly to a simple CSS `left/right/top` pair. The same pattern was flagged in the approved Login/Register hero research (raw x=1396 EN / x=44 AR, y=420). The Hero frame has `clipsContent: true`. The same project pattern in existing auth/inner-page heroes places this decorative line along the page edge (EN right edge, AR left edge) using vertical writing mode. Do **not** copy raw `x=1396` / `x=44`, `y=420` blindly or clip the text below the Hero/desktop boundary; reproduce the edge-aligned visual placement and verify at 1440/1280/1100 in both locales/themes (see D-RFH3).

### 2.2 Mobile (390px)

| Property | EN Mobile (`4303:60511` Dark / `4303:60610` Light) | AR Mobile (`4303:78128` Dark / `4303:78227` Light) |
| --- | --- | --- |
| Section frame | 390×225 at y=118 in root; `bg/base`; padding 28px top / 20px inline / 40px bottom | 390×258 at y=118; `bg/base`; padding 28px top / 20px inline / 40px bottom; counter-axis right |
| Row | `4303:60512` 350×157 at (20, 28); VERTICAL auto-layout; gap 28 | `4303:78129` 350×190 at (20, 28); VERTICAL auto-layout; gap 28; counter-axis right |
| Col | `4303:60513` 350×157; VERTICAL gap 18; left aligned | `4303:78130` 350×190; VERTICAL gap 18; right aligned |
| Eyebrow | `13 — FORGOT PASSWORD`; Space Grotesk Medium 13px / 150%; tracking +16%; left; `accent/text` | `13 — نسيت كلمة المرور`; Readex Pro Medium 13px / 165%; tracking 0; right; `accent/text` |
| Title | `4303:60515` 350×80 at y=38; two lines of 350×40; Archivo Black Italic 44px / 92%; line 1 `RESET` 1px outside stroke `text/primary`; line 2 `PASSWORD.` fill `accent/text` | `4303:78132` 350×110 at y=39; two lines of 350×55; Alexandria Black 44px / 125%; line 1 `إعادة تعيين` 1px outside stroke `text/primary`; line 2 `كلمة المرور.` fill `accent/text`; right aligned |
| Breadcrumb | `4303:60518` 170×21 at y=136; same styles/colors as desktop | `4303:78135` 194×23 at (156, 167), right aligned; same styles/colors as desktop |
| Vertical text | None (omitted from mobile frames and mobile motion timeline) | None |

**Important mobile stacking:** mobile Hero has no visual/photo column; content is only eyebrow → title → breadcrumb inside a single vertical flow (gap 18) within a vertical Row (gap 28). Use natural flow/padding, not fixed heights.

---

## 3. EN and AR differences

### 3.1 Exact copy (authored independently per C1 frame — not mechanically translated)

| Element | English | Arabic |
| --- | --- | --- |
| Eyebrow | `13 — FORGOT PASSWORD` | `13 — نسيت كلمة المرور` |
| Title line 1 | `RESET` | `إعادة تعيين` |
| Title line 2 | `PASSWORD.` | `كلمة المرور.` |
| Breadcrumb home | `Home` | `الرئيسية` |
| Breadcrumb separator | `/` | `/` |
| Breadcrumb current page | `Forgot password` | `نسيت كلمة المرور` |
| Vertical decorative text (desktop only) | `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` | `تأسس 2026 · الرياض · عنان للاستدامة` |

Notes:
- Keep exact punctuation and casing: `PASSWORD.` and `كلمة المرور.` include the period; `13 — FORGOT PASSWORD` and `13 — نسيت كلمة المرور` use an em dash; vertical text uses middle dots `·`.
- Keep `2026` as Latin digits inside the Arabic vertical copy; do not translate or substitute the authored Arabic wording (`عنان للاستدامة`) or the English brand line `ANAN SUSTAINABILITY`.
- Breadcrumb `Home` / `الرئيسية` is a link to the Home page; `Forgot password` / `نسيت كلمة المرور` is the current page (not a link).
- In AR, logical DOM order must render `الرئيسية` rightmost (x=141 within the 194px breadcrumb) → `/` (x=123) → `نسيت كلمة المرور` leftmost (x=0), matching the verified Figma child x positions.

### 3.2 Typography and layout differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Eyebrow font | Space Grotesk Medium 13px / 150%, tracking +16% | Readex Pro Medium 13px / 165%, tracking 0 |
| Display font | Archivo Black Italic; 80px desktop / 44px mobile; lh 92%; no CSS uppercase transform (copy authored uppercase) | Alexandria Black; 80px desktop / 44px mobile; lh 125% (1.25, directly measured in C1 Forgot Password frames); no italic, no uppercase transform, no negative letter-spacing |
| Alignment | LEFT; breadcrumb item gap 10 and centered within its flex row while Col is left | RIGHT; Col counter-axis right; breadcrumb right aligned |
| Title heights | 148px desktop / 80px mobile | 200px desktop / 110px mobile (taller because of Arabic display line-height) |
| Breadcrumb font | Roboto Medium 14px / 150% (`Home`, current), Roboto Regular `/` | Readex Pro Medium 14px / 165% (`الرئيسية`, current), Readex Pro Regular `/` |
| Breadcrumb width | 170px desktop and mobile | 194px desktop and mobile |
| Vertical text | Page right edge; Space Grotesk Medium 12px / 150%, tracking +20% | Page left edge; Readex Pro Medium 12px / 165%, tracking 0 |
| Section height | 381 desktop / 225 mobile | 436 desktop / 258 mobile |

- Arabic display headings use `line-height: 1.25` as directly measured in the C1 Forgot Password frames (same verified pattern as C1 Login/Register auth frames), which differs from the general `1.18` recommendation in `DESIGN_SYSTEM.md`; preserve the measured 1.25 for this Hero and verify with the owner during QA rather than silently substituting 1.18.
- Do not rely on a global `text-transform: uppercase`; English strings are authored uppercase.

---

## 4. Dark and Light differences

The Forgot Password Hero is **theme-aware** in both themes: background and all text/outline colors use semantic theme tokens. Geometry and copy are identical between Dark and Light, verified via Light-frame node fills and variable bindings.

| Element | Dark | Light | Token / evidence |
| --- | --- | --- | --- |
| Section background | `#0c0c0c` | `#f4f4f1` | `bg/base` |
| Eyebrow | `#d3fe31` | `#0052cc` | `accent/text` |
| Title line 1 outline stroke | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Title line 2 fill | `#d3fe31` | `#0052cc` | `accent/text` |
| Breadcrumb home & separator | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Breadcrumb current page | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Vertical decorative text | `#8a8a8a` | `#6b6b6b` | `text/muted` |

- Theme switching must not alter locale/direction, and locale switching must not alter theme; both are independent providers/attributes.
- Shared Navbar/Footer mounted by layout remain theme-aware using their approved behavior; do not restyle them for Forgot Password.
- The Hero has no fixed-dark treatment in either theme. (Contrast with the Form's desktop Panel image/gradient/intro, which keeps fixed dark colors in both themes; documented in the Form handoff §4.)

---

## 5. Layout and typography

### 5.1 Token vs direct measurement

| Item | Classification | Value |
| --- | --- | --- |
| Hero background | Figma Variable/token | `bg/base` |
| Eyebrow, title line 2 | Figma Variable/token | `accent/text` |
| Title line 1 stroke, current breadcrumb | Figma Variable/token | `text/primary` |
| Inactive breadcrumb, separator, vertical text | Figma Variable/token | `text/muted` |
| Section padding | Direct measurement | 64px top / 80px inline / 80px bottom desktop; 28px top / 20px inline / 40px bottom mobile |
| Row / content width | Direct measurement | 1280px desktop; 350px mobile (390 frame with 20px inline padding) |
| Row gap / Col gap | Direct measurement | Row gap 56px desktop / 28px mobile; Col gap 24px desktop / 18px mobile |
| Eyebrow | Direct typography + token color | 13px; lh 150% EN / 165% AR; tracking +16% EN / 0 AR |
| Title | Direct typography + tokens | Archivo Black Italic / Alexandria Black; 80px desktop, 44px mobile; lh 92% EN / 125% AR |
| Title outline stroke | Direct measurement | 1.5px desktop (EN & AR), 1px mobile (EN & AR); outside stroke with transparent fill |
| Breadcrumb | Direct typography + tokens | Roboto Medium (14px/150%) / Readex Pro Medium (14px/165%); gap 10px; separator Roboto/Readex Regular |
| Vertical text | Direct typography + token color | Space Grotesk Medium 12px/150% tracking +20% EN; Readex Pro Medium 12px/165% tracking 0 AR; desktop only |

### 5.2 Typography summary

| Element | EN desktop | EN mobile | AR desktop | AR mobile |
| --- | --- | --- | --- | --- |
| Eyebrow | Space Grotesk Medium 13px / 1.5, tracking +0.16em | Same | Readex Pro Medium 13px / 1.65, tracking 0 | Same |
| Title line 1 | Archivo Black Italic 80px / 0.92, stroke `text/primary` | 44px / 0.92, stroke `text/primary` | Alexandria Black 80px / 1.25, stroke `text/primary` | 44px / 1.25, stroke `text/primary` |
| Title line 2 | Archivo Black Italic 80px / 0.92, fill `accent/text` | 44px / 0.92, fill `accent/text` | Alexandria Black 80px / 1.25, fill `accent/text` | 44px / 1.25, fill `accent/text` |
| Breadcrumb | Roboto Medium 14px / 1.5 | Same | Readex Pro Medium 14px / 1.65 | Same |
| Vertical text | Space Grotesk Medium 12px / 1.5, tracking +0.2em | None | Readex Pro Medium 12px / 1.65, tracking 0 | None |

- Implement the title as one semantic `<h1>` containing two styled spans (outline line 1, accent fill line 2) so screen readers announce the complete heading (`RESET PASSWORD.` / `إعادة تعيين كلمة المرور.`). Use `-webkit-text-stroke` / `paint-order` or an equivalent reliable outline technique; verify stroke remains visible in both themes and does not clip glyph edges in Arabic.
- Allow natural line height/height for Arabic; do not fix the title container to 148px / 80px / 200px / 110px heights that could clip Arabic ascenders/descenders. The measured heights in Figma are outcomes of line-height, not hard constraints.
- Every page has exactly one `<h1>` (this Hero); the shared Navbar does not include an `<h1>`. Form uses section-level headings, not another `<h1>`.

---

## 6. Components and interactions

### 6.1 Reuse, component shape, and mandatory shared elements

- **Global shell:** `Navbar`, `GlobalCTA`, and `SiteFooter` are mounted once in `src/app/[locale]/layout.tsx` for the composed page. Do not render them inside `ForgotPasswordHero` or `ForgotPasswordForm`. The Navbar's Login/Join controls remain as implemented in the approved shared component; do not modify them for Forgot Password.
- **Observed current shared-shell route behavior:** `src/app/[locale]/layout.tsx` mounts `<RouteGlobalCTA><GlobalCTA locale={locale} /></RouteGlobalCTA>`; the current untracked `src/components/layout/route-global-cta.tsx` suppresses `GlobalCTA` only when the pathname is `/login` or `/register`. It does not yet suppress any Forgot Password path. The C1 Forgot Password frame shows `Header → Hero → Form → Footer` with no GlobalCTA band. This is a shared-shell integration decision recorded as D-RFF5 in the Form handoff; do not edit the shared layout or route-global component in Hero scope.
- **Existing shared Marquee — mandatory inside this Hero:** `src/components/design-system/marquee.tsx` must be reused inside the Forgot Password Hero section. Current API verified: `Marquee({ locale, frame = "A", className, variant = "default" })`; `variant="default"` renders a blue band + lime band; `variant="about"` renders only the lime band (with extra repeated lime cycles) matching approved inner-page heroes. It renders `role="group"` with localized `aria-label`, `dir="rtl"` for Arabic, class `c1-marquee` (current shared CSS height 150px desktop / 90px mobile, lime band positioned at top 70px desktop / 42px mobile), fixed `data-frame`/`data-variant`, and CSS-only drift animations (34s blue / 30s lime, RTL direction reversal) with reduced-motion rules in `design-system.css`.
- **Important C1 Forgot Password mismatch:** the Figma Forgot Password frames contain **no Marquee frame at all** between Hero and Form. The permanent owner rule (`AGENTS.md` §1/§8, `DESIGN_SYSTEM.md` §6) still requires reusing the existing Marquee inside every page Hero. See D-RFH2; provisional plan is to render `<Marquee locale={locale} variant="about" />` inside the Hero `<section>` after the Hero content frame, before Form, adding the shared Marquee height below the 381/436px desktop (225/258px mobile) Hero content. Never fork the Marquee or re-implement its bands/animation.
- **Suggested section files (not created during research):** `src/components/forgot-password/forgot-password-hero.tsx` (default server component with typed `en`/`ar` copy keyed by `AppLocale`) + `src/components/forgot-password/forgot-password-hero.module.css`. This follows the existing `login`/`register` section-folder pattern; do not modify those existing folders or approved sections. If motion requires client behavior, keep only a minimal client island or use CSS keyframes (the verified entrance can be pure CSS; see §6.4).
- **Breadcrumb:** semantic `<nav aria-label>` with localized label (e.g. `Breadcrumb` / `مسار التنقل` as an accessible label; copy is scaffold, not visible text; visible copy is `Home` / `الرئيسية`) containing an ordered list or inline flow; `Home` / `الرئيسية` as a next-intl `Link` to the existing locale Home route (`/` via `@/i18n/navigation`, rendering `/${locale}`), `/` separator `aria-hidden="true"`, current page `aria-current="page"`. Prototype confirms Home navigates to the locale Home frame; use the existing Home route only (no new route invented).
- **Vertical text:** decorative desktop-only text; render as `<p aria-hidden="true">` (or equivalent decorative element) with `writing-mode: vertical-rl` / rotation treatment matching approved inner/auth heroes. It is not an interactive or landmark element.
- **No buttons, form controls, icons, photos, or payment/currency assets** exist in this Hero; no `Button`, `next/image`, social, WhatsApp, or currency components are used here.
- **Shared horizontal drag hook:** not applicable. Forgot Password Hero has no carousel, slider, draggable row, or scroll container; do not import `useHorizontalDrag`, do not add pointer/touch drag logic, and do not invent a horizontal interaction.

### 6.2 Verified prototype interactions

All prototype interactions use `NAVIGATE`, transition `DISSOLVE` `0.35s`, easing `EASE_OUT`. Only the breadcrumb Home / `الرئيسية` is wired inside Hero; no other Hero node has a reaction. A hidden overlay `Classes dropdown · desktop` (180×106 at x=643, y=77, `visible: false`) was observed on desktop prototype roots; it is not part of Hero/Form and is out of scope.

| Prototype Hero frame | Clicked node | Destination frame | Destination |
| --- | --- | --- | --- |
| EN Desktop Dark `4255:5677` | Home `4255:5685` | `56:2916` | Home flow frame, EN desktop dark |
| EN Desktop Light `4255:5817` | Home `4255:5825` | `56:3428` | Home flow frame, EN desktop light |
| EN Mobile Dark `4255:5936` | Home `4255:5944` | `61:6259` | Home flow frame, EN mobile dark |
| EN Mobile Light `4255:6052` | Home `4255:6060` | `61:6479` | Home flow frame, EN mobile light |
| AR Desktop Dark `4255:12230` | الرئيسية `4255:12238` | `56:3940` | Home flow frame, AR desktop dark |
| AR Desktop Light `4255:12370` | الرئيسية `4255:12380` | `56:4452` | Home flow frame, AR desktop light |
| AR Mobile Dark `4255:12489` | الرئيسية `4255:12497` | `61:6699` | Home flow frame, AR mobile dark |
| AR Mobile Light `4255:12617` | الرئيسية `4255:12627` | `61:6919` | Home flow frame, AR mobile light |

- The Home locale root route already exists in source (`src/app/[locale]/page.tsx`, plus `src/app/[locale]/home` in the current working tree); link to the existing locale Home route only. Do not implement the prototype transition animation itself; standard Next.js navigation is sufficient.
- Form-level prototype reactions (`Send reset link` / `إرسال الرابط` → Login frame; `Back to login` / `العودة لتسجيل الدخول` → Login frame; no reactions on Panel `Back to home` pill, mobile `Back to home` row, Email input, or placeholder) are documented in `research/forgot-password/forgot-password-form.md` §6.2 and must not be implemented as real password-reset/auth without owner approval.

### 6.3 Verified Figma motion timeline (Hero — Figma evidence)

`get_motion_context` (recursive) verified on all 8 Hi-Fi root frames and all 8 prototype roots: every variant has **one** timeline cohort with `durationMs: 2000` and `loopMode: "loop"` (exported `repeat: Infinity`). Animated nodes are `00 Header`, Hero `Eyebrow`, title line 1, title line 2, `Breadcrumb`, and desktop-only `Vertical text`. **Form nodes have zero animation** (Form frame `get_motion_context` returned no nodes; see Form handoff).

Animated node IDs verified on Hi-Fi roots (all prefixed `4303:`):

| Hi-Fi root frame | Variant | Header | Eyebrow | Title line 1 | Title line 2 | Breadcrumb | Vertical text |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `4303:60254` | EN Desktop Dark | `4303:60255` | `4303:60287` | `4303:60289` (`RESET`) | `4303:60290` (`PASSWORD.`) | `4303:60291` | `4303:60295` |
| `4303:60378` | EN Desktop Light | `4303:60379` | `4303:60411` | `4303:60413` | `4303:60414` | `4303:60415` | `4303:60419` |
| `4303:60502` | EN Mobile Dark | `4303:60505` | `4303:60514` | `4303:60516` (`RESET`) | `4303:60517` (`PASSWORD.`) | `4303:60518` | none |
| `4303:60601` | EN Mobile Light | `4303:60604` | `4303:60613` | `4303:60615` | `4303:60616` | `4303:60617` | none |
| `4303:77871` | AR Desktop Dark | `4303:77872` | `4303:77904` | `4303:77906` (`إعادة تعيين`) | `4303:77907` (`كلمة المرور.`) | `4303:77908` | `4303:77912` |
| `4303:77995` | AR Desktop Light | `4303:77996` | `4303:78028` | `4303:78030` | `4303:78031` | `4303:78032` | `4303:78036` |
| `4303:78119` | AR Mobile Dark | `4303:78122` | `4303:78131` | `4303:78133` (`إعادة تعيين`) | `4303:78134` (`كلمة المرور.`) | `4303:78135` | none |
| `4303:78218` | AR Mobile Light | `4303:78221` | `4303:78230` | `4303:78232` | `4303:78233` | `4303:78234` | none |

- Desktop variants animate **6** nodes (Header + Hero eyebrow + title line 1 + title line 2 + breadcrumb + vertical text); mobile variants animate **5** nodes (Header + the same four Hero text nodes, no vertical text).
- All 8 prototype duplicates (roots listed in §1.4) were verified to carry the same 2s looping cohort on their corresponding Header/Hero descendants (`get_motion_context` counts matched Hi-Fi for every variant).
- No Figma hover/press/scroll-triggered animation exists in Hero; no other Hero nodes are animated.

**Exported keyframes** (duration 2000ms; all arrays repeat infinitely in the Figma export). Times are fractions of 2000ms; `ease` segments apply between keyframes.

| Element | Initial | Opacity keyframes (times → values) | Y keyframes (times → values) | Easing segments |
| --- | --- | --- | --- | --- |
| `00 Header` | opacity 0, y −16 | `[0, 0.25, 1]` → `[0, 1, 1]` | `[0, 0.25, 1]` → `[-16, 0, 0]` | `easeOut`, `linear` |
| `Eyebrow` | opacity 0, y 24 | `[0, 0.075, 0.375, 1]` → `[0, 0, 1, 1]` | `[0, 0.075, 0.425, 1]` → `[24, 24, 0, 0]` | `linear`, `easeOut`, `linear` |
| Title line 1 | opacity 0, y 24 | `[0, 0.115, 0.415, 1]` → `[0, 0, 1, 1]` | `[0, 0.115, 0.465, 1]` → `[24, 24, 0, 0]` | `linear`, `easeOut`, `linear` |
| Title line 2 | opacity 0, y 24 | `[0, 0.155, 0.455, 1]` → `[0, 0, 1, 1]` | `[0, 0.155, 0.505, 1]` → `[24, 24, 0, 0]` | `linear`, `easeOut`, `linear` |
| `Breadcrumb` | opacity 0, y 24 | `[0, 0.195, 0.495, 1]` → `[0, 0, 1, 1]` | `[0, 0.195, 0.545, 1]` → `[24, 24, 0, 0]` | `linear`, `easeOut`, `linear` |
| `Vertical text` (desktop only) | opacity 0 | `[0, 0, 1, 1]` with times `[0, 0.235, 0.535, 1]` | none | `linear`, `easeOut`, `linear` |

**Converted absolute times (ms) for implementation:**
- `Eyebrow`: opacity 0→1 from 150ms to 750ms; Y 24→0 from 150ms to 850ms.
- `Title line 1`: opacity begins 230ms, completes 830ms; Y completes 930ms.
- `Title line 2`: opacity begins 310ms, completes 910ms; Y completes 1010ms.
- `Breadcrumb`: opacity begins 390ms, completes 990ms; Y completes 1090ms.
- `Vertical text` (desktop only): opacity begins 470ms, completes 1070ms; no Y motion.
- `00 Header`: starts at 0ms, opacity completes 500ms, Y completes 500ms (but see §6.4: Header is NOT Hero scope).

All settle to fully visible by ~1.1s (Header by 0.5s) within the 2s cycle before the exported `repeat: Infinity` restarts from opacity 0.

**Critical interpretation:** the export uses `repeat: Infinity` / `loopMode: "loop"`, which would replay from opacity 0 every 2 seconds and make the Hero heading/breadcrumb blink/disappear continuously. That is unsuitable for an auth page's primary heading and conflicts with the rule that content must remain visible/usable. D-RFH1 asks the owner to confirm one-shot entrance vs literal loop.

### 6.4 Implementer-owned motion execution (of verified Hero timeline)

- **Header timeline is NOT Hero scope.** The `00 Header` animated node belongs to the approved shared `Navbar` mounted by layout. Do not animate, clone, or reimplement the Navbar from `ForgotPasswordHero`; preserve the approved shared-shell behavior. Implement only the in-scope Hero nodes (eyebrow → title lines → breadcrumb → vertical text).
- **Recommended execution (pending D-RFH1):** play the verified Hero keyframes **once** on mount using CSS animations (opacity + translateY only, transform/translate GPU-friendly), with `animation-fill-mode: both` or equivalent final state so content ends fully visible. Do not introduce a dependency (GSAP/Framer Motion are not installed; adding one requires owner approval under `AGENTS.md` §13). If a tiny client island is needed for replay/visibility control, keep it minimal and clean up timers/observers on unmount; pure CSS is preferred for this entrance.
- **Reduced motion:** under `@media (prefers-reduced-motion: reduce)`, remove the entrance animations entirely and render all Hero content visible in its final state (opacity 1, translate 0). No looping/flashing; Marquee's existing reduced-motion treatment remains owned by the shared Marquee component.
- **RTL/responsive safety:** animate opacity/vertical translate only (no horizontal slide), so RTL/Arabic and EN behave identically; ensure transforms do not cause overflow/clipping of Arabic glyphs; keep content visible if animations fail to load (`animation-fill-mode`/base styles must not leave invisible content permanently). Marquee shared CSS handles its own RTL direction and reduced-motion behavior.
- **No Figma motion claims beyond the exported Hero timeline.** The Header timeline is reported as verified evidence but is out of scope to reimplement; any additional flourishes are implementation choices, not Figma-specified.

### 6.5 Accessibility requirements

- Use semantic `<section aria-labelledby>` (or equivalent) with the single page `<h1>` in Hero; heading order starts at `<h1>` on the page. Form follows with section-level heading(s), not another `<h1>`.
- Breadcrumb: `<nav aria-label>` with localized label; current page has `aria-current="page"`; separator `/` is `aria-hidden="true"`; Home is a real keyboard-focusable link with global focus-visible style preserved.
- Vertical text: decorative, `aria-hidden="true"`; absent on mobile.
- Marquee inside Hero: shared component already exposes `role="group"` and localized `aria-label`; its bands are hidden from assistive tech inside the shared component; do not duplicate hidden tracks or labels.
- Contrast: verify `text/muted` (`#8a8a8a` on `#0c0c0c`, `#6b6b6b` on `#f4f4f1`), accent text, and outline stroke in both themes. Do not lower existing focus-visible outline (`2px solid var(--accent-lime)`, offset 4px); verify visible against both Hero backgrounds.
- Motion: respect `prefers-reduced-motion`; never hide core heading/navigation permanently behind animation or JS failure.
- Keyboard: only the Home breadcrumb is interactive in Hero; tab order reaches it naturally in logical order in both EN/AR.
- `/ar` breadcrumb and title content must remain intact for assistive tech: title `إعادة تعيين كلمة المرور.`, breadcrumb `الرئيسية` → `/` → `نسيت كلمة المرور`; keep `2026` numeric in vertical text (decorative `aria-hidden`).

---

## 7. Asset inventory with verified local paths

**Hero requires no image, icon, font-file, video, or SVG assets.** Typography comes from `next/font` families already loaded in `src/app/[locale]/layout.tsx` (`Archivo` italic display, `Roboto`, `Space_Grotesk`, `Readex_Pro`, `Alexandria`). The Marquee is code/CSS only.

| Item | Figma slot / evidence | Local path / status |
| --- | --- | --- |
| Hero photography / icons | None in any of the 8 Hero frames | Not applicable — do not add imagery or icons |
| Hero decorative vertical text | Text nodes only (`4303:60295`, `4303:77912`, etc.) | Text content, no asset |
| Shared Marquee | Shared design-system component, not a Figma Hero asset | Reuse `src/components/design-system/marquee.tsx` + existing `design-system.css`; no new asset |
| Forgot Password Panel photo (Form only) | Desktop Form Panel image fill `imageHash=97b984e7f8958deecedaf47c1fe3627dec0292d1`, `scaleMode=FILL`; documented in `forgot-password-form.md` §7 | `public/images/forgot-password/forgot-password-panel.webp` — verified exists (created byte-identically during this research from `public/images/blog/blog-post/recent-post-workout.webp`, same SHA-256 also present at `public/images/about/who-we-are-photo-2.webp`): WebP, **1024×1024**, **134,940 bytes**, no alpha, sRGB, 3 channels; SHA-256 `F07E0BED44CA8DF68E967E641700856A09163D30D075D9EAC39AF7B53A919CCF`; **not a Hero asset** |
| Stray Header/Footer logo mask image | Image fill hashes inside shared Header/Footer logo mask instances (`#keep Logo/Mark/Mask/Rectangle`, `#keep Logo/Wordmark/Mask/Rectangle`) | Not a Forgot Password Hero or Form asset; ignore |
| Auth Panel hash cross-check | Login panel `public/images/login/login-panel.webp` hash `f05706c1...` (74,790 bytes) and Register panel `public/images/register/register-panel.webp` hash `766f8b61...` (212,510 bytes) are different images | Do not substitute Login/Register panels or `public/images/service-details/more-services/personal-coaching.webp` (a different byte re-encode, 107,620 bytes) for the verified Forgot Password Panel path |

- No Hero asset is missing, and no owner-supplied asset is needed for Hero. Temporary Figma asset URLs are not used. The `public/images/forgot-password/` directory was created during this research only for the verified Form Panel asset; no source files were modified.

---

## 8. Responsive behavior

Figma supplies Desktop (1440) and Mobile (390) only; tablet/intermediate values below are deliberate **derived implementation decisions (non-token)**, building on existing auth/inner-page hero conventions (`≤767` mobile, `768–1099` tablet, `≥1100` desktop split).

| Range | Layout | Typography / details |
| --- | --- | --- |
| ≥1440 (wide) | Section background full-bleed; inner content wrapper `max-width: 1440px` centered; padding `64px 80px 80px`; Row max-width 1280, single content column; desktop vertical edge text shown (EN right / AR left); Marquee full-width inside Hero | Exact desktop: eyebrow 13px; title 80px; breadcrumb 14px; vertical 12px |
| 1100–1439 (fluid desktop) | Inline padding `clamp(40px, 5.55vw, 80px)`; content max-width 1280 fluid; keep top/bottom `64px/80px`; vertical text kept only if it fits at edge without horizontal scroll/clipping (hide below 1100 if edge placement is unsafe — verify) | Title `clamp(56px, 5.56vw, 80px)` for both locales (retain AR 1.25 line-height and EN 0.92); eyebrow 13px; breadcrumb 14px |
| 768–1099 (tablet derived) | Single column centered with max-width ~800px; padding `48px 40px 64px`; no vertical text; Marquee inside Hero remains full-width | Title `clamp(48px, 6.5vw, 64px)` EN (0.92) / AR (1.25); eyebrow 13px; breadcrumb 14px; content left EN / right AR |
| ≤767 (mobile reference 390) | Exact mobile spacing: padding `28px 20px 40px`; Row/content width `min(350px, 100%)` at 20px inline insets; VERTICAL stack Row gap 28, Col gap 18; vertical text hidden; Marquee composes below content inside Hero | Exact mobile: eyebrow 13px; title 44px / 0.92 EN and 44px / 1.25 AR; breadcrumb 14px; no vertical text |
| ≤360 (narrow guard) | Keep single-column; inline padding `clamp(16px, 5.13vw, 20px)`; allow natural wrapping/height growth; no fixed Hero height; breadcrumb may wrap with gap | Title `clamp(38px, 11.3vw, 44px)` EN (verify `PASSWORD.` does not overflow), AR keep 44px or clamp only if needed with lh 1.25; verify no clipped Arabic glyphs |

- **Height & Marquee:** do not hard-code Figma section heights (381/436/225/258) as `height`. Hero content uses padding and natural flow; composing the mandatory shared Marquee inside Hero adds the shared component's own height (current `.c1-marquee`: 150px desktop / 90px mobile, media-query-adjusted by shared CSS), so total Hero height exceeds the Figma Hero frame and Form starts lower. This is the permanent owner-rule consequence (D-RFH2), not a bug. Do not compensate by negative-margin overlapping Form.
- **No overflow:** apply `overflow-x: clip` on Hero/section wrapper if needed for vertical edge text/Marquee rotated bands; ensure vertical edge text never creates page-level horizontal scrolling and never clips glyphs.
- **Content order** is always eyebrow → title → breadcrumb; breadcrumb stays readable/wrappable in narrow widths; no hidden title lines.
- **Marquee shared behavior:** its internal height/directions/RTL/reduced-motion are controlled by `design-system.css`; do not add per-section overrides except optional scoped `className` for placement if approved.

---

## 9. RTL requirements

- Root (`html`) and section use `dir="rtl"` for Arabic; CSS uses logical properties (`padding-inline`, `margin-inline`, `text-align: start/end`, `inset-inline-*`) except where verified Figma positioning requires edge-specific values (EN right edge vs AR left edge vertical text).
- **Arabic layout is not a mechanical mirror:** Eyebrow/title/breadcrumb are right aligned; AR title uses Alexandria Black 80/125% desktop and 44/125% mobile (not italic/uppercase); AR vertical text sits at the left page edge (`x=44` raw node) and reads in its intended vertical orientation. Verify rendered reading direction visually, not just CSS mirroring.
- **Breadcrumb RTL:** data/logical order is `الرئيسية` (Home link) → `/` → `نسيت كلمة المرور` (current). With RTL flow, `الرئيسية` appears at the right (x=141 in the 194px breadcrumb frame) and `نسيت كلمة المرور` at the left (x=0). The `/` is decorative `aria-hidden`; ensure no bidi reordering of slash/words. AR breadcrumb is Readex Pro Medium 14px / 1.65, current `text/primary`, inactive/separator `text/muted`.
- **Mixed content:** `2026` in Arabic vertical text stays numeric and in order inside `تأسس 2026 · الرياض · عنان للاستدامة` (wrap/isolate digits if browser bidi shifts them; do not translate brand/city names); AR eyebrow includes number `13` before the em dash — keep `13` at the right reading start (`13 — نسيت كلمة المرور`) exactly as authored. If needed, use `<bdi dir="ltr">` / `unicode-bidi: isolate` around Latin/digits without altering visible copy.
- **Arabic typography constraints:** no italic display, no forced uppercase, no negative letter-spacing; use Readex Pro for labels/body and Alexandria for display; preserve measured 1.25 line-height on AR display and allow natural height so glyphs/descenders are not clipped.
- **Motion in RTL:** verified Hero animation uses opacity and vertical `y` only; it is direction-neutral, so it works unchanged in RTL. Stagger order remains logical content order (eyebrow → title line 1 → title line 2 → breadcrumb → vertical text). No horizontal slide that could look inverted or clip; test clipping at desktop/mobile in Arabic.
- **Marquee in RTL:** shared Marquee receives `locale="ar"`, sets `dir="rtl"`, reverses track animation direction per its CSS, includes Arabic copy; do not add a second direction reversal in Forgot Password Hero. Verify its bands/edge rotation do not cause clipping/overflow.
- **Vertical text:** decorative `aria-hidden`; desktop only; EN right edge `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` tracking +20%; AR left edge `تأسس 2026 · الرياض · عنان للاستدامة` tracking 0; verify writing-mode orientation and text direction in both locales.
- **Focus/navigation:** breadcrumb Home link is the only focusable Hero control; focus outline must be visible in RTL at the right side without clipping by section overflow.

---

## 10. Implementation notes

- **Files (future approved implementation only):** create Forgot Password section files only when implementation is approved: `src/components/forgot-password/forgot-password-hero.tsx` (server component; typed `en`/`ar` copy keyed by `AppLocale`) and `src/components/forgot-password/forgot-password-hero.module.css`. Page route/component (`src/app/[locale]/forgot-password/page.tsx` or `/forget-password` candidate) is **not** created in research (`src/app/[locale]/forgot-password` and `src/app/[locale]/forget-password` do not exist) and remains blocked on the owner route decision in `forgot-password-form.md` §11 (D-RFF2). When approved, the page renders Hero + Form inside `<main id="main-content">`; the shared locale layout already supplies Navbar/RouteGlobalCTA/SiteFooter once.
- **Concurrent owner work observed (do not modify/assume approved):** `src/app/[locale]/login/page.tsx`, `src/components/login/*`, `src/app/[locale]/register/page.tsx`, `src/components/register/*`, and `src/components/layout/route-global-cta.tsx` exist as untracked working-tree files. In particular, current `src/components/login/login-form.tsx` renders a `Forgot password?` link with `href="/forget-password"` (singular-verb path, no such route exists yet). Reuse their patterns only as precedent; do not edit them or depend on them as approved routes.
- **Do not duplicate shared shell:** never render `Navbar`, `GlobalCTA`, or `SiteFooter` in `ForgotPasswordHero` or the Forgot Password page. Note the C1 Forgot Password frame shows Header → Hero → Form → Footer with no visible GlobalCTA band, while the permanent layout rule still mounts `RouteGlobalCTA` around `<GlobalCTA />`; current `route-global-cta.tsx` only suppresses it for `/login` and `/register`. See D-RFF5 in the Form handoff for the owner decision; do not silently remove GlobalCTA from layout or add a local suppression in Hero.
- **Marquee integration:** inside the Hero `<section>`:
  - render the Hero content wrapper (`.frame`) first, then `<Marquee locale={locale} variant="about" />` (provisional; see D-RFH2). Use existing import `@/components/design-system/marquee`; do not copy CSS bands/animations into the Forgot Password module. Its `className` may be used only if a scoped presentation need is approved; default shared styling preserves brand treatment.
  - Confirm effective shared height (150px desktop / 90px mobile per current CSS) and no overlap with Form; form handoff assumes the same composition.
- **Styling/tokens:** use `var(--bg-base)`, `var(--accent-text)`, `var(--text-primary)`, `var(--text-muted)` and existing font vars (`--font-display-family`, `--font-body-family`, `--font-label-family` in `globals.css`; verify exact mappings before use). Scope direct values (padding 64/80/80, gap 56/28/24/18, title sizes 80/44, line-heights 0.92/1.25, tracking 16%/20%/0, stroke 1.5px/1px, mobile padding 28/20/40) in `forgot-password-hero.module.css`; do not promote them to global tokens. Use `:global(html[lang="ar"])` / `[dir="rtl"]` overrides consistent with existing sections.
- **Title outline technique:** transparent text fill + `-webkit-text-stroke` (or a supported equivalent) with `paint-order`/line-height; verify in Chromium/other browsers and both themes. Ensure screen-reader text is intact (no `aria-hidden` on title). For Arabic, stroke thickness may render visually differently; verify against the AR frame without clipping glyph edges.
- **Vertical text placement:** use the existing auth/inner-hero pattern (`writing-mode: vertical-rl`, rotation/position at page edge; EN right, AR left), not raw Figma x/y blindly; ensure it remains within/along the Hero edge without causing horizontal scroll or clipping (D-RFH3). Hide on mobile and (derived) below 1100 where edge placement cannot be safe.
- **Motion implementation:** implement verified in-scope keyframes (eyebrow, title line 1, title line 2, breadcrumb, vertical text) with pure CSS keyframes/transitions (no new dependency), recommended once; never animate shared Header. Use `@media (prefers-reduced-motion: reduce)` to disable animations and show the final visible state immediately. Clean up any JS timers/observers if used. Do not leave content invisible if CSS animation fails; base styles should be final-visible, with animation starting from initial keyframes (`animation-fill-mode: both` but no permanent `opacity: 0` base).
- **Interaction:** breadcrumb Home is a next-intl `Link` to `/` (locale Home). No other Hero controls; no forms; no drag hook import; no custom pointer/touch logic. Prototype transition animation is not implemented; standard navigation only. Do not add fake Forgot/Reset/Login routes in this Hero.
- **Accessibility:** section labeled; one `<h1>`; breadcrumb `<nav>` with localized label and `aria-current`; vertical text `aria-hidden`; focus-visible retained; contrast checked both themes; RTL logical layout; reduced motion respected.
- **Do not touch:** shared shell/Navbar/Footer/GlobalCTA/RouteGlobalCTA/ThemeProvider/Marquee implementation, existing approved pages/sections, concurrent Login/Register/Blog/other untracked work, `globals.css` tokens, `design-system.css` global component styles, dependencies/lockfiles, config, generated artifacts. Do not add preview/demo routes.
- **Verification commands after implementation:** `npm run lint`, `npx tsc --noEmit`, `npm run build`; because the Forgot Password route/page is not yet approved/created, the owning implementation task must confirm route availability before browser QA. Record exact outcomes and any sandbox/environment failures honestly.

---

## 11. Unresolved owner decisions

### D-RFH1 — Verified 2-second looping Hero timeline: play once or loop?

**Verified fact:** Figma `get_motion_context` exports `durationMs: 2000`, `repeat: Infinity` / `loopMode: "loop"` for `00 Header`, eyebrow, both title lines, breadcrumb, and desktop vertical text on all 8 Hi-Fi and all 8 prototype Forgot Password frames. Looping would reset opacity to 0 every 2 seconds, making the `<h1>`/breadcrumb disappear/flicker continuously on a password-reset page. The `00 Header` node belongs to shared Navbar, not Hero.

**Options:**
1. **Recommended:** Play only the in-scope Hero keyframes **once** on mount (matching exported timing/easing/arrays for one 2s cycle), ending with all content fully visible; leave shared Header/Navbar behavior to its approved shared implementation.
2. Literal loop of all exported nodes (including Header) exactly as Figma exports — continuous 2s repetition/flicker; poor usability/accessibility; would require reimplementing shared Header (not allowed).
3. Loop only Hero non-heading nodes — still makes heading vanish every 2s; not recommended.
4. No Hero entrance and keep static — conflicts with mandatory animation rule and ignores verified evidence.

**Provisional assumption:** Option 1 (one-shot verified Hero entrance; shared Header untouched).
**Impact:** animation behavior/usability/accessibility; one-shot keeps content stable while honoring verified motion.

### D-RFH2 — Mandatory shared Marquee presentation inside a Forgot Password Hero with no Figma Marquee frame

**Verified fact:** Figma Forgot Password frames contain `Header → Hero → Form → Footer` and no Marquee frame anywhere. Permanent owner rule (`AGENTS.md` §1/§8, `DESIGN_SYSTEM.md` §6) requires reusing existing `Marquee` inside every page Hero. Shared component currently supports `variant="default"` (blue+lime bands) and `variant="about"` (single lime band) and fixed `.c1-marquee` height 150px desktop / 90px mobile.

**Options:**
1. **Recommended:** Compose existing `<Marquee locale={locale} variant="about" />` inside Forgot Password Hero after the Hero content frame, before Form (single lime band, same as approved inner-page heroes), adding the shared Marquee height to the Hero/page (the page becomes taller than the Figma Forgot Password frame by the Marquee height). No fork/new component.
2. Use existing `variant="default"` (blue+lime bands) inside Hero — stronger brand band but differs from inner-page/auth-hero convention; still not in Figma Forgot Password frame.
3. Defer Forgot Password Marquee until owner provides a Forgot Password-specific Marquee frame/composition — would violate current permanent owner rule if shipped without any Marquee; not recommended.
4. Overlay/offset Marquee to keep exact Figma page height — risks overlap/clipping with Form and distorts shared band; not recommended.

**Provisional assumption:** Option 1 with `variant="about"` and default `frame="A"`, placed inside Hero after content frame.
**Impact:** visual match to Figma height, page vertical rhythm, shared Marquee consistency; must be coordinated with `forgot-password-form.md` responsive flow and owner acceptance.

### D-RFH3 — Desktop vertical text raw Figma geometry anomaly/clipping

**Verified fact:** Desktop-only vertical text nodes carry `rotation: -90` with raw node positions (EN `4303:60295`: x=1396, y=420, 331×18; AR `4303:77912`: x=44, y=420, 203×20) inside frames with `clipsContent: true`; this matches the anomaly already documented for Login/Register heroes and the raw y-position appears inherited from taller inner-page Hero templates. No Figma screenshot/export was available due to view-only permissions to visually confirm rendered placement.

**Options:**
1. **Recommended:** Use the proven approved inner/auth-page Hero implementation pattern: place decorative vertical text along the page edge (EN right edge, AR left edge), vertically oriented/readable, within a safe visible area of the Hero; hide below desktop/below 1100 if edge placement cannot be guaranteed without clipping; verify visually against C1 frames during implementation QA with owner acceptance.
2. Reproduce raw Figma node coordinates/rotation literally — risks clipping/out-of-frame text or horizontal overflow; not recommended.
3. Omit desktop vertical text entirely — loses a verified decorative element present in all 4 desktop variants; not recommended.

**Provisional assumption:** Option 1 (edge-aligned decorative text from same copy/fonts/colors; desktop only; `aria-hidden`).
**Impact:** visual fidelity at desktop edge, RTL direction, overflow/clipping behavior; no data or copy change.

### Cross-reference — Form/page decisions affecting Hero integration

The following decisions are owned by `research/forgot-password/forgot-password-form.md` §11 and affect how this Hero is mounted on a page: D-RFF1 (section-scoped Form styles / Design System gap), D-RFF2 (route path `/forgot-password` vs existing Login link `/forget-password`, submit/auth behavior, honest status states), D-RFF3 (email validation, error/status copy, error visual treatment), D-RFF4 (Back to home / Back to login destinations), D-RFF5 (shared `RouteGlobalCTA` visibility on Forgot Password), D-RFF6 (Panel image alt), D-RFF7 (mobile/tablet Panel handling and asset loading), D-RFF8 (Form Implementer-owned motion). No source route or component is created in research.

---

## 12. Acceptance criteria

- [ ] **C1-only coverage:** Hero implemented for EN/AR × Desktop/Mobile × Dark/Light from C1 Forgot Password frames (`4303:60284`, `4303:60408`, `4303:60511`, `4303:60610`, `4303:77901`, `4303:78025`, `4303:78128`, `4303:78227` and matching prototype duplicates `4255:5677`, `4255:5817`, `4255:5936`, `4255:6052`, `4255:12230`, `4255:12370`, `4255:12489`, `4255:12617`); no C2/C3 evidence, copy, or assets.
- [ ] **Global shared shell:** `Navbar`, `GlobalCTA` (via shared layout/RouteGlobalCTA behavior per D-RFF5), and `SiteFooter` exist only through `src/app/[locale]/layout.tsx` and are never recreated or duplicated inside `ForgotPasswordHero`/`ForgotPasswordForm`; approved shell design/behavior preserved.
- [ ] **Mandatory Marquee reuse:** existing `src/components/design-system/marquee.tsx` renders inside the Forgot Password Hero section below the Hero content (provisional `locale={locale} variant="about"` read `frame="A"`), with no fork/duplicated animation code, correct EN/AR direction/RTL, shared reduced-motion behavior, responsive height, and no overlap with Form.
- [ ] **Desktop layout:** `bg/base`; padding `64px 80px 80px`; Row max-width 1280 gap 56; Col gap 24; EN Row 1280×237 / AR Row 1280×292 (natural height allowed); single content column; no horizontal overflow; vertical text present at desktop edge per D-RFH3.
- [ ] **Mobile layout:** `bg/base`; padding `28px 20px 40px`; Row width 350 gap 28; Col gap 18; no vertical text; natural height (reference 225 EN / 258 AR, grows with fonts/wrapping); Marquee composed below content inside Hero; no horizontal overflow.
- [ ] **Exact EN/AR copy:** eyebrow `13 — FORGOT PASSWORD` / `13 — نسيت كلمة المرور`; title line 1 `RESET` / `إعادة تعيين`; line 2 `PASSWORD.` / `كلمة المرور.` (periods retained); breadcrumb `Home` / `/` / `Forgot password` and `الرئيسية` / `/` / `نسيت كلمة المرور` with correct logical RTL order; desktop vertical `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` / `تأسس 2026 · الرياض · عنان للاستدامة` (digits `2026` preserved, middle dots).
- [ ] **Hero typography:** eyebrow 13px Space Grotesk Medium / Readex Pro Medium with tracking +16% EN / 0 AR; title Archivo Black Italic 80px desktop & 44px mobile / 0.92 EN, Alexandria Black 80px desktop & 44px mobile / 1.25 AR; line 1 transparent fill + outside stroke `text/primary` 1.5px desktop / 1px mobile, line 2 fill `accent/text`; breadcrumb Roboto Medium 14/1.5 EN and Readex Pro Medium 14/1.65 AR with gap 10; vertical text 12px per locale; no italic/uppercase/negative tracking on Arabic; glyphs never clipped.
- [ ] **Semantic structure:** one page `<h1>` in Hero (two styled spans inside it, full accessible text), labeled `<section>`, breadcrumb `<nav aria-label>` with localized label, `aria-current="page"` on current page, separator `aria-hidden="true"`, Home link to existing locale Home route via next-intl `Link` (no dead link/invented route), vertical text `aria-hidden="true"`; Form uses section-level headings only.
- [ ] **Dark/Light theme mapping:** section `bg/base` (`#0c0c0c`/`#f4f4f1`); eyebrow and title line 2 `accent/text` (`#d3fe31`/`#0052cc`); line 1 stroke and current breadcrumb `text/primary` (`#fcfcfc`/`#0c0c0c`); muted breadcrumb/separator/vertical text `text/muted` (`#8a8a8a`/`#6b6b6b`); verified independently in EN/AR × Dark/Light at all widths; switching theme does not change locale/direction.
- [ ] **RTL behavior:** `<html dir="rtl">` for Arabic; eyebrow/title/breadcrumb right aligned; AR breadcrumb visually `الرئيسية` right → `/` → `نسيت كلمة المرور` left while logical DOM/reading order is `الرئيسية` → `/` → `نسيت كلمة المرور`; vertical text at left edge; Arabic fonts/line-heights as specified; mixed Arabic/`2026`/`13` text renders in correct order; no mirrored photo/assets (Hero has none); focus ring visible and unclipped in RTL.
- [ ] **Interactions:** breadcrumb Home navigates to existing locale Home route; no other Hero controls or reactions; prototype transition not reimplemented; no fake auth/reset/Login routes created; no dead `href="#"`.
- [ ] **Motion:** verified Hero timeline implemented for in-scope nodes (eyebrow, title line 1, title line 2, breadcrumb, desktop vertical text) per owner-approved D-RFH1 choice (provisional once, 2s cycle, exact exported timing/easing, ending fully visible); shared `00 Header` timeline not reimplemented or altered; `prefers-reduced-motion: reduce` disables entrance animations with content immediately visible; content never permanently hidden if CSS/JS fails; any JS timers/observers cleaned up on unmount; animations work in EN/AR and at all responsive widths without horizontal slide/clipping; no console errors/hydration or layout-shift issues.
- [ ] **Shared drag hook / no custom drag:** no horizontal drag interaction in Hero; `src/hooks/use-horizontal-drag.ts` not imported and no custom pointer/mouse/touch drag logic added.
- [ ] **Assets & performance:** Hero uses no new image/icon/SVG assets; typography from existing `next/font` layout; Marquee is shared code/CSS; no runtime Figma URLs; no new dependencies/preview routes; shared shell and Marquee CSS not modified.
- [ ] **Verification commands & browser QA:** after approved implementation run `npm run lint`, `npx tsc --noEmit`, `npm run build` and record exact results/environment failures honestly; browser/manual QA covers EN/AR × Dark/Light at desktop 1440 + 1280/1100, tablet 768/820/1024, mobile 390/375/360/320, wide ≥1920; checks Marquee reuse/height/RTL/reduced motion, vertical text edge placement/clipping, shared shell presence exactly once, focus/keyboard, native text overflow, console errors; owner performs final manual acceptance.
