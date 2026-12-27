# C1 About Us — 05 Meet the Expert Section Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, or dependency changes).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-24.
**Handoff status:** Research complete. Implementation may proceed for the visual section and carousel mechanics; owner confirmations are needed for the “See more” destination and the C1 RTL/cropping anomalies (§11).

**Authoritative rules:** `AGENTS.md`, `DESIGN_SYSTEM.md` (global shared shell, mandatory animation, and reuse-only horizontal-drag rules remain in force).

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **About Us** page, section **`05 Meet the expert`** only (the section’s eyebrow reads `05 — COACHES` / `05 — المدربون`).
- Coverage: English (LTR) / Arabic (RTL) × Desktop (1440px) / Mobile (390px) × Dark / Light.
- Section header, copy, outline CTA, 5-card horizontal carousel, pagination dots, all Figma slide states, prototype interactions, and RTL geometry.
- This section **requires the shared horizontal-drag hook** (`src/hooks/use-horizontal-drag.ts`) for its swipe/drag carousel.

### 1.2 Out of scope

- Every other About Us section (`01 Hero`, `02 Who we are`, `03 Core values`, `04 Video`, `06 Partners`, `09 Final CTA`, Header/Footer).
- This is not a page Hero, so the shared `Marquee` is not used here. `Navbar`, `GlobalCTA`, and `SiteFooter` are mounted once by `src/app/[locale]/layout.tsx`; never recreate or duplicate them inside this section.
- No Concept 2/3 nodes, copy, assets, or interactions were inspected or used.
- No Figma mutation, no source edits, no config/dependency edits.

### 1.3 Evidence method

- Inspected with Figma MCP `get_design_context`, `get_metadata`, `get_interaction_context` (detail), and `get_motion_context` on the About Us flow frames, the section nodes, and the carousel component sets/slide states listed below.
- Assets downloaded from official C1 coach-photo layers, converted to WebP under `public/`, and verified with Sharp metadata/hashes/sizes (see §7).
- Temporary Figma asset URLs are not recorded or used at runtime.
- Working tree note: before this task the repo already contained uncommitted work (including modified `AGENTS.md`, `DESIGN_SYSTEM.md`, `README.md`, `navbar.*`, new `research/`, new About assets, and concurrently added About components/page folders). All pre-existing work was preserved; this task added only this handoff and the Meet-the-Expert/Video assets listed in §7.

### 1.4 About Us frame / section node table

All frames are the C1 inner-page About Us flow frames (same flow family recorded in `research/shared-shell/navigation-footer-links.md` §3.3). Section size is the full-width section frame inside the page frame.

