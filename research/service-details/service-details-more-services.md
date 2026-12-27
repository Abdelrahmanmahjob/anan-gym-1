# C1 Service Details — 04 More Services Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, or dependency changes).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-24.
**Handoff status:** Complete for research and assets. Implementation is blocked only by owner decisions in §11 (card destination/behavior D-M1; mobile card-height anomaly D-M2; AR mobile initial rail order D-M3; rail snap/pagination D-M4).

**Authoritative rules:** `AGENTS.md`, `DESIGN_SYSTEM.md`. Global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must not be duplicated here. Every section requires intentional animation with reduced-motion support; every horizontal-drag interaction must reuse `src/hooks/use-horizontal-drag.ts`. No Concept 2/3 evidence, copy, or assets were inspected or used.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **Service Details** page, **`04 More services`** section only (section header + 3-card grid "Cardio Blast", "Flexibility", "Personal Coaching"; desktop 3-column grid; mobile horizontal rail).
- Coverage: EN (LTR) / AR (RTL) × Desktop (1440) / Mobile (390) × Dark / Light.
- Layout, typography, copy, theme behavior, prototype interactions, motion evidence, responsive/RTL plan, shared horizontal-drag hook requirement, and assets.

### 1.2 Out of scope

- All other Service Details sections (`01 Hero`, `Marquee`, `02 Intro`, `03 Service packages`, `09 Final CTA`, `10 Footer`) — separate handoffs.
- Other inner pages (Classes/Timetable reuse the same photos but are out of scope).
- No forms/accordions/pagination dots exist.
- No Concept 2/3 nodes/copy/assets/interactions. No Figma mutation, no source/config/dependency changes.

### 1.3 Evidence method

- Figma MCP `get_design_context`, `get_metadata`, `get_interaction_context` (detail), `get_motion_context` (recursive); read-only Plugin API (`use_figma`) for geometry, typography, fills, image-fill hashes and dimensions, plus other document nodes referencing the same image hashes to obtain clean asset exports.
- Duplicate Hi-Fi Service Details frames on page `2:11` (`4303:50395`) match flow frames.
- Assets downloaded and verified by SHA-1/dimensions/Sharp; local WebPs created under `public/images/service-details/more-services/`.
- Temporary Figma asset URLs not recorded/used at runtime.
- Working tree: pre-existing uncommitted work preserved; this task added the four Service Details handoffs and assets under `public/images/service-details/`.

### 1.4 Frame / section node table

