# C1 Classes — Hero (+ Marquee inside Hero) Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, or dependency changes).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-24.
**Handoff status:** Complete for research and assets. Implementation is blocked only by owner decisions in §11 (motion loop/once D-CH1; photo alt D-CH2; shared Marquee variant naming note).

**Authoritative rules:** `AGENTS.md`, `DESIGN_SYSTEM.md`. The global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must not be duplicated; the existing `src/components/design-system/marquee.tsx` must be reused inside this Hero; every section requires intentional animation with reduced-motion support. No Concept 2/3 evidence, copy, or assets were inspected or used.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **Classes** page, **`01 Hero`** section only, plus the immediately adjacent **`Marquee`** frame because every page Hero must compose the existing shared Marquee inside Hero.
- Coverage: EN (LTR) / AR (RTL) × Desktop (1440px) / Mobile (390px) × Dark / Light.
- Layout, typography, theme treatment, copy, two-level breadcrumb (Home / Classes), float tag ("19 Dec / TODAY"), vertical desktop text, treadmill photo + lime duotone, prototype interactions, verified Figma motion, responsive/RTL plan, assets.

### 1.2 Out of scope

- Other Classes page sections (`00 Header`, `02 Classes`, `09 Final CTA`, `10 Footer`) — `02 Classes` has its own handoff (`classes-classes.md`); global shell and page CTA/Footer are out of scope.
- No horizontal-drag interaction exists in Hero/Marquee; `use-horizontal-drag.ts` not applicable here.
- Do not modify shared `Navbar` (its frame motion is out of scope), `GlobalCTA`, `SiteFooter`, Home default Marquee, or other approved/handoff sections.
- No Concept 2/3 nodes, copy, assets, or interactions; no Figma mutation, no source/config/dependency changes.

### 1.3 Evidence method

- Figma MCP `get_design_context`, `get_metadata`, `get_interaction_context` (detail), `get_motion_context` (recursive); read-only Plugin API (`use_figma`) for bounds/typography/strokes/image-fill audit and motion member IDs.
- Duplicate Hi-Fi Classes frames on page `2:11` (`4303:51417` etc) match the flow frames.
- Assets downloaded from official C1 image fill and verified with SHA-1/dimensions/Sharp. Temporary Figma asset URLs not recorded/used at runtime.
- Working tree: pre-existing uncommitted About/Services/Service Details research & implementation preserved; this task added only the two Classes handoffs and `public/images/classes/hero.webp`, `public/icons/classes/*`.

### 1.4 Frame / Hero / Marquee node table

