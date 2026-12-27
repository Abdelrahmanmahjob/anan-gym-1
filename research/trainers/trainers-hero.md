# C1 Trainers — 01 Hero Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, or dependency changes).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-26.
**Handoff status:** Complete for research. Assets noted with image hashes; actual download from Figma requires API access (returned 403 without a token) and is listed as a pending asset task in §11.

**Authoritative rules:** `AGENTS.md`, `DESIGN_SYSTEM.md`. Global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must not be duplicated here. Every section requires intentional animation with reduced-motion support. The existing shared `Marquee` must be reused inside every page Hero. No Concept 2/3 evidence, copy, or assets were inspected or used.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **Trainers** page, **`01 Hero`** section only (eyebrow, outline/accent heading, breadcrumb, float tag, vertical text, hero photo image, visual composition).
- Coverage: EN (LTR) / AR (RTL) × Desktop (1440) / Mobile (390) × Dark / Light.
- Layout, typography, copy, theme behavior, Marquee reuse requirement (shared component mounted adjacent to Hero in Figma; implementation rule requires it **inside** Hero), assets, interactions, motion evidence, responsive/RTL plan.
- The shared `Marquee` frame adjacent to Hero in Figma is covered here only for context; its component API (`locale`, `frame`, `className`) is documented in `DESIGN_SYSTEM.md` §6 and `research/classes/classes-hero.md`.

### 1.2 Out of scope

- All other Trainers page sections (`00 Header`, `Marquee` as standalone section, `02 Team`, `09 Final CTA`, `10 Footer`) — Team handoff is `trainers-team.md`; global shell/CTA/Footer out of scope.
- The shared Marquee component itself (existing `src/components/design-system/marquee.tsx`) — out of scope; reuse only.
- No horizontal dragging in Hero; `use-horizontal-drag.ts` not applicable here.
- No Concept 2/3 nodes/copy/assets/interactions; no Figma mutation, no source/config/dependency changes.

### 1.3 Evidence method

- Figma MCP `use_figma` (read-only Plugin API) for bounds, fills, strokes, dash patterns, typography, component instances, image hashes.
- Duplicate Hi-Fi Trainers frames on page `2:11`/`2:12` match.
- Image hashes extracted from raw fill objects (`imageHash` property); temporary Figma asset URLs not recorded/used at runtime. Image download from Figma REST API returned 403 (no auth token) — assets listed as pending download in §11.
- Working tree: pre-existing uncommitted work preserved; this task adds only the two Trainers handoffs.

### 1.4 Frame / section node table