| Locale / viewport / theme | Service Details page frame | `04 More services` section | Section size | Header Col | More grid | Card node IDs (logical 01 → 03) | Slot/card physical order note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4248:3023` | `4248:3159` | 1440×846 | `4248:3160` | `4248:3165` | 01 Cardio `4248:3166`; 02 Flexibility `4248:3175`; 03 Personal Coaching `4248:3184` | physical left→right = 01, 02, 03 |
| EN Desktop Light | `4248:3269` | `4248:3395` | 1440×846 | `4248:3396` | `4248:3401` | 01 `4248:3402`; 02 `4248:3411`; 03 `4248:3420` | same |
| EN Mobile Dark | `4248:3495` | `4248:3609` | 390×1030.26 | `4248:3610` | `4248:3615` | 01 `4248:3616`; 02 `4248:3625`; 03 `4248:3634` | same |
| EN Mobile Light | `4248:3721` | `4248:3825` | 390×1030.26 | `4248:3826` | `4248:3831` | 01 `4248:3832`; 02 `4248:3841`; 03 `4248:3850` | same |
| AR Desktop Dark | `4248:6400` | `4248:6536` | 1440×881 | `4248:6537` | `4248:6542` | 01 Cardio `4248:6543`; 02 Flexibility `4248:6552`; 03 Personal Coaching `4248:6561` | physical left→right = 03, 02, 01 (RTL logical 01 right) |
| AR Desktop Light | `4248:6646` | `4248:6772` | 1440×881 | `4248:6773` | `4248:6778` | 01 Cardio `4248:6797`; 02 Flexibility `4248:6788`; 03 Personal Coaching `4248:6779` | physical left→right = 03 (`6779`), 02 (`6788`), 01 (`6797`) |
| AR Mobile Dark | `4248:6872` | `4248:6986` | 390×1053.26 | `4248:6987` | `4248:6992` | 01 Cardio `4248:6993`; 02 Flexibility `4248:7002`; 03 Personal Coaching `4248:7011` | physical left→right = 03, 02, 01 |
| AR Mobile Light | `4248:7110` | `4248:7214` | 390×1053.26 | `4248:7215` | `4248:7220` | 01 `4248:7221`; 02 `4248:7230`; 03 `4248:7239` | physical left→right = 03, 02, 01 |

Page context: Packages ends at y=2421 EN desktop / 2441 AR desktop / 2417 EN mobile / 2474 AR mobile; **`04 More services`** follows; shared Global CTA / Footer after (mounted globally via layout, not duplicated here).

Verified text IDs — EN Desktop Dark: eyebrow `4248:3161`; title `4248:3162` lines `4248:3163`/`4248:3164`; card01 number `4248:3168`, title `4248:3170`, desc `4248:3171`, CTA `4248:3173`, arrow `4248:3174`; card02 `4248:3177`/`4248:3179`/`4248:3180`/`4248:3182`/`4248:3183`; card03 `4248:3186`/`4248:3188`/`4248:3189`/`4248:3191`/`4248:3192`. EN Mobile Dark: `4248:3611` eyebrow; `4248:3613`/`4248:3614` title; card01 `4248:3618`/`4248:3620`/`4248:3621`/`4248:3623`/`4248:3624`; card02 `4248:3627`/`4248:3629`/`4248:3630`/`4248:3632`/`4248:3633`; card03 `4248:3636`/`4248:3638`/`4248:3639`/`4248:3641`/`4248:3642`. AR Desktop Dark: `4248:6538` eyebrow; `4248:6540`/`4248:6541` title; card03(physical left) `4248:6563`/`4248:6565`/`4248:6566`/`4248:6568`/`4248:6569`; card02 `4248:6554`/`4248:6556`/`4248:6557`/`4248:6559`/`4248:6560`; card01(physical right) `4248:6545`/`4248:6547`/`4248:6548`/`4248:6550`/`4248:6551`. AR Mobile Dark: `4248:6988` eyebrow; `4248:6990`/`4248:6991` title; card03 `4248:7013`/`4248:7015`/`4248:7016`/`4248:7018`/`4248:7019`; card02 `4248:7004`/`4248:7006`/`4248:7007`/`4248:7009`/`4248:7010`; card01 `4248:6995`/`4248:6997`/`4248:6998`/`4248:7000` label/`4248:7001` ← (exact text IDs above for number/title/desc/label/arrow are verified).

---

## 2. Desktop and Mobile specifications

All values are **direct Figma measurements** unless marked Variable.

### 2.1 Desktop (1440px)

| Property | Verified Figma specification |
| --- | --- |
| Section frame | EN 1440×**846**, AR 1440×**881**; background `bg/base` (Variable); `padding: 120px 80px`; vertical flex, gap **56px**; `items-start` EN / `items-end` AR. |
| Header Col | Full width 1280px; vertical flex, gap **14px**; EN items-start/left; AR items-end/right. Height 130px EN / 165px AR (eyebrow + 2-line title). |
| Eyebrow | EN `05 — MORE`: Space Grotesk Medium **13px / 150%**, tracking **16%**, authored uppercase, `accent/text`. AR `05 — المزيد`: Readex Pro Medium **13px / 165%**, tracking 0, `accent/text`. |
| Title | 2 lines. EN Archivo Black Italic **52px / 92%**, weight 900, uppercase: `MORE` in `text/primary`, `SERVICES.` in `accent/text`. AR Alexandria Black **52px / 125%**, weight 900: `المزيد من` in `text/primary`, `الخدمات.` in `accent/text`; right aligned. |
| More grid | 1280 wide; horizontal flex; 3 equal columns (`flex:1 1 0; min-width:0`) with **gap 24px** → each card **410.67px** wide; card height **420px**; no stagger; no overflow scrolling. EN/AR cards align top. |
| Card container | 410.67×**420**; border-radius **28px**; `overflow: hidden`; photo fills card (`object-fit: cover`, Figma default center); no border; not an anchor in Figma (static `<div>` named Service card; see §6.2). |
| Card shade | Absolute inset 0 (one variant has `-0.33px` right offset; visually full bleed); linear gradient top→bottom from `rgba(8,8,8,0)` (`#08080800`) at **25%** to `rgba(8,8,8,0.95)` (`#080808f2`) at **100%**; direct effect identical both themes. |
| Card number | Top **22px**, inline-start **24px**; EN `Archivo Black Italic` **56px / 100%** (digits `01`–`03`); AR `Alexandria Black` **56px / 100%**; no fill, **1.5px OUTSIDE stroke** `#d4ff30` (fixed direct lime; same in Light); single line. |
| Card text block | Absolute bottom **24px**, inline-start **24px**, inline-end **24px** (width ≈ 362.67px desktop), flex column gap **8px**; EN left aligned; AR right aligned. |
| Card title | EN Archivo Black Italic **26px / 105%**, `#fcfcfc`; AR Alexandria Black **26px / 105%**, `#fcfcfc`; Arabic localized copy. `Personal Coaching`/`تدريب شخصي` fits 1 line at desktop width; no wrap expected but allow natural wrap. |
| Card description | EN Roboto Regular **15px / 150%**, `#cccccc`; AR Readex Pro Regular **15px / 165%**, `#cccccc`; Arabic localized copy. |
| Card CTA row | Inline flex gap **8px**, align center; label **14px** EN Roboto Bold / AR Readex Pro SemiBold; arrow **16px** bold/semibold; color fixed `#d4ff30`; EN label `View service` then `→` (arrow right); AR `عرض الخدمة` with `←` visually left of label (logical DOM label then arrow at inline-end). Line-height 150% EN / 165% AR. |