| Locale / viewport / theme | About Us page frame | `05 Meet the expert` section | Section size | Carousel instance (page) | Carousel component set / slide states |
| --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4247:2181` | `4247:2337` | 1440×1028 | `4300:35843` (`Carousel (swipe)`) | `111:1998` `Desktop carousel / Coaches / EN` — Slide 1 `111:1860`, Slide 2 `111:1906`, Slide 3 `111:1952` |
| EN Desktop Light | `4247:2454` | `4247:2600` | 1440×1028 | `4300:35889` (`Carousel (swipe)`) | Same set `111:1998` |
| EN Mobile Dark | `4247:2707` | `4247:2841` | 390×810 | `4300:35935` (`Trainers carousel (swipe)`) | `61:1096` `Mobile carousel / Trainers / EN` — Slide 1 `61:956`, 2 `61:984`, 3 `61:1012`, 4 `61:1040`, 5 `61:1068` |
| EN Mobile Light | `4247:2961` | `4247:3085` | 390×810 | `4300:35963` (`Trainers carousel (swipe)`) | Same set `61:1096` |
| AR Desktop Dark | `4247:4743` | `4247:4899` | 1440×1061 | `4300:36139` (`Carousel (swipe)`) | `112:2273` `Desktop carousel / Coaches / AR (RTL)` — Slide 1 `112:2135`, 2 `112:2181`, 3 `112:2227` |
| AR Desktop Light | `4247:5016` | `4247:5162` | 1440×1061 | `4300:36185` (`Carousel (swipe)`) | Same set `112:2273` |
| AR Mobile Dark | `4247:5269` | `4247:5399` | 390×815 | `4300:36231` (`Trainers carousel (swipe)`) | `61:2656` `Mobile carousel / Trainers / AR` — Slide 1 `61:2516`, 2 `61:2544`, 3 `61:2572`, 4 `61:2600`, 5 `61:2628` |
| AR Mobile Light | `4247:5531` | `4247:5651` | 390×815 | `4300:36259` (`Trainers carousel (swipe)`) | Same set `61:2656` |

**Naming note:** Figma names the desktop sets “Coaches” and the mobile sets “Trainers”; both are the same About “Meet the expert” carousel/coaches content. Do not confuse with the Home Trainers section, which has different card styling and header content (§6.3).

### 1.5 Header sub-node IDs

| Variant | Row | Title column / children | Copy frame / button | Carousel instance |
| --- | --- | --- | --- | --- |
| EN Desktop Dark | Row `4247:2338` | Col `4247:2339`; eyebrow `4247:2340`; Title `4247:2341`; lines `4247:2342` / `4247:2343` | Frame `4247:2344`; desc `4247:2345`; Button `4247:2346`; label `4247:2347`; arrow `4247:2348` | `4300:35843` |
| EN Desktop Light | Row `4247:2601` | Col `4247:2602`; Title `4247:2604` | Frame `4247:2607`; Button `4247:2609` | `4300:35889` |
| EN Mobile Dark | Row `4247:2842` | Col `4247:2843`; eyebrow `4247:2844`; Title `4247:2845`; lines `4247:2846` / `4247:2847` | Frame `4247:2848`; desc `4247:2849`; Button `4247:2850`; label `4247:2851`; arrow `4247:2852` | `4300:35935` |
| EN Mobile Light | Row `4247:3086` | Col `4247:3087`; Title `4247:3089` | Frame `4247:3092`; Button `4247:3094` | `4300:35963` |
| AR Desktop Dark | Row `4247:4900` | Col (title) `4247:4901`; eyebrow `4247:4902`; Title `4247:4903`; lines `4247:4904` / `4247:4905` | Frame `4247:4906`; desc `4247:4907`; Button `4247:4908`; label `4247:4909`; arrow `4247:4910` | `4300:36139` |
| AR Desktop Light | Row `4247:5163` | Col `4247:5169`; Title `4247:5171` | Frame `4247:5164`; Button `4247:5166` | `4300:36185` |
| AR Mobile Dark | Row `4247:5400` | Col `4247:5401`; eyebrow `4247:5402`; Title `4247:5403`; lines `4247:5404` / `4247:5405` | Frame `4247:5406`; desc `4247:5407`; Button `4247:5408`; label `4247:5409`; arrow `4247:5410` | `4300:36231` |
| AR Mobile Light | Row `4247:5652` | Col `4247:5653`; Title `4247:5655` | Frame `4247:5658`; Button `4247:5660` | `4300:36259` |

Page-section context: `03 Core values` → `04 Video` → **`05 Meet the expert`** → `06 Partners`. The section background is `bg/surface`, directly after the `bg/base` Video section and before Partners.

---

## 2. Desktop and Mobile specifications

All values below are **direct Figma layer/frame measurements** unless explicitly marked as a Figma variable.

### 2.1 Desktop (1440px reference)

| Property | Verified Figma specification |
| --- | --- |
| Section frame | 1440×**1028** EN / 1440×**1061** AR; background `bg/surface` (variable); `padding: 120px 80px`; flex column, gap **56px** between header Row and carousel; `items-start` EN / `items-end` AR. |
| Header Row | Width 1280 (1440 − 160); **height 132px EN / 165px AR**; flex row, `justify-content: space-between`, `align-items: flex-end`. EN: title column left, copy/button right. AR: title column right, copy/button left (RTL mirror; implement with logical layout, not physical left/right). |
| Title column | Width **640px**; flex column, gap **14px**. Eyebrow `05 — COACHES` / `05 — المدربون`; Title block is 2 lines (metadata 640×96 EN). |
| Eyebrow | EN: Space Grotesk Medium 13px / 1.5, tracking **16%** (`0.16em`), color `accent/text` (lime in Dark, blue in Light), uppercase as authored. AR: Readex Pro Medium 13px / **1.65**, tracking 0, color `accent/text`. |
| Title | Line 1 `MEET THE` / `تعرّف على` in `text/primary`; line 2 `EXPERT.` / `الخبير.` in `accent/text`. EN: Archivo Black Italic **52px / 0.92**, weight 900, authored uppercase. AR: Alexandria Black **52px / 1.25**, weight 900, non-italic. |
| Copy frame | Width **420px** (x=860 within 1280 in EN → 220px gap after the 640px title column); flex column, gap **18px**. |
| Description | EN: Roboto Regular **17px / 1.5**, color `text/secondary`; wraps to 2 lines at 420px. AR: Readex Pro Regular **17px / 1.65**, color `text/secondary`, right aligned; one line in the frame. |
| “See more” button | Outline pill: transparent background; **1.5px solid `text/primary`** border; radius 999px; padding **16px 26px**; gap 10px; label **16px** Roboto Bold EN / Readex Pro SemiBold AR; arrow glyph **18px**; text/border color `text/primary`. EN label `See more` + `→` to the right of the label; metadata button **152×62** (EN Dark). AR label `عرض المزيد` with `←` visually to the **left** of the label in the AR frame. No hover/pressed/disabled state exists in Figma. |

**AR desktop header measurement note:** the AR header Row is taller (section 1061 vs EN 1028) because the two-line AR title uses line-height 1.25 (52 × 1.25 × 2 = 130px) plus eyebrow/gap, and the Row aligns items to the bottom. Position from the flow (flex `align-items: flex-end`) rather than fixed heights.

### 2.2 Desktop carousel (`Carousel (swipe)`)

| Property | Verified Figma specification |
| --- | --- |
| Instance box | Width **1280px** (section inner width), x=80; height **600px**; top within section: 120 (padding) + header row (132 EN / 165 AR) + 56 gap → **y=308 EN / y=341 AR**. `overflow: hidden`. |
| Track | 5 cards in a horizontal row; width **2312px** = 5 × 408 + 4 × 28 + 2 × 80 inset; height 560px, top 0. Card y=20, height 520; bottom of cards = 540. Card x positions within track (EN physical order Faisal → Saad → Omar → Majed → Yousef): **80, 516, 952, 1388, 1824** (408px cards, 28px gap). |
| Visible window (EN Slide 1) | Track left 0 (page x = section left 80 + track offset). Card 1 at page x 160–568 (full), card 2 at 596–1004 (full), card 3 at 1032–1360 visible from 408px (the card is clipped 80px at the carousel’s inline-end edge at page x=1360, preserving the 80px page gutter); card 4 starts at page 1468 (offscreen). In short: **2 full cards + a partially clipped 3rd card** are visible on desktop initial state. |
| AR Slide 1 (as stored in the C1 page frame) | Track left **−872**; physical order is reversed (Faisal at track x 1824, Yousef at 80). Visible in the 1280 window: a **52px sliver of card 4 (Majed) at the left edge**, card 3 Omar full (80–488), card 2 Saad full (516–924), and card 1 Faisal clipped 80px at the right edge (952–1280). This asymmetry and the clipped first card are C1 anomalies — see §6.4 and D-M3. |
| Dots container | Desktop **3 dots**, 8px high, at inline-start offset **80px** within the carousel; top **576px** (36px below the cards). EN: x=80 relative to instance → page x=160; visible. AR (Figma page): physical x=1308 inside a 1280px clipped instance → completely **not visible** in the AR desktop page frame. See §6.4 / D-M3. |
| Dots styling | Flex row, gap **6px**; inactive dot **8×8**, radius 4px, background `border/strong`; active dot **24×8**, radius 4px, background `accent/text` (lime Dark / blue Light). Dots are real button controls for inactive dots in C1; active dot is a non-interactive div in Figma, but implementation should render all dots as real buttons with `aria-pressed`. |

**Desktop card design (408×520, radius 24px):**

| Element | Verified specification |
| --- | --- |
| Card container | 408×520; border-radius **24px**; overflow hidden; isolation/positioning for photo + gradient. |
| Card background | `bg/elevated` behind the photo for all cards except card 2 (Saad), which uses `accent/blue` (`#0066ff`). Photo fills the card, so this is mainly a fallback/letterbox underlay. |
| Photo | Full-bleed `next/image` fill, `object-fit: cover` (Figma default center; project card rule uses `center top` — verify visually, see §10), alt should be meaningful localized coach description. |
| Gradient | Absolute bottom overlay 408×**240px** from top y=280 to bottom of card: `linear-gradient(180deg, rgba(12,12,12,0) 0%, rgba(12,12,12,0.92) 100%)` (`#0c0c0c00` → `#0c0c0ceb`); bottom corners radius 24. Direct effect. |
| Experience badge | Top **28px**, inline-start **28px**; padding 12px horizontal / 6px vertical; radius 999px; background `accent/lime` `#d3fe31`; text `accent/on-lime` `#0c0c0c`; EN Space Grotesk Medium **12px**, line-height normal (~1.2), tracking **14%** (`0.14em`), uppercase copy; AR Readex Pro Medium 12px, tracking 0. Visible on desktop only. |
| Name | Top **420px**, inline-start **28px**; color `#fcfcfc` (direct); EN Archivo Black Italic **34px / 1.0** (leading none), uppercase copy; AR Alexandria Black **25px / 1.18**, right aligned with 28px inset from the right edge; single line (`white-space: nowrap` in Figma). |
| Role | Top **466px** EN / **458px** AR, inline-start **28px** (AR right aligned 28px from right); color `#ccc` (direct); EN Roboto Regular **16px / 1.5**; AR Readex Pro Regular **16px / 1.5**; single line. |
| Name→role gap | EN ~12px visual (name box top 420, line-height 1 → 34px; role top 466); AR ~8.5px (25px × 1.18 = 29.5px; role top 458). |

### 2.3 Mobile (390px reference)