| Locale / viewport / theme | Page frame | `01 Hero` section | Section size | Row / Col / Visual | Marquee (adjacent) | Vertical text (desktop only) | Float tag |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:52939` | `4303:52969` | 1440×584, y=99 | Row `4303:52970` (1280×440, x=80,y=64); Col `4303:52971` (664×237, left); Visual `4303:52980` (560×440, x=720) | `4303:52990` (1440×145, y=683) | `4303:52989` (x=1396,y=420) | `4303:52983` (210×65, x=-36,y=344) |
| EN Desktop Light | `4303:53084` | `4303:53114` | 1440×584, y=99 | Row `4303:53115`; Col `4303:53116`; Visual `4303:53125` | `4303:53135` | `4303:53134` | `4303:53128` |
| EN Mobile Dark | `4303:53229` | `4303:53238` | 390×493, y=118 | Row `4303:53239` (350×425, VERTICAL); Col `4303:53240`; Visual `4303:53249` (350×240, y=185) | `4303:53258` (390×88, y=611) | none | `4303:53252` (210×65, x=16,y=164) |
| EN Mobile Light | `4303:53353` | `4303:53362` | 390×493, y=118 | Row `4303:53363`; Col `4303:53364`; Visual `4303:53373` | `4303:53382` | none | `4303:53376` |
| AR Desktop Dark | `4303:70556` | `4303:70586` | 1440×584, y=101 | Row `4303:70587` (1280×440, x=80,y=64); Visual `4303:70588` (560×440, x=0); Col `4303:70597` (664×292, x=616,y=74, right) | `4303:70607` (1440×145, y=685) | `4303:70606` (x=44,y=420) | `4303:70591` (179×66, x=417,y=344) |
| AR Desktop Light | `4303:70701` | `4303:70731` | 1440×584, y=101 | Row `4303:70732`; Visual `4303:70733`; Col `4303:70742` | `4303:70752` | `4303:70751` | `4303:70736` |
| AR Mobile Dark | `4303:70846` | `4303:70855` | 390×526, y=118 | Row `4303:70856` (350×458, VERTICAL); Col `4303:70857`; Visual `4303:70866` (350×240, y=218) | `4303:70875` (390×88, y=644) | none | `4303:70869` (179×66, x=155,y=164) |
| AR Mobile Light | `4303:70970` | `4303:70979` | 390×526, y=118 | Row `4303:70980`; Col `4303:70981`; Visual `4303:70990` | `4303:70999` | none | `4303:70993` |

Verified text IDs — EN Desktop Dark: eyebrow `4303:52972` ("04 — TRAINERS"); Title line 1 `4303:52974` ("MEET THE"); line 2 `4303:52975` ("TEAM."); breadcrumb `4303:52976` (Home `4303:52977`, / `4303:52978`, Trainers `4303:52979`); vertical text `4303:52989`; float tag title `4303:52987` ("Coaches"), subtitle `4303:52988` ("ANAN SUSTAINABILITY"), icon `4303:52984` (32×32 lime circle, bullet `•` `4303:52985`). EN Mobile Dark: eyebrow `4303:53241`; title lines `4303:53243`/`4303:53244`; breadcrumb `4303:53245` (Home `4303:53246`, / `4303:53247`, Trainers `4303:53248`); float tag title `4303:53256`, subtitle `4303:53257`, icon `4303:53253`. AR Desktop Dark: eyebrow `4303:70598` ("04 — المدربون"); title lines `4303:70600` ("تعرّف على")/`4303:70601` ("الفريق."); breadcrumb `4303:70602` (المدربون `4303:70603`, / `4303:70604`, الرئيسية `4303:70605`); vertical text `4303:70606`; float tag title `4303:70593` ("المدربون"), subtitle `4303:70594` ("Anan Sustainability"), icon `4303:70595`. AR Mobile Dark: eyebrow `4303:70858`; title lines `4303:70860`/`4303:70861`; breadcrumb `4303:70862`; float tag title `4303:70871`, subtitle `4303:70872`, icon `4303:70870`.

Mobile chip/tab equivalents: not applicable (Hero has no filter controls).

Page context: Header `00 Header` at y=0 (height 99 desktop EN, 101 desktop AR, 71 mobile); Marquee starts y=683 EN / 685 AR desktop, 611 EN / 644 AR mobile; `02 Team` starts y=828 EN desktop, 830 AR desktop, 699 EN mobile, 732 AR mobile. Global shell components remain mounted once by layout.

---

## 2. Desktop and Mobile specifications

All values **direct Figma measurements** unless marked Variable. Light/Dark share geometry.

### 2.1 Desktop (1440px)

| Property | Verified Figma specification |
| --- | --- |
| Section frame | 1440×584; starts y=99 EN, y=101 AR; below Header (`00 Header`, height 99 EN / 101 AR). |
| Section bg | No fill (inherits page `bg/base`); Hero treatment is dark in both page themes (§4). |
| Row | 1280×440, x=80, y=64; HORIZONTAL auto-layout, itemSpacing 56, primary FIXED, counter AUTO. **EN:** Col at left (x=0), Visual at right (x=720). **AR:** Visual at left (x=0), Col at right (x=616) — RTL swap of visual and content order. |
| Col | VERTICAL auto-layout, itemSpacing 24; EN width 664 height 237 at y=101.5; AR width 664 height 292 at x=616,y=74. |
| Eyebrow | EN `04 — TRAINERS`: Space Grotesk Medium 13px / 150%, tracking 16%, LEFT, `accent/text` (lime #d3fe31 dark / blue #0052cc light), bound variable `VariableID:21:13`. AR `04 — المدربون`: Readex Pro Medium 13px / ~165%, tracking 0, RIGHT (x=578), `accent/text`. |
| Title | 2 lines, VERTICAL itemSpacing 0, width 664. EN Archivo Black Italic 80px / lh 92%, LEFT: line 1 `MEET THE` outline stroke `text/primary` (no fill); line 2 `TEAM.` fill `accent/text`. AR Alexandria Black 80px / lh 125%, RIGHT: line 1 `تعرّف على` outline stroke `text/primary`; line 2 `الفريق.` fill `accent/text`. |
| Breadcrumb | HORIZONTAL auto-layout, itemSpacing 10, height 21. EN width 116 at y=216: `Home` (Roboto Medium 14, `text/secondary`) / `/` / `Trainers` (Roboto Medium 14, `text/primary`), all LEFT. AR width 135 at y=269 (desktop x=529): `المدربون` (Readex Pro Medium 14, `text/primary`) / `/` / `الرئيسية` (Readex Pro Medium 14, `text/secondary`), all RIGHT — DOM order [المدربون, /, الرئيسية] renders right-to-left as "الرئيسية / المدربون". |
| Vertical text | Desktop only, at x=1396 EN / x=44 AR, y=420. EN `EST. 2026 · RIYADH · ANAN SUSTAINABILITY`: Space Grotesk Medium 12px / 150%, tracking 20, LEFT, `text/secondary`. AR `تأسس 2026 · الرياض · عنان للاستدامة`: Readex Pro Medium 12px / ~165%, tracking 0, RIGHT, `text/secondary`. Runs vertically along the page edge. |
| Visual | 560×440, layoutMode NONE. EN at x=720,y=0; AR at x=0,y=0. Contains Hero photo + Float tag. |
| Hero photo | IMAGE fill, scaleMode FILL, 560×440. imageHash `412144b999658ff31e92f153c2e5921c025ad329`. No separate EN/AR variant (same image both locales). |
| Float tag | Rounded rect radius 18, 210×65 EN / 179×66 AR. EN dark bg `#0c0c0c` at x=-36,y=344 (overhangs left edge); light bg `#ffffff`. AR dark bg `#0c0c0c` at x=417,y=344 (right side for RTL); light bg `#ffffff`. Children: Icon frame 32×32 radius 10, lime fill `accent/lime` (#d3fe31), contains bullet glyph `•` text centered; text frame VERTICAL itemSpacing 0: line 1 `Coaches` EN / `المدربون` AR (Archivo Black Italic 20px EN / Alexandria Black 20px AR, lh 110%, white fill dark theme / dark fill light theme); line 2 `ANAN SUSTAINABILITY` EN / `Anan Sustainability` AR (Space Grotesk Medium 11px / Readex Pro Medium 11px, lh 150/165%, tracking 10 EN / 0 AR, `text/secondary`). |