### 2.2 Mobile (390px)

| Property | Verified Figma specification |
| --- | --- |
| Section frame | EN 390×**1030.26**, AR 390×**1053.26**; bg `bg/base`; `padding: 64px 20px`; vertical flex gap **28px**; items-start EN / items-end AR. Section height driven by tallest mobile card (see height anomaly §11 D-M2). |
| Header Col | Full width 350px at x=20; vertical flex gap **14px**; EN items-start/left; AR items-end/right; height ~93px EN / ~115.5px AR. |
| Eyebrow | Same 13px styles/colors as desktop. |
| Title | EN Archivo Black Italic **32px / 92%** (`MORE` / `SERVICES.`); AR Alexandria Black **32px / 125%** (`المزيد من` / `الخدمات.`); line 1 `text/primary`, line 2 `accent/text`. |
| More grid (rail) | 350 wide at x=20, y≈184 EN / 207 AR; **horizontal overflow-x rail** (`overflow-x: auto; overflow-y: clip`), gap **14px**, height = tallest card (Figma 782.26); 3 fixed-width cards **276px** (`flex: 0 0 276px`), no stagger, no pagination dots. Card x positions within rail: 0, 290, 580. Visible first card full (276) + 14 gap + 60px peek of second clipped at container right (page x=370) leaving 20px page gutter. |
| Mobile card size (verified Figma) | **Card 01 Cardio Blast: 276×782.26**; **Card 02 Flexibility: 276×616.87**; **Card 03 Personal Coaching: 276×616.87** (EN and AR same heights for same service; AR physical order left→right is 03(616.87), 02(616.87), 01(782.26)). Heights are inconsistent in C1 — see §11 D-M2 for owner decision; do not blindly hard-code the odd 165.39px difference without confirmation. |
| Mobile card styling | Radius **24px**; photo fill/cover; shade gradient same as desktop (`#08080800` 25% → `#080808f2` 100%); number **44px / 1.0** at top 22 inline-start 24 (EN Archivo Black Italic / AR Alexandria Black; 1.5px `#d4ff30` outline); text block bottom ~24px, inline-start/end 24px, gap 8; title **24px / 1.05**; desc **15px** (1.5 EN / 1.65 AR); CTA row same 14px label + 16px arrow gap 8. |
| AR physical screenshot | AR mobile frame static view (scroll left) physically shows card 03 Personal Coaching at left and 02 Flexibility peeking right; see §11 D-M3 for recommended logical RTL start (01 Cardio right, 02 peek left). |

- Hidden/visible differences: none in copy between viewport sizes; desktop shows all 3 cards side by side; mobile shows a horizontal rail with one full card + next peek. All card copy is visible on mobile.

---

## 3. EN and AR differences (exact copy, independently transcribed)

### 3.1 Exact copy

| Element | English | Arabic |
| --- | --- | --- |
| Eyebrow | `05 — MORE` | `05 — المزيد` |
| Title line 1 | `MORE` | `المزيد من` |
| Title line 2 | `SERVICES.` | `الخدمات.` |
| Card 01 number / title / description / CTA | `01` / `Cardio Blast` / `Heart health and weight loss.` / `View service` + `→` | `01` / `كارديو مكثف` / `صحة القلب وخسارة الوزن.` / `عرض الخدمة` + `←` |
| Card 02 number / title / description / CTA | `02` / `Flexibility` / `Clarity, mobility, and recovery.` / `View service` + `→` | `02` / `مرونة` / `صفاء وحركة واستشفاء.` / `عرض الخدمة` + `←` |
| Card 03 number / title / description / CTA | `03` / `Personal Coaching` / `One-to-one trainer support.` / `View service` + `→` | `03` / `تدريب شخصي` / `دعم مدرب فردي.` / `عرض الخدمة` + `←` |

Notes:
- **Unlike the Services page Paths cards (which kept English card titles/descriptions in AR), the Service Details `04 More services` section is fully localized in Arabic in the C1 AR frames** — use these exact Arabic strings; do not reuse the Services Paths English titles. Keep diacritics/periods exactly (`المزيد من`, `الخدمات.`, `صحة القلب وخسارة الوزن.`, `صفاء وحركة واستشفاء.`, `دعم مدرب فردي.`).
- Numbers are Western digits `01`–`03` in both locales.
- No mixed Latin abbreviations in this section.

