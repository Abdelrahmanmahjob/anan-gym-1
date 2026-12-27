# C1 Services — 02 Paths Section Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, or dependency changes).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-24.
**Handoff status:** **Research complete; asset preparation INCOMPLETE/BLOCKED for the four card photos.** All layout, copy, interaction, RTL, responsive, and theme specs are ready, but the four official card photos could not be exported through Figma MCP (see §7). Per the incomplete-handoff rule, the implementer must not substitute/redraw assets; keep guarded slots and wait for the owner/editor export or access grant before full visual completion. Non-asset markup/layout work is otherwise unblocked (owner decisions in §11 also apply).

**Authoritative rules:** `AGENTS.md`, `DESIGN_SYSTEM.md`. The global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must not be duplicated on the Services page; `src/hooks/use-horizontal-drag.ts` must be reused for the mobile horizontal Paths rail; every section requires intentional animation with reduced-motion support. No Concept 2/3 evidence, copy, or assets were inspected or used.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **Services** page, **`02 Paths`** section only (header + 4-card paths grid, desktop 4-column staggered grid and mobile horizontal rail).
- Coverage: English (LTR) / Arabic (RTL) × Desktop (1440px) / Mobile (390px) × Dark / Light.
- Layout, typography, copy, card design, theme treatment, prototype interactions, motion evidence, responsive/RTL plan, and asset audit (including blocked photos).

### 1.2 Out of scope

- All other Services sections (`00 Header`, `01 Hero`, `Marquee`, `09 Final CTA`, `10 Footer`), Service Details pages, and other pages.
- The Services Hero/Marquee handoff is separate (`research/services/services-hero.md`).
- No forms, accordions, or pagination dots exist in this section.
- No Concept 2/3 nodes, copy, assets, or interactions were inspected or used.
- No Figma mutation, no source edits, no config/dependency changes.

### 1.3 Evidence method

- Figma MCP `get_design_context`, `get_metadata`, `get_interaction_context` (detail), `get_motion_context` (recursive), and read-only Plugin API inspection (`use_figma`) for exact fills, strokes, positions, and image-fill metadata.
- Duplicate Hi-Fi Services frames exist on page `2:11` (section `4303:49542`: EN Desktop Dark `4303:49543`, EN Desktop Light `4303:49729`, EN Mobile Dark `4303:49915`, EN Mobile Light `4303:50080`; AR equivalents on page `2:12`). They match the flow frames in content/dimensions and use the same image hashes. Flow frame IDs on page `48:2` below are the primary reference.
- Motion query returned empty for all 8 Paths section roots; only prototype card/breadcrumb interactions were found.
- Working tree note: the repo already contains uncommitted work (About page research/components/assets, modified docs/navbar/marquee/design-system CSS, legacy docs deleted). All pre-existing work was preserved; this task added only this handoff, the Hero handoff, and `public/images/services/hero.webp`.

### 1.4 Services frame / Paths node table