| Property | Verified Figma specification |
| --- | --- |
| Section frame | 390×**810** EN / 390×**815** AR; background `bg/surface`; `padding: 64px 20px`; flex column, gap **28px**; `items-start` EN / `items-end` AR. |
| Header Row | Full width 350px; flex column (`flex-direction: column`), `justify-content: space-between`, `align-items: flex-start` EN / `flex-end` AR; **no explicit gap between the title column and the copy frame**. Row height ≈ **218px EN** (carousel instance y=310 − padding 64 − gap 28) / ≈ **223px AR** (instance y=315). |
| Title column | Width 100% (350px); flex column, gap **14px**; eyebrow 13px (same styles as desktop, lh 1.5 EN / 1.65 AR). |
| Title | 2 lines; EN Archivo Black Italic **32px / 0.92**; AR Alexandria Black **32px / 1.25**; line 2 uses `accent/text`. |
| Copy frame | Width 100% (350px); flex column, gap **18px**; description EN Roboto Regular **15px / 1.5** (2 lines), AR Readex Pro Regular **15px / 1.65** (1 line); color `text/secondary`. |
| Button | Same outline pill as desktop: 1.5px `text/primary` border, radius 999px, padding **16px 26px**, gap 10px, label 16px Roboto Bold EN / Readex Pro SemiBold AR, arrow 18px (`→` after label EN; `←` visually left of label AR). Note Figma height remains ~62px; do not shrink below touch target. |

**Mobile carousel (`Trainers carousel (swipe)`):**

| Property | Verified Figma specification |
| --- | --- |
| Instance box | Width **350px** (section inner width), x=20; height **436px**; top y=310 EN / y=315 AR within section; `overflow: hidden`. |
| Track | Width **1396px** = 5 × 260 + 4 × 12 + 2 × 24 inset; height 400px; top 0. Cards y=20, height 360 (bottom 380). Card x within track (EN physical order Faisal → Yousef): **24, 296, 568, 840, 1112** (260px cards, **12px** gap). |
| Visible window (EN Slide 1) | Card 1 at 24–284 (full), card 2 starts at 296 → **54px peek** visible before the instance clips at 350; page x = 44–304 (card 1) and 316–370 peek (20px right page gutter). |
| Dots container | Mobile **5 dots**; top **412px** (32px below cards); x=24 relative to instance (EN visible at page x=44). AR Figma places dots at x=286–366 inside the 350px clipped instance → right side is partially clipped; see §6.4 / D-M3. Dot styling identical to desktop (8×8 / active 24×8, gap 6). |
| AR Figma Slide 1 | Track left −1006 → cards physically: Faisal 1112−1006=106..366, Saad −166..94 (partial), etc.; a sliver of the previous card appears at the left edge and the first card sits at the right side; dots container is clipped. See §6.4 / D-M3. |

**Mobile card design (260×360, radius 18px):**

| Element | Verified specification |
| --- | --- |
| Card container | 260×360; border-radius **18px**; overflow hidden. |
| Experience badge | **Not rendered on mobile** in any locale (desktop-only content). Do not show it at ≤767px. |
| Photo | Full-bleed; `object-fit: cover`; height 360. |
| Gradient | Absolute bottom overlay **160px** high from top y=200 to bottom: `linear-gradient(180deg, rgba(12,12,12,0) 0%, rgba(12,12,12,0.95) 100%)` (`#0c0c0c00` → `#0c0c0cf2`); clipped by card radius 18. |
| Name | Top **296px**, inline-start **18px**; color `#fcfcfc`; EN Archivo Black Italic **24px / 1.0** uppercase; AR Alexandria Black **22px / 1.18** right aligned with 18px right inset; single line (nowrap in Figma). |
| Role | Top **326px**, inline-start **18px** (AR right 18px inset); color `#ccc`; EN Roboto Regular **13px / 1.5**; AR Readex Pro Regular **13px / 1.5**; single line. |
| Name→role gap | EN ~6px (name box 24px high, role top 326); AR ~4px (22 × 1.18 = 26px, role top 326). |

- **Hidden/visible differences:** the lime experience badge is visible on desktop cards and hidden on mobile cards. All header copy, description, button, names, and roles are visible on both. Header layout switches desktop row → mobile stacked column; dots switch 3 → 5.

---

## 3. EN and AR differences (exact copy, independently transcribed)

### 3.1 Exact copy

| Element | English | Arabic |
| --- | --- | --- |
| Eyebrow | `05 — COACHES` | `05 — المدربون` |
| Title line 1 | `MEET THE` | `تعرّف على` |
| Title line 2 (accent color) | `EXPERT.` | `الخبير.` |
| Description | `Each coach brings distinct expertise so every session feels complete and well-rounded.` | `لكل مدرب خبرة مختلفة حتى تكتمل كل حصة.` |
| Primary/only CTA | `See more` + `→` | `عرض المزيد` with `←` (visually left of label) |
| Coach 1 name / role / badge | `FAISAL AL-HARBI` / `Boxing & conditioning` / `9 YEARS EXP.` | `فيصل الحربي` / `ملاكمة ولياقة` / `خبرة 9 سنوات` |
| Coach 2 name / role / badge | `SAAD AL-OTAIBI` / `Strength & cycling` / `7 YEARS EXP.` | `سعد العتيبي` / `قوة ودراجات` / `خبرة 7 سنوات` |
| Coach 3 name / role / badge | `OMAR HADDAD` / `HIIT & functional` / `6 YEARS EXP.` | `عمر حداد` / `HIIT وتمارين وظيفية` / `خبرة 6 سنوات` |
| Coach 4 name / role / badge | `MAJED AL-SHEHRI` / `Boxing & MMA` / `11 YEARS EXP.` | `ماجد الشهري` / `ملاكمة وفنون قتالية` / `خبرة 11 سنة` |
| Coach 5 name / role / badge | `YOUSEF AL-DOSARI` / `Mobility & stretching` / `5 YEARS EXP.` | `يوسف الدوسري` / `مرونة وإطالة` / `خبرة 5 سنوات` |

Notes:
- Keep the exact Arabic wording/orthography, including `تعرّف` (shadda), `الخبير.` with the period, `HIIT` left in Latin inside `HIIT وتمارين وظيفية`, and the singular/plural forms `خبرة 11 سنة` vs `خبرة 5/6/7/9 سنوات`.
- The section eyebrow numbering is `05` in both locales even though the section follows `04 Video`; do not renumber.
- English coach names and badges are authored uppercase in Figma; Arabic names/badges are normal case with no uppercase transform.

### 3.2 Typography / layout differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Header row direction | Title column left, copy/button column right (EN). | Title column right, copy/button column left; right-aligned text (`text-align: right` in frames). |
| Eyebrow | Space Grotesk Medium 13px/1.5, tracking 16%. | Readex Pro Medium 13px/1.65, tracking 0. |
| Title | Archivo Black Italic 52px/0.92 desktop, 32px/0.92 mobile; uppercase. | Alexandria Black 52px/1.25 desktop, 32px/1.25 mobile; no italic; no uppercase. |
| Description | Roboto Regular 17px/1.5 desktop, 15px/1.5 mobile. | Readex Pro Regular 17px/1.65 desktop, 15px/1.65 mobile. |
| Button label | Roboto Bold 16px, `See more` then `→`. | Readex Pro SemiBold 16px, `عرض المزيد` with `←` on its left. |
| Desktop card name | Archivo Black Italic 34px/1.0, left inset 28. | Alexandria Black 25px/1.18, right inset 28. |
| Desktop card role | Roboto Regular 16px/1.5, left 28, top 466. | Readex Pro Regular 16px/1.5, right 28, top 458. |
| Mobile card name | Archivo Black Italic 24px/1.0, left 18. | Alexandria Black 22px/1.18, right 18. |
| Mobile card role | Roboto Regular 13px/1.5, left 18, top 326. | Readex Pro Regular 13px/1.5, right 18, top 326. |
| Badge | Space Grotesk Medium 12px, tracking 14%, uppercase copy. | Readex Pro Medium 12px, tracking 0. |
| Section height | 1028 desktop / 810 mobile. | 1061 desktop / 815 mobile (taller AR header row). |
| Card order (logical) | Faisal → Saad → Omar → Majed → Yousef (left → right). | Same logical order, displayed right → left: first card Faisal is on the right, then Saad, Omar, Majed, Yousef toward the left. |
| Dots order | 3 dots left→right on desktop; 5 dots left→right on mobile; first dot active in Slide 1. | Logical same order; first dot at inline-start (right) in RTL. Figma AR page frames clip the dots due to physical-left positioning — see §6.4/D-M3. |

