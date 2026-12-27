# C1 Checkout — 01 Hero Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, or dependency changes).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-26.
**Handoff status:** Complete for research. All Hero copy, typography, layout, theme values verified from Figma.

**Authoritative rules:** `AGENTS.md`, `DESIGN_SYSTEM.md`. Global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must not be duplicated here. Every section requires intentional animation with reduced-motion support. The existing shared `Marquee` must be reused inside every page Hero. No Concept 2/3 evidence, copy, or assets were inspected or used.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **Checkout** page, **`01 Hero`** section only (eyebrow, outline/accent heading, breadcrumb, vertical text — no photographic visual/image in this Hero).
- Coverage: EN (LTR) / AR (RTL) × Desktop (1440) / Mobile (390) × Dark / Light.
- Layout, typography, copy, theme behavior, Marquee reuse requirement (shared component mounted adjacent to Hero in Figma; implementation rule requires it **inside** Hero), assets (none needed for Hero itself), interactions, motion evidence, responsive/RTL plan.

### 1.2 Out of scope

- All other Checkout page sections (`00 Header`, `Marquee` as standalone section, `02 Form`, `10 Footer`) — Form handoff is `checkout-form.md`; global shell/CTA/Footer out of scope.
- The shared Marquee component itself (existing `src/components/design-system/marquee.tsx`) — out of scope; reuse only.
- No horizontal dragging in Hero; `use-horizontal-drag.ts` not applicable here.
- No Concept 2/3 nodes/copy/assets/interactions; no Figma mutation, no source/config/dependency changes.
- No Hero photographic asset — the checkout Hero has no `Visual`/image frame (verified: Row contains only Col).

### 1.3 Evidence method

- Figma MCP `use_figma` (read-only Plugin API) for bounds, fills, strokes, typography, component instances.
- Duplicate Hi-Fi Checkout frames on page `2:11`/`2:12` match.
- Temporary Figma asset URLs not recorded/used at runtime.
- Recursive prototype check returned no prototype/motion nodes for Hero section.
- Working tree: pre-existing uncommitted work preserved; this task adds only the Checkout handoffs.

### 1.4 Frame / section node table