| Locale / viewport / theme | Services page frame | `02 Paths` section | Section size | Paths grid | Header Row / Col | Card node IDs (logical 01→04) | Slot IDs (physical Figma order) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4248:2287` | `4248:2367` | 1440×990 | `4248:2374` | Row `4248:2368`; Col `4248:2369` | 01 `4248:2376`; 02 `4248:2386`; 03 `4248:2396`; 04 `4248:2406` | `4248:2375`, `4248:2385`, `4248:2395`, `4248:2405` |
| EN Desktop Light | `4248:2491` | `4248:2561` | 1440×990 | `4248:2568` | Row `4248:2562`; Col `4248:2563` | 01 `4248:2570`; 02 `4248:2580`; 03 `4248:2590`; 04 `4248:2600` | `4248:2569`, `4248:2579`, `4248:2589`, `4248:2599` |
| EN Mobile Dark | `4248:2675` | `4248:2733` | 390×628 | `4248:2740` | Row `4248:2734`; Col `4248:2735` | 01 `4248:2742`; 02 `4248:2752`; 03 `4248:2762`; 04 `4248:2772` | `4248:2741`, `4248:2751`, `4248:2761`, `4248:2771` |
| EN Mobile Light | `4248:2859` | `4248:2907` | 390×628 | `4248:2914` | Row `4248:2908`; Col `4248:2909` | 01 `4248:2916`; 02 `4248:2926`; 03 `4248:2936`; 04 `4248:2946` | `4248:2915`, `4248:2925`, `4248:2935`, `4248:2945` |
| AR Desktop Dark | `4248:5652` | `4248:5732` | 1440×1025 | `4248:5739` | Row `4248:5733`; Col `4248:5734` | 01 `4248:5741`; 02 `4248:5751`; 03 `4248:5761`; 04 `4248:5771` | `4248:5740` (01), `4248:5750` (02), `4248:5760` (03), `4248:5770` (04) — physical left→right is 04, 03, 02, 01 |
| AR Desktop Light | `4248:5856` | `4248:5926` | 1440×1025 | `4248:5933` | Row `4248:5927`; Col `4248:5928` | 01 `4248:5965`; 02 `4248:5955`; 03 `4248:5945`; 04 `4248:5935` | `4248:5964` (01), `4248:5954` (02), `4248:5944` (03), `4248:5934` (04) |
| AR Mobile Dark | `4248:6040` | `4248:6098` | 390×651 | `4248:6105` | Row `4248:6099`; Col `4248:6100` | 01 `4248:6107`; 02 `4248:6117`; 03 `4248:6127`; 04 `4248:6137` | `4248:6106` (01), `4248:6116` (02), `4248:6126` (03), `4248:6136` (04) — physical left→right is 04, 03, 02, 01 |
| AR Mobile Light | `4248:6236` | `4248:6284` | 390×651 | `4248:6291` | Row `4248:6285`; Col `4248:6286` | 01 `4248:6293`; 02 `4248:6303`; 03 `4248:6313`; 04 `4248:6323` | `4248:6292` (01), `4248:6302` (02), `4248:6312` (03), `4248:6322` (04) |

Child text nodes (EN Desktop Dark): eyebrow `4248:2370`; title `4248:2371` with lines `4248:2372` / `4248:2373`; card 1 number `4248:2378`, title `4248:2380`, desc `4248:2381`, CTA label `4248:2383`, arrow `4248:2384`; card 2 `4248:2388` / `4248:2390` / `4248:2391` / `4248:2393` / `4248:2394`; card 3 `4248:2398` / `4248:2400` / `4248:2401` / `4248:2403` / `4248:2404`; card 4 `4248:2408` / `4248:2410` / `4248:2411` / `4248:2413` / `4248:2414`. AR Desktop Dark: eyebrow `4248:5735`; title `4248:5736` lines `4248:5737` / `4248:5738`; card 01 (Strength, physical right) `4248:5743`/`4248:5745`/`4248:5746`/`4248:5748`/`4248:5749`; card 02 `4248:5753`/`4248:5755`/`4248:5756`/`4248:5758`/`4248:5759`; card 03 `4248:5763`/`4248:5765`/`4248:5766`/`4248:5768`/`4248:5769`; card 04 `4248:5773`/`4248:5775`/`4248:5776`/`4248:5778`/`4248:5779`. Light/mobile child IDs follow the same structure per card node above.

Page order: Header → Hero (`01 Hero`) → Marquee → **`02 Paths`** → `09 Final CTA` → `10 Footer`. Section sits on `bg/base`, directly after the single-band lime Marquee and before the shared Global CTA (global shell mounted by layout; do not duplicate CTA/Footer).

---

## 2. Desktop and Mobile specifications

All values are **direct Figma layer/frame measurements** unless marked Variable.

### 2.1 Desktop (1440px reference)

| Property | Verified Figma specification |
| --- | --- |
| Section frame | EN 1440×**990**, AR 1440×**1025**; background `bg/base` (Variable); `padding: 120px 80px`; vertical flex, gap **56px** between header Row and Paths grid; `items-start` EN / `items-end` AR. |
| Header Row | 1280 wide at y=120; **EN height 130px, AR height 165px**; horizontal flex `justify-content: space-between`, `align-items: flex-end`; only one child (`Col` width **720px**); rest of row empty. EN Col left-aligned; AR Col right-aligned (`items-end`, `text-align: right`). |
| Eyebrow | EN `02 — PATHS`: Space Grotesk Medium **13px / 1.5**, tracking **16%** (`0.16em`), authored uppercase, color `accent/text`. AR `02 — المسارات`: Readex Pro Medium **13px / 1.65**, tracking 0, color `accent/text`. |
| Title | Two block lines. EN Archivo Black Italic **52px / 0.92**, weight 900, uppercase authored, tracking 0: line 1 `CHOOSE OUR PATH` in `text/primary`, line 2 `TO FITNESS.` in `accent/text`; Title block 720×96. AR Alexandria Black **52px / 1.25**, weight 900, normal style: line 1 `اختر مسارك` in `text/primary`, line 2 `نحو اللياقة.` in `accent/text`; 2 lines × 65px = 130px tall. |
| Paths grid | 1280 wide; horizontal flex; 4 equal columns (`flex: 1 1 0; min-width: 0`) with **gap 20px** → each card **305px** wide; grid height **564px**; `overflow: clip`. |
| Stagger | Logical cards **01 and 03 top 0**; logical cards **02 and 04 offset down by 64px** (`padding-top: 64px` on their Slot; card height remains 500). Grid total height 500 + 64 = 564. EN physical slots 1/2/3/4 = 01/02/03/04; AR logical order is right→left (physical left→right = 04 offset, 03 top, 02 offset, 01 top). |
| Card | Anchor frame (link card in Figma); **305×500**; border-radius **28px**; `overflow: clip`; full-bleed photo fill (`object-fit: cover`, center default); no border; no shadow. |
| Card shade | Absolute inset 0; **linear gradient top→bottom**: `rgba(8, 8, 8, 0)` (`#08080800`) at **25%** to `rgba(8, 8, 8, 0.95)` (`#080808f2`) at **100%**. Direct effect; identical Dark/Light. |
| Card number | Top **22px**, inline-start **24px**; EN `Archivo Black Italic` **56px / 1.0** uppercase digits `01`–`04`; AR `Alexandria Black` 56px / 1.0 digits; **no fill**, **1.5px OUTSIDE stroke** in fixed `#d4ff30` (direct lime, same in both themes); single line. |
| Card text block | Absolute bottom **24px**, inline-start **24px**, inline-end **24px** (width = 305 − 48 = **257px**), gap **8px**, flex column; EN left-aligned, AR right-aligned. |
| Card title | EN Archivo Black Italic **26px / 1.05**, color `#fcfcfc`; AR Alexandria Black 26px / 1.05, color `#fcfcfc`; English copy in both locales (see §3/§11); natural wrap; `Personal Coaching` wraps to 2 lines in both locales (height 54px), others 1 line (27px). |
| Card description | EN Roboto Regular **15px / 1.5**, color `#cccccc`; AR Readex Pro Regular **15px / 1.65**, color `#cccccc`; English copy in both locales. `Personal Coaching` description sits below its 2-line title (bottom-anchored block grows upward). |
| Card CTA row | Inline flex, gap **8px**, items center; label **14px** EN Roboto Bold / AR Readex Pro SemiBold; arrow **16px** bold/semibold; color fixed `#d4ff30`; EN label `View service` then `→` at inline-end; AR label `عرض الخدمة` with `←` at inline-end (visually left of label). Line-height 1.5 EN / 1.65 AR. |

### 2.2 Mobile (390px reference)

| Property | Verified Figma specification |
| --- | --- |
| Section frame | EN 390×**628**, AR 390×**651**; background `bg/base`; `padding: 64px 20px`; vertical flex, gap **28px** between header Row and grid; `items-start` EN / `items-end` AR. |
| Header Row / Col | Row 350 wide at x=20, y=64; EN height **92px**, AR height **115px**; Col full width 350; vertical flex, gap **14px**; EN left-aligned, AR right-aligned. |
| Eyebrow | Same fonts/sizes/colors as desktop: EN 13/1.5 Space Grotesk Medium tracking 16%; AR 13/1.65 Readex Pro Medium tracking 0; `accent/text`. |
| Title | EN Archivo Black Italic **32px / 0.92** (2 lines = 58px; `CHOOSE OUR PATH` / `TO FITNESS.`); AR Alexandria Black **32px / 1.25** (2 lines = 80px; `اختر مسارك` / `نحو اللياقة.`); line 1 `text/primary`, line 2 `accent/text`; width 350. |
| Paths grid (rail) | 350 wide at x=20, y=184 EN / y=207 AR; **horizontal overflow-x rail** (`overflow-x: auto; overflow-y: clip`), gap **14px**, height 380; **no stagger** on mobile; 4 fixed cards **276×380** (width 276, height 380; `flex: 0 0 276px`), **gap 14px**. |
| Mobile card | **276×380**, border-radius **24px**; same photo fill/shade gradient (`#08080800` at 25% → `#080808f2` at 100%) and fixed dark treatment as desktop. |
| Mobile number | Top **22px**, inline-start **24px**; EN Archivo Black Italic / AR Alexandria Black **44px / 1.0**, no fill, **1.5px OUTSIDE stroke** fixed `#d4ff30`. |
| Mobile text block | Bottom **24px**, inline-start/end **24px** (width 228px), gap **8px**; EN left / AR right. |
| Mobile card title | EN Archivo Black Italic **24px / 1.05**; AR Alexandria Black **24px / 1.05**; `#fcfcfc`; `Personal Coaching` wraps to 2 lines (height 50px), others 1 line (25px). |
| Mobile card description | EN Roboto Regular **15px / 1.5**; AR Readex Pro Regular **15px / 1.65**; `#cccccc`; English copy; `Build muscle and increase stamina.` wraps to 2 lines at 228px (height 46px), others fit 1 line (23px) except where needed. |
| Mobile CTA row | Same as desktop: gap 8px, label 14px bold/semibold, arrow 16px, fixed `#d4ff30`; EN `View service →`, AR `← عرض الخدمة` (logical label then arrow at inline-end; arrow visually left in AR). |