- **Arabic line-height conflict to report:** the section’s AR frames set the title leading to **1.25** while `DESIGN_SYSTEM.md` §3/§9 states a general Arabic display line-height of 1.18. Recommend implementing the section-specific verified `1.25` for this title (consistent with the concurrently added About `who-we-are` CSS also using 1.25), keeping the global token unchanged. See §11.

---

## 4. Dark and Light differences

| Element | Dark theme | Light theme |
| --- | --- | --- |
| Section background | `bg/surface` = `#161616` (variable) | `bg/surface` = `#ffffff` (variable) |
| Eyebrow / title line 2 / active dot | `accent/text` = `#d3fe31` | `accent/text` = `#0052cc` |
| Title line 1 / button border/text | `text/primary` = `#fcfcfc` | `text/primary` = `#0c0c0c` |
| Description | `text/secondary` = `#b5b5b5` | `text/secondary` = `#4a4a4a` |
| Card background under photo | `bg/elevated` = `#1f1f1f` (card 2 still `accent/blue` `#0066ff`) | `bg/elevated` = `#eaeae5` (card 2 still `accent/blue` `#0066ff`) |
| Inactive dots | `border/strong` = `#3d3d3d` | `border/strong` = `#c9c9c2` |
| Card photo gradient | fixed `#0c0c0c00` → `#0c0c0ceb` | Identical fixed gradient |
| Card text (name / role) | fixed `#fcfcfc` / `#ccc` | Identical fixed `#fcfcfc` / `#ccc` over the photo |
| Experience badge | `accent/lime` `#d3fe31` fill + `accent/on-lime` `#0c0c0c` text | Identical (lime badge stays lime in Light) |
| Section surface character | Dark `#161616` sits subtly above `bg/base #0c0c0c` | Light `#ffffff` sits above `bg/base #f4f4f1` |

- Cards keep a fixed dark photographic treatment in both themes (white names/roles over a dark gradient, lime badge), while the section surface, text colors, and active dot accent follow the theme variables. Verified in EN/AR Dark and Light frames (light screenshots show blue accents/active dot and black button text/border, white section surface).

---

## 5. Layout and typography

### 5.1 Token vs direct usage

| Item | Classification | Value / note |
| --- | --- | --- |
| Section background | Variable | `bg/surface` |
| Accent text (eyebrow, title line 2, active dot) | Variable | `accent/text` |
| Primary/secondary text, outline button | Variables | `text/primary`, `text/secondary` |
| Card fallback background | Variable | `bg/elevated` (card 2: `accent/blue`) |
| Badge fill/text | Variables | `accent/lime` / `accent/on-lime` |
| Inactive dots | Variable | `border/strong` |
| Card radius | Direct | 24px desktop / 18px mobile |
| Card text colors | Direct | `#fcfcfc` name, `#ccc` role |
| Card gradient | Direct | `#0c0c0c00` → `#0c0c0ceb` (desktop 240px) / `#0c0c0cf2` (mobile 160px) |
| Button border | Direct (or text-primary) | 1.5px solid `text/primary`; padding 16px 26px; gap 10px |
| Gap section header→carousel | Direct | 56px desktop / 28px mobile |
| Dot sizes/gap/positions | Direct | 8×8 inactive, 24×8 active, radius 4, gap 6; desktop top 576 / inline-start 80; mobile top 412 / inline-start 24 |

### 5.2 Typography summary

| Locale / viewport | Eyebrow | Title | Description | Button label | Card name | Card role | Badge |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EN desktop | Space Grotesk Medium 13/1.5, .16em | Archivo Black Italic 52/.92, 2 lines | Roboto Regular 17/1.5, width 420 | Roboto Bold 16 + arrow 18 | Archivo Black Italic 34/1.0 | Roboto Regular 16/1.5 | Space Grotesk Medium 12, .14em |
| EN mobile | same eyebrow 13 | Archivo Black Italic 32/.92 | Roboto Regular 15/1.5 | Roboto Bold 16 + arrow 18 | Archivo Black Italic 24/1.0 | Roboto Regular 13/1.5 | hidden |
| AR desktop | Readex Pro Medium 13/1.65, 0 tracking | Alexandria Black 52/1.25, 2 lines | Readex Pro Regular 17/1.65, width 420 | Readex Pro SemiBold 16 + arrow 18 | Alexandria Black 25/1.18 | Readex Pro Regular 16/1.5 | Readex Pro Medium 12 |
| AR mobile | same eyebrow 13 | Alexandria Black 32/1.25 | Readex Pro Regular 15/1.65 | Readex Pro SemiBold 16 + arrow 18 | Alexandria Black 22/1.18 | Readex Pro Regular 13/1.5 | hidden |

---

## 6. Components and interactions

### 6.1 Reuse / component shape

- No shared “expert card” or “carousel” component exists yet. Build About-specific files (suggested `src/components/about/meet-the-expert.tsx` server component, `meet-the-expert-interactive.tsx` client island, `meet-the-expert-data.ts`, `meet-the-expert.module.css`). Keep browser-driven behavior in the minimal `"use client"` island.
- Reuse the shared **`Button`** primitive (`src/components/design-system/button.tsx`) for the outline pill with `variant="outline"`, `direction={locale === "ar" ? "rtl" : "ltr"}`, `label`, `showArrow`, no `href` provisional (D-M1). Its existing arrow element is already `aria-hidden`. Verify the Figma padding/line-height deltas and override with a scoped class rather than forking: Figma outline uses padding 16px 26px vs shared `c1-button` 18px 28px; Figma label line-height 1.5 vs shared 1.2; metadata button is 152×62. Confirm the AR arrow visually sits on the left side of `عرض المزيد` as in the AR frames; if the shared RTL button renders the arrow on the wrong side, fix the shared primitive (or a clearly scoped About style) and report — do not create a duplicate button component.
- Reuse **`src/hooks/use-horizontal-drag.ts`** (`useHorizontalDrag(isRtl)` + `scrollToInlineStart`) — mandatory for all pointer/touch drag and dot navigation. Do not write custom pointer/mouse/touch drag logic or alternative hooks. Existing Home `trainers-interactive.tsx` is the pattern reference (viewport overflow-x auto, `scroll-snap-type: x mandatory`, `scroll-padding-inline`, `onScroll` nearest-leading-card active index, `scrollToInlineStart` with `behavior: reduced ? "auto" : "smooth"`). Do not modify Home Trainers files.
- No existing asset-existence helper export is shared; follow the `existsSync` guard pattern from `src/components/home/trainers.tsx` (server-side check, pass availability map to the client island) so missing photos do not produce broken requests.

### 6.2 Verified prototype interactions and motion