| Locale / viewport / theme | Page frame | `01 Hero` section | Section size | Row / Col / Vertical text | Marquee (adjacent) |
| --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:60827` | `4303:60857` | 1440×381, y=99 | Row `4303:60858` (1280×237, x=80,y=64); Col `4303:60859` (1280×237); Vertical text `4303:60868` (x=1396,y=420) | `4303:60869` is Form section; Marquee node ID not adjacent in this page (Marquee is inside Hero per owner rule) |
| EN Desktop Light | `4303:60989` | `4303:61019` | 1440×381, y=99 | Row `4303:61020`; Col `4303:61021`; Vertical text `4303:61030` | — |
| EN Mobile Dark | `4303:61151` | `4303:61160` | 390×225, y=118 | Row `4303:61161` (350×157); Col `4303:61162` | No vertical text on mobile |
| EN Mobile Light | `4303:61288` | `4303:61297` | 390×225, y=118 | Row `4303:61298`; Col `4303:61299` | — |
| AR Desktop Dark | `4303:78444` | `4303:78474` | 1440×436, y=101 | Row `4303:78475` (1280×292, x=80,y=64); Col `4303:78476` (1280×292); Vertical text `4303:78485` (x=44,y=420) | — |
| AR Desktop Light | `4303:78606` | `4303:78636` | 1440×436, y=101 | Row `4303:78637`; Col `4303:78638`; Vertical text `4303:78647` | — |
| AR Mobile Dark | `4303:78768` | `4303:78777` | 390×258, y=118 | Row `4303:78778` (350×190); Col `4303:78779` | No vertical text on mobile |
| AR Mobile Light | `4303:78905` | `4303:78914` | 390×258, y=118 | Row `4303:78915`; Col `4303:78916` | — |

Verified text IDs — EN Desktop Dark: eyebrow `4303:60860` ("14 — CHECKOUT"); Title line 1 `4303:60862` ("PACKAGE"); line 2 `4303:60863` ("CHECKOUT."); breadcrumb `4303:60864` (Home `4303:60865`, / `4303:60866`, Checkout `4303:60867`); vertical text `4303:60868`. EN Mobile Dark: eyebrow `4303:61163`; title lines `4303:61165`/`4303:61166`; breadcrumb `4303:61167`. AR Desktop Dark: eyebrow `4303:78477` ("14 — الدفع"); title lines `4303:78479` ("دفع")/`4303:78480` ("الباقة."); breadcrumb `4303:78481` (الدفع `4303:78482`, / `4303:78483`, الرئيسية `4303:78484`); vertical text `4303:78485`. AR Mobile Dark: eyebrow `4303:78780`; title lines `4303:78782`/`4303:78783`; breadcrumb `4303:78784`.

---

## 2. Desktop and Mobile specifications

All values **direct Figma measurements** unless marked Variable. Light/Dark share geometry.

### 2.1 Desktop (1440px)

| Property | Verified Figma specification |
| --- | --- |
| Section frame | EN 1440×381, AR 1440×436; starts y=99 EN, y=101 AR; below Header (`00 Header`, height 99 EN / 101 AR). |
| Section bg | `bg/base` (#0c0c0c dark / #f4f4f1 light). |
| Row | 1280×237 EN / 292 AR, x=80, y=64; HORIZONTAL auto-layout, itemSpacing 56, primary FIXED, counter AUTO. Row contains only Col (no Visual/image side-by-side). |
| Col | VERTICAL auto-layout, itemSpacing 24; width 1280; height 237 EN / 292 AR; x=0,y=0 within Row. |
| Eyebrow | EN `14 — CHECKOUT`: Space Grotesk Medium 13px / 150%, tracking 16%, LEFT, `accent/text` (lime #d3fe31 dark / blue #0052cc light). AR `14 — الدفع`: Readex Pro Medium 13px / ~165%, tracking 0, RIGHT (x=1215 desktop / x=285 mobile), `accent/text`. |
| Title | 2 lines, VERTICAL itemSpacing 0, width 1280 EN / 350 mobile. EN Archivo Black Italic 80px / lh 92%, LEFT: line 1 `PACKAGE` outline stroke `text/primary` (no fill); line 2 `CHECKOUT.` fill `accent/text`. AR Alexandria Black 80px / lh 125%, RIGHT: line 1 `دفع` outline stroke `text/primary`; line 2 `الباقة.` fill `accent/text`. Mobile: 44px EN / 44px AR. |
| Breadcrumb | HORIZONTAL auto-layout, itemSpacing 10, height 21 EN / 23 AR. EN width 124 at y=216: `Home` (Roboto Medium 14, `text/secondary`) / `/` / `Checkout` (Roboto Medium 14, `text/primary`), all LEFT. AR width 115 at y=269 (desktop x=1165): `الدفع` (Readex Pro Medium 14, `text/primary`) / `/` / `الرئيسية` (Readex Pro Medium 14, `text/secondary`), all RIGHT — DOM order [الدفع, /, الرئيسية] renders right-to-left as "الرئيسية / الدفع". |
| Vertical text | Desktop only, at x=1396 EN / x=44 AR, y=420. EN `EST. 2026 · RIYADH · ANAN SUSTAINABILITY`: Space Grotesk Medium 12px / 150%, tracking 20, LEFT, `text/secondary`. AR `تأسس 2026 · الرياض · عنان للاستدامة`: Readex Pro Medium 12px / ~165%, tracking 0, RIGHT, `text/secondary`. Runs vertically along the page edge. |
| Visual / Hero photo | **None.** The checkout Hero Row contains only a Col (no Visual/image frame). This differs from Home/Services/Trainers/Contact Heroes which have a side-by-side image. |

### 2.2 Mobile (390px)

| Property | Verified Figma specification |
| --- | --- |
| Section frame | EN 390×225, AR 390×258; starts y=118 (below 47px status bar + 71px header). |
| Row | 350×157 EN / 190 AR, x=20, y=28; VERTICAL auto-layout, itemSpacing 28, primary AUTO, counter FIXED. Contains only Col. |
| Col | VERTICAL auto-layout, itemSpacing 18; width 350; height 157 EN / 190 AR; x=0,y=0 within Row. |
| Eyebrow | Same as desktop; 13px; EN tracking 16%, AR tracking 0; colors per theme. |
| Title | EN Archivo Black Italic 44px / lh 92% (width 350); AR Alexandria Black 44px / lh 125% (width 350). Same line-1-stroke / line-2-fill treatment. |
| Breadcrumb | Same copy/styles as desktop; width 124 EN / 115 AR, height 21 EN / 23 AR; at y=136 EN / y=167 AR. |
| Vertical text | None on mobile. |
| Visual / Hero photo | None. |

- Hidden/visible differences: none in copy; vertical text desktop-only; mobile Row stacks Col (no side-by-side); section height differs EN (225) vs AR (258) mobile due to Arabic title line-height 125 vs 92.

---

## 3. EN and AR differences (exact copy)

### 3.1 Exact copy

| Element | English | Arabic |
| --- | --- | --- |
| Eyebrow | `14 — CHECKOUT` | `14 — الدفع` |
| Title line 1 | `PACKAGE` | `دفع` |
| Title line 2 | `CHECKOUT.` | `الباقة.` |
| Breadcrumb 1 (link) | `Home` | `الرئيسية` |
| Breadcrumb separator | `/` | `/` |
| Breadcrumb 2 (current) | `Checkout` | `الدفع` |
| Vertical text | `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` | `تأسس 2026 · الرياض · عنان للاستدامة` |

Notes:
- Keep Arabic exact wording: `الدفع`, `الباقة.` (period), `الرئيسية`, `تأسس 2026 · الرياض · عنان للاستدامة`.
- Breadcrumb `Home` links to Home page; `Checkout` is current page (no link).
- **No Hero photographic image** — the checkout Hero has no Visual/image frame.

### 3.2 Typography / layout differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Header placement | Col spans full width (1280) at x=0; text LEFT aligned. | Col spans full width (1280) at x=0; text RIGHT aligned. No side-by-side visual swap (no Visual frame). |
| Eyebrow | Space Grotesk Medium 13/1.5 tracking 16%; LEFT. | Readex Pro Medium 13/~1.65 tracking 0; RIGHT. |
| Title | Archivo Black Italic 80px/.92 desktop, 44px/.92 mobile; line 1 stroke outline, line 2 fill accent. | Alexandria Black 80px/1.25 desktop, 44px/1.25 mobile; RIGHT aligned; line 1 stroke outline, line 2 fill accent. No negative tracking; no uppercase transform. |
| Breadcrumb | 14px Roboto Medium; `text/secondary` for Home/, `text/primary` for Checkout; LEFT. | 14px Readex Pro Medium; `text/primary` for الدفع, `text/secondary` for الرئيسية/; RIGHT; logical order main→checkout renders right-to-left. |
| Vertical text | Space Grotesk Medium 12/1.5 tracking 20; LEFT; page right edge. | Readex Pro Medium 12/~1.65 tracking 0; RIGHT; page left edge. Desktop only. |
| Section height | 381 desktop / 225 mobile. | 436 desktop / 258 mobile (AR taller due to Arabic line-height 1.25 vs 0.92 and more vertical text). |

---

## 4. Dark and Light differences

Section follows global tokens; Hero treatment follows page theme (dark in dark, light in light).\n\n| Element | Dark | Light | Token / type |\n| --- | --- | --- | --- |\n| Section bg | `#0c0c0c` | `#f4f4f1` | `bg/base` |\n| Eyebrow / title line 2 | `#d3fe31` | `#0052cc` | `accent/text` |\n| Title line 1 (stroke) | `#fcfcfc` | `#0c0c0c` | `text/primary` |\n| Title line 2 (fill) | `#d3fe31` | `#0052cc` | `accent/text` |\n| Breadcrumb secondary | `#b5b5b5` | `#4a4a4a` | `text/secondary` |\n| Breadcrumb primary | `#fcfcfc` | `#0c0c0c` | `text/primary` |\n| Vertical text | `#b5b5b5` | `#4a4a4a` | `text/secondary` |\n\n- Verified via EN/AR Light node fills: title line 1 stroke `#0c0c0c`, line 2 fill `#0052cc`, eyebrow `#0052cc`, breadcrumb primary `#0c0c0c`, secondary `#4a4a4a`. Geometry/copy identical.\n- **Important:** Hero follows page theme (dark bg in dark theme, light bg in light theme) — same as Classes/Services Hero pattern. Navbar (mounted by layout) remains theme-aware.