### 2.2 Mobile (390px)

| Property | Verified Figma specification |
| --- | --- |
| Section frame | EN 390×493, AR 390×526; starts y=118 (below 47px status bar + 71px header). |
| Row | 350×425 EN / 458 AR, x=20, y=28; VERTICAL auto-layout, itemSpacing 28, primary AUTO, counter FIXED. Same content order top-to-bottom in both locales (Col then Visual). |
| Col | VERTICAL, itemSpacing 18; EN width 350 height 157; AR width 350 height 190. |
| Eyebrow | Same as desktop; 13px; EN tracking 16%, AR tracking 0; colors per theme. |
| Title | EN Archivo Black Italic 44px / lh 92% (width 350, height 80); AR Alexandria Black 44px / lh 125% (width 350, height 110). Same line-1-stroke / line-2-fill treatment. |
| Breadcrumb | Same copy/styles as desktop; width 116 EN / 135 AR, height 21 EN / 23 AR; at y=136 EN / y=167 AR. |
| Vertical text | None on mobile. |
| Visual | 350×240, layoutMode NONE. EN at x=0,y=185; AR at x=0,y=218. Contains Hero photo + Float tag. |
| Hero photo | IMAGE fill, scaleMode FILL, 350×240. Same imageHash `412144b999658ff31e92f153c2e5921c025ad329`. |
| Float tag | Radius 18, 210×65 EN / 179×66 AR. EN at x=16,y=164 (inset); AR at x=155,y=164 (right-aligned for RTL). Same children/content as desktop. |

- Hidden/visible differences: none in copy; vertical text desktop-only; mobile Row stacks Col above Visual (no side-by-side); float tag inset vs overhang; section height differs EN (493) vs AR (526) mobile due to Arabic title line-height 125 vs 92.

---

## 3. EN and AR differences (exact copy)

### 3.1 Exact copy

| Element | English | Arabic |
| --- | --- | --- |
| Eyebrow | `04 — TRAINERS` | `04 — المدربون` |
| Title line 1 | `MEET THE` | `تعرّف على` |
| Title line 2 | `TEAM.` | `الفريق.` |
| Breadcrumb 1 (link) | `Home` | `الرئيسية` |
| Breadcrumb separator | `/` | `/` |
| Breadcrumb 2 (current) | `Trainers` | `المدربون` |
| Vertical text | `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` | `تأسس 2026 · الرياض · عنان للاستدامة` |
| Float tag line 1 | `Coaches` | `المدربون` |
| Float tag line 2 | `ANAN SUSTAINABILITY` | `Anan Sustainability` |
| Float tag icon | `•` (bullet glyph) | `•` (bullet glyph) |