- **Carousel drag (verified):** the carousel instance on all About frames has an `ON_DRAG` → `CHANGE_TO` interaction to the next slide state:
  - EN desktop `4300:35843` → Slide 2 `111:1906`, transition `SMART_ANIMATE`, easing `EASE_OUT`, duration **0.4s**, `resetScrollPosition: true`.
  - EN mobile `4300:35935` → Slide 2 `61:984`, `SMART_ANIMATE`, EASE_OUT, **0.35s**.
  - AR desktop `4300:36139` → Slide 2 `112:2181`, 0.4s EASE_OUT; AR mobile `4300:36231` → Slide 2 `61:2544`, 0.35s EASE_OUT.
- **Slide states and wrap-around (verified via interaction context on the component sets):**
  - Desktop: 3 slides per locale (Slide 1/2/3). Drag advances Slide 1 → 2 → 3 → back to Slide 1 (wrap). Each drag shifts the track by one card step (**436px** = 408 + 28): EN track left `0 → −436 → −872`; AR Figma physically `−872 → −436 → 0` (RTL variant, with layout anomalies below).
  - Mobile: 5 slides per locale (Slide 1–5). Drag advances Slide 1 → 2 → 3 → 4 → 5 → Slide 1 (wrap). Each page advances one card (**272px** = 260 + 12): EN verified offsets Slide 1 `0`, Slide 2 `−272`, Slide 3 `−544`, Slide 5 `−1006` (clamped at max scroll; Slide 4 intermediate `−816` derived), AR verified Slide 1 `−1006`, Slide 2 `−734`, Slide 5 `0` (intermediate `−462`, `−190` derived). Page 5 aligning the last card to the end is the natural max-scroll clamp of track padding 24px.
- **Dot clicks (verified):** each inactive dot in each slide state has `ON_CLICK` → `CHANGE_TO` the target slide state with the same `SMART_ANIMATE` EASE_OUT transition (0.4s desktop / 0.35s mobile). Dot 1 → Slide 1, etc. Dots let the user jump directly to any page.
- **No autoplay** is defined in the prototype; do not add autoplay unless the owner approves it separately with accessible pause/reduced-motion controls.
- **No prototype reaction on “See more”** (`4247:2346` / other Button nodes return empty interaction sources); no destination exists in Figma. See D-M1.
- **No hover/pressed/disabled states** exist for cards, dots, or button in the C1 component set.
- **Motion context:** `get_motion_context` (recursive) on the section and on the button/play-like nodes returned `nodes: []` — Figma exposes no keyframes/timelines beyond the prototype Smart Animate transitions above.
- **Mandatory section animation (owner decision):** Figma gives no entrance/scroll motion; the Implementer owns an intentional animation treatment for this section. Suggested direction: header reveal (eyebrow/title lines/copy staggered), card entrance stagger on scroll, subtle hover lift/photo scale (e.g., existing Home trainer pattern: `translateY(-4px)`, shadow, photo scale 1.035), and smooth dots/dot-width transitions; keep content visible without JS, use transform/opacity, clean up observers/listeners, and disable/reduce under `prefers-reduced-motion` (hover transforms off, smooth scroll → auto, snap off/no animation). Reuse the existing working-tree `SectionReveal` island if approved; otherwise a minimal IntersectionObserver island. No new dependency is required. Mark all of this as implementation motion, not Figma-specified keyframes.

### 6.3 Difference from existing Home `Trainers` carousel (do not blindly reuse styles)

The About carousel is a sibling design of Home Trainers but is **not identical**; create About-specific component/styles and leave Home files untouched.

| Aspect | Home Trainers (`src/components/home/trainers*`) | About Meet the expert (C1 evidence) |
| --- | --- | --- |
| Section background | `bg-base` | `bg-surface` |
| Header | Eyebrow + 2-line heading + note below; no CTA | Eyebrow + 2-line heading + description + outline CTA; desktop row with title left/copy right; mobile stacked |
| Desktop card radius | 20px | **24px** |
| Mobile card radius | 18px | 18px (same) |
| Desktop name size | 34px EN / 26px AR | 34px EN / **25px AR** |
| Mobile name size | 19px EN / 17px AR | **24px EN / 22px AR** |
| Mobile role size | 14px | **13px** |
| Mobile badge | Shown (10px, 24px high) | **Hidden** |
| Card copy insets | 28px desktop / 20px mobile | **28px desktop / 18px mobile** |
| Dot alignment AR | Home CSS forces AR dots to `inset-inline-end` (left) | About frames place dots at inline-start (right); render visible right-aligned (D-M3) |
| Dots desktop/mobile | 5 dots in DOM, hide ≥4 on desktop | 3 dots desktop, 5 dots mobile (same display split pattern) |
| Section CTA | None | `See more` / `عرض المزيد` outline button (no destination yet) |
| Dragging hook | Shared `useHorizontalDrag` | Must reuse the same shared `useHorizontalDrag` |

### 6.4 C1 anomalies to handle explicitly (see §11 decisions)

1. **Desktop clipping/indent:** the 1440-wide component’s 80px track inset is nested inside the section’s 1280px carousel instance, so EN shows card 1 starting at page x=160 (80px inside the section content edge) and card 3 clipped by 80px at page x=1360 (2 full cards + 1 partially visible card), leaving the 80px page gutter on the right. Mobile similarly indents card 1 by 24px inside the 350px instance (page x=44) and peeks 54px of card 2 at the right clip. This is consistent with an intentional horizontal “peek” cue, but it is an unusual nested-inset composition; reproducibility vs normalization is D-M2.
2. **AR frame clipping defects:** the RTL component keeps physical-left coordinates. In the AR desktop page frame the dots container sits at x=1308 inside a 1280px clipped instance (dots completely invisible), and the initial track offset −872 shows a 52px sliver of card 4 at the left plus the first card (Faisal) clipped by 80px at the right. In AR mobile, the dots container at x=286–366 is clipped by the 350px instance at the right (the active pill is partly/fully clipped). The AR slide states also show non-mirrored clipping across slides. Recommendation: implement a clean logical RTL mirror (first card/dot at inline-start right, no stray sliver, all dots visible and right-aligned) rather than copying the clipping bug; see D-M3.

### 6.5 Accessibility requirements

- Landmarks/headings: `<section aria-labelledby="meet-the-expert-title">`; eyebrow as `<p>`; title as `<h2>` with two block spans (line 2 accent); description `<p>`; CTA as real `<button>` or `<a>` (pending D-M1) with focus-visible.
- Carousel: wrapper `role="group"` / `aria-roledescription="carousel"` with localized accessible name (e.g., EN “Coaches”, AR “المدربون”); viewport group labelled, focusable (`tabIndex={0}`) for keyboard scrolling/focus; each card an `<article>` with localized `aria-label` including index + name; card `h3` for names; role `<p>`.
- Dots: real `<button type="button">` controls for all dots (including active) with localized labels (e.g., EN “Choose coach slide 1”, AR “اختيار شريحة المدرب 1”), `aria-pressed` reflecting active, visible focus; keyboard reachable; clicking uses `scrollToInlineStart`.
- Images: localized meaningful alt text (e.g., existing Home trainer alt pattern: “Faisal Al-Harbi, boxing and conditioning coach” / Arabic equivalents). Use `next/image` with `fill`, `sizes="(max-width: 767px) 260px, 408px"`; `object-fit: cover; object-position: center top` per project image rule (verify against Figma crop; coach portraits are center-top).
- Keyboard/touch: shared drag hook supports mouse/touch primary pointers and ignores interactive children; cards should not be links (no destination). Provide visible focus treatment (global 2px lime outline, 4px offset; scoped inset outline for dots/viewport like Home if outline would clip). Ensure pointer drag doesn't select text (`user-select: none` while dragging).
- Reduced motion: dot navigation `behavior: "auto"`, no smooth scroll, transitions/hover transforms disabled, reveal states visible without animation, snap can be removed or kept static per existing Home pattern.
- Screen-reader/keyboard content stays complete and visible if JS/animation fails.