---

## 5. Layout and typography

### 5.1 Token vs direct measurements

| Item | Classification | Value |\n| --- | --- | --- |\n| Section bg | Variable | `bg/base` |\n| Row/Col | Direct | Row 1280×237 EN / 292 AR desktop; Col spans full row width; itemSpacing 56 desktop / 28 mobile |\n| Eyebrow/title | Direct | 13px eyebrow; 80/44px title EN; 80/44px title AR (lh 0.92/1.25) |\n| Title stroke vs fill | Direct | line 1 outline stroke text/primary (no fill); line 2 solid fill accent/text (no stroke) |\n| Breadcrumb | Direct | 14px, lh 150% EN / ~165% AR, itemSpacing 10 |\n| Vertical text | Direct | 12px, tracking 20 EN / 0 AR; desktop only |\n| Section height | Direct | 381 desktop / 225 EN mobile / 258 AR mobile |\n\n### 5.2 Typography summary\n\n| Element | EN desktop | EN mobile | AR desktop | AR mobile |\n| --- | --- | --- | --- | --- |\n| Eyebrow | Space Grotesk Medium 13/1.50, .16em tracking | same | Readex Pro Medium 13/~1.65, 0 tracking | same |\n| Section title line 1 | Archivo Black Italic 80/.92, stroke text/primary | 44/.92 | Alexandria Black 80/1.25, stroke text/primary | 44/1.25 |\n| Section title line 2 | Archivo Black Italic 80/.92, fill accent/text | 44/.92 | Alexandria Black 80/1.25, fill accent/text | 44/1.25 |\n| Breadcrumb | Roboto Medium 14/1.50 | same | Readex Pro Medium 14/~1.65 | same |\n| Vertical text | Space Grotesk Medium 12/1.50, .20em tracking | none | Readex Pro Medium 12/~1.65, 0 tracking | none |\n\n- Line 1 of title uses outline stroke (no fill); line 2 uses solid fill (no stroke). EN stroke ~1.5px visual; AR stroke ~1px visual (implementation cross-check, see DESIGN_SYSTEM §12 gap #13).