### 3.2 Typography / layout differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Header alignment | Col left aligned; EN title lines left. | Col right aligned (`items-end`, right); AR title right. |
| Eyebrow | Space Grotesk Medium 13/1.5, tracking 16%. | Readex Pro Medium 13/1.65, tracking 0. |
| Section title | Archivo Black Italic 52/0.92 desktop, 32/0.92 mobile; uppercase authored. | Alexandria Black 52/1.25 desktop, 32/1.25 mobile; no uppercase; keep periods. |
| Card logical order | Left→right 01 Cardio, 02 Flexibility, 03 Personal Coaching. | Right→left 01 Cardio (right), 02 Flexibility (middle), 03 Personal Coaching (left). |
| Card number | Archivo Black Italic 56 desktop / 44 mobile, outline `#d4ff30`, inline-start 24, top 22. | Alexandria Black 56/44, right aligned (right inset 24), top 22. |
| Card title | Archivo Black Italic 26 desktop / 24 mobile, lh 1.05, `#fcfcfc`, left. | Alexandria Black 26/24, lh 1.05, `#fcfcfc`, right. |
| Card description | Roboto Regular 15/1.5, `#ccc`, left. | Readex Pro Regular 15/1.65, `#ccc`, right. |
| CTA | Roboto Bold 14/1.5 `View service` + arrow 16 `→` at inline-end (right). | Readex Pro SemiBold 14/1.65 `عرض الخدمة` + arrow 16 `←` at inline-end (left of label). |
| Section height | 846 desktop / 1030.26 mobile. | 881 desktop / 1053.26 mobile. |

---

## 4. Dark and Light differences

Section background and header follow global tokens; cards keep the fixed dark photo treatment (dark shade, white title, `#ccc` description, lime outline number/CTA) in both themes.

| Element | Dark | Light | Token / type |
| --- | --- | --- | --- |
| Section bg | `#0c0c0c` | `#f4f4f1` | `bg/base` Variable |
| Eyebrow | `#d3fe31` | `#0052cc` | `accent/text` |
| Title line 1 | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Title line 2 | `#d3fe31` | `#0052cc` | `accent/text` |
| Card photo/shade | same official photos + fixed `#08080800`→`#080808f2` shade | same | direct; identical |
| Card number | outline `#d4ff30`, no fill | identical | direct (stays lime in Light) |
| Card title / description / CTA | `#fcfcfc` / `#cccccc` / `#d4ff30` | identical | direct over photo |

- Verified: EN/AR Light section bg `#f4f4f1`; card colors fixed as above; Dark section bg `#0c0c0c`. Geometry/copy/assets identical.

---

## 5. Layout and typography

### 5.1 Token vs direct measurements

| Item | Classification | Value |
| --- | --- | --- |
| Section bg, eyebrow, title colors | Variables | `bg/base`, `accent/text`, `text/primary` |
| Card text/shade/outline colors | Direct | title `#fcfcfc`, desc `#ccc`, number stroke/CTA `#d4ff30`, shade `#08080800`→`#080808f2` at 25%→100% |
| Section padding / gaps | Direct | 120px 80px desktop, 64px 20px mobile; section gap 56/28; header Col gap 14 |
| Grid | Direct | desktop 3 cols gap 24 cards 410.67×420; mobile rail gap 14 cards width 276, heights 782.26 (card 01) / 616.87 (cards 02/03) — anomaly D-M2 |
| Card radius | Direct | 28px desktop / 24px mobile |
| Card insets | Direct | number top 22 inline-start 24; text block bottom 24, inline-start/end 24, gap 8 |
| Number outline | Direct | 1.5px OUTSIDE `#d4ff30`, transparent fill; 56 desktop / 44 mobile |
| CTA | Direct | gap 8, label 14, arrow 16, color `#d4ff30` |

### 5.2 Typography summary

| Element | EN desktop | EN mobile | AR desktop | AR mobile |
| --- | --- | --- | --- | --- |
| Eyebrow | Space Grotesk Medium 13/1.5, .16em | same | Readex Pro Medium 13/1.65, 0 | same |
| Section title | Archivo Black Italic 52/.92 | 32/.92 | Alexandria Black 52/1.25 | 32/1.25 |
| Card number | Archivo Black Italic 56/1.0, `#d4ff30` stroke | 44/1.0 | Alexandria Black 56/1.0 | 44/1.0 |
| Card title | Archivo Black Italic 26/1.05, `#fcfcfc` | 24/1.05 | Alexandria Black 26/1.05 | 24/1.05 |
| Card desc | Roboto Regular 15/1.5, `#ccc` | same | Readex Pro Regular 15/1.65 | same |
| Card CTA | Roboto Bold 14/1.5 + arrow 16 | same | Readex Pro SemiBold 14/1.65 + arrow 16 | same |

---

## 6. Components and interactions

### 6.1 Reuse / component shape

- **Global shell:** mounted once by shared layout; do not duplicate Navbar/GlobalCTA/Footer. No Marquee in this section (not Hero).
- **Section:** suggested `src/components/service-details/more-services.tsx` (server wrapper/data) + `more-services-interactive.tsx` (`"use client"` mobile rail with shared drag hook; desktop static grid can be rendered same component with CSS) + `more-services-data.ts` + `more-services.module.css`.
- **Cards:** Figma cards are static `<div>`s named `Service card` with text/CTA, **no anchor/button and no prototype click reactions**. Do not use nested anchors; choose semantic control per D-M1 (provisional `<article>` with CTA row as styled non-link text, matching Figma static behavior; optional `onSelect`/future links). Each card should have accessible heading `h3` and descriptive text; title/desc/CTA text order logical.
- **Horizontal drag hook (mandatory):** mobile `More grid` is a horizontally scrollable rail (`overflow-x: auto`). All pointer/touch dragging and scroll normalization must reuse `src/hooks/use-horizontal-drag.ts` (`useHorizontalDrag(isRtl)` + `scrollToInlineStart`); do not write custom drag logic or duplicate RTL scroll math. No dots in Figma; see D-M4 for snap/focus behavior. Desktop grid has no drag.
- **No shared card primitive** exists; build section-specific card styles; do not duplicate Button primitive (no buttons here; CTA is card text row).