Notes:
- Keep Arabic exact wording: `المدربون` (with diacritics as shown), `تعرّف على`, `الفريق.` (period), `الرئيسية`, `تأسس 2026 · الرياض · عنان للاستدامة`, `Anan Sustainability` (Latin brand name kept in Arabic UI).
- Float tag line 2 uses Latin `Anan Sustainability` in Arabic (brand name not translated).
- Breadcrumb `Home` links to Home page; `Trainers` is current page (no link).

### 3.2 Typography / layout differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Header placement | Col left (x=0), Visual right (x=720); text LEFT aligned. | Visual left (x=0), Col right (x=616); text RIGHT aligned. RTL swap of visual/content blocks. |
| Eyebrow | Space Grotesk Medium 13/1.5 tracking 16%; LEFT. | Readex Pro Medium 13/~1.65 tracking 0; RIGHT. |
| Title | Archivo Black Italic 80px/.92 desktop, 44px/.92 mobile; line 1 stroke outline, line 2 fill accent. | Alexandria Black 80px/1.25 desktop, 44px/1.25 mobile; RIGHT aligned; line 1 stroke outline, line 2 fill accent. No negative tracking; no uppercase transform. |
| Breadcrumb | 14px Roboto Medium; `text/secondary` for Home/, `text/primary` for Trainers; LEFT. | 14px Readex Pro Medium; `text/primary` for المدربون, `text/secondary` for الرئيسية/; RIGHT; logical order main→trainers renders right-to-left. |
| Vertical text | Space Grotesk Medium 12/1.5 tracking 20; LEFT; page right edge. | Readex Pro Medium 12/~1.65 tracking 0; RIGHT; page left edge. Desktop only. |
| Float tag | 210×65; icon left, text right; title `Coaches` Archivo Black Italic 20/1.10; subtitle `ANAN SUSTAINABILITY` Space Grotesk Medium 11/1.5 tracking 10. | 179×66; text left, icon right; title `المدربون` Alexandria Black 20/1.10; subtitle `Anan Sustainability` Readex Pro Medium 11/~1.65 tracking 0. |
| Section height | 584 desktop / 493 mobile. | 584 desktop / 526 mobile (AR mobile taller due to Arabic line-height). |

---

## 4. Dark and Light differences

Section follows global tokens; Hero treatment is dark in both page themes (like Classes/Services Hero). Float tag bg and text invert by theme; lime accent fixed.\n\n| Element | Dark | Light | Token / type |\n| --- | --- | --- | --- |\n| Section effective bg | `#0c0c0c` | `#0c0c0c` (fixed dark treatment) | scoped locally, not page token |\n| Eyebrow / title line 2 | `#d3fe31` | `#0052cc` | `accent/text` |\n| Title line 1 (stroke) | `#fcfcfc` | `#0c0c0c` | `text/primary` |\n| Title line 2 (fill) | `#d3fe31` | `#0052cc` | `accent/text` |\n| Breadcrumb secondary | `#b5b5b5` | `#4a4a4a` | `text/secondary` |\n| Breadcrumb primary | `#fcfcfc` | `#0c0c0c` | `text/primary` |\n| Vertical text | `#b5b5b5` | `#4a4a4a` | `text/secondary` |\n| Float tag bg | `#0c0c0c` | `#ffffff` | direct solid |\n| Float tag line 1 fill | `#fcfcfc` | `#0c0c0c` | direct |\n| Float tag line 2 fill | `#b5b5b5` | `#4a4a4a` | `text/secondary` |\n| Icon circle | `#d3fe31` | `#d3fe31` | `accent/lime` fixed |\n| Bullet glyph `•` | dark fill on lime | dark fill on lime | direct |\n| Hero photo image | lime duotone overlay (fixed) | lime duotone overlay (fixed) | direct image treatment |\n\n- Verified via EN/AR Light node fills: title line 1 stroke `#0c0c0c`, line 2 fill `#0052cc`, eyebrow `#0052cc`, breadcrumb primary `#0c0c0c`, secondary `#4a4a4a`. Float tag bg white in light, dark in dark. Geometry/copy identical.\n- **Important:** Hero remains dark in both themes per C1 (§8 of DESIGN_SYSTEM.md). Navbar (mounted by layout) remains theme-aware.

---

## 5. Layout and typography

### 5.1 Token vs direct measurements