| Locale / viewport / theme | Classes page frame (flow `48:2`) | `01 Hero` frame | Hero size | `Marquee` frame | Marquee size |
| --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4251:2499` | `4251:2539` | 1440×584 | `4251:2560` (band `4251:2561`) | 1440×145 |
| EN Desktop Light | `4251:2687` | `4251:2717` | 1440×584 | `4251:2738` | 1440×145 |
| EN Mobile Dark | `4251:2855` | `4251:2874` | 390×493 | `4251:2894` | 390×88 |
| EN Mobile Light | `4251:3023` | `4251:3032` | 390×493 | `4251:3052` | 390×88 |
| AR Desktop Dark | `4252:2196` | `4252:2236` | 1440×584 | `4252:2257` | 1440×145 |
| AR Desktop Light | `4252:2384` | `4252:2414` | 1440×584 | `4252:2435` | 1440×145 |
| AR Mobile Dark | `4252:2552` | `4252:2571` | 390×526 | `4252:2591` | 390×88 |
| AR Mobile Light | `4252:2732` | `4252:2741` | 390×526 | `4252:2761` | 390×88 |

Page context: Header → **`01 Hero`** → **`Marquee`** → `02 Classes` (starts y=828 EN desktop, 830 AR desktop, 699 EN mobile, 732 AR mobile) → page-local `09 Final CTA` → shared Global CTA/Footer via layout. Hero + Marquee contiguous same bg. Desktop y: Header 0–99/101, Hero 99–683 (AR 101–685), Marquee 683–828 (AR 685–830). Mobile EN: Header 0–118, Hero 118–611, Marquee 88, Classes 699. Mobile AR: Header 0–118, Hero 118–644, Marquee 88, Classes 732.

### 1.5 Key child node IDs

| Element | EN Desktop Dark | EN Desktop Light | EN Mobile Dark | EN Mobile Light | AR Desktop Dark | AR Desktop Light | AR Mobile Dark | AR Mobile Light |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Row | `4251:2540` | `4251:2718` | `4251:2875` | `4251:3033` | `4252:2237` | `4252:2415` | `4252:2572` | `4252:2742` |
| Col | `4251:2541` | `4251:2719` | `4251:2876` | `4251:3034` | `4252:2238` | `4252:2425` | `4252:2573` | `4252:2743` |
| Eyebrow | `4251:2542` | `4251:2720` | `4251:2877` | `4251:3035` | `4252:2239` | `4252:2426` | `4252:2574` | `4252:2744` |
| Title | `4251:2543` | `4251:2721` | `4251:2878` | `4251:3036` | `4252:2240` | `4252:2427` | `4252:2575` | `4252:2745` |
| Title line 1 (outline) | `4251:2544` | `4251:2722` | `4251:2879` | `4251:3037` | `4252:2241` | `4252:2428` | `4252:2576` | `4252:2746` |
| Title line 2 (filled) | `4251:2545` | `4251:2723` | `4251:2880` | `4251:3038` | `4252:2242` | `4252:2429` | `4252:2577` | `4252:2747` |
| Breadcrumb | `4251:2546` | `4251:2724` | `4251:2881` | `4251:3039` | `4252:2243` | `4252:2430` | `4252:2578` | `4252:2748` |
| Visual | `4251:2550` | `4251:2728` | `4251:2885` | `4251:3043` | `4252:2247` | `4252:2416` | `4252:2582` | `4252:2752` |
| Hero photo | `4251:2551` | `4251:2729` | `4251:2886` | `4251:3044` | `4252:2248` | `4252:2417` | `4252:2583` | `4252:2753` |
| Lime duotone | `4251:2552` | `4251:2730` | `4251:2887` | `4251:3045` | `4252:2249` | `4252:2418` | `4252:2584` | `4252:2754` |
| Float tag | `4251:2553` | `4251:2731` | `4251:2888` | `4251:3046` | `4252:2250` | `4252:2419` | `4252:2585` | `4252:2755` |
| Vertical text | `4251:2559` | `4251:2737` | — | — | `4252:2256` | `4252:2434` | — | — |
| Marquee band | `4251:2561` | `4251:2739` | `4251:2895` | `4251:3053` | `4252:2258` | `4252:2436` | `4252:2592` | `4252:2762` |

Key text IDs (verified): EN Desktop Dark: Home `4251:2547`, `/` `4251:2548`, Classes `4251:2549`, bullet `4251:2555`, tag value `4251:2557`, tag label `4251:2558`; AR Desktop Dark: tag value `4252:2254`, label `4252:2255`, bullet `4252:2252`, eyebrow `4252:2239`, title `4252:2241`/`4252:2242`, Home link `4252:2244`, `/` `4252:2245`, current `4252:2246`; EN Mobile Dark tag values `4251:2890`/`4251:2892`/`4251:2893`; AR Mobile Dark `4252:2587`/`4252:2589`/`4252:2590`. (Marquee band IDs verified; light band IDs correspond to their Marquee frames.)

---

## 2. Desktop and Mobile specifications

All values **direct Figma measurements** unless marked Variable. Light/Dark share geometry.

### 2.1 Desktop (1440px, EN and AR)

| Property | Verified Figma specification |
| --- | --- |
| Hero frame | 1440×**584**; `padding: 64px 80px 80px`; bg `bg/base` (Variable); flex column, items-start EN / items-end AR. |
| Row | 1280×**440** at (80, 64); horizontal flex, gap **56px**, align-items center; EN Col left + Visual right; AR Visual left + Col right. |
| Content Col | **664px** wide; vertical flex gap **24px**; EN left aligned, AR right aligned. EN Col 664×237 at y=101.5; AR Col 664×292 at y=74. |
| Eyebrow | EN `03 — CLASSES`: Space Grotesk Medium 13px/150%, tracking 16%, uppercase, `accent/text`. AR `03 — الحصص`: Readex Pro Medium 13px/165%, tracking 0, `accent/text`. |
| Title | 2 block lines, width 664. EN Archivo Black Italic **80px / 92%**, weight 900, authored uppercase: `UPCOMING` = no fill + **1.5px OUTSIDE stroke** `text/primary`; `CLASSES.` = fill `accent/text`. AR Alexandria Black **80px / 125%**, weight 900: `الحصص` outline 1.5px OUTSIDE `text/primary`; `القادمة.` fill `accent/text`. Title block EN 664×148, AR 664×200; both 2 lines (EN words fit one line at 80px). |
| Breadcrumb | Horizontal flex gap **10px**, 14px, EN lh 150% / AR lh 165%. EN logical: `Home` link (Roboto Medium, `text/muted`) `/` (Regular, muted) `Classes` current plain (Medium, `text/primary`). AR logical: `الرئيسية` link (Readex Pro Medium, muted) `/` (Regular, muted) `الحصص` current plain (Medium, primary); right aligned. Only two levels (no intermediate Services link). Breadcrumb 114×21 EN / 136×23 AR. |
| Visual | 560×**440**; photo radius **28px**; overflow visible for tag overhang; EN at Row x=720 (page x=800); AR at x=0 (page x=80). |
| Hero photo | Full-bleed `next/image` fill 560×440; `object-fit: cover` (Figma default center); rounded 28px clip. Source asset 1536×1024 (§7). |
| Lime duotone | Rectangle inset 0 560×440, `accent/lime` `#d3fe31`, **blend mode multiply**, same both themes. |
| Float tag | Desktop EN **149×65** at x=**−36**, y=**344** relative Visual (overhangs inline-start/left by 36px). AR **142×66** at x=**454** (454+142=596 → overhangs right/inline-start by 36px), y=344. Horizontal flex gap **10px**, padding **12px 16px**, radius **18px**, bg `bg/surface`, border 1px `border/strong`. |
| Float tag icon | 32×32 frame radius 10px fill `accent/lime`; glyph **`•`** (U+2022 bullet) 13.44px / 100%; EN Roboto Bold / AR Readex Pro SemiBold; color `accent/on-lime` `#0c0c0c`. Logical icon first then text (icon left EN, right AR). |
| Float tag text | EN: `19 Dec` Archivo Black Italic 20px / 110% `text/primary` over `TODAY` Space Grotesk Medium 11px / 150% tracking 10% `text/muted`. AR: `19 Dec` (Latin date kept as authored) Alexandria Black 20px / 110% `text/primary` over `اليوم` Readex Pro Medium 11px / 165% tracking 0 `text/muted`; right aligned. |
| Vertical text | Desktop only. EN `EST. 2026 · RIYADH · ANAN SUSTAINABILITY`: Space Grotesk Medium 12px/150%, tracking 20%, `text/muted`, rotated 90° CW (`matrix(0, 1, -1, 0, 0, 0)`), approx x=1378–1396, y=420–751 (44px from page right). AR `تأسس 2026 · الرياض · عنان للاستدامة`: Readex Pro Medium 12px/165%, tracking 0, same rotation/translation, approx x=24–44, y=420–623 (24px from page left). |
| Marquee (adjacent, inside Hero by owner rule) | 1440×**145**; bg `bg/base`; padding-block 36px; single straight lime band 1440×**73** at y=36; bg `accent/lime`, text `accent/on-lime`; padding 18px 24px; gap 36px; EN words Archivo Black Italic 34px / 110%; separators `✦` Roboto Bold 20px; AR words Alexandria Black 34px / 110% non-italic; separators Readex Pro SemiBold 20px / 165%. Copy EN `MOVE ✦ LIFT ✦ SWEAT ✦ BREATHE ✦ REPEAT ✦` repeating; AR `تحرّك ✦ ارفع ✦ اعرق ✦ تنفّس ✦ كرّر ✦` repeating. |