### 6.2 Verified interactions and motion

- **Card clicks:** none. Interaction context for all 8 frames lists only Hero breadcrumbs, Intro button, and Packages buttons; `04 More services` cards have **zero interactions** (Figma nodes are static frames/divs, not anchors). No hover/pressed/focus states exist; no ON_DRAG interaction on mobile rail (rails represented via overflow-x auto layout).
- **Motion data:** `get_motion_context` returned `nodes: []` for all 8 `04 More services` roots → **no Figma motion**. Implementer-owned section animation per owner rule: e.g., header reveal + card stagger in logical order (01→03; slight translateY/opacity), hover/focus card lift + subtle photo scale/CTA arrow nudge (desktop), mobile rail snap/peek behavior; keep content visible without JS, transform/opacity only, `prefers-reduced-motion` static (no entrance transforms/hover transforms/smooth scroll), cleanup listeners/observers, no animation library added. Mark as implementation motion, not Figma motion.
- **Accessibility:** section `<section aria-labelledby>`, single `h2`; cards as list/grid/rail; each card `h3`; mobile rail labelled group (`role="group"`/aria-label), focusable viewport with localized label, keyboard scrollable (arrow keys optional); accessible card names/roles per D-M1; images localized alt describing service/photo (verified Arabic copy available for AR); decorative shade hidden; focus-visible preserved; contrast of fixed colors on photos checked; reduced motion.

---

## 7. Asset inventory with verified local paths

All three photos were downloaded from official C1 image fills (via nodes sharing the exact same image hashes), verified by SHA-1 and dimensions, and converted to WebP under `public/images/service-details/more-services/`. They are the same three photos as the Services page Paths cards 02/03/04 (same image hashes; they were blocked there earlier — this export path resolves them).

| Local path | Card / purpose | Figma evidence | Verified actual file | Display slot / 2× note |
| --- | --- | --- | --- | --- |
| `public/images/service-details/more-services/cardio-blast.webp` | Card 01 Cardio Blast / كارديو مكثف photo | ImageHash **`1b1d91dd1d34d28f8726b13ef32df328f0d911d4`**; original PNG 1536×1024, 2,188,662 bytes (SHA-1 verified); Card nodes `4248:3166` (desktop) / `4248:3616` (EN mobile) etc. | WebP **1536×1024**, **157,600 bytes** | Desktop 410.67×420; mobile 276×782.26/617 (see D-M2); 2× desktop ideal ~822×840; source 1536×1024 cover-crops appropriately (portrait slot). |
| `public/images/service-details/more-services/flexibility.webp` | Card 02 Flexibility / مرونة photo | ImageHash **`04061e2a26e4f6030924f9b84d2547c6a03c2682`**; original PNG 1536×1024, 2,400,709 bytes (SHA-1 verified); Cards `4248:3175` / `4248:3625` etc. | WebP **1536×1024**, **187,554 bytes** | Same slots. |
| `public/images/service-details/more-services/personal-coaching.webp` | Card 03 Personal Coaching / تدريب شخصي photo | ImageHash **`97b984e7f8958deecedaf47c1fe3627dec0292d1`**; original PNG 1024×1024, 1,595,237 bytes (SHA-1 verified); Cards `4248:3184` / `4248:3634` etc. | WebP **1024×1024**, **107,620 bytes** | Same slots; square source. |

- **No icons/SVGs** required: numbers are text stroke, arrows/check are text glyphs, shade is CSS gradient.
- No missing assets for this section. Pre-existing assets untouched. Note: `public/images/services/paths/` for the Services page handoff still lacks these same photos (we did not modify the prior handoff); they can be copied/re-exported from these files or the same Figma nodes if the owner wants that handoff unblocked.

---

## 8. Responsive behavior

Figma supplies 1440/390 only; derived plan (non-token); exact at reference widths (except D-M2/D-M3 owner confirmations).