---

## 7. Asset inventory with verified local paths

All Meet-the-Expert images below were downloaded from official C1 coach-photo layers, mapped to the five coaches, converted to high-quality WebP under `public/images/about/meet-the-expert/`, and verified with Sharp metadata and file sizes. They exist in the repository now. They are the same five portraits used by Home Trainers but at higher resolution; existing Home assets were not modified.

| Local path | Coach / card slot | Figma evidence | Verified actual file | Display slot / note |
| --- | --- | --- | --- | --- |
| `public/images/about/meet-the-expert/faisal-al-harbi.webp` | Card 1 / Faisal Al-Harbi | Photo layer `111:1864` (desktop) / `61:958` (mobile); source C1 export PNG 1024×1280 | WebP **1024×1280**, 73,746 bytes | Desktop 408×520, mobile 260×360; 2× desktop ideal 816×1040, mobile 520×720 — both met. Matches visual identity of `public/images/home/trainers/faisal-al-harbi.webp` (448×560, lower-res). |
| `public/images/about/meet-the-expert/saad-al-otaibi.webp` | Card 2 / Saad Al-Otaibi | Photo layer `111:1872` / `61:962`; source PNG 1024×1280 | WebP **1024×1280**, 56,670 bytes | Same slots; card 2 has `accent/blue` fallback background. |
| `public/images/about/meet-the-expert/omar-haddad.webp` | Card 3 / Omar Haddad | Photo layer `111:1880` / `61:966`; source PNG 1024×1280 | WebP **1024×1280**, 60,760 bytes | Same slots. |
| `public/images/about/meet-the-expert/majed-al-shehri.webp` | Card 4 / Majed Al-Shehri | Photo layer `111:1888` / `61:970`; source PNG 1024×1280 | WebP **1024×1280**, 64,236 bytes | Same slots. |
| `public/images/about/meet-the-expert/yousef-al-dosari.webp` | Card 5 / Yousef Al-Dosari | Photo layer `111:1896` / `61:974`; source PNG 1024×1280 | WebP **1024×1280**, 49,108 bytes | Same slots. |

- **AR variants use the same five photos** in the same logical order (first card Faisal at the right in RTL).
- **No additional image assets** are required: card gradients, badge pills, dots, and button arrows are CSS/text; there are no icons or logos in this section. (The Video section handoff owns `play-ring*.svg` and `video-poster.webp`.)
- **Existing Home trainer assets** remain at `public/images/home/trainers/*.webp` (448×560). Do not replace/rename them; use the new About paths for this section. Do not silently swap assets in either direction.
- Pre-existing About assets (`hero.webp`, `who-we-are-photo-*.webp`, `icons/about/eye.svg`, `icons/about/instagram.svg`, Video assets) belong to other/about sections and were not touched.

---

## 8. Responsive behavior

Figma supplies only 1440px and 390px references. The table below is a derived implementation plan consistent with project breakpoints (`AGENTS.md` §11, `DESIGN_SYSTEM.md` §4) and the concurrently added About section conventions; the 1440px and 390px columns must match Figma exactly.

| Range | Section / header | Cards / carousel | Dots |
| --- | --- | --- | --- |
| ≥ 1440 (wrapper capped 1440) | `padding: 120px 80px`; gap 56; header Row 1280 wide, title 640 / copy 420, items-end EN / mirrored AR | Exact desktop: 408×520, gap 28, radius 24, 80px card inset inside 1280 instance, 3-dot page model; card clipping/peek per D-M2 | 3 dots, inline-start 80, top 576 |
| 1100–1439 (desktop fluid) | Fluid padding-inline `clamp(40px, 5.55vw, 80px)`, block 120px; header as 2-col grid `minmax(0, 640fr) minmax(0, 420fr)` with column-gap `clamp(24px, 3vw, 48px)`; title `clamp(44px, 4vw, 52px)`; copy width auto/min(420px, 100%); keep AR title line-height 1.25 | Keep 408×520 cards, 28 gap, radius 24; track offset clamp(40px, 5.55vw, 80px); 3 dots; horizontal clip/peek within section content | 3 dots, follow inline-start offset, top 576 |
| 768–1099 / ≤1023 (tablet derived) | Recommended consistent with About `who-we-are` which stacks below 1024: `padding: 80px 40px`; header stacks (title column then copy frame, align to locale start), gap 28; title `clamp(36px, 4.5vw, 44px)`; desc 16px; copy frame max-width 420px; button unchanged | Keep desktop-style cards 408×520, radius 24, gap 28, track inline-start offset 40px; visible window = inner width (viewport − 80px); 3-dot page model with one-card-per-page shift (clamped at end); horizontal scrolling internal only | 3 dots, offset 40, top 576; active = leading card page clamped to 0–2 |
| ≤ 767 (mobile reference 390) | `padding: 64px 20px`; gap 28; stacked header; title 32px; desc 15px; copy frame 100%; eyebrow 13px; CTA same | Exact mobile: 260×360, radius 18, gap 12, track inline-start offset 24px inside 350 content; card 1 full + ~54px peek of card 2; badge hidden; 5-dot single-card model; horizontal snap carousel | 5 dots, offset 24, top 412; active = leading card index 0–4 |
| ≤ 360 (narrow guard) | Same mobile values; text wraps naturally (Arabic safety); no fixed heights clipping text; header/button remain within viewport | Keep card aspect 260:360 but cap width so it fits inside the 280px inner content at 320px: e.g., `width: min(260px, calc(100vw - 64px)); height: auto; aspect-ratio: 260/360` (provisional derived guard) so the first card is never clipped by the container at 320px; keep 12 gap and 24 offset | Keep 5 dots; ensure dots fit within inner content and stay tappable (min 24px hit area via padding if needed) |

- Avoid fixed heights on the header so Arabic/English wrapping never clips. Preserve exact Figma section heights at 1440 (1028 EN / 1061 AR) and 390 (810 EN / 815 AR) by using the measured spacing/line-heights, not hard-coded heights.
- On tablet/desktop the track is allowed to overflow horizontally inside the clipped carousel; the page itself must never horizontally scroll (`overflow-x` only within the carousel viewport).
- At ≥1100 the two-column header must remain readable at 1100–1279 where 640+420 would exceed 940px inner width — use the grid/fraction rules above or stack earlier if content feels cramped; this is a derived implementation decision (no Figma tablet frame).

---

## 9. RTL requirements