### 2.2 Mobile (390px)

| Property | Verified Figma specification |
| --- | --- |
| Hero frame | EN 390×**493**, AR 390×**526**; `padding: 28px 20px 40px`; bg `bg/base`; flex column, items-start EN / items-end AR. |
| Row | 350 wide at (20, 28); vertical flex, gap **28px**; EN Row 350×425; AR Row 350×458. |
| Content Col | Full width 350; vertical flex gap **18px**; EN 350×157; AR 350×190; EN left aligned, AR right aligned. |
| Eyebrow | 13px; same styles/colors as desktop; EN lh 150%, AR lh 165%. |
| Title | EN Archivo Black Italic **44px / 92%**; AR Alexandria Black **44px / 125%**; line 1 no fill + **1px OUTSIDE stroke** `text/primary`; line 2 fill `accent/text`; 2 lines each (`UPCOMING` / `CLASSES.`; `الحصص` / `القادمة.`). |
| Breadcrumb | 14px gap10; logical 3 items (Home link, `/`, current); EN left aligned, AR right aligned; height ~21 EN / 23 AR. |
| Visual | 350×**240**; radius **20px**; EN y=185 within Row (Col 157+gap28); AR y=218 (Col 190+gap28); photo fill + lime multiply overlay. |
| Float tag | EN **149×65** at x=**16**, y=**164** within 350 Visual (inset-inline-start 16; bottom gap 11). AR **142×66** at x=**192** within 350 Visual (192+142=334 → right inset 16; bottom gap 10). Same padding/gap/radius/colors/icon/text styles; logical inset-inline-start 16px. |
| Vertical text | Not present in any mobile Hero frame. |
| Marquee (adjacent, inside Hero by owner rule) | 390×**88**; bg `bg/base`; padding-block 20px; single straight lime band 390×**48** at y=20; padding 12px 24px; gap 22px; EN words Archivo Black Italic 22px/110%, separators `✦` Roboto Bold 14px; AR words Alexandria Black 22px/110%, separators Readex Pro SemiBold 14px/165%; same copy. |

- Hidden/visible differences: vertical text desktop-only; all other content visible both. AR mobile is 33px taller than EN mobile due to 1.25 vs 0.92 title line-height (2 lines each). Do not force equal heights.

---

## 3. EN and AR differences (exact copy)

### 3.1 Exact copy

| Element | English | Arabic |
| --- | --- | --- |
| Eyebrow | `03 — CLASSES` | `03 — الحصص` |
| Title line 1 (outline) | `UPCOMING` | `الحصص` |
| Title line 2 (filled) | `CLASSES.` | `القادمة.` |
| Breadcrumb link | `Home` | `الرئيسية` |
| Breadcrumb separator | `/` | `/` |
| Breadcrumb current | `Classes` | `الحصص` |
| Float tag icon glyph | `•` | `•` |
| Float tag value | `19 Dec` | `19 Dec` |
| Float tag label | `TODAY` | `اليوم` |
| Vertical text | `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` | `تأسس 2026 · الرياض · عنان للاستدامة` |
| Marquee words | `MOVE`, `LIFT`, `SWEAT`, `BREATHE`, `REPEAT` | `تحرّك`, `ارفع`, `اعرق`, `تنفّس`, `كرّر` |
| Marquee separator | `✦` | `✦` |