---

## 6. Components and interactions

### 6.1 Reuse / component shape

- **Global shell:** mounted once by layout; never duplicate here. No Marquee in this section (Hero owns it).
- **Shared Marquee:** adjacent to Hero in page structure. **Owner decision requires the existing `src/components/design-system/marquee.tsx` to be reused INSIDE the Hero section.** Inspect props (`locale`, optional `frame: "A" | "B"`, optional `className`), `.c1-marquee*` styling, EN/AR copy, RTL direction, responsive rules, reduced-motion behavior before use. Do not fork or duplicate its animation logic.
- **Hero composition:** suggested `src/components/checkout/checkout-hero.tsx` (server: copy, layout) + `checkout-hero.module.css`. No shared hero component exists; build section-specific.
- **No Hero image:** unlike other page Heroes, the checkout Hero has no photographic image/visual frame. The Row contains only Col with text content.
- **Breadcrumb:** `Home` is a link; `Checkout` is current page (span or `aria-current`). Separator `/` is text.
- **Vertical text:** desktop-only decorative running text along page edge; `aria-hidden` if decorative.

### 6.2 Verified interactions and motion

- **Interactions:** No ON_CLICK or prototype reactions on any Hero node (recursive prototype query returned empty). Breadcrumb `Home` link destination not exposed in prototype (callback/unbound until route approved).
- **Motion data:** recursive prototype check returned **no prototype/motion nodes** for Hero section. No Figma animation exported. Under the mandatory owner animation decision (§6/§8), missing Figma motion requires the Implementer to design an appropriate Hero animation treatment — never leave static. Suggested: staggered reveal of eyebrow → title lines → breadcrumb, transform/opacity based, reduced-motion static.
- **Accessibility:** section `<section aria-labelledby>`; heading hierarchy h1 (page) / h2 (section title) — verify against page-level h1 rule; breadcrumb landmarks; decorative vertical text hidden; reduced-motion static; focus-visible global lime outline preserved.

---

## 7. Asset inventory with verified local paths