- Root direction comes from locale (`dir="rtl"` for Arabic). Use logical CSS (`padding-inline`, `margin-inline`, `inset-inline-start/end`, `text-align: start`) and logical flex/grid so the header mirrors naturally: EN title left / copy right; AR title right / copy left. Do not use physical left/right for layout.
- **Carousel logical order:** first coach Faisal at the inline-start side (right in AR), then Saad, Omar, Majed, Yousef toward the left. Dots are logical 1→N with dot 1 active at the inline-start (right) initially. Reuse the shared `src/hooks/use-horizontal-drag.ts` for scroll normalization, pointer drag, and `scrollToInlineStart`; **do not add per-section inversions or custom drag logic**. Approved RTL gesture: pointer moving left→right advances to the next slide (implemented once in the shared hook).
- **Resolve Figma AR clipping per D-M3:** place dots inside the visible content and mirror card positioning cleanly; do not reproduce the missing/partial AR dots or the stray left sliver/clipped first card. Verify that active dot, first card, and “next” direction are visually correct in RTL.
- **Typography:** Arabic title 52px/1.25 desktop and 32px/1.25 mobile, Alexandria Black, non-italic, no uppercase, no negative tracking. Eyebrow/description/badge/button label use Readex Pro with tracking 0; description lh 1.65; badge/button weights as available (Readex Pro SemiBold 600 is specified for the button label; the project loads Readex Pro 400/500/700 — use the closest loaded weight or add loaded weight only if owner approves; report the substitution). Do not clip ascenders/descenders; card names/roles are single-line nowrap in Figma but verify they fit their 408/260px cards in AR at all breakpoints.
- **Mixed content:** Arabic card 3 role `HIIT وتمارين وظيفية` contains Latin `HIIT`; isolate it (`<bdi dir="ltr">HIIT</bdi>` or equivalent) so it doesn't reorder the Arabic text. Eyebrow `05 — المدربون` keeps Latin digits `05` and em dash; ensure correct order at the start of the RTL line.
- **Button arrow:** AR frame shows `←` on the left side of `عرض المزيد` (mirroring the EN trailing `→`). `Button direction="rtl"` is the intended shared mechanism; verify the rendered order matches the AR frame and report/fix in the shared primitive if it does not, without forking.
- **Card text alignment:** AR names/roles right-aligned with 28px desktop / 18px mobile inline inset; badge moves to the top-right (inline-start) automatically with logical properties.
- **Drag/animation in RTL:** verify reveal transforms don't clip Arabic text, dot scroll direction, drag pointer gesture, snap behavior, and scroll-padding at both Desktop and Mobile, Dark and Light.
- Verify EN/AR separately at 390, 768, 1024, 1440, 1920+; do not claim RTL completion from English or a single viewport.

---

## 10. Implementation notes

- **Suggested files (non-binding names):**
  - `src/components/about/meet-the-expert.tsx` — server component: localized copy/data, `existsSync` image availability map, renders the interactive island.
  - `src/components/about/meet-the-expert-interactive.tsx` — `"use client"`: header, shared `Button`, shared `useHorizontalDrag`/`scrollToInlineStart` carousel, cards, dots, active-dot derivation from leading card to inline-start, scroll listener cleanup.
  - `src/components/about/meet-the-expert-data.ts` — typed locale copy + 5 coach records (id, image path to the new **About** assets, localized name/role/experience/badge/alt).
  - `src/components/about/meet-the-expert.module.css` — scoped tokens/direct values, logical CSS, breakpoints, reduced-motion rules.
  - Compose in the About page between Video and Partners when the page task is approved. Never touch `src/app/[locale]/layout.tsx`; the global shell must remain exactly once there.
- **Shared primitives:** reuse `Button` (outline, direction, label, showArrow; provisional no `href`), `useHorizontalDrag`, `scrollToInlineStart`; reuse `SectionReveal` only if it remains in the approved working tree (otherwise a minimal observer). Do not create alternative drag hooks, duplicate button/marquee primitives, preview routes, or new dependencies.
- **Data/CSS values:** use variables `bg-surface`, `accent-text`, `text-primary`, `text-secondary`, `bg-elevated`, `accent-blue`, `accent-lime`, `accent-on-lime`, `border-strong`. Scope direct measurements (radii 24/18, gradients, `#fcfcfc`/`#ccc`, inset/offsets, dot geometry, card type sizes) in the CSS module with comments noting direct Figma measurements — do not promote them to global tokens. Use `:global(html[lang="ar"])` overrides for AR fonts/line-heights/tracking/alignment and logical CSS for mirroring.
- **Carousel behavior:** native scroll container with `overflow-x: auto`, hidden scrollbar, `overscroll-behavior-inline: contain`, `scroll-snap-type: x mandatory`, `scroll-padding-inline` matching the 80/24 offset; track uses flex with gap 28/12 and inline padding matching the design; viewport has `data-dragging` from the hook (`cursor: grab/grabbing`, disable snap/selection while dragging). Active dot derived from the card nearest the inline-start edge (`getBoundingClientRect()` + computed `scrollPaddingInlineStart`, like Home `trainers-interactive.tsx`); desktop active index clamped to 0–2 (3 dots); mobile 0–4 (5 dots). Dot click uses `scrollToInlineStart` with `behavior` `"auto"` under reduced motion else `"smooth"`. Preserve keyboard focus and accessible labels; consider ArrowLeft/ArrowRight keyboard support if it can be done without duplicating drag behavior (optional enhancement, report if added).
- **Dots desktop count vs cards:** hide dots ≥4 on desktop via media query (3 visible) and show all 5 on mobile (matching Figma and the Home pattern), but ensure AR dots sit at inline-start right and are not clipped (unlike the Figma AR frame and unlike Home’s AR left override).
- **See more button:** render visibly per Figma (outline, pill, arrow, localized label); leave unbound/no `href` or use an optional callback/prop until D-M1 is answered. Do not create a fake `/trainers` route or dead anchor.
- **Assets/images:** `next/image` fill with `sizes="(max-width: 767px) 260px, 408px"`, new About image paths, `object-fit: cover; object-position: center top`; localized alt text; server-side existence guard. Do not use temporary Figma URLs.
- **Animation:** implement the Implementer-owned reveal/stagger/hover/dot motion described in §6.2 with reduced-motion coverage and cleanup; mark as implementation motion. Do not add GSAP/Framer Motion without owner approval.
- **Preserve:** all concurrently authored About files/assets, Home Trainers files/assets, shared design-system/shared-shell files, and the global layout. Do not overwrite unrelated uncommitted changes.
- **Verification after implementation:** `npm run lint`, `npx tsc --noEmit`, `npm run build`; browser checks at 320/360/375/390/414/768/820/1024/1280/1440/1920+ widths × EN/AR × Dark/Light; drag (mouse + touch), RTL drag direction, dot jump/aria-pressed, keyboard/focus, reduced motion, reveal cleanup/console, no horizontal page overflow, asset rendering, and shared-shell exact-once presence on the composed page.

---

## 11. Unresolved owner decisions

Verified facts are separated from open choices below.

### D-M1 — “See more” CTA destination (blocking for final navigation)

- **Question:** Where should `See more` / `عرض المزيد` go? Figma has **no prototype reaction** on the Button (`4247:2346`, `4247:4908`, mobile equivalents); the current Next.js app has no Trainers route (only Home; other inner pages are not implemented yet).
- **Options:** (a) Link to the future Trainers page route once that route exists; (b) keep as a visible unbound/callback-driven button (optional `onSeeMore` prop) until the route is approved; (c) hide/remove until destination exists (not recommended — Figma shows it); (d) owner supplies an alternate URL/anchor.
- **Recommendation:** (b) now, switching to (a) when the Trainers page route is approved. Do not invent a dead route.
- **Provisional assumption:** visible shared `Button` (outline, direction, label, arrow, no `href`, no-op/callback).
- **Impact:** wiring route/analytics changes `button`→`a`/`Link`, focus semantics, and tests; visual design unchanged.

### D-M2 — Desktop/mobile carousel inset & clipping geometry