Notes:
- Arabic eyebrow/title/breadcrumb exact: `03 — الحصص`, `الحصص` / `القادمة.` (keep period), `الرئيسية` / `الحصص`.
- Tag date stays Latin `19 Dec` in both locales (no Arabic month translation in Figma); label is `TODAY` / `اليوم`; tag icon is the literal bullet glyph `•` inside the lime square (not a calendar icon — the calendar SVG belongs to the Classes section empty state).
- Vertical text keeps Latin year `2026` and middle dots `·`; bidi isolate year in AR if needed.
- Marquee exact Arabic words/diacritics per shared component/C1 frames.

### 3.2 Typography / layout differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Ordering/alignment | Col left (664), Visual right (560); text left. | Visual left (560), Col right (664); text right aligned (DOM [Col, Visual] under `dir=rtl` puts Col right, Visual left; matches AR screenshot). |
| Eyebrow/title | Space Grotesk Medium 13/1.5 tracking 16%; Archivo Black Italic 80/0.92 desktop, 44/0.92 mobile; uppercase. | Readex Pro Medium 13/1.65 tracking 0; Alexandria Black 80/1.25, 44/1.25; normal. |
| Outline stroke | 1.5px OUTSIDE desktop / 1px mobile, `text/primary`. | Same. |
| Breadcrumb | Roboto Medium/Regular 14/1.5; Home link muted, `/` muted, Classes current primary. | Readex Pro Medium/Regular 14/1.65; الرئيسية muted link, `/` muted, الحصص current primary; right aligned. |
| Float tag | 149×65; desktop inline-start −36 top 344; mobile inset 16 top 164; icon left; value Archivo Black Italic 20/1.1; label Space Grotesk Medium 11/1.5 tracking 10%; glyph Roboto Bold. | 142×66; desktop inline-start (right) −36 top 344; mobile inset 16 top 164; icon right; value Alexandria Black 20/1.1; label Readex Pro Medium 11/1.65 tracking 0; glyph Readex Pro SemiBold. |
| Vertical text | Space Grotesk Medium 12/1.5 tracking 20% right edge. | Readex Pro Medium 12/1.65 tracking 0 left edge. |
| Hero height | 584 desktop / 493 mobile. | 584 desktop / 526 mobile. |
| Motion order | EN desktop/mobile: Eyebrow → UPCOMING → CLASSES. → Breadcrumb → Visual (→ Vertical desktop). | Desktop AR: Visual → Eyebrow → الحصص → القادمة. → Breadcrumb → Vertical text. Mobile AR: same order as EN. |
| Marquee | Archivo Black Italic 34/22; Roboto Bold ✦ 20/14. | Alexandria Black 34/22 non-italic; Readex Pro SemiBold ✦ 20/14 lh 1.65. |

---

## 4. Dark and Light differences

Hero theme-aware (like Services/Service Details/About inner pages); photo + lime duotone fixed; marquee band fixed lime.

| Element | Dark | Light | Token |
| --- | --- | --- | --- |
| Hero/Marquee bg | `#0c0c0c` | `#f4f4f1` | `bg/base` |
| Eyebrow, title line 2 | `#d3fe31` | `#0052cc` | `accent/text` |
| Title line 1 outline | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Breadcrumb Home + `/` | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Breadcrumb current Classes/الحصص | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Tag bg / border | `#161616` / `#3d3d3d` | `#ffffff` / `#c9c9c2` | `bg/surface` / `border/strong` |
| Tag icon square / glyph | `#d3fe31` / `#0c0c0c` | same | `accent/lime` / `accent/on-lime` |
| Tag value / label | `#fcfcfc` / `#8a8a8a` | `#0c0c0c` / `#6b6b6b` | `text/primary` / `text/muted` |
| Vertical text | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Hero photo / lime duotone | same photo / `#d3fe31` multiply | same | direct |
| Marquee band | `#d3fe31` / `#0c0c0c` | same | `accent/lime` / `accent/on-lime` |

- Light verified via node inspection: eyebrow/title line 2 `#0052cc`, outline `#0c0c0c` 1.5px/1px, tag bg `#ffffff`/border `#c9c9c2`, muted `#6b6b6b`, current `#0c0c0c`. Geometry identical.

---

## 5. Layout and typography

### 5.1 Token vs direct measurements