- Hidden/visible differences: none in copy; mobile removes the 64px alternating stagger and switches the 4-column grid into a 1-card-peek horizontal rail with larger title/number proportion (title 24px mobile vs 26 desktop; number 44 vs 56; card 276×380 vs 305×500; radius 24 vs 28). No dots/pagination controls exist in Figma at either viewport.

---

## 3. EN and AR differences (exact copy, independently transcribed)

### 3.1 Exact copy

| Element | English | Arabic |
| --- | --- | --- |
| Eyebrow | `02 — PATHS` | `02 — المسارات` |
| Title line 1 | `CHOOSE OUR PATH` | `اختر مسارك` |
| Title line 2 | `TO FITNESS.` | `نحو اللياقة.` |
| Card 01 number | `01` | `01` |
| Card 01 title / description / CTA | `Strength Training` / `Build muscle and increase stamina.` / `View service` + `→` | `Strength Training` / `Build muscle and increase stamina.` / `عرض الخدمة` + `←` |
| Card 02 number | `02` | `02` |
| Card 02 title / description / CTA | `Cardio Blast` / `Heart health and weight loss.` / `View service` + `→` | `Cardio Blast` / `Heart health and weight loss.` / `عرض الخدمة` + `←` |
| Card 03 number | `03` | `03` |
| Card 03 title / description / CTA | `Flexibility` / `Clarity, mobility, and recovery.` / `View service` + `→` | `Flexibility` / `Clarity, mobility, and recovery.` / `عرض الخدمة` + `←` |
| Card 04 number | `04` | `04` |
| Card 04 title / description / CTA | `Personal Coaching` / `One-to-one trainer support.` / `View service` + `→` | `Personal Coaching` / `One-to-one trainer support.` / `عرض الخدمة` + `←` |

**Important verified copy fact:** the Arabic Services frames keep the four card titles and descriptions in **English** (`Strength Training`, `Cardio Blast`, `Flexibility`, `Personal Coaching`, and their English descriptions); only the CTA is Arabic (`عرض الخدمة`) and the header is Arabic. Do not invent Arabic translations. See §11 D-P4.

### 3.2 Typography / layout differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Header alignment | Row/Col left aligned (LTR). | Row/Col right aligned (`items-end`, `text-align: right`); Col first logically at right. |
| Eyebrow | Space Grotesk Medium 13/1.5, tracking 16%. | Readex Pro Medium 13/1.65, tracking 0. |
| Title | Archivo Black Italic 52/0.92 desktop, 32/0.92 mobile; uppercase authored. | Alexandria Black 52/1.25 desktop, 32/1.25 mobile; normal style, no uppercase; keep `نحو اللياقة.` period. |
| Section height | 990 desktop / 628 mobile. | 1025 desktop / 651 mobile (taller AR header: 165 vs 130 desktop, 115 vs 92 mobile due to 1.25 line-height/2 lines). |
| Grid logical order | Left → right: 01 Strength (top), 02 Cardio (down 64), 03 Flexibility (top), 04 Personal Coaching (down 64). | Right → left: 01 Strength (right, top), 02 Cardio (down 64), 03 Flexibility (top), 04 Personal Coaching (left, down 64). Physical Figma slots left→right are 04 (down 64), 03 (top), 02 (down 64), 01 (top). |
| Cards typography | EN display `Archivo Black Italic` titles/numbers; Roboto Regular desc; Roboto Bold 14px CTA + 16px arrow. | AR display `Alexandria Black` for titles and numbers (even though titles are English); desc `Readex Pro Regular` 15/1.65; CTA `Readex Pro SemiBold` 14/1.65 + arrow 16px. |
| Card alignment | Text block left aligned, inset 24; number at left 24. | Text block right aligned, inset 24; number at right 24; lines ordered RTL for CTA (`عرض الخدمة` then `←` at inline-end). |
| CTA arrow | `→` at end of `View service` (right side). | `←` visually left of `عرض الخدمة`. Logical DOM order label then arrow at inline-end. |
| Mobile rail initial state | Figma frame at scroll left: card 01 Strength fully at left (x=20–296 page), card 02 Cardio peeks (`x=310–370`, 60px clipped by rail). | Figma AR page frame physically shows card 04 Personal Coaching full at left + card 03 Flexibility peeking at right (artifact of physical ordering; see §6.4/D-P3). Recommended logical RTL start: card 01 Strength at inline-start right (page x≈94–370) with card 02 peeking at left (x≈20–80). |
| Card copy language | English | English titles/descriptions in AR frames; CTA Arabic. |

---

## 4. Dark and Light differences

The section background/header follow global Light/Dark tokens; the four cards keep a fixed dark photographic treatment (dark shade, white titles, `#ccc` descriptions, lime `#d4ff30` number outlines/CTA) in both themes.

| Element | Dark | Light | Token / type |
| --- | --- | --- | --- |
| Section background | `#0c0c0c` | `#f4f4f1` | `bg/base` Variable |
| Eyebrow | `#d3fe31` | `#0052cc` | `accent/text` Variable |
| Title line 1 | `#fcfcfc` | `#0c0c0c` | `text/primary` Variable |
| Title line 2 | `#d3fe31` | `#0052cc` | `accent/text` Variable |
| Card photo/shade | same official photo + fixed shade gradient | same | direct; shades identical |
| Card number | outline `#d4ff30`, no fill | identical `#d4ff30` outline | direct (not `accent/text`; stays lime in Light) |
| Card title | `#fcfcfc` | identical `#fcfcfc` | direct (over photo) |
| Card description | `#cccccc` | identical `#cccccc` | direct |
| Card CTA label/arrow | `#d4ff30` | identical `#d4ff30` | direct |