| Range | Header | Grid / cards | Interaction |
| --- | --- | --- | --- |
| ≥ 1440 (wrapper max 1440) | `padding: 120px 80px`; gap 56; Col full width 1280; EN left / AR right | Exact 3 equal cols gap 24; cards 410.67×420 radius 28; text insets 24; number 56, title 26 | Static grid |
| 1100–1439 (fluid desktop) | Inline padding `clamp(40px, 5.55vw, 80px)`; block 120; gap 56; title `clamp(40px, 3.62vw, 52px)` | 3 cols gap `clamp(16px, 1.67vw, 24px)`; cards `flex:1; aspect-ratio: 411 / 420` (height auto); radius 28; number/title/desc/CTA stay desktop sizes; ensure title/desc wrap safely at ~300px widths | Static grid |
| 768–1099 / ≤1023 (tablet derived) | `padding: 80px 40px`; gap 36–40; Col full width; title clamp(36px, 4.5vw, 44px) | Recommended **horizontal rail** (reuse mobile rail component with shared drag hook) to avoid cramped 3-column/overlay text: cards width `clamp(280px, 40vw, 340px)`, height `clamp(340px, 46vw, 420px)`, radius 28, gap 16–20; number 44–56, title 24–26, text insets 24; no stagger | Shared `useHorizontalDrag`; snap to card start; hidden scrollbar; focusable viewport; no dots |
| ≤ 767 (mobile reference 390) | Exact: `padding: 64px 20px`; gap 28; Col full width 350 gap 14; title 32 (.92/1.25); eyebrow 13 | Horizontal rail: container width 350 at x=20; gap 14; cards width 276 radius 24; heights per D-M2 (Figma majority 616.87, card01 782.26; provisional normalized 616.87 recommended); no stagger; text/number per §2.2; first card + 60px peek clipped at container edge leaving 20px page gutter | Shared drag hook; snap; hidden scrollbar; viewport focusable; no dots |
| ≤ 360 (narrow guard) | Same mobile; title `clamp(28px, 8.2vw, 32px)`; no fixed heights clipping Arabic | Card width `min(276px, calc(100vw - 74px))` (320 → 246) with aspect-ratio or normalized height scaled (e.g., if normalized 276×616.87, at 246 → height ≈550 via aspect-ratio 276 / 616.87); gap 14; rail width 100vw−40; next card peek ≥20px; text block width 198 at 246 → verify title/desc wrap without overlapping number; allow card height to grow naturally if needed (min-height) | Same rail; ensure no page-level horizontal scroll |

- Desktop card `overflow: hidden` for radius/shade; keep focus outlines visible (outside focus ring) where applicable. Avoid fixed heights on text; if normalizing mobile cards (D-M2), use aspect-ratio/min-height and content bottom-anchor so wrapping doesn't overlap the top number.

---

## 9. RTL requirements

- Locale `dir="rtl"`; logical CSS. Header Col right aligned; eyebrow/title right aligned; Arabic title `المزيد من` / `الخدمات.` Alexandria Black 52/32 lh 1.25, no uppercase/italic/tracking.
- **Card order:** logical DOM order 01 Cardio → 02 Flexibility → 03 Personal Coaching; desktop 3-col row/flex with `dir=rtl` displays 01 at right, 03 at left (matches AR desktop Figma screenshot: rightmost Cardio, leftmost Personal Coaching). Do not JS-reverse.
- **Card content RTL:** number at inline-start (right) top 22 inset 24; text block right aligned inset 24; title/desc/CTA right aligned; CTA `عرض الخدمة` with `←` at inline-end (left of label) — logical DOM label then arrow; colors/fonts Readex Pro; descriptions lh 1.65.
- **Arabic copy** is fully localized for this section (unlike Services Paths cards): use exact `كارديو مكثف`, `مرونة`, `تدريب شخصي`, descriptions, `عرض الخدمة`, `05 — المزيد`, `المزيد من`, `الخدمات.`; no English card copy here.
- **Mobile RTL rail:** Figma AR static frame physically places slots 03/02/01 left→right and initially shows 03 left + 02 peek right; recommended logical RTL implementation starts at inline-start (right) with 01 Cardio fully visible at right and 02 peeking left; shared `useHorizontalDrag` handles RTL scroll model; approved RTL gesture pointer left→right advances to next card (02 etc); no per-section inversion. See D-M3.
- **Mixed content:** numbers `01`–`03` Western digits; `05 — المزيد` digits+dash; isolate if needed; no emails/phones/Latin abbreviations.
- **Motion in RTL:** implementer-owned stagger follows logical order 01 (right) first; direction-neutral transforms; verify no clipping of Arabic glyphs/descenders or outline numbers; reduced-motion static.
- Verify EN/AR separately at 390, 768, 1024, 1440, 1920+ in both themes.

---

## 10. Implementation notes