| Item | Classification | Value / evidence |
| --- | --- | --- |
| Bg, accents, text/border/tag | Variables | `bg/base`, `accent/text`, `text/primary`, `text/muted`, `bg/surface`, `border/strong`, `accent/lime`, `accent/on-lime` |
| Title outline | Variable color + direct stroke | `text/primary`, 1.5px OUTSIDE desktop / 1px mobile |
| Padding/gaps | Direct | 64/80/80 desktop, 28/20/40 mobile; Row gap 56/28; Col gap 24/18 |
| Col/Visual | Direct | Col 664px; Visual 560×440 desktop / 350×240 mobile; photo radius 28/20 |
| Tag | Direct | EN 149×65 / AR 142×66; padding 12×16, gap 10, radius 18; icon 32×32 radius 10; desktop top 344 overhang −36; mobile top 164 inset 16 |
| Vertical text | Direct | 12px; rotated 90° CW; EN right edge 44px, AR left edge 24px; desktop only |
| Marquee | Direct (matches shared variant CSS) | 145/88 section; band 73/48 top 36/20; padding 18 24 / 12 24; gap 36/22; type 34/22; separators 20/14 |

### 5.2 Typography summary

| Element | EN desktop | EN mobile | AR desktop | AR mobile |
| --- | --- | --- | --- | --- |
| Eyebrow | Space Grotesk Medium 13/1.5, .16em | same | Readex Pro Medium 13/1.65, 0 | same |
| Title | Archivo Black Italic 80/.92 | Archivo Black Italic 44/.92 | Alexandria Black 80/1.25 | 44/1.25 |
| Outline stroke | 1.5px OUTSIDE `text/primary` | 1px OUTSIDE | 1.5px | 1px |
| Breadcrumb | Roboto Medium/Regular 14/1.5 | same | Readex Pro Medium/Regular 14/1.65 | same |
| Tag value | Archivo Black Italic 20/1.1 | same | Alexandria Black 20/1.1 | same |
| Tag label | Space Grotesk Medium 11/1.5, .10em | same | Readex Pro Medium 11/1.65, 0 | same |
| Tag glyph `•` | Roboto Bold 13.44/1 | same | Readex Pro SemiBold 13.44/1 | same |
| Vertical text | Space Grotesk Medium 12/1.5, .20em | — | Readex Pro Medium 12/1.65, 0 | — |
| Marquee | Archivo Black Italic 34/1.1 (22 mobile), Roboto Bold ✦ 20/14 | | Alexandria Black 34/1.1 (22), Readex Pro SemiBold ✦ 20/14 | |

---

## 6. Components and interactions

### 6.1 Reuse / component shape

- **Global shell:** mounted once by layout; never recreate Navbar/GlobalCTA/Footer here. Do not touch shared Navbar motion.
- **Hero:** suggested `src/components/classes/hero.tsx` (server) + `hero.module.css` + optional `hero-data.ts`; no client JS required for verified CSS motion.
- **Marquee reuse (mandatory):** reuse `src/components/design-system/marquee.tsx` inside the Hero component. Current shared component already implements the single lime band via `variant="about"` matching this Classes Marquee exactly (145/88 section, 73/48 band top 36/20, padding 18/24 & 12/24, gap 36/22, EN italic Archivo 34/22, separators ✦ 20/14, AR Alexandria 34/22 non-italic, AR copy `تحرّك / ارفع / اعرق / تنفّس / كرّر` matching Figma, RTL reversal, reduced-motion CSS, accessible group label). Reuse existing single-band capability (optionally generalize variant name with backwards-compatible alias; never fork). Compose inside Hero after Row; preserve Home default dual-band behavior.
- **Breadcrumb:** semantic nav/list; Home link (next-intl Link to Home) and current Classes/الحصص plain with `aria-current="page"`; `/` decorative muted; only two items.
- **Float tag:** static non-interactive badge; logical DOM icon → text; displayed text `19 Dec` / `TODAY` (EN) or `19 Dec` / `اليوم` (AR); bullet icon decorative (`aria-hidden`); no tabindex; no link/reaction in Figma.
- **Visual:** `next/image` fill `sizes="(max-width: 767px) 350px, 560px"`, priority; wrapper radius clip + `isolation: isolate` multiply overlay; tag absolute overhang visible.
- **Hero title:** single page `h1` with two block spans (outline + filled); outline stroke implementation as previous Hero pages.

### 6.2 Verified interactions and motion