| Item | Classification | Value |\n| --- | --- | --- |\n| Section/card/tabs/text/borders | Variables | `bg/base`, `accent/text`, `text/primary`, `text/secondary` |\n| Row padding/inset | Direct | x=80 desktop, x=20 mobile; Row 1280 wide desktop / 350 mobile |\n| Col width | Direct | 664px desktop / 350px mobile |\n| Visual size | Direct | 560×440 desktop / 350×240 mobile |\n| Hero photo | Direct | 560×440 desktop / 350×240 (image fill, scaleMode FILL) |\n| Float tag | Direct | 210×65 desktop EN / 179×66 desktop AR; 210×65 mobile EN / 179×66 mobile AR; radius 18 |\n| Icon circle | Direct | 32×32, radius 10, lime fill `accent/lime` |\n| Bullet glyph | Direct | `•`, centered in icon circle |\n| Float tag text line 1 | Direct | 20px, lh 110% |\n| Float tag text line 2 | Direct | 11px, lh 150% EN / ~165% AR, tracking 10 EN / 0 AR |\n| Vertical text | Direct | 12px, tracking 20 EN / 0 AR; desktop only |\n| Eyebrow | Variable/direct | 13px, tracking 16% EN / 0 AR |\n| Title | Variable/direct | 80px/.92 EN desktop, 44px/.92 EN mobile; 80px/1.25 AR desktop, 44px/1.25 AR mobile |\n| Breadcrumb | Direct | 14px, lh 150% EN / ~165% AR, itemSpacing 10 |\n\n### 5.2 Typography summary\n\n| Element | EN desktop | EN mobile | AR desktop | AR mobile |\n| --- | --- | --- | --- | --- |\n| Eyebrow | Space Grotesk Medium 13/1.5, .16em tracking | same | Readex Pro Medium 13/~1.65, 0 tracking | same |\n| Section title line 1 | Archivo Black Italic 80/.92, stroke text/primary | 44/.92 | Alexandria Black 80/1.25, stroke text/primary | 44/1.25 |\n| Section title line 2 | Archivo Black Italic 80/.92, fill accent/text | 44/.92 | Alexandria Black 80/1.25, fill accent/text | 44/1.25 |\n| Breadcrumb | Roboto Medium 14/1.50 | same | Readex Pro Medium 14/~1.65 | same |\n| Vertical text | Space Grotesk Medium 12/1.50, .20em tracking | none | Readex Pro Medium 12/~1.65, 0 tracking | none |\n| Float tag line 1 | Archivo Black Italic 20/1.10 | same | Alexandria Black 20/1.10 | same |\n| Float tag line 2 | Space Grotesk Medium 11/1.50, .10em tracking | same | Readex Pro Medium 11/~1.65, 0 tracking | same |\n\n- Line 1 of title uses outline stroke (no fill); line 2 uses solid fill (no stroke). EN stroke ~1.5px visual; AR stroke ~1px visual (implementation cross-check, see DESIGN_SYSTEM §12 gap #13).

---

## 6. Components and interactions

### 6.1 Reuse / component shape

- **Global shell:** mounted once by layout; never duplicate here. Navbar, GlobalCTA, SiteFooter not part of Hero.
- **Shared Marquee:** adjacent `Marquee` frame in Figma (`4303:52990` EN desktop dark, etc.) is a separate section after Hero. **Owner decision requires the existing `src/components/design-system/marquee.tsx` to be reused INSIDE the Hero section.** Inspect props (`locale`, optional `frame: "A" | "B"`, optional `className`), `.c1-marquee*` styling, EN/AR copy, RTL direction, responsive rules, reduced-motion behavior before use. Do not fork or duplicate its animation logic.
- **Hero composition:** suggested `src/components/trainers/trainers-hero.tsx` (server: copy, layout) + `trainers-hero.module.css`. No shared hero component exists; build section-specific.
- **Float tag:** custom component (lime circle icon + `•` bullet + two-line text). Not a shared design-system primitive; scope to this section.
- **Hero photo:** `next/image` with `priority` (above-the-fold), `object-fit: cover; object-position: center top`, `sizes` attribute. Image hash `412144b999658ff31e92f153c2e5921c025ad329` needs download to `public/images/trainers/hero.webp` (see §11).
- **Breadcrumb:** `Home` is a link; `Trainers` is current page (span or `aria-current`). Separator `/` is text.
- **Vertical text:** desktop-only decorative running text along page edge; `aria-hidden` if decorative.

### 6.2 Verified interactions and motion