- **Suggested files:** `src/components/service-details/more-services.tsx` (server data/existsSync guard), `more-services-interactive.tsx` (`"use client"` rail with shared `useHorizontalDrag`/`scrollToInlineStart` + optional reveal wrapper), `more-services-data.ts` (typed EN/AR copy + 3 cards + asset paths under `public/images/service-details/more-services/`), `more-services.module.css`.
- **Tokens/CSS:** `--bg-base`, `--accent-text`, `--text-primary` for section/header; scope direct card values (`#fcfcfc`, `#ccc`, `#d4ff30`, shade `rgba(8,8,8,0)` 25% → `rgba(8,8,8,0.95)`, radii 28/24, card sizes/heights, insets 24, number stroke 1.5px) in module as documented direct measurements. `:global(html[lang="ar"])` for AR fonts/line-heights/alignment; logical properties.
- **Number outline:** transparent fill + `-webkit-text-stroke: 1.5px #d4ff30` (Figma OUTSIDE stroke; centered webkit vs outside approximation—verify visual weight) or outline technique; keep fixed color in both themes.
- **Cards/images:** `next/image` fill with `sizes="(max-width: 767px) 276px, 411px"` (adjust tablet); `object-fit: cover; object-position: center` per Figma default (portrait crop of 1536×1024 images); radius wrapper overflow hidden; existence guard (`existsSync` pattern) passing availability map; localized alt per card image; no Figma URLs.
- **Mobile rail:** use shared `useHorizontalDrag(isRtl)` + `scrollToInlineStart`; `dir` per locale; `overflow-x:auto`, `scroll-snap-type: x mandatory`, `scroll-snap-align: start`, hidden scrollbar, `touch-action: pan-y`, `overscroll-behavior-inline: contain`; focusable viewport with localized label; reduced motion disables smooth/snap behavior per project convention; no dots; shared hook ignores interactive children (cards static/provisional).
- **Destination behavior:** no interactions in Figma; provisional static `<article>` cards with CTA visual row (matching Figma) until D-M1; if owner approves linking, use next-intl Link/appropriate control where routes exist; no dead links/nested interactives.
- **Motion:** implementer-owned reveal/stagger/hover described §6.2; CSS keyframes + optional minimal IntersectionObserver; cleanup; reduced-motion static; no dependency addition.
- **Do not touch:** shared shell/Navbar/Footer/GlobalCTA/Marquee, other pages/sections, concurrent work, prior Services handoffs; no fake routes/preview; no runtime Figma URLs.
- **Verification:** lint/tsc/build; browser 320–1920+ × EN/AR × Dark/Light; card order/stagger, rail drag mouse/touch, RTL rail start/peek/gesture, snap, focus/keyboard, reduced motion, cleanup/console, no horizontal page overflow, assets, shell once on composed page.

---

## 11. Unresolved owner decisions

### D-M1 — Card destination/behavior (“View service” affordance with zero prototype reactions)

**Verified:** Figma `04 More services` cards are static `<div>` frames with `View service`/`عرض الخدمة` text rows and **no ON_CLICK reactions** (unlike Services page Paths cards, which navigate to one generic Service Details frame). No Service Details frames/pages exist for Cardio Blast, Flexibility, or Personal Coaching; the current app has no Service Details routes.
- **Options:** (a) **recommended provisional** render static `<article>` cards exactly as Figma (CTA row as styled non-link text, no focus; avoids misleading inert control) until destinations exist; (b) render full-card unbound/callback-driven control (`onSelect(serviceId)`) if owner confirms intended interaction (accessible button/link with localized name); (c) add per-service routes / link to another page (e.g., Services page or existing generic Service Details) once owner defines routing/copy. Do not create dead links/fake routes.
- **Recommendation:** (a) now; move to (b)/(c) when owner defines destinations.
- **Provisional assumption:** (a) static article cards (no focusable clickable card; no fake href).
- **Impact:** semantics/keyboard/analytics; visual design unchanged.

### D-M2 — Mobile card-height anomaly (Card 01 782.26px vs Cards 02/03 616.87px)

**Verified:** On mobile both locales, logical card 01 (Cardio Blast) is **276×782.263px** while cards 02 (Flexibility) and 03 (Personal Coaching) are **276×616.87px**; desktop all cards are 420px tall. Section height = header + gap + tallest card (EN 1030.26 / AR 1053.26). The 165.39px difference looks like an unintended Figma auto-layout artifact (same content pattern), not a designed variation.
- **Options:**
  1. **Recommended:** normalize all three mobile cards to a common height **~616.87px** (the majority size; or a clean token-like direct 617px), preserving width 276, radius 24, bottom-anchored text; section becomes ~865px shorter accordingly (recompute from padding/header/gap; expected EN ≈ 865, AR ≈ 888). Use aspect-ratio/min-height; verify text/number spacing.
  2. Reproduce Figma literal heights (card 01 782.26, cards 02/03 616.87) — odd height gap between neighboring rail cards.
  3. Normalize all cards to another agreed aspect (e.g., 276×617 or a different owner-chosen portrait ratio) — owner supplies target.
- **Recommendation:** Option 1 (common height ~617px) for visual consistency; confirm in owner acceptance.
- **Provisional assumption:** Option 1, implemented via a shared card height/min-height isolated in CSS so switching to literal values is trivial.
- **Impact:** mobile section height/rail appearance; desktop/tablet unaffected; asset crops adapt (cover).

### D-M3 — AR mobile rail initial card/order anomaly

**Verified:** AR mobile Figma frame physically orders slots left→right 03 Personal Coaching (276×616.87), 02 Flexibility (616.87), 01 Cardio Blast (782.26) inside clipped 350px rail; the static frame therefore shows **card 03 full at the left with card 02 peeking right**. No ON_DRAG prototype interaction exists to confirm intended initial state. Logical RTL reading order is 01 Cardio → 02 Flexibility → 03 Personal Coaching.
- **Options:**
  1. **Recommended:** logical RTL rail — initial view shows **card 01 Cardio Blast at inline-start (right)** with card 02 peeking toward the left; cards flow right→left 01→03; shared hook approved RTL gesture (pointer left→right advances to next card) navigates 01→02→03.
  2. Literal Figma physical frame: initial shows 03 at left with 02 peek at right (non-standard reversed start).