- **Prototype interaction:** Breadcrumb `Home`/`الرئيسية` `ON_CLICK` → `NAVIGATE_TO` Home flow frame (EN desktop dark `56:2916`, EN desktop light `56:3428`, EN mobile dark `61:6259`, EN mobile light `61:6479`, AR desktop dark `56:3940`, AR desktop light `56:4452`, AR mobile dark `61:6699`, AR mobile light `61:6919`); DISSOLVE, EASE_OUT, 0.35s, resetScrollPosition true. Current `Classes`/`الحصص` has no reaction. No reactions on tag/visual/vertical text; no hover/active states in Figma.
- **Motion data (verified all 8 Hero variants):** 2s timeline, **durationMs 2000**, **loopMode "loop"**, exported CSS `animation-iteration-count: infinite`; keyframes identical choreography to other inner-page Heroes:
  - **EN Desktop / EN Mobile / AR Mobile order:**
    1. Eyebrow: opacity 0 until 7.5% → 1 at 37.5%; translateY 24px until 7.5% → 0 at 42.5%.
    2. Title line 1 (`UPCOMING`/`الحصص`): opacity 0 until 11.5% → 1 at 41.5%; y 24px until 11.5% → 0 at 46.5%.
    3. Title line 2 (`CLASSES.`/`القادمة.`): 0 until 15.5% → 1 at 45.5%; y 24px until 15.5% → 0 at 50.5%.
    4. Breadcrumb: 0 until 19.5% → 1 at 49.5%; y 24px until 19.5% → 0 at 54.5%.
    5. Visual: 0 until 23.5% → 1 at 53.5%; scale 1.06 until 23.5% → 1 at 68.5%.
    6. Vertical text (EN desktop only): 0 until 27.5% → 1 at 57.5%; no transform.
  - **AR Desktop order:** Visual (opacity 7.5%→37.5%, scale 7.5%→52.5%) → Eyebrow (11.5%→41.5%, y 11.5%→46.5%) → Title line 1 (15.5%→45.5%, y→50.5%) → Title line 2 (19.5%→49.5%, y→54.5%) → Breadcrumb (23.5%→53.5%, y→58.5%) → Vertical text (opacity 27.5%→57.5%).
  - Easing ease-out at hold points; transforms opacity/translateY/scale only.
  - **Member node IDs:** EN Desktop Dark `4251:2542`, `4251:2544`, `4251:2545`, `4251:2546`, `4251:2550`, `4251:2559`; EN Desktop Light `4251:2720`, `4251:2722`, `4251:2723`, `4251:2724`, `4251:2728`, `4251:2737`; EN Mobile Dark `4251:2877`, `4251:2879`, `4251:2880`, `4251:2881`, `4251:2885`; EN Mobile Light `4251:3035`, `4251:3037`, `4251:3038`, `4251:3039`, `4251:3043`; AR Desktop Dark `4252:2247` (Visual), `4252:2239`, `4252:2241`, `4252:2242`, `4252:2243`, `4252:2256`; AR Desktop Light `4252:2416` (Visual), `4252:2426`, `4252:2428`, `4252:2429`, `4252:2430`, `4252:2434`; AR Mobile Dark `4252:2574`, `4252:2576`, `4252:2577`, `4252:2578`, `4252:2582`; AR Mobile Light `4252:2744`, `4252:2746`, `4252:2747`, `4252:2748`, `4252:2752`.
- **Marquee:** no Figma motion nodes/interactions; existing shared component continuous drift (30s lime track; RTL reversed) and reduced-motion disable apply. Do not add a new marquee animation or fork.
- **Motion recommendation:** exact CSS keyframes/stagger/scale/opacity; one-shot per D-CH1 provisional; reduced-motion static final; no JS dependency; content visible without animation. Generated Figma `motion/react` import is an artifact — don't add dependency.
- **Accessibility:** page `h1` = title (two block spans), breadcrumb semantic nav/links/current, decorative bullet/duotone hidden, photo priority/alt per D-CH2, focus-visible preserved, contrast checked both themes, reduced-motion static, no clipping of Arabic/outline stroke.

---

## 7. Asset inventory with verified local paths

| Local path | Purpose / Figma slot | Figma evidence | Verified actual file | Notes |
| --- | --- | --- | --- | --- |
| `public/images/classes/hero.webp` | Classes Hero photo (Visual, all locales/themes/viewports; duotone applied in CSS) | Image fill imageHash **`1b1d91dd1d34d28f8726b13ef32df328f0d911d4`** (same image as C1 Services Paths Cardio Blast / Service Details More services cardio photo); original PNG 1536×1024, 2,188,662 bytes, SHA-1 verified matches | WebP **1536×1024**, **157,600 bytes** | Display slot 560×440 desktop (radius 28) / 350×240 mobile (radius 20); 2× desktop ideal 1120×880 → source 1536×1024 exceeds; cover crop center. Same asset all 8 variants. |

- **Marquee:** no asset; shared component.
- **No other Hero assets:** bullet glyph `•`, breadcrumb slash, vertical text are text; duotone CSS. Calendar SVG belongs to `02 Classes` handoff.
- Pre-existing assets untouched.

---

## 8. Responsive behavior

Figma 1440/390 only; derived plan non-token, exact at reference widths.