- Verified via paired node fills: EN Light frame uses `#f4f4f1`, eyebrow/title line 2 `#0052cc`, title line 1 `#0c0c0c`; card titles remain `#fcfcfc`, desc `#cccccc`, number stroke `#d4ff30`, CTA `#d4ff30`; only background/header tokens change. Same for AR Light.
- No theme-specific assets/variants beyond the global color modes.

---

## 5. Layout and typography

### 5.1 Token vs direct measurements

| Item | Classification | Value / evidence |
| --- | --- | --- |
| Section background, eyebrow, title colors | Variables | `bg/base`, `accent/text`, `text/primary` |
| Card typography colors | Direct | title `#fcfcfc`, description `#ccc`, number stroke/CTA `#d4ff30` |
| Card radius | Direct (matches `radius/lg` 28 only on desktop; mobile 24 direct) | 28px desktop / 24px mobile |
| Card dimensions | Direct | 305×500 desktop; 276×380 mobile |
| Grid gap / header gap | Direct | 20px desktop grid; 14px mobile grid; 56px desktop section gap; 28px mobile section gap |
| Stagger offset | Direct | 64px top padding on logical cards 02 and 04 (desktop only) |
| Card number outline | Direct | 1.5px OUTSIDE stroke `#d4ff30`, no fill; 56px desktop / 44px mobile |
| Card text insets / gap | Direct | bottom 24px, inline-start/end 24px, gap 8px; text block width 257px desktop / 228px mobile |
| Shade gradient | Direct | `rgba(8,8,8,0)` at 25% → `rgba(8,8,8,0.95)` at 100%, top→bottom |
| Section paddings | Direct | 120px 80px desktop / 64px 20px mobile |

### 5.2 Typography summary

| Element | EN desktop | EN mobile | AR desktop | AR mobile |
| --- | --- | --- | --- | --- |
| Eyebrow | Space Grotesk Medium 13/1.5, .16em, accent/text | same | Readex Pro Medium 13/1.65, 0, accent/text | same |
| Section title | Archivo Black Italic 52/0.92, 2 lines | Archivo Black Italic 32/0.92 | Alexandria Black 52/1.25 | Alexandria Black 32/1.25 |
| Card number | Archivo Black Italic 56/1.0, 1.5px #d4ff30 stroke | 44/1.0 | Alexandria Black 56/1.0 | 44/1.0 |
| Card title | Archivo Black Italic 26/1.05 #fcfcfc | 24/1.05 | Alexandria Black 26/1.05 #fcfcfc (English text) | 24/1.05 |
| Card desc | Roboto Regular 15/1.5 #ccc | 15/1.5 | Readex Pro Regular 15/1.65 #ccc (English text) | 15/1.65 |
| Card CTA | Roboto Bold 14/1.5 + arrow 16/1.5 #d4ff30 | same | Readex Pro SemiBold 14/1.65 + arrow 16 #d4ff30 | same |

---

## 6. Components and interactions

### 6.1 Reuse / component shape

- **Global shell:** do not render `Navbar`, `GlobalCTA`, `SiteFooter` here; they come from `src/app/[locale]/layout.tsx`. Only compose this section between Hero/Marquee and Global CTA.
- **Section component:** suggested `src/components/services/paths.tsx` (server component with data/existsSync guard) + `paths-data.ts` + `paths.module.css`; add a minimal `"use client"` island only if the mobile horizontal rail needs shared drag hook wiring (hook is client). Desktop 2×2/4-col grid can stay server-rendered; mobile rail can be a client wrapper or be shared with the same component.
- **Cards:** no shared card primitive exists. Card is a full-card anchor in Figma (`<a>` wrapping photo, shade, number, text, and CTA row). See §11 D-P1 for destination behavior; do not create fake `/services/...` routes. Avoid nested interactive elements inside a card control (the `View service` row is styled text, not a separate button; Figma has a single clickable card anchor).
- **Horizontal drag hook (mandatory):** the mobile Paths grid is horizontally scrollable (`overflow-x: auto`); all pointer/touch drag/scroll behavior must reuse `src/hooks/use-horizontal-drag.ts` (`useHorizontalDrag(isRtl)` + `scrollToInlineStart`). Do not write custom pointer/mouse/touch drag logic or duplicate RTL scroll-model normalization. Support mouse + touch primary pointers; ignore secondary pointers/interactive children per hook; snap/dot derivation if added follows the hook conventions. No horizontal drag at desktop/tablet if grid is used there (only mobile rail per Figma).
- **Pagination/dots:** no dots or scroll indicator exist in Figma. Do not add pagination dots unless owner asks; the 60px peek of the next card is the scroll affordance. Recommended implementation: `scroll-snap-type: x mandatory`, `scroll-snap-align: start` on cards, hidden scrollbar, `overscroll-behavior-inline: contain`, viewport focusable with localized label; see D-P5.

### 6.2 Verified interactions and motion

- **Card clicks (verified, all 8 flow frames):** each of the four `Service card` anchors has `ON_CLICK` → `NAVIGATE_TO` the **same** Service Details destination frame for that locale/viewport/theme (not per-service distinct frames in the prototype):
  - EN desktop dark `4248:3023` (`Desktop · EN · Dark · Service Details`), light `4248:3269`.
  - EN mobile dark `4248:3495`, light `4248:3721`.
  - AR desktop dark `4248:6400`, light `4248:6646`.
  - AR mobile dark `4248:6872`, light `4248:7110`.
  - Transition: `DISSOLVE`, `EASE_OUT`, **0.35s**, `resetScrollPosition: true`.
  - No `ON_DRAG` interaction exists on the mobile Paths grid in Figma; horizontal scrolling is represented by the `overflow-x: auto` layout/rail. No hover/pressed/focus/expanded state variants exist for cards or the CTA row.