- **Recommendation:** Option 1; treat Figma static placement as physical-coordinate artifact (same class as other RTL rails).
- **Provisional assumption:** Option 1.
- **Impact:** AR mobile initial visible card/peek side differs from raw Figma frame; EN unaffected; verify RTL start/snap/gesture.

### D-M4 — Mobile rail snap/pagination affordance (derived, minor)

**Verified:** Figma mobile grid is `overflow-x: auto` with no dots, scrollbar, or snap spec, and no ON_DRAG prototype interaction; first card + 14 gap + 60px peek fits 390.
- **Options:** (a) **recommended** shared-hook drag + `scroll-snap-type: x mandatory` snap to card start + hidden scrollbar + visible peek, no dots; (b) free scroll without snap; (c) add pagination dots/progress indicator (not in Figma).
- **Recommendation:** (a).
- **Provisional assumption:** (a) snap/hidden scrollbar/focusable labelled viewport; no dots.
- **Impact:** feel/interaction only; no copy/token changes.

### Evidence notes (not decisions)

- **Arabic title line-height:** verified 1.25 for 52/32px title vs generic 1.18; implement section-specific verified 1.25, leave global token unchanged.
- **Section numbering:** eyebrow is `05 — MORE` / `05 — المزيد`; keep as authored.
- **Copy difference vs Services page:** Service Details AR `More services` cards are fully Arabic; Services page AR Paths cards were English. Do not derive one from the other; both are verified separately in their frames.
- **No hover/pressed/focus states** exist in Figma; implementation adds accessible focus-visible and optional subtle hover motion.

---

## 12. Acceptance criteria

- [ ] `04 More services` matches C1 at 1440/390 EN/AR Dark/Light: section bg `bg/base`, padding 120/80 & 64/20, gap 56/28, header Col gap14, eyebrow 13px, title 52/32px lines primary+accent, exact localized copy per §3.1 (fully Arabic in AR, including all card titles/descriptions/CTAs), section heights 846/881 desktop and 1030.26/1053.26 mobile at Figma literal sizes (or D-M2 approved height).
- [ ] Desktop grid: 3 equal cols gap 24, cards 410.67×420 radius 28, number 56px 1.5px `#d4ff30` outline top22 inline-start24, text bottom24 inset24 gap8, title 26/1.05 `#fcfcfc`, desc 15/15.65 `#ccc`, CTA 14/16 `#d4ff30`, shade gradient 25%→100% `#08080800`→`#080808f2`; EN left / AR right with logical order 01→03 (Cardio right in AR).
- [ ] Mobile rail: 350 container at x20, gap 14, cards width 276 radius 24, card01/02/03 heights per D-M2; number 44px, title 24px, desc 15px, CTA 14/16; first card + 60px peek; shared `useHorizontalDrag`/`scrollToInlineStart` used (no custom drag logic); RTL logical start per D-M3; snap/hidden scrollbar/no dots per D-M4; no horizontal page scroll.
- [ ] Assets: all three local WebPs under `public/images/service-details/more-services/` render via `next/image` fill/sizes/cover with localized alt; no broken requests/Figma URLs; cards match their respective images (Cardio=treadmills, Flexibility=gym rig, Personal Coaching=kettlebell); existence guard works.
- [ ] Card behavior per D-M1 (provisional static `<article>`; no dead links/inert focusable); if linked, proper semantic/anchor/button with focus-visible and localized accessible names; headings `h2`/`h3`.
- [ ] Dark/Light tokens per §4 (`#f4f4f1` bg, `#0052cc` eyebrow/line2, `#0c0c0c` line1 in Light); cards fixed dark treatment/lime accents; EN/AR both themes checked.
- [ ] Motion: intentional Implementer-owned entrance/stagger/hover treatment present (not static), reduced-motion static visible, cleanup/console clean, no new dependency, no Figma motion claimed.
- [ ] Responsive: no horizontal page scroll/overlap/clipped text at 320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1440, 1920+; tablet/fluid layouts intentional; AR/EN long copy wraps without overlapping number; narrow guard keeps peek.
- [ ] RTL: header/right alignment, card order right→left, number right, text right, CTA arrow `←` left of label, Arabic typography/lh, rail start/peek/gesture per D-M3, no clipping.
- [ ] Accessibility: section labelled, single `h2`, card `h3`s, rail labelled/focusable, cards accessible per D-M1, images localized alt, decorative shade hidden, contrast checked, reduced-motion honored.
- [ ] Global shell mounted once via shared layout when page composed; no duplication in section.
- [ ] `npm run lint`, `npx tsc --noEmit`, `npm run build` recorded; owner resolves D-M1–D-M4 and performs final manual acceptance.