| Range | Hero layout | Typography/elements | Marquee |
| --- | --- | --- | --- |
| ≥ 1440 (max wrapper 1440) | `padding: 64px 80px 80px`; Row 1280; Col 664 + gap 56 + Visual 560×440; EN Col left/Visual right; AR Visual left/Col right | Exact desktop §2.1; vertical text desktop EN right/AR left; tag EN 149×65 / AR 142×66; overhang −36 top 344 | Exact shared 145px single lime band |
| 1100–1439 (fluid desktop) | Inline padding `clamp(40px, 5.55vw, 80px)`; block 64px 0 80px; Row columns `minmax(0,664fr) minmax(0,560fr)` gap `clamp(32px, 3.9vw, 56px)`; Visual aspect-ratio 560/440; Col min-width 0 | Title `clamp(56px, 5.56vw, 80px)` (0.92/1.25); stroke 1.5px; tag top `clamp(220px, 23.9vw, 344px)`/bottom anchor; keep overhang inside gap; vertical text edge insets or hide below 1200 if tight | Shared desktop 145px |
| 768–1099 (tablet derived) | Stack vertically: `padding: 48px 40px 64px`; Row column gap 28–32; Col full width; Visual full width aspect 560/440 or height `clamp(280px, 45vw, 380px)`, radius 28 | Title `clamp(48px, 6vw, 64px)`; stroke 1.25–1.5px; tag inset-inline-start 20–24 bottom 16 no overhang; hide vertical text; tag sizes EN 149×65 / AR 142×66 | Shared 145px |
| ≤ 767 (mobile reference 390) | Exact: `padding: 28px 20px 40px`; Row column gap 28; Col gap 18 full width; Visual 350×240 (aspect 350/240), radius 20; tag top 164 inset-inline-start 16; vertical text absent; EN 493 / AR 526 content-driven | Title 44px (EN .92 / AR 1.25); outline stroke 1px; tag EN 149×65 / AR 142×66; icon 32; breadcrumb 14 | Exact shared 390×88 single-band (band 48 top 20, type 22, gap 22, separators 14) |
| ≤ 360 (narrow guard) | Same mobile; visual 280 wide × 240 (or aspect); tag EN 149 at inset 16 fits (16+149=165), AR 142 fits; no page overflow | Title: EN `UPCOMING` at 44px may exceed 280px inner width (~270–290) → use `clamp(34px, 11.28vw, 44px)` (at 390=44; at 320=36) and/or allow natural wrap; AR `الحصص`/`القادمة.` evaluate fit at 36–44px; no clipping/overflow; breadcrumb wraps/fits | Shared 88px mobile |

- Keep overflow safe: don't clip outline stroke/Arabic descenders/tag overhang; no hard-coded heights (EN 493 vs AR 526).

---

## 9. RTL requirements

- `dir="rtl"`; logical CSS. AR Hero: Col right (664), Visual left (560), right-aligned text; DOM [Col, Visual] with `dir=rtl` produces that.
- Float tag: desktop inline-start (right) −36 overhang; mobile inset-inline-start 16; icon at inline-start (right of text) with logical DOM [icon, text]; AR 142×66 vs EN 149×65; AR text block right aligned; value `19 Dec` remains Latin; label `اليوم`; bullet glyph same non-directional.
- Vertical text: AR left edge x≈24–44, y=420–623, rotated 90° CW, copy `تأسس 2026 · الرياض · عنان للاستدامة`; keep year `2026` bidi-safe; hidden mobile/tablet stack.
- Breadcrumb: logical [Home link muted, `/` muted, current primary]; in RTL Home right, current left; right aligned; Arabic fonts Readex Pro 14/1.65; `الرئيسية` / `الحصص`.
- Title: AR line 1 outline `الحصص` no fill + 1.5px desktop / 1px mobile OUTSIDE stroke `text/primary`; line 2 `القادمة.` accent/text; Alexandria Black 80/44px lh 1.25; right aligned; no italic/uppercase/tracking; keep period; no glyph clipping.
- Eyebrow/tag label/vertical: Readex Pro Medium, tracking 0, lh 1.65; glyph Readex Pro SemiBold.
- Mixed content: `03 — الحصص`, `19 Dec`, `2026`; isolate Latin date/year with bdi where needed for order.
- Marquee RTL reversal handled by shared component; keep Arabic copy/fonts/reduced motion.
- Motion in RTL: transforms direction-neutral; AR desktop Visual-first sequence differs from EN; AR mobile matches EN; verify no clipping; reduced-motion static final.
- Verify EN/AR separately at 390, 768, 1024, 1440, 1920+ in both themes.

---

## 10. Implementation notes

- **Suggested files:** `src/components/classes/hero.tsx` + `hero.module.css` + optional `hero-data.ts`; compose shared `Marquee` inside Hero below Row. Do not duplicate global shell; page CTA/footer remain out of scope/global layout.
- **Marquee reuse:** reuse `src/components/design-system/marquee.tsx`; existing `variant="about"` single-band CSS matches Classes/Inner-page marquee exactly; prefer generalizing variant name with backwards-compatible alias if shared scope allows, else reuse provisionally; don't fork; preserve Home default. Compose inside Hero so owner rule satisfied.
- **Tokens/CSS:** `bg-base`, `accent-text`, `text-primary`, `text-muted`, `bg-surface`, `border-strong`, `accent-lime`, `accent-on-lime`; scope direct values (radius 28/20, paddings/gaps, tag geometry/sizes/offsets, stroke 1.5/1px, vertical text positions, type sizes) in CSS module; `:global(html[lang="ar"])` overrides; `isolation: isolate` + multiply pseudo-element.
- **Title:** `-webkit-text-stroke` 1.5px/1px `var(--text-primary)` on transparent fill line 1 (Figma OUTSIDE approximation), single `h1` with two spans, natural line handling; verify EN `UPCOMING` fits 664px desktop / 350 mobile at 80/44px; AR `الحصص` fits.
- **Breadcrumb:** next-intl Link Home (`href="/"`); Classes current span with `aria-current="page"`; slash `aria-hidden`; `<nav aria-label=...>`.
- **Motion:** exact 2s CSS keyframes/stagger/scale per §6.2 (EN/AR desktop order differences; mobile no vertical); one-shot per D-CH1 provisional; reduced-motion static; no new dependency/JS required.
- **Images:** `next/image` fill sizes `(max-width: 767px) 350px, 560px`, priority; cover center; existence guard optional; alt per D-CH2.
- **Do not touch:** shared shell/Navbar/Footer/GlobalCTA/Marquee defaults, other pages/sections, concurrent work; no fake routes/preview; no runtime Figma URLs; no new deps.
- **Verification:** lint/tsc/build; browser 320–1920+ × EN/AR × Dark/Light; motion/reduced motion; shared Marquee single instance inside Hero; breadcrumb/focus; tag/vertical text; no overflow; asset rendering; shell exactly once.