- **Breadcrumb / header:** no links/interactions in Paths header.
- **Motion data:** `get_motion_context` (recursive) on all 8 `02 Paths` roots returned `nodes: []` — **no Figma motion timeline/keyframes exist for this section**. No prototype animation; only the card navigation click.
- **Mandatory section animation (owner decision):** because Figma is silent, the Implementer owns an intentional animation treatment for Paths (must not be static). Suggested direction: header reveal (eyebrow/title lines/copy rising/fading), staggered card entrance (e.g., transform/opacity from 16–24px down, 60–90ms stagger, honoring the desktop alternating stagger visually), subtle hover/focus treatment on cards (slight lift + photo scale 1.03–1.04 + CTA arrow nudge), and mobile rail scroll-snap/peek behavior; keep content visible without JS, use transform/opacity, avoid layout shift; clean up any observers/listeners; full `prefers-reduced-motion: reduce` static treatment (no entrance transforms/hover transforms/smooth scrolling; keep visible text/cards). The working-tree About `SectionReveal` IntersectionObserver island is a suitable pattern if still approved; no animation library is installed and none should be added without owner approval. Mark all of this as implementation motion, not Figma motion.
- **Accessibility:** semantic section with `aria-labelledby`; single section `h2` (two lines as block spans); cards as list/grid/rail; each card heading `h3`; info images `alt` (localized names/descriptions — but titles are English in AR; alt should be descriptive in the locale where sensible, don't invent new marketing copy; can describe the photo subject based on verified image content or use localized card title + visual subject; see D-P?); card as accessible link/button with visible focus; entire card focus target with keyboard activation; mobile rail viewport `role="group"`/label, keyboard scrollable/focusable (arrow keys optional), localised labels; no color-only meaning; verify contrast of fixed lime `#d4ff30` on dark card gradients; reduced motion behavior; screen-reader reading order logical 01→04 in both locales (DOM order 01→04 with dir rtl places 01 first on the right).
- **Performance:** photos below the fold (after Hero+Marquee, likely lazy-load default; do not set `priority` on Paths cards); `next/image` fill with `sizes="(max-width: 767px) 276px, 305px"` (adjust if responsive card widths change); existence guard.

---

## 7. Asset inventory with verified local paths

### 7.1 Available / prepared

| Local path | Purpose | Status |
| --- | --- | --- |
| `public/images/services/hero.webp` | Services Hero photo (Hero handoff, not used in Paths) | Exists, verified 1280×1024 WebP, 53,478 bytes (added for Hero handoff). |
| — | Any Paths-specific icon/SVG | None exists; number outline is text stroke, CTA arrows are text glyphs, shade is CSS gradient. No extra assets needed beyond the four card photos. |

### 7.2 BLOCKED — four official Paths card photos (NOT prepared)

The four card photos are official C1 image fills visible in the Services frames. Their original bytes are present inside Figma (verified via read-only Plugin API `figma.getImageByHash(...).getSizeAsync()`/`getBytesAsync()`), **but every MCP export route failed to deliver them**:

- Every `get_design_context` temporary asset URL for these image fills returned a **159-byte 32×32 placeholder PNG** (HTTP 200, `Content-Length: 159`), across multiple fresh Figma sessions, all locale/viewport/theme variants, the duplicated Hi-Fi frames on page `2:11`, and the Service Details "More services" cards that reuse the same image hashes.
- `download_assets` and `get_screenshot` both return **“Looks like you don't have edit access to this file”** for the connected Figma account; the file is view-only via MCP.
- The placeholder is specific to these image hashes (the Hero photo and other C1 asset images download correctly from the same session/flow).
- Per project rules, do **not** substitute Figma screenshots (text/overlay baked in), the `Concept 1 · Generated images` page illustrations (visually different stylized images, different hashes), or redrawn/generated replacements.

| Target local path (required contract) | Card / purpose | Figma evidence & source dimensions | Display slots | 2× recommendation |
| --- | --- | --- | --- | --- |
| `public/images/services/paths/strength-training.webp` | Card 01 Strength Training photo | Node `4248:2376` (and variants); imageHash **`02ed2b1002160d4352ca5e20f51496052ba201c1`**; original PNG 1536×1024, 1,874,157 bytes | 305×500 desktop / 276×380 mobile | 610×1000 desktop / 552×760 mobile (source width sufficient; portrait crop via cover) |
| `public/images/services/paths/cardio-blast.webp` | Card 02 Cardio Blast photo | Node `4248:2386`; imageHash **`1b1d91dd1d34d28f8726b13ef32df328f0d911d4`**; original PNG 1536×1024, 2,188,662 bytes | same | same |
| `public/images/services/paths/flexibility.webp` | Card 03 Flexibility photo | Node `4248:2396`; imageHash **`04061e2a26e4f6030924f9b84d2547c6a03c2682`**; original PNG 1536×1024, 2,400,709 bytes | same | same |
| `public/images/services/paths/personal-coaching.webp` | Card 04 Personal Coaching photo | Node `4248:2406`; imageHash **`97b984e7f8958deecedaf47c1fe3627dec0292d1`**; original PNG 1024×1024, 1,595,237 bytes | same | same |

**Required action to unblock:** Owner/Figma editor must export these four official PNGs from the C1 Services frames (cards `4248:2376`/`2386`/`2396`/`2406` or duplicated Hi-Fi/Services frames) into the target paths above (converted to WebP or PNG; keep documented paths), or grant the connected Figma account edit access so `download_assets` can export them. Until then, the Implementer must render card slots without requesting missing files (existing `existsSync`/`hasPublicAsset` guard) and must NOT finalize Paths visuals or claim acceptance. The handoff is **not asset-ready**.

- Existing pre-approved assets under `public/images/home/*`, `public/brand/*`, etc. are untouched. Do not rename/replace the C1 generated illustration assets on page `2:24`.

---

## 8. Responsive behavior

Figma supplies 1440px and 390px only; intermediate choices below are derived (non-token) recommendations consistent with project breakpoints. Exact match at 1440 and 390 is mandatory.

| Range | Section / header | Grid / cards | Behavior |
| --- | --- | --- | --- |
| ≥ 1440 (content wrapper max 1440 centered) | `padding: 120px 80px`; gap 56; Col 720; EN/AR alignment per §2.1 | Exact 4 cols, gap 20, 305px cards, 305×500, radius 28, 64px stagger on logical 02/04, grid total height 564 | Static grid; no horizontal scroll. |
| 1100–1439 (desktop fluid) | Inline padding `clamp(40px, 5.55vw, 80px)`; block 120px; gap 56; Col width `min(720px, 100%)`; title `clamp(40px, 3.61vw, 52px)` (EN .92 / AR 1.25) | 4-col grid, gap `clamp(16px, 1.39vw, 20px)`; cards `flex: 1 1 0; min-width: 0; aspect-ratio: 305 / 500` (height auto; at 305 = 500); radius 28; stagger `clamp(32px, 4.44vw, 64px)`; ensure text insets 24 and natural wrapping (204–257px text width at 1100–1439); CTA row fits (no wrap; font 14/16) | Static grid; text may wrap more at narrow widths, keep bottom-anchored, no overflow. |
| 768–1023 / 1099 (tablet, derived) | `padding: 80px 40px`; gap 40; header Col 100% (max 720), left/right aligned per locale; title `clamp(40px, 4.5vw, 48px)` | Recommended **2-column grid** (2×2), gap 20; cards `aspect-ratio: 305/500`, width 100% (at 768 inner 688 → ~334×548; at 1024 inner 944 → ~462×757? cap card width or keep 4-col above 1024). Prefer switching to 2 columns below 1024 and cap grid max-width 760px or card max height; apply 64px stagger to logical even cards in row 2? Simpler: 2×2 with no stagger or lower-row cards offset 0; document as derived visual choice; retain dark cards/radius 28. | Static grid; no horizontal drag on tablet recommended (simplifies). Alternatively keep horizontal rail from mobile at 768–1023 if owner prefers; do not mix. |
| ≤ 767 (mobile reference 390) | Exact: padding 64px 20px; gap 28; Row/Col full width; title 32px; EN lh .92 / AR 1.25; Col gap 14 | Exact horizontal rail: container width 350 inside 20px gutters; gap 14; fixed cards 276×380, radius 24, no stagger; number 44, title 24, desc 15, CTA 14/16; peek 60px of next card clipped at container right (EN) / left (AR logical) leaving 20px page gutter | Horizontal scroll/drag with shared `useHorizontalDrag`; snap to card start; hidden scrollbar; viewport focusable; no dots. |
| ≤ 360 (narrow guard) | Same mobile padding 20; title `clamp(28px, 8.2vw, 32px)` if needed; no fixed heights clipping Arabic | To keep a visible scroll peek at 320: card width `min(276px, calc(100vw - 74px))` (320 → 246px; 390 → 276px) and `aspect-ratio: 276 / 380` so height scales (320 → ~339px); gap 14; rail container width = 100vw − 40; first card at inline-start; next card peek ≥20px; ensure CTA/title/desc fit (width −48 text width at 246 = 198px; `Personal Coaching` at 24px might wrap 2 lines, `Heart health and weight loss.` wraps 2 lines safely, bottom-anchored block grows upward; card height may need min-height or allow height from aspect ratio; verify no overlap with number at top). | Same shared-hook rail; ensure no horizontal page scrollbar (only internal rail). |

- Avoid fixed section heights for responsive widths; heights at 1440/390 come from padding + content/grid. Text blocks are bottom-anchored; allowing natural wrapping can increase their height upward; ensure they never collide with the top number at narrow widths (test `Personal Coaching`/long descriptions).
- Desktop grid `overflow: clip` in Figma; do not clip focus outlines/text; keep card `overflow: hidden` for rounded photo/shade, outline focus outside visible.

---

## 9. RTL requirements

- Locale sets `dir="rtl"`; use logical CSS (`padding-inline`, `margin-inline`, `inset-inline-start/end`, `text-align: start`, `gap`). Header right-aligned in AR; card text blocks right-aligned; number at inline-start (right) top 22; text inset 24 inline both sides.
- **Logical card order:** DOM order is 01 Strength → 02 Cardio → 03 Flexibility → 04 Personal Coaching; in RTL the grid displays 01 at right, 04 at left. Desktop stagger applies to logical cards 02 and 04 (offset down 64px) regardless of locale. Do not JS-reverse arrays for RTL; let CSS direction/grid handle it.
- **Card copy language:** C1 AR frames keep titles/descriptions in English. Wrap those English strings with `dir="ltr"` (or `bdi dir="ltr"`) as needed so punctuation stays at sentence end (e.g., `Clarity, mobility, and recovery.` period right), while CSS `text-align: end`/right aligns the block; title/desc use Arabic display/body font stacks per Figma (Alexandria Black titles, Readex Pro descriptions). CTA `عرض الخدمة` is Arabic with `←` at inline-end (visually left of label); logical DOM `[label, arrow]`, gap 8.
- **Numbers:** `01`–`04` are Latin digits; keep logical order; number at inline-start (right) in AR; font Alexandria Black 56/44px; stroke `#d4ff30` fixed; transparent fill.
- **Mobile rail RTL:** Figma AR mobile static frame physically shows card 04 full at left + 03 peek at right (artifact — see §6.4/D-P3). Recommended implementation: logical RTL rail starting at inline-start (right) with card 01 Strength fully visible at right and card 02 peeking toward the left; use shared `useHorizontalDrag` for RTL scroll normalization and approved gesture (pointer moving left→right advances to next sequence/card). No per-section inversion; no duplicate RTL logic.
- **Breadcrumb/header:** no breadcrumb in Paths; AR section eyebrow `02 — المسارات` digits + dash; title line 1/2 right aligned, keep period in `نحو اللياقة.`; Arabic title 1.25 line-height, no italic/uppercase/negative tracking; ensure `اللياقة.` descenders not clipped (no fixed heights).
- **Mixed content:** card copy English inside RTL page; CTA Arabic; numbers Latin; ensure `dir`/isolation keeps punctuation and order correct. No email/phone/URLs.
- **Motion in RTL:** section entrance/hover motion is direction-neutral (translateY/opacity/scale); stagger runs in logical DOM order 01→04; verify cards reveal in correct visual order (01 on right first) and do not clip Arabic header; reduced-motion static.
- Verify EN/AR separately at 390, 768, 1024, 1440, 1920+ in Dark and Light; drag gesture and peek side in both directions.

---

## 10. Implementation notes

- **Suggested files:** `src/components/services/paths.tsx` (server wrapper/data/asset guard), `paths-data.ts` (typed EN/AR copy, card records, image paths in target `public/images/services/paths/*.webp`), `paths-interactive.tsx` (`"use client"` horizontal rail with shared `useHorizontalDrag`/`scrollToInlineStart`, optional minimal entrance reveal wrapper), `paths.module.css`. Compose between Hero/Marquee and the shared Global CTA when the Services page task is approved. Keep page shell in layout only.
- **Tokens/CSS:** use `--bg-base`, `--accent-text`, `--text-primary` for section/header; scope direct card values (`#fcfcfc`, `#ccc`, `#d4ff30`, gradient stops `rgba(8,8,8,0)` 25% → `rgba(8,8,8,0.95)`, radii 28/24, sizes 305×500/276×380, insets 24, stagger 64, number stroke 1.5px) in CSS module as documented direct measurements, not global tokens. Use `:global(html[lang="ar"])` overrides for Arabic fonts/leading/alignment; logical properties throughout.
- **Card outline number:** implement transparent fill + `-webkit-text-stroke: 1.5px #d4ff30` (Figma stroke is OUTSIDE; centered webkit stroke is an approximation; check visual weight) or outline SVG/paint-order; keep position top 22 inline-start 24; do not use accent/lime token because Figma uses direct `#d4ff30` and keeps it lime in Light theme.
- **Card structure:** full-card control per D-P1; photo `next/image` fill with `sizes="(max-width: 767px) 276px, 305px"` (adjust for tablet), `object-fit: cover; object-position: center` relative to Figma default center crop (project card rule prefers `center top`; verify the portrait crop of 1536×1024 landscape originals against Figma — center crop likely intended; document any deviation). Shade overlay `linear-gradient(180deg, rgba(8,8,8,0) 25%, rgba(8,8,8,0.95) 100%)`; `overflow: hidden` + radius clip; text block bottom/inset 24.
- **Mobile rail:** implement with shared `useHorizontalDrag(isRtl)` + pointer handlers on viewport, `dir={locale === "ar" ? "rtl" : "ltr"}`, `overflow-x: auto`, `scroll-snap-type: x mandatory`, `scroll-snap-align: start`, hidden scrollbar, `touch-action: pan-y` (allows horizontal drag via pointer events mimic Home trainers) or appropriate; `scroll-behavior` smooth only for programmatic jumps if any; under reduced motion use `auto` and disable snap if matching project convention. No custom drag logic. No pagination dots (D-P5).
- **Assets:** placeholder-safe `existsSync` guard in server component passing `imagesAvailable` map; do not issue broken requests; do not substitute illustrations/screenshots/redrawn images. Use target paths `public/images/services/paths/strength-training.webp`, `cardio-blast.webp`, `flexibility.webp`, `personal-coaching.webp` once official files are supplied. Report asset blocker until resolved.
- **Motion:** implement Implementer-owned entrance/stagger/hover treatment described in §6.2; CSS keyframes + optional minimal IntersectionObserver island; cleanup; reduced-motion disables animations/transforms/smooth scroll while keeping content visible; no dependency addition.
- **Do not touch:** shared Navbar/Footer/GlobalCTA/Marquee, Home sections, other Services sections, concurrently added About work; no fake routes/dead links; no new preview routes; no Figma URLs at runtime; preserve all uncommitted work.
- **Verification after implementation:** `npm run lint`, `npx tsc --noEmit`, `npm run build`; browser check at 320/360/375/390/414/768/820/1024/1280/1440/1920+ × EN/AR × Dark/Light; verify header/grid/card metrics, stagger, rail drag mouse/touch, RTL rail start/peek/gesture, snap, keyboard/focus, reduced motion, animation cleanup/console, no horizontal page overflow, existence guard, shared shell exactly once on composed page.

---

## 11. Unresolved owner decisions

### D-P1 — Card destination/behavior (Service Details route not available)

**Verified facts:** Figma makes each entire card an `<a>` with `ON_CLICK` navigate to a single generic Service Details frame per locale/viewport/theme (EN desktop dark `4248:3023`, etc.); all four cards go to the same destination frame; no per-service distinct frame IDs were exposed. The current Next.js app has no Services/Service Details routes (only Home and the About work in the working tree); no routes are prescribed.
- **Options:** (a) Render cards as full-card interactive controls with no destination/callback now (e.g., `<button type="button">` with optional `onSelect` prop / accessible localized label “View service: Strength Training”) until routes exist; (b) add real per-service routes (e.g., `/services/[slug]`) and link each card to its slug (requires owner route decision/content for detail pages); (c) link all cards to a single future Service Details route (matches Figma frame-level evidence but makes all four cards go to same page); (d) non-interactive `<article>` without focus (loses link affordance).
- **Recommendation:** (a) now — keep the full-card control visible and accessible without creating dead links/fake routes; switch to (b) when the Services/Service Details route decision is approved. Do not use `href="#"` or unapproved routes.
- **Provisional assumption:** (a) full-card `<button type="button">`/control with no-op or optional callback; CTA row remains visual text (not a nested link/button).
- **Impact:** element semantics, keyboard behavior, analytics, URL/history; visual design unchanged.

### D-P2 — Four Paths card photos blocked (BLOCKING asset decision)

**Verified facts:** see §7.2 — official images are present in Figma (hashes/sizes recorded) but MCP export returns 159-byte placeholders for them; `download_assets`/`get_screenshot` require edit access the session lacks. Target paths: `public/images/services/paths/{strength-training,cardio-blast,flexibility,personal-coaching}.webp`.
- **Options:** (a) Owner/Figma editor exports the four official PNGs into those target paths (or a path-contract update if different) — recommended; (b) grant the connected Figma account edit access so the Researcher/Implementer can use `download_assets`; (c) owner explicitly approves different official assets (not recommended; C1 generated illustrations are visually different and would change design).
- **Recommendation:** (a).
- **Provisional assumption:** none — do not substitute/invent; guard the slots and leave card photos unresolved.
- **Impact:** Paths cannot reach visual acceptance until resolved; no code/layout/copy changes needed once assets land (only rerun verification).
- **Handoff status impact:** this is why the handoff is marked incomplete/not asset-ready; all other specs are complete.

### D-P3 — AR mobile Paths rail initial card/order (Figma physical anomaly)

**Verified facts:** Figma AR mobile frame places slots physically left→right 04 Personal Coaching (x=0), 03 Flexibility (x=290), 02 Cardio (x=580), 01 Strength (x=870) inside a clipped 350px grid; the static frame therefore shows card **04** full at the left with card **03** peeking at right. In a real RTL scroller, the inline-start is the right and the first logical card (01 Strength) should start at the right with 02 peeking at left; the shared hook’s approved RTL gesture is pointer left→right advances to next card. No `ON_DRAG` prototype interaction exists to confirm the intended initial state.
- **Options:**
  1. **Logical RTL start (recommended):** initial view shows card 01 Strength at inline-start (right) with card 02 peeking toward the left; cards flow right→left 01→04; drag right (left→right pointer) advances to 02 etc.; consistent with RTL content reading and shared hook.
  2. Literal Figma physical frame: initial view shows 04 at left with 03 peeking at right, requiring non-standard start position/reversed scroll semantics.
- **Recommendation:** Option 1 (logical RTL mirror); treat the Figma AR static alignment as a physical-coordinate artifact (same class of anomaly documented for About carousels).
- **Provisional assumption:** Option 1.
- **Impact:** AR mobile initial visible card/peek side differs from raw Figma screenshot; EN unaffected; verify RTL rail start, snap, and pointer gesture.

### D-P4 — Arabic frames keep English card titles/descriptions

**Verified facts:** AR Services frames (desktop and mobile) keep `Strength Training`, `Cardio Blast`, `Flexibility`, `Personal Coaching` and their English descriptions verbatim; only the CTA (`عرض الخدمة` / `←`) and section header are Arabic. No Arabic translations for card titles/descriptions exist in the C1 file inspected. Project rule forbids inventing/translating copy mechanically and says to never derive Arabic from English.
- **Options:** (a) Follow C1 AR frames exactly — keep English card titles/descriptions in AR (recommended for Figma parity, zero invented copy); (b) owner supplies approved Arabic translations for the four titles/descriptions, then use them in AR data; (c) mix (not sensible).
- **Recommendation:** (a) until owner supplies approved Arabic copy.
- **Provisional assumption:** (a) English card copy in AR; Arabic header/CTA.
- **Impact:** AR card content language/typography direction/shaping; requires owner-approved copy to change; isolated in `paths-data.ts`.
- **Related:** whether card images' alt text should be English title-based or owner-approved localized descriptive alt; propose localized alt derived from verified card subject/copy or decorative treatment pending owner; keep accessible names accurate to visible copy.

### D-P5 — Mobile rail snap/scroll affordance (derived, minor)

**Verified facts:** Figma mobile grid is `overflow-x: auto` with no dots/scrollbar/snap specification and no ON_DRAG interaction; first card + 14px gap + 60px peek fits 390 layout.
- **Options:** (a) shared-hook drag + mandatory snap to card start + hidden scrollbar + visible peek, no dots (recommended); (b) free scroll without snap; (c) add pagination dots/progress indicator (not in Figma).
- **Recommendation:** (a).
- **Provisional assumption:** (a) `scroll-snap-type: x mandatory`, `scroll-snap-align: start`, hidden scrollbar, viewport focusable with localized rail label; no dots.
- **Impact:** feel/interaction only; no copy/layout tokens; can tune snap/reduced-motion behavior.

### Evidence notes (not blocking decisions)

- **Arabic section title line-height:** verified AR Paths title uses **1.25** at 52/32px, while `DESIGN_SYSTEM.md` general rule says 1.18 for Arabic display headings. Implement section-specific verified 1.25 (consistent with concurrently authored About sections) and leave the global 1.18 token untouched; owner may confirm at acceptance.
- **Card text vertical metrics:** `Personal Coaching` intentionally wraps to 2 lines at both viewports (title h=54 desktop / 50 mobile); card text blocks are bottom-anchored so the description/CTA push upward; do not use fixed text-block heights.
- **No hover/pressed/focus states** exist in Figma for cards/CTA; implementation adds accessible focus-visible (existing lime outline) and can add subtle hover motion as an implementation decision.
- **C1 generated images section on page `2:24`** (`g1`–`g6`) are different stylized illustrations; not a substitute for these four realistic photos.

---

## 12. Acceptance criteria

- [ ] `02 Paths` matches C1 Services in EN/AR, Desktop/Mobile, Dark/Light: section padding (`120px 80px` desktop, `64px 20px` mobile), gap 56/28, header Col 720, title 52/32px with line colors, eyebrow/card copy exact per §3.1 (English card titles/descriptions in AR frames unless D-P4 changes), EN/AR section heights 990/1025 desktop and 628/651 mobile at reference widths.
- [ ] Desktop grid: 4 equal columns gap 20 (305×500 cards), radius 28, logical cards 02 and 04 offset down 64px, numbers 56px 1.5px `#d4ff30` outline at top 22 inline-start 24, bottom-anchored text blocks inset 24 with title 26/desc 15/CTA 14+16; EN left / AR right; AR logical order right→left 01 Strength→04 Personal Coaching.
- [ ] Mobile rail: section 390×628/651; grid 350 wide with 276×380 cards radius 24 gap 14, no stagger; number 44px; title 24px; desc 15px; CTA 14/16; first card + 60px peek; shared `useHorizontalDrag`/`scrollToInlineStart` used (no custom drag logic); RTL logical start per D-P3 with correct peek side/gesture; snap/hidden scrollbar/no dots per D-P5; no horizontal page scroll.
- [ ] **Assets:** four official Paths photos exist at `public/images/services/paths/{strength-training,cardio-blast,flexibility,personal-coaching}.webp` (currently BLOCKED — not satisfiable until owner action D-P2); cards render with `next/image` sizes/cover and no broken requests (existence guard while missing); no substitutions/redrawn images/Figma URLs.
- [ ] Card interactions: full-card control per D-P1 (no fake routes/dead links); visible focus-visible; keyboard operable; hover states optional/accessible; no nested interactive elements; prototype destination frames documented.
- [ ] Dark/Light: section `bg/base` and header accent/text tokens switch (`#f4f4f1`, `#0052cc`, `#0c0c0c` in Light); cards remain fixed dark treatment with white titles/`#ccc` desc/lime `#d4ff30` numbers & CTA; verified EN/AR both themes.
- [ ] Motion: Implementer-owned entrance/stagger/hover treatment present (not static), no Figma motion claimed; reduced-motion disables entrance/hover/smooth scroll while content visible; no layout shift/clipped Arabic or outline strokes; cleanup/console clean; no new dependency.
- [ ] RTL: logical layout, header right aligned, numbers/text right aligned, English card copy bidi-isolated (punctuation stays correct), CTA `عرض الخدمة` + `←` visually left, logical card order and stagger, rail start/gesture per D-P3; Arabic glyphs/lines unclipped at 320–2560.
- [ ] Responsive: no horizontal page scroll/overlap/clipped text/blocked controls at 320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1440, 1920+; tablet 2×2 or approved alternate behaves intentionally; narrow guard keeps a peek and fits `Personal Coaching`/descriptions.
- [ ] Accessibility: section labelled, single `h2`, card headings `h3`, rail labelled/focusable, cards focusable controls with localized accessible names, images meaningful alt/localized (or documented choice), contrast checked on cards both themes, screen-reader DOM order 01→04 in both locales.
- [ ] Global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) mounted once via shared locale layout when Services page composed; only one Marquee inside Services Hero; no shell duplication here.
- [ ] D-P2 asset blocker resolved; `npm run lint`, `npx tsc --noEmit`, `npm run build` recorded; owner resolves D-P1–D-P5 and performs final manual acceptance.