- **Interactions:** No ON_CLICK or prototype reactions on any Hero node (recursive prototype query returned empty). Breadcrumb `Home` link destination not exposed in prototype (callback/unbound until route approved).
- **Motion data:** `get_motion_context`-style recursive check returned **no prototype/motion nodes** for Hero section (`protoNodes: []`). No Figma animation exported. Under the mandatory owner animation decision (§6/§8), missing Figma motion requires the Implementer to design an appropriate Hero animation treatment — never leave static. Suggested: staggered reveal of eyebrow → title lines → float tag → photo, transform/opacity based, reduced-motion static.
- **Accessibility:** section `<section aria-labelledby>`; heading hierarchy h1 (page) / h2 (section title) — verify against page-level h1 rule; breadcrumb landmarks; decorative vertical text/bullet icon hidden; float tag text real; photo needs localized `alt`; reduced-motion static; focus-visible global lime outline preserved.

---

## 7. Asset inventory with verified local paths

| Local path | Purpose / Figma slot | Figma evidence | Verified actual file | Notes |\n| --- | --- | --- | --- | --- |\n| `public/images/trainers/hero.webp` (PENDING DOWNLOAD) | Trainers page Hero photo (desktop 560×440 / mobile 350×240 display) | Hero photo IMAGE fill (`4303:52981` EN desktop dark, etc.); imageHash `412144b999658ff31e92f153c2e5921c025ad329` | **Not yet downloaded** — Figma REST API returned 403 (no auth token). Must be exported from Figma and saved locally. | Same image for EN and AR, both themes. Lime duotone treatment is direct image effect, not separate asset. |\n\n- No other photographic assets in Hero.\n- No SVG icons needed (bullet `•` is text; float tag circle is CSS shape with lime fill).\n- No Riyal/currency icons in Hero.\n- **Pending asset:** Hero photo download is required before implementation. Document imageHash `412144b999658ff31e92f153c2e5921c025ad329` for reference. Recommended intrinsic: at least 1120×880 (2× of desktop 560×440 display slot).\n\n---\n\n## 8. Responsive behavior\n\nFigma 1440/390 only; derived plan (non-token), exact at reference widths.\n\n| Range | Layout | Typography |\n| --- | --- | --- |\n| ≥ 1440 (wrapper max 1440) | Exact desktop: section padding from Header bottom; Row `padding: 120px 80px` equivalent (derived from y=99 start, Row at y=64 within section); itemSpacing 56; Col left EN / right AR; Visual right EN / left AR; Title 80px; Float tag overhang x=-36 EN / x=417 AR | Exact: eyebrow 13px; title 80px; breadcrumb 14px; vertical text 12px; float tag 20px/11px |\n| 1100–1439 (fluid desktop) | Inline padding `clamp(40px, 5.55vw, 80px)`; Row itemSpacing 56; Col width `min(664px, 60%)`; Visual 560×440; float tag overhang preserved | Title `clamp(64px, 4.44vw, 80px)`; eyebrow 13px; breadcrumb 14px |\n| 768–1099 / ≤1023 (tablet derived) | `padding: 80px 40px`; itemSpacing 40; Col/Visual side-by-side if width permits, else stack; float tag inset vs overhang per locale | Title `clamp(56px, 3.89vw, 72px)`; float tag sizes unchanged |\n| ≤ 767 (mobile reference 390) | Exact: section padding 64px top equivalent (y=118 start); Row 350 wide x=20; itemSpacing 28; Col above Visual (stacked); Visual 350×240; float tag x=16 EN / x=155 AR inset | Exact: eyebrow 13px; title 44px; breadcrumb 14px; float tag 20px/11px; no vertical text |\n| ≤ 360 (narrow guard) | Same mobile; ensure float tag 210×65 fits 328px inner width (EN) / 179×66 fits (AR); title wraps safely; no horizontal scroll | Title `clamp(36px, 8.2vw, 44px)` EN; AR 44px; ensure Arabic glyphs not clipped |\n\n- Avoid fixed heights where text wraps (Arabic title 2 lines at 125% lh needs vertical room). Card/section height grows naturally. Float tag overhang (EN x=-36) must not cause page-level horizontal scroll — use `overflow-x: hidden` on section or clamp position.\n\n---\n\n## 9. RTL requirements\n\n- `dir="rtl"`; logical CSS. AR Visual left, Col right (verified Figma geometry — not a mirror of EN). AR text RIGHT aligned; EN text LEFT aligned.\n- **Float tag RTL:** DOM order icon→text in EN; text→icon in AR (verified: AR Float tag has text frame at x=17, icon at x=130). Under RTL, icon appears at right end of tag. Bullet `•` centered in 32×32 lime circle (non-directional, no mirroring).\n- **Vertical text:** EN at right edge (x=1396) reading left-aligned; AR at left edge (x=44) reading right-aligned — both run vertically along their respective page edges.\n- **Breadcrumb RTL:** DOM `[المدربون, /, الرئيسية]` right-aligned renders as "الرئيسية / المدربون" (Home then Trainers in RTL reading order).\n- **Typography:** AR eyebrow Readex Pro Medium 13/~1.65 tracking 0; title Alexandria Black 80/44px lh 1.25 RIGHT; no italic/uppercase/negative tracking; ensure `تعرّف على`/`الفريق.` not clipped (natural wrapping; no fixed height clipping).\n- **Mixed content:** `EST. 2026` digits in EN vertical text; `2026` digits in AR vertical text; `Anan Sustainability` Latin brand in Arabic UI; keep bidi-safe.\n- **Motion in RTL:** implementer-owned reveal stagger follows logical DOM; float tag entrance direction-neutral; no clipping; reduced-motion static.\n- Verify EN/AR independently at 390, 768, 1024, 1440, 1920+ in both themes.\n\n---\n\n## 10. Implementation notes\n\n- **Suggested files:** `src/components/trainers/trainers-hero.tsx` (server: copy, layout, image presence guard), `trainers-hero.module.css`. Compose after Navbar; Marquee from shared component goes INSIDE Hero (not after it); GlobalCTA/Footer remain from layout.\n- **Tokens/CSS:** `bg-base`, `accent-text`, `text-primary`, `text-secondary`, `accent-lime`; scope direct values (radius 18/10/24, float tag sizes, icon 32×32, vertical text tracking 20, title stroke vs fill, float tag line tracking 10/0) in module; `:global(html[lang="ar"])` overrides; logical properties.\n- **Marquee inside Hero:** reuse `Marquee({ locale, frame: "A", className })` within Hero JSX; position per design (shared component handles its own bands/copy/RTL/reduced motion). Do not duplicate bands or animation.\n- **Float tag:** custom section component; lime circle radius 18 (outer) / 10 (icon inner); bullet `•` text; two-line text; theme-aware bg/text; positioned absolutely within Visual per locale (EN overhang left, AR right side).\n- **Hero photo:** `next/image` `src="/images/trainers/hero.webp"` (pending download), `priority`, `sizes`, cover/center-top; guard with `hasPublicAsset` — if missing, preserve layout slot without broken request and report.\n- **Vertical text:** desktop-only; `aria-hidden` if decorative; positioned at page edge per locale.\n- **Motion:** implementer-owned staggered reveal (eyebrow → title → float tag → photo); transform/opacity; reduced-motion static/short; cleanup timers; no new dependency.\n- **Do not touch:** shared shell/Navbar/Footer/GlobalCTA/Marquee component, other pages/sections, concurrent work; no fake routes/preview; no runtime Figma URLs; no new deps.\n- **Verification:** lint/tsc/build; browser 320–1920+ × EN/AR × Dark/Light; float tag positioning; vertical text edge placement; breadcrumb link; image rendering; reduced motion; no overflow/clipping; shell once on composed page.\n\n---\n\n## 11. Unresolved owner decisions\n\n### D-TH1 — Trainers Hero photo asset download\n\n**Verified:** Hero photo IMAGE fill exists in Figma with imageHash `412144b999658ff31e92f153c2e5921c025ad329`, display 560×440 desktop / 350×240 mobile. Figma REST API image export returned 403 (no auth token available in this environment). Asset not yet in `public/`.\n- **Options:**\n  1. **Recommended:** Owner/Researcher with Figma API access exports the image using imageHash `412144b999658ff31e92f153c2e5921c025ad329` and saves as `public/images/trainers/hero.webp` (recommended ≥1120×880 at 2×).\n  2. Use an existing similar local photo as temporary substitute (not recommended — violates official-asset-only rule).\n  3. Defer Hero photo implementation until asset arrives (section renders empty slot).\n- **Recommendation:** Option 1.\n- **Provisional assumption:** Path `public/images/trainers/hero.webp`; `hasPublicAsset` guard preserves slot if missing.\n- **Impact:** Hero visual fidelity; implementation blocked until asset present or owner approves alternative.\n\n### D-TH2 — Marquee frame variant inside Trainers Hero\n\n**Verified:** Figma shows Marquee as a standalone section after Hero (`4303:52990` etc.), single band 1440×145 / 390×88. Owner rule requires Marquee INSIDE Hero. Existing component `Marquee({ locale, frame = "A", className })` with `variant="about"` CSS matches single-band treatment used by Classes/Services.\n- **Options:**\n  1. **Recommended:** Use `frame="A"` (default) with `className` for Hero presentation; single lime band matches C1 inner-page Hero pattern.\n  2. Use `frame="B"` (reverses direction) — requires visual verification.\n- **Recommendation:** Option 1 (`frame="A"`).\n- **Provisional assumption:** `frame="A"`, single-band, same as Classes Hero.\n- **Impact:** Marquee copy/direction/RTL behavior inside Hero.\n\n### D-TH3 — Breadcrumb `Home` link destination\n\n**Verified:** Breadcrumb `Home` text is a link visually; prototype destination not exposed. Current repo has no Trainers page route.\n- **Options:**\n  1. **Recommended:** Render `Home` as a link to `/en`/`/ar` root (Home page) since breadcrumb conventionally links to home.\n  2. Render as unbound span until route confirmed.\n- **Recommendation:** Option 1 (link to locale root).\n- **Provisional assumption:** `href` to locale root path.\n- **Impact:** Navigation semantics; no visual change.\n\n---\n\n## 12. Acceptance criteria\n\n- [ ] `01 Hero` matches C1 at 1440/390 EN/AR Dark/Light: eyebrow `04 — TRAINERS` / `04 — المدربون`; title lines `MEET THE`/`TEAM.` and `تعرّف على`/`الفريق.`; exact copy per §3.1; title 80px/44px EN, 80px/44px AR; EN line 1 stroke text/primary + line 2 fill accent/text; AR same; Section heights 584 desktop / 493 EN mobile / 526 AR mobile.\n- [ ] Row: 1280×440 desktop itemSpacing 56; Col left EN / right AR; Visual right EN / left AR; mobile 350 wide x=20 itemSpacing 28 stacked Col-then-Visual.\n- [ ] Breadcrumb: `Home / Trainers` EN, `الرئيسية / المدربون` AR (RTL order); `Home` link; colors per theme; 14px Roboto EN / Readex Pro AR.\n- [ ] Vertical text desktop-only: EN `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` at right edge; AR `تأسس 2026 · الرياض · عنان للاستدامة` at left edge; Space Grotesk EN / Readex Pro AR; 12px; tracking 20 EN / 0 AR.\n- [ ] Float tag: 210×65 EN / 179×66 AR; radius 18; lime icon circle 32×32 radius 10 with `•`; title `Coaches`/`المدربون` 20px; subtitle `ANAN SUSTAINABILITY`/`Anan Sustainability` 11px; EN overhang x=-36 desktop / x=16 mobile; AR x=417 desktop / x=155 mobile; theme-aware bg/text; lime fixed.\n- [ ] Hero photo: imageHash `412144b999658ff31e92f153c2e5921c025ad329`; local path `public/images/trainers/hero.webp` (pending download); `next/image` priority/cover/center-top; `hasPublicAsset` guard; no broken request if missing.\n- [ ] Dark/Light: Hero fixed-dark treatment in both themes (§4); float tag bg/text invert; lime/accent fixed; both themes/locales checked.\n- [ ] Marquee: existing `Marquee` reused INSIDE Hero (not after it); `locale` prop; RTL direction; reduced-motion; no duplication of bands/animation.\n- [ ] Interactions: `Home` breadcrumb link (provisional `/` root); no other clickable controls; no prototype reactions claimed.\n- [ ] Motion: implementer-owned staggered reveal present (not static); reduced-motion static/short; cleanup/console clean; no new dependency; no Figma motion claimed.\n- [ ] RTL: AR Visual left / Col right; AR text right aligned; float tag text→icon order; vertical text at left edge; breadcrumb RTL order; no Arabic glyph clipping; EN unaffected.\n- [ ] Responsive: no horizontal scroll/overlap/clipped text at 320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1440, 1920+; float tag overhang doesn't cause page scroll; narrow guard keeps tag usable.\n- [ ] Accessibility: section labelled; heading hierarchy; breadcrumb landmark; decorative elements hidden; photo `alt`; focus-visible; contrast both themes; reduced motion.\n- [ ] Global shell mounted once via shared layout when page composed; no duplication in Hero.\n- [ ] `npm run lint`, `npx tsc --noEmit`, `npm run build` recorded; owner resolves D-TH1–D-TH3 and performs final manual acceptance.\n