---

## 11. Unresolved owner decisions

### D-CH1 — Production motion treatment (verified 2s Figma loop)

**Verified:** all 8 Hero variants carry 2s timeline `durationMs: 2000`, `loopMode: "loop"` (exported infinite), staggered opacity/translateY 24→0 and Visual scale 1.06→1; AR desktop order differs (Visual first).
- **Options:** (A) literal infinite loop (content resets every 2s — distracting/accessibility concern); (B) **recommended** play once on initial load with exact keyframes/easing/timings, hold final state; (C) play once on scroll into view (client island; Hero above fold).
- **Recommendation:** B; provisional B (CSS one-shot, final state persistent, isolated so A togglable).
- **Impact:** feel/fidelity only; no layout/assets/copy changes.

### D-CH2 — Hero photo alt treatment (minor a11y)

**Verified:** Figma image fills `alt=""`; title/tag carry message; photo is treadmills in a dark gym with lime lighting.
- **Options:** (a) **recommended** decorative `alt=""` (matches Figma); (b) localized descriptive alt describing the treadmill row/gym; (c) decorative with `aria-hidden`.
- **Recommendation:** (a).
- **Provisional assumption:** (a).
- **Impact:** screen-reader verbosity only.

### D-CH3 — Shared Marquee single-band variant naming (evidence note / minor)

**Verified:** Classes Marquee matches shared `variant="about"` single-band CSS exactly; Home default must remain two-band/150/90. Options: reuse `variant="about"` as-is (provisional, no shared diff) or generalize shared prop to a neutral name with backwards-compatible alias (cleaner; touches shared component); do not fork. Recommendation: generalize if shared scope allows, else reuse `variant="about"`. Impact: API naming only; visuals unchanged.

### Evidence note — Arabic title line-height

Verified AR Hero title uses 1.25 for 80/44px vs generic 1.18; implement section-specific verified 1.25, leave global token unchanged; owner may confirm at acceptance.

---

## 12. Acceptance criteria

- [ ] Hero matches C1 Classes at 1440/390 EN/AR Dark/Light: padding, Row gap 56/28, Col 664, Visual 560×440 / 350×240 radius 28/20, title 80/44px outline line 1 (1.5/1px OUTSIDE) + accent line 2, exact copy (`UPCOMING`/`CLASSES.`, `الحصص`/`القادمة.`), two-level breadcrumb, tag EN 149×65 / AR 142×66 with `19 Dec` / `TODAY` or `اليوم`, vertical text desktop-only, heights 584 desktop / 493 EN mobile / 526 AR mobile at reference widths.
- [ ] Hero photo from `public/images/classes/hero.webp` via `next/image` priority/sizes/cover, radius clip + lime multiply duotone; no broken requests/Figma URLs.
- [ ] Breadcrumb semantics/localized links/focus/aria-current; Home link to locale Home; current Classes plain; separators decorative; tag static accessible (bullet decorative, date/label readable); no dead links.
- [ ] Existing shared `Marquee` reused inside Hero (single instance), exact single-band 145/88 geometry/copy/typography, RTL/reduced-motion preserved; no fork; Home default unchanged; no gap between Hero/Marquee.
- [ ] Dark/Light tokens per §4 (Light bg `#f4f4f1`, accent `#0052cc`, outline/current `#0c0c0c`, muted `#6b6b6b`, tag `#ffffff`/`#c9c9c2`); photo/duotone/lime band fixed; EN/AR both themes checked.
- [ ] Motion: exact 2s keyframes/stagger/scale/opacity per §6.2, EN/AR desktop sequence difference honored, one-shot per D-CH1 provisional, reduced-motion static visible, no content hidden without animation, no new dependency, no clipping/layout shift.
- [ ] Responsive: no horizontal scroll/overlap/clipped text at 320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1440, 1920+; tablet/fluid layouts intentional; tag fits; title wraps safely; RTL order/align correct.
- [ ] Accessibility: single `h1`, semantic breadcrumb/links/aria-current, decorative icon/duotone hidden, alt per D-CH2, focus-visible preserved, contrast verified both themes.
- [ ] Global shell mounted once via shared layout when page composed; no duplication in Hero.
- [ ] `npm run lint`, `npx tsc --noEmit`, `npm run build` recorded; owner resolves D-CH1/D-CH2 and performs manual acceptance.