| Local path | Purpose | Verified actual file | Notes |\n| --- | --- | --- | --- |\n| None | No photographic or SVG assets in Hero | — | The checkout Hero has no Visual/image frame (no Hero photo). All graphics are CSS/text. No image downloads needed. |\n\n- No photographic assets in Hero (no Visual frame exists).\n- No SVG icons needed.\n- No Riyal/currency icons.\n- **No pending assets.**\n\n---\n\n## 8. Responsive behavior\n\nFigma 1440/390 only; derived plan (non-token), exact at reference widths.\n\n| Range | Layout |\n| --- | --- |\n| ≥ 1440 (wrapper max 1440) | Exact desktop: section y=99 EN / 101 AR; Row at x=80,y=64; Col spans 1280; itemSpacing 56; Title 80px; Vertical text at page edge |\n| 1100–1439 (fluid desktop) | Inline padding `clamp(40px, 5.55vw, 80px)`; Row width `min(1280px, 100%)`; Col spans full width; Title `clamp(64px, 4.44vw, 80px)` |\n| 768–1099 / ≤1023 (tablet derived) | `padding: 80px 40px`; itemSpacing 40; Col spans full width; Title `clamp(56px, 3.89vw, 72px)` |\n| ≤ 767 (mobile reference 390) | Exact: Row at x=20,y=28; Col spans 350; itemSpacing 28; Title 44px; no vertical text |\n| ≤ 360 (narrow guard) | Same mobile; Title `clamp(36px, 8.2vw, 44px)` EN; AR 44px; ensure Arabic glyphs not clipped |\n\n- No image/visual to worry about for overflow; text-only hero wraps naturally.\n- Vertical text (desktop only) positioned at page edge — ensure it doesn't overlap content at narrow tablet widths.\n\n---\n\n## 9. RTL requirements\n\n- `dir="rtl"`; logical CSS. AR text RIGHT aligned; EN text LEFT aligned.\n- **Vertical text:** EN at right edge (x=1396) reading left-aligned; AR at left edge (x=44) reading right-aligned — both run vertically along their respective page edges.\n- **Breadcrumb RTL:** DOM `[الدفع, /, الرئيسية]` right-aligned renders as "الرئيسية / الدفع" (Home then Checkout in RTL reading order).\n- **Typography:** AR eyebrow Readex Pro Medium 13/~1.65 tracking 0; title Alexandria Black 80/44px lh 1.25 RIGHT; no italic/uppercase/negative tracking; Arabic glyphs `الدفع`/`الباقة.` not clipped.\n- **Mixed content:** `EST. 2026` digits in EN vertical text; `2026` digits in AR vertical text; keep bidi-safe.\n- **Motion in RTL:** implementer-owned reveal stagger follows logical DOM; no clipping; reduced-motion static.\n- Verify EN/AR independently at 390, 768, 1024, 1440, 1920+ in both themes.\n\n---\n\n## 10. Implementation notes\n\n- **Suggested files:** `src/components/checkout/checkout-hero.tsx` (server: copy, layout) + `checkout-hero.module.css`. Compose after Navbar; Marquee from shared component goes INSIDE Hero (not after it); GlobalCTA/Footer remain from layout.\n- **Tokens/CSS:** `bg-base`, `accent-text`, `text-primary`, `text-secondary`; scope direct values (title 80/44px, eyebrow 13px, vertical text tracking 20, title stroke vs fill) in module; `:global(html[lang="ar"])` overrides; logical properties.\n- **Marquee inside Hero:** reuse `Marquee({ locale, frame: "A", className })` within Hero JSX; position per design (shared component handles its own bands/copy/RTL/reduced motion). Do not duplicate bands or animation.\n- **No Hero image:** do not attempt to render a Hero photo — the Figma design has no Visual frame. The Hero is text-only (eyebrow + title + breadcrumb + vertical text).\n- **Vertical text:** desktop-only; `aria-hidden` if decorative; positioned at page edge per locale.\n- **Motion:** implementer-owned staggered reveal (eyebrow → title → breadcrumb); transform/opacity; reduced-motion static/short; cleanup timers; no new dependency.\n- **Do not touch:** shared shell/Navbar/Footer/GlobalCTA/Marquee component, other pages/sections, concurrent work; no fake routes/preview; no runtime Figma URLs; no new deps.\n- **Verification:** lint/tsc/build; browser 320–1920+ × EN/AR × Dark/Light; vertical text edge placement; breadcrumb link; image rendering (none); reduced motion; no overflow/clipping; shell once on composed page.\n\n---\n\n## 11. Unresolved owner decisions\n\n### D-CO1 — Marquee frame variant inside Checkout Hero\n\n**Verified:** Figma shows Marquee adjacent to Hero in page structure. Owner rule requires Marquee INSIDE Hero. Existing component `Marquee({ locale, frame = "A", className })` with `variant="about"` CSS matches single-band treatment used by other pages.\n- **Options:**\n  1. **Recommended:** Use `frame="A"` (default) with `className` for Hero presentation; single lime band matches C1 inner-page Hero pattern.\n  2. Use `frame="B"` (reverses direction) — requires visual verification.\n- **Recommendation:** Option 1 (`frame="A"`).\n- **Provisional assumption:** `frame="A"`, single-band, same as other page Heroes.\n- **Impact:** Marquee copy/direction/RTL behavior inside Hero.\n\n### D-CO2 — Breadcrumb `Home` link destination\n\n**Verified:** Breadcrumb `Home` text is a link visually; prototype destination not exposed. Current repo has no Checkout page route.\n- **Options:**\n  1. **Recommended:** Render `Home` as a link to `/en`/`/ar` root (Home page) since breadcrumb conventionally links to home.\n  2. Render as unbound span until route confirmed.\n- **Recommendation:** Option 1 (link to locale root).\n- **Provisional assumption:** `href` to locale root path.\n- **Impact:** Navigation semantics; no visual change.\n\n---\n\n## 12. Acceptance criteria\n\n- [ ] `01 Hero` matches C1 at 1440/390 EN/AR Dark/Light: eyebrow `14 — CHECKOUT` / `14 — الدفع`; title lines `PACKAGE`/`CHECKOUT.` and `دفع`/`الباقة.`; exact copy per §3.1; title 80px/44px EN, 80px/44px AR; EN line 1 stroke text/primary + line 2 fill accent/text; AR same; Section heights 381 desktop / 225 EN mobile / 258 AR mobile.\n- [ ] Row/Col: 1280×237 EN / 292 AR desktop itemSpacing 56; Col spans full row width; mobile 350 wide x=20 itemSpacing 28.\n- [ ] Breadcrumb: `Home / Checkout` EN, `الرئيسية / الدفع` AR (RTL order); `Home` link; colors per theme; 14px Roboto EN / Readex Pro AR.\n- [ ] Vertical text desktop-only: EN `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` at right edge; AR `تأسس 2026 · الرياض · عنان للاستدامة` at left edge; Space Grotesk EN / Readex Pro AR; 12px; tracking 20 EN / 0 AR.\n- [ ] **No Hero image:** confirm no Visual/image frame or img tag is rendered (matches C1 — checkout Hero is text-only).\n- [ ] Dark/Light: Hero follows page theme in both themes (§4); both themes/locales checked.\n- [ ] Marquee: existing `Marquee` reused INSIDE Hero (not after it); `locale` prop; RTL direction; reduced-motion; no duplication of bands/animation.\n- [ ] Interactions: `Home` breadcrumb link (provisional `/` root); no other clickable controls; no prototype reactions claimed.\n- [ ] Motion: implementer-owned staggered reveal present (not static); reduced-motion static/short; cleanup/console clean; no new dependency; no Figma motion claimed.\n- [ ] RTL: AR text right aligned; vertical text at left edge; breadcrumb RTL order; no Arabic glyph clipping; EN unaffected.\n- [ ] Responsive: no horizontal scroll/overlap/clipped text at 320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1440, 1920+; vertical text doesn't overlap at tablet widths.\n- [ ] Accessibility: section labelled; heading hierarchy; breadcrumb landmark; decorative vertical text hidden; focus-visible; contrast both themes; reduced motion.\n- [ ] Global shell mounted once via shared layout when page composed; no duplication in Hero.\n- [ ] `npm run lint`, `npx tsc --noEmit`, `npm run build` recorded; owner resolves D-CO1–D-CO2 and performs final manual acceptance.\n