- **Question:** Reproduce C1’s nested-offset crop (desktop EN: first card 80px inside the 1280 content edge at page x=160; third card clipped 80px at page x=1360 preserving 80px right gutter; mobile: first card at page x=44 with 54px peek of the second card clipped at page x=370) — or normalize the carousel to the section content/gutter edge (e.g., first card at page x=80, 3 full cards fitting 1280 with no clip)? The Figma rendering looks like an intentional horizontal “peek” cue, but it comes from nesting an 80px-inset 1440-wide component inside a 1280px instance and may be accidental.
- **Options:**
  1. Reproduce the verified C1 crop/peek geometry with logical properties (first card offset 80/24 inside the content box, clipped at content inline-end edge; desktop shows 2 full + 1 partially clipped card, mobile 1 full + peek).
  2. Normalize to a cleaner gutter-aligned carousel (desktop 3 full 408px cards fit exactly 1280 with 28 gaps; mobile keep 260px cards with 24px inset and peek).
- **Recommendation:** Option 1 for visual fidelity to approved C1 frames (and it provides a consistent horizontal-scroll cue), implemented logically so EN and AR mirror cleanly.
- **Provisional assumption:** Option 1 — logical inset 80 desktop / 24 mobile from the section content inline-start; content clipped at inline-end; no stray slivers.
- **Impact:** changes initial card alignment/crop and visible card count; arrows/dots remain the same.

### D-M3 — AR Figma carousel anomalies (missing dots / slivers / clipped first card)

- **Question:** The C1 AR page frames physically clip the pagination dots (AR desktop: dots at x=1308 in a 1280 instance → completely invisible; AR mobile: dots at x=286–366 in a 350 instance → right side clipped) and the AR initial slide shows a stray 52px sliver of card 4 at the left plus the first card clipped 80px at the right. Should implementation mirror these Figma defects literally, or render a clean logical RTL mirror?
- **Options:**
  1. Clean logical RTL mirror: first card Faisal at inline-start (right), cards flow right→left, the active card is not clipped on its inline-start side, no stray sliver, all 3 desktop / 5 mobile dots visible and right-aligned at inline-start; drag/dots behave exactly as EN mirrored, using the shared hook.
  2. Literal reproduction of Figma AR physical clipping (missing/partial dots, left sliver, clipped first card).
- **Recommendation:** Option 1 — required for usable pagination/accessibility and a proper RTL design; treat Figma AR positions as an artifact of physical-left coordinates.
- **Provisional assumption:** Option 1.
- **Impact:** AR visual differs from the raw Figma AR frame (fixes missing dots/clipped active card); EN unaffected; RTL tests must verify dot alignment, visible active dot, card peek on the correct side, and pointer gesture.

### D-M4 — Desktop pagination count (3 dots for 5 cards)

- **Question:** Figma desktop shows **3 dots** while mobile shows **5 dots** for the same 5 coaches; desktop drag shifts the track one card per slide across 3 slide states (forward wrap), dots jump to the 3 page states.
- **Options:**
  1. Keep the verified desktop 3-dot page model (active dot = leading card page clamped 0–2) and mobile 5-dot single-card model (0–4) — matches Figma & existing Home Trainers display split.
  2. Use 5 dots on both breakpoints for one-to-one card pagination (diverges from verified desktop Figma).
- **Recommendation:** Option 1 (matches verified C1 frames; existing Home pattern already hides dots ≥4 on desktop).
- **Provisional assumption:** Option 1 — 3 desktop dots / 5 mobile dots.
- **Impact:** pagination semantics/labels and active-index math; little visual change.

### Evidence note — Arabic title line-height conflict (not blocking)

`DESIGN_SYSTEM.md` §3/§9 specifies Arabic display headings at line-height 1.18; this section’s verified AR frames use **1.25** (and 1.65 body/eyebrow). Recommend using the section-specific verified `1.25` for this title (matching the existing working-tree About `who-we-are` CSS which also uses 1.25) and leaving the global 1.18 token untouched. Owner may confirm during manual acceptance.

### Additional verification notes (no owner decision needed, but report)

- Shared `Button` AR arrow visual side must be verified against the AR frames (`←` left of `عرض المزيد`); fix in the shared primitive/scoped style if needed rather than forking.
- AR button label is specified as `Readex Pro SemiBold` (600), but the project loads Readex Pro 400/500/700; use the nearest loaded weight (likely 700) or propose loading 600 separately with owner approval. Report the substitution.
- No hover/pressed/disabled states exist in C1 for the button, cards, or dots; implementation adds accessible focus-visible and subtle hover motion as implementation decisions.

---

## 12. Acceptance criteria

- [ ] `05 Meet the expert` matches the C1 About frames in EN and AR at 1440px and 390px: section `bg/surface`, padding (120/80 desktop, 64/20 mobile), 56/28 gaps, header row/stack geometry, eyebrow/title/description copy and type sizes/families/weights/line-heights/colors, outline button dimensions/arrow, card dimensions/radius/type/badges, gradient overlays, dot geometry/count.
- [ ] Exact localized copy per §3.1 (including `تعرّف على`, `الخبير.`, `HIIT وتمارين وظيفية`, badge strings, `05 — COACHES` / `05 — المدربون`); no invented copy.
- [ ] Desktop shows the verified 2 full + clipped 3rd card / peek geometry (or approved D-M2 alternative); mobile shows 1 full + peek; badge hidden on mobile and visible on desktop; 3 dots desktop / 5 dots mobile (or approved D-M4 alternative).
- [ ] Carousel drag works with mouse and touch in LTR and RTL through the shared `useHorizontalDrag` and `scrollToInlineStart` only; wrap-around per prototype; RTL pointer-left→right advances; dot click jumps; active dot derived from inline-start card; no custom drag logic or duplicated RTL normalization.
- [ ] AR renders a clean logical RTL mirror with visible right-aligned dots and no Figma clipping/sliver defects (per D-M3), or owner-approved alternative; AR card names/roles right-aligned and not clipped; `HIIT` renders in correct order with Arabic.
- [ ] Dark/Light: section surface/text/accent tokens switch correctly; active dot lime→blue; cards keep fixed dark photo treatment + lime badges in both themes; EN/AR both checked.
- [ ] Shared `Button` reused for `See more`/`عرض المزيد` (no duplicate button); destination remains unbound until D-M1 approved; arrow side correct in AR.
- [ ] Local About images under `public/images/about/meet-the-expert/*.webp` resolve via `next/image` with `sizes`, localized alt, cover/center-top, existence guard; no Figma URLs; Home trainer assets unchanged.
- [ ] Optional section motion implemented (reveal/stagger/hover/dot transitions) with cleanup and full `prefers-reduced-motion` coverage; content visible without JS; no layout shift; no animation library added without approval.
- [ ] Accessibility: semantic section + single `h2` with two spans; carousel group/role labels localized; focusable viewport; dot buttons with localized labels/`aria-pressed`; keyboard reachable; visible focus outline preserved; reduced-motion navigation instant.
- [ ] No horizontal page scroll/overlap/clipping at 320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1440, 1920+ px; tablet/fluid header behaves intentionally; Arabic glyphs not clipped.
- [ ] Global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) mounted once via the shared locale layout when the About page is composed; no shell/Marquee duplication; this section sits between Video and Partners.
- [ ] `npm run lint`, `npx tsc --noEmit`, `npm run build` recorded; owner resolves D-M1–D-M4 and performs final manual acceptance.
