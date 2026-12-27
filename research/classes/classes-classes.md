# C1 Classes — 02 Classes (Schedule / Empty State) Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, or dependency changes).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-24.
**Handoff status:** Complete for research and assets. Implementation is blocked only by owner decisions in §11 (AR desktop header placement anomaly D-C1; tab/filter behavior and missing schedule data D-C2; View timetable/Timetable route destination D-C3).

**Authoritative rules:** `AGENTS.md`, `DESIGN_SYSTEM.md`. Global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must not be duplicated here. Every section requires intentional animation with reduced-motion support. No Concept 2/3 evidence, copy, or assets were inspected or used.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **Classes** page, **`02 Classes`** section only (schedule header, filter tabs/chips, dashed empty-state card with calendar icon, message, and View timetable button).
- Coverage: EN (LTR) / AR (RTL) × Desktop (1440) / Mobile (390) × Dark / Light.
- Layout, typography, copy, theme behavior, tab component states, prototype interactions, motion evidence, responsive/RTL plan, assets.

### 1.2 Out of scope

- All other Classes page sections (`00 Header`, `01 Hero`, `Marquee`, local `09 Final CTA`, `10 Footer`) — Hero/Marquee handoff is `classes-hero.md`; global shell/CTA/Footer out of scope.
- The separate **Timetable** page (only its flow frames are referenced as destinations).
- No horizontal dragging/carousel in this section; `use-horizontal-drag.ts` not applicable here.
- No class schedule rows/listings exist in this section's C1 frames (only empty state + tabs) — see §11 D-C2.
- No Concept 2/3 nodes/copy/assets/interactions; no Figma mutation, no source/config/dependency changes.

### 1.3 Evidence method

- Figma MCP `get_design_context`, `get_metadata`, `get_interaction_context` (detail), `get_motion_context` (recursive); read-only Plugin API (`use_figma`) for bounds, fills, borders, dash patterns, component variants/states, icon audit, typography.
- Duplicate Hi-Fi Classes frames on page `2:11`/`2:12` match flow frames.
- Calendar SVGs downloaded from official C1 `icon/calendar` layers and verified; temporary Figma asset URLs not recorded/used at runtime.
- Working tree: pre-existing uncommitted work preserved; this task added the two Classes handoffs + `public/images/classes/hero.webp`, `public/icons/classes/*`.

### 1.4 Frame / section node table

| Locale / viewport / theme | Classes page frame | `02 Classes` section | Section size | Header Row / Col / Title | Tabs (desktop) or Chips instance (mobile) | Empty card / Icon / Calendar / Button |
| --- | --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4251:2499` | `4251:2580` | 1440×880 | Row `4251:2581`; Col `4251:2582`; Title `4251:2584` | `4251:2587` (`Tabs`) | Card `4251:2596`; Icon `4251:2597`; calendar `4251:2598`; Button `4251:2602` |
| EN Desktop Light | `4251:2687` | `4251:2758` | 1440×880 | Row `4251:2759`; Col `4251:2760`; Title `4251:2762` | `4251:2765` (`Tabs`) | Card `4251:2774`; Icon `4251:2775`; calendar `4251:2776`; Button `4251:2780` |
| EN Mobile Dark | `4251:2855` | `4251:2914` | 390×607 | Row `4251:2915`; Col `4251:2916`; Title `4251:2918` | `4303:20947` (`Chips · All\|Today\|Tomorrow\|This week`) | Card `4251:2930`; Icon `4251:2931`; calendar `4251:2932`; Button `4251:2936` |
| EN Mobile Light | `4251:3023` | `4251:3072` | 390×607 | Row `4251:3073`; Col `4251:3074`; Title `4251:3076` | `4303:20956` (same Chips component) | Card `4251:3088`; Icon `4251:3089`; calendar `4251:3090`; Button `4251:3094` |
| AR Desktop Dark | `4252:2196` | `4252:2277` | 1440×921 | Row `4252:2278`; Col `4252:2279`; Title `4252:2281` | `4252:2284` (`Tabs`) | Card `4252:2293`; Icon `4252:2294`; calendar `4252:2295`; Button `4252:2299` |
| AR Desktop Light | `4252:2384` | `4252:2455` | 1440×921 | Row `4252:2456`; Col `4252:2457`; Title `4252:2459` | `4252:2462` (`Tabs`) | Card `4252:2471`; Icon `4252:2472`; calendar `4252:2473`; Button `4252:2477` |
| AR Mobile Dark | `4252:2552` | `4252:2611` | 390×637 | Row `4252:2612`; Col `4252:2613`; Title `4252:2615` | `4303:21266` (`Chips · هذا الأسبوع\|غدًا\|اليوم\|الكل`) | Card `4252:2627`; Icon `4252:2628`; calendar `4252:2629`; Button `4252:2633` |
| AR Mobile Light | `4252:2732` | `4252:2781` | 390×637 | Row `4252:2782`; Col `4252:2783`; Title `4252:2785` | `4303:21275` (same Chips component) | Card `4252:2797`; Icon `4252:2798`; calendar `4252:2799`; Button `4252:2803` |

Verified text IDs — EN Desktop Dark: eyebrow `4251:2583`; title `4251:2584` lines `4251:2585` (`TODAY &`)/`4251:2586` (`UPCOMING.`); tabs labels `4251:2589` All, `4251:2591` Today, `4251:2593` Tomorrow, `4251:2595` This week; empty message `4251:2601`; button label `4251:2603`, arrow `4251:2604`. EN Mobile Dark: eyebrow `4251:2917`; title lines `4251:2919`/`4251:2920`; empty message `4251:2935`; button label `4251:2937`, arrow `4251:2938`. AR Desktop Dark: eyebrow `4252:2280`; title lines `4252:2282`/`4252:2283`; physical tab labels: الكل `4252:2286` (active frame `4252:2285`), اليوم `4252:2288`, غدًا `4252:2290`, هذا الأسبوع `4252:2292`; empty message `4252:2298`; button label `4252:2300`, arrow `4252:2301`. AR Mobile Dark: eyebrow `4252:2614`; title lines `4252:2616`/`4252:2617`; message `4252:2632`; button label `4252:2634`, arrow `4252:2635`.

Mobile chip component set states (verified metadata):
- EN set **`Chips · All|Today|Tomorrow|This week`**: variants `4303:20903` Selected=All (305×47), `4303:20913` Selected=Today (305×47), `4303:20923` Selected=Tomorrow (305×47), `4303:20933` Selected=This week (306×47).
- AR set **`Chips · هذا الأسبوع|غدًا|اليوم|الكل`**: variants `4303:21252` Selected=الكل (272×47), `4303:21242` Selected=اليوم (272×47), `4303:21232` Selected=غدًا (271×47), `4303:21222` Selected=هذا الأسبوع (272×47).

Page context: Hero ends at 683/685 desktop (611/644 mobile); Marquee 145/88; `02 Classes` starts y=828 EN desktop, 830 AR desktop, 699 EN mobile, 732 AR mobile; page-local `09 Final CTA` follows. Global shell components remain mounted once by layout.

---

## 2. Desktop and Mobile specifications

All values **direct Figma measurements** unless marked Variable. Light/Dark share geometry.

### 2.1 Desktop (1440px)

| Property | Verified Figma specification |
| --- | --- |
| Section frame | EN 1440×**880**, AR 1440×**921**; bg `bg/base` (Variable); `padding: 120px 80px`; vertical flex gap **56px**; `items-start` EN / `items-end` AR. |
| Header Row | 1280 wide; height **130px EN / 165px AR**; horizontal flex `justify-content: space-between; align-items: flex-end`; single Col width **720px**, vertical flex gap **14px**. **EN:** Col at left (x=80 page), left aligned. **AR (verified Figma geometry):** Col box also at **left** (Row x=0..720, page x=80..800) with **right-aligned text** (`items-end`, text-right) — so title/eyebrow sit left-of-center, not at the page right edge; tabs are right-aligned and card spans full width. See §11 D-C1. |
| Eyebrow | EN `04 — SCHEDULE`: Space Grotesk Medium 13px / 150%, tracking 16%, authored uppercase, `accent/text`. AR `04 — الجدول`: Readex Pro Medium 13px / 165%, tracking 0, `accent/text`. |
| Title | 2 lines, Col gap 14. EN Archivo Black Italic **52px / 92%**, weight 900, uppercase: `TODAY &` in `text/primary`, `UPCOMING.` in `accent/text` (Title 720×96). AR Alexandria Black **52px / 125%**, weight 900: `حصص اليوم` in `text/primary`, `والقادمة.` in `accent/text` (Title 720×130); right aligned. |
| Tabs (desktop) | Single pill container: bg `bg/surface`, 1px border `border/subtle`, radius **999px**, padding **6px**, horizontal flex gap **8px**, items-start; measured EN **381×48** at page x=80, y=306 (left aligned); AR **346×48** at page x=1014..1360 (right aligned), y=341. Each chip: padding **20px 10px**, radius 999px, label **14px / 1.0** nowrap. Active chip: bg `accent/lime`, text `accent/on-lime`; EN label Roboto Bold, AR Readex Pro SemiBold. Inactive chips: transparent bg, text `text/secondary`; EN Roboto Medium, AR Readex Pro Medium. **In this Figma frame desktop tabs are plain `<div>` Frames with no click reactions** (see §6.2/D-C2). Logical order EN: `All`, `Today`, `Tomorrow`, `This week`; AR (right→left): `الكل`, `اليوم`, `غدًا`, `هذا الأسبوع`. |
| Empty-state Card | Width **1280px** (page x=80..1360); EN y=410, height **350px**; AR y=445, height **356px**. Background `bg/surface`; border **1px dashed `border/strong`** (dash pattern `[8, 8]`); radius **32px**; padding **72px**; vertical flex gap **20px**, align-items center; overflow hidden. |
| Calendar icon | Outer lime square **72×72**, bg `accent/lime`, radius **21.6px**, centered flex; inner official `icon/calendar` SVG **33.12×33.12** (stroke `#0C0C0C`, stroke-width 2 in its 33.12 viewBox); offset 19.4px within square. |
| Empty message | EN Roboto Medium **20px / 150%**, `text/primary`, centered: `No today or upcoming classes are scheduled yet.` AR Readex Pro Medium **20px / 165%**, `text/primary`, centered: `لا توجد حصص اليوم أو حصص قادمة مجدولة حتى الآن.` Full content width, natural wrap. |
| View timetable button | Outline pill anchor: transparent bg; **1.5px solid `text/primary`**; radius 999px; padding **16px 26px**; gap **10px**; label EN Roboto Bold **16px / 150%**, AR Readex Pro SemiBold **16px / 165%**; arrow 18px; color `text/primary`. EN visual: `View timetable` then `→` (right); AR visual: `←` left of `عرض الجدول`. Measured button 181×62 EN / 173×65 AR. No hover/pressed states in Figma. |

### 2.2 Mobile (390px)

| Property | Verified Figma specification |
| --- | --- |
| Section frame | EN 390×**607**, AR 390×**637**; bg `bg/base`; `padding: 64px 20px`; vertical flex gap **28px**; items-start EN / items-end AR. |
| Header Row / Col | Row/Col full width 350 at x=20; Row height **92px EN / 115px AR**; Col vertical gap 14; EN left aligned, AR right aligned. |
| Eyebrow | 13px; same styles/colors; EN lh 150%, AR lh 165%. |
| Title | EN Archivo Black Italic **32px / 92%** (`TODAY &` / `UPCOMING.`), 58px tall; AR Alexandria Black **32px / 125%** (`حصص اليوم` / `والقادمة.`), 80px tall; line 1 `text/primary`, line 2 `accent/text`. |
| Tabs / Chips (mobile) | Component instance `Chips · ...`; container bg `bg/surface`, 1px border `border/subtle`, radius 999px, padding **6px**, gap **8px**, height **47px**; EN width **305px** x=20 y=184 (left aligned); AR width **272px** x=98..370 y=207 (right aligned). Chips padding **12px 10px** (narrower than desktop 20px), radius 999px, label **13px / 1.0** nowrap. Active chip bg `accent/lime` text `accent/on-lime` (EN Roboto Bold 13, AR Readex Pro SemiBold 13); inactive text `text/secondary` (EN Roboto Medium, AR Readex Pro Medium). Logical order/labels same as desktop (`All/Today/Tomorrow/This week`; `الكل/اليوم/غدًا/هذا الأسبوع`). Mobile component states are interactive in prototype (§6.2). |
| Empty-state Card | Full width **350px**; EN y=259 height **284px**; AR y=282 height **291px**; bg `bg/surface`; 1px dashed `border/strong` (dash `[8,8]`); radius **32px**; padding **36px**; flex column gap **20px**, align center; overflow hidden. |
| Calendar icon | Outer lime square **56×56**, radius **16.8px**; inner official SVG **25.76×25.76** (stroke `#0C0C0C`, stroke-width 2 in its 25.76 viewBox); centered (offset 15.1px). |
| Empty message | EN Roboto Medium **17px / 150%**, `text/primary`, centered; AR Readex Pro Medium **17px / 165%**, `text/primary`, centered; same exact copy as desktop. |
| View timetable button | Same outline pill: 1.5px `text/primary`, radius 999, padding 16px 26px, gap 10, label 16px bold/semibold, arrow 18px; measured 181×62 EN / 173×65 AR; centered; EN label+→; AR ←+label. |

- Hidden/visible differences: none in copy; tabs/chips shrink padding/label from desktop (20px/14px) to mobile (12px/13px); card padding 72→36; icon 72→56 (calendar SVG 33.12→25.76); message 20→17px. No class listings appear at any breakpoint — only the empty state.

---

## 3. EN and AR differences (exact copy)

### 3.1 Exact copy

| Element | English | Arabic |
| --- | --- | --- |
| Eyebrow | `04 — SCHEDULE` | `04 — الجدول` |
| Title line 1 | `TODAY &` | `حصص اليوم` |
| Title line 2 | `UPCOMING.` | `والقادمة.` |
| Tab 1 (active default) | `All` | `الكل` |
| Tab 2 | `Today` | `اليوم` |
| Tab 3 | `Tomorrow` | `غدًا` |
| Tab 4 | `This week` | `هذا الأسبوع` |
| Empty-state message | `No today or upcoming classes are scheduled yet.` | `لا توجد حصص اليوم أو حصص قادمة مجدولة حتى الآن.` |
| Button label | `View timetable` | `عرض الجدول` |
| Button arrow | `→` (after label) | `←` (visually left of label) |

Notes:
- Keep Arabic exact wording/diacritics: `والقادمة.` (period), `غدًا` (tanween on alif), `هذا الأسبوع`, `لا توجد حصص اليوم أو حصص قادمة مجدولة حتى الآن.`, `عرض الجدول`.
- No class/schedule data strings exist beyond the empty message.

### 3.2 Typography / layout differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Header placement | Col at left (x=80..800 page), text left aligned. | Figma: Col box at left (x=80..800 page), text right aligned (title/eyebrow end at x=800, left-of-center); see D-C1. Tabs right aligned; card full width. |
| Eyebrow/title | Space Grotesk Medium 13/1.5 tracking 16%; Archivo Black Italic 52/0.92 desktop, 32/0.92 mobile; uppercase. | Readex Pro Medium 13/1.65 tracking 0; Alexandria Black 52/1.25, 32/1.25; no uppercase. |
| Tabs | Width 381 desktop / 305 mobile; Roboto Bold active / Medium inactive; 14px desktop / 13px mobile. | Width 346 desktop / 272 mobile; Readex Pro SemiBold active / Medium inactive; same sizes; logical order الكل → هذا الأسبوع displays right-to-left with الكل active at right. |
| Tabs alignment | Left aligned (x=80 desktop, x=20 mobile). | Right aligned (ends at page 1360 desktop / 370 mobile). |
| Empty card | Full width 1280 desktop / 350 mobile; centered content; height 350 desktop / 284 mobile. | Same; height 356 desktop / 291 mobile. |
| Empty message | Roboto Medium 20/1.5 desktop, 17/1.5 mobile; centered. | Readex Pro Medium 20/1.65 desktop, 17/1.65 mobile; centered. |
| Button | Roboto Bold 16/1.5, arrow 18 `→` after label. | Readex Pro SemiBold 16/1.65, arrow `←` leading left of label; measured 173px wide vs 181 EN (height 65 vs 62 due to lh/metrics). |
| Section height | 880 desktop / 607 mobile. | 921 desktop / 637 mobile. |

---

## 4. Dark and Light differences

Section follows global tokens; icon lime square/black glyph fixed; active chip lime fixed.

| Element | Dark | Light | Token / type |
| --- | --- | --- | --- |
| Section bg | `#0c0c0c` | `#f4f4f1` | `bg/base` Variable |
| Eyebrow / title line 2 | `#d3fe31` | `#0052cc` | `accent/text` |
| Title line 1 | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Tabs container bg / border | `#161616` / `#2a2a2a` | `#ffffff` / `#e0e0da` | `bg/surface` / `border/subtle` |
| Active chip bg / text | `#d3fe31` / `#0c0c0c` | same | `accent/lime` / `accent/on-lime` |
| Inactive chip text | `#b5b5b5` | `#4a4a4a` | `text/secondary` |
| Card bg | `#161616` | `#ffffff` | `bg/surface` |
| Card dashed border | `#3d3d3d` | `#c9c9c2` | `border/strong`; 1px dashed `[8,8]` |
| Icon square | `#d3fe31` | same | `accent/lime` |
| Calendar SVG stroke | `#0C0C0C` | same | direct SVG (fixed) |
| Empty message | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Button border/text | `#fcfcfc` | `#0c0c0c` | `text/primary`; transparent bg |

- Verified via EN/AR Light node fills: section `#f4f4f1`, tabs `#ffffff` + `#e0e0da`, card `#ffffff` + dashed `#c9c9c2`, button stroke `#0c0c0c`, title line 2/eyebrow `#0052cc`. Geometry/copy identical.

---

## 5. Layout and typography

### 5.1 Token vs direct measurements

| Item | Classification | Value |
| --- | --- | --- |
| Section/card/tabs/text/borders | Variables | `bg/base`, `bg/surface`, `border/subtle`, `border/strong`, `accent/lime`, `accent/on-lime`, `accent/text`, `text/primary`, `text/secondary` |
| Card radius | Direct | 32px (not `radius/lg` 28) |
| Card dashed border | Direct | 1px dashed, dash [8,8] |
| Card padding / gap | Direct | 72px desktop / 36px mobile; gap 20px |
| Icon square sizes/radius | Direct | 72px/radius 21.6 desktop; 56px/radius 16.8 mobile; SVG 33.12/25.76 |
| Tabs container/chip | Direct | pad 6px, gap 8px, radius 999; chip pad 20×10 desktop / 12×10 mobile; label 14/13px |
| Section padding/gaps | Direct | 120px 80px desktop (gap 56); 64px 20px mobile (gap 28) |
| Header Col width | Direct | 720px desktop / 100% mobile; Col gap 14 |
| Button | Direct | padding 16×26, 1.5px border, radius 999, gap 10, label 16, arrow 18; sizes 181×62 EN / 173×65 AR |

### 5.2 Typography summary

| Element | EN desktop | EN mobile | AR desktop | AR mobile |
| --- | --- | --- | --- | --- |
| Eyebrow | Space Grotesk Medium 13/1.5, .16em | same | Readex Pro Medium 13/1.65, 0 | same |
| Section title | Archivo Black Italic 52/.92 | 32/.92 | Alexandria Black 52/1.25 | 32/1.25 |
| Tab labels | Roboto Bold/Medium 14/1.0 | 13/1.0 | Readex Pro SemiBold/Medium 14/1.0 | 13/1.0 |
| Empty message | Roboto Medium 20/1.5 | 17/1.5 | Readex Pro Medium 20/1.65 | 17/1.65 |
| Button | Roboto Bold 16/1.5 + arrow 18 | same | Readex Pro SemiBold 16/1.65 + arrow 18 | same |

---

## 6. Components and interactions

### 6.1 Reuse / component shape

- **Global shell:** mounted once by layout; never duplicate here. No Marquee in this section (Hero owns it).
- **Section:** suggested `src/components/classes/classes-schedule.tsx` (server data/copy) + `schedule-tabs.tsx` (`"use client"` filter tabs) + `classes-schedule.module.css`; optional reveal wrapper. No shared card/tab component exists; build section-specific accessible tab buttons.
- **Tabs/chips:** implement all four filters as a unified accessible control at every breakpoint (real `<button type="button">` chips, logical order, `aria-pressed` or tablist semantics with keyboard support), despite Figma desktop tabs being inert divs and only mobile chips being interactive. Visual match to both desktop (padding 20×10, 14px) and mobile (12×10, 13px) via CSS; selected chip lime/on-lime active label bold/semibold; inactive secondary medium. Selecting changes active state only; no alternate content exists in Figma (see D-C2).
- **Button:** reuse shared `Button` primitive (`variant="outline"`, `direction`, `label`, `showArrow`, optional `href` provisional) with scoped padding/outline overrides; verified AR arrow visual side (`←` left of `عرض الجدول`) — verify shared RTL Button placement and fix shared/scoped if needed without forking.
- **Calendar icon:** official SVG asset inside lime square; icon decorative `aria-hidden` (message conveys state).
- **Empty card:** semantic section/region; icon decorative; message text real; button focusable.

### 6.2 Verified interactions and motion

- **View timetable / عرض الجدول button:** `ON_CLICK` → `NAVIGATE_TO` Timetable page flow frame, DISSOLVE, EASE_OUT, 0.35s, resetScrollPosition true. Destinations: EN desktop dark `4251:3171`, EN desktop light `4251:3377`, EN mobile dark `4251:3563`, EN mobile light `4251:3746`, AR desktop dark `4252:2880`, AR desktop light `4252:3086`, AR mobile dark `4252:3272`, AR mobile light `4252:3467`.
- **Mobile Chips interactions (verified):**
  - EN mobile: from Selected=All (`4303:20903`), inactive chips click → `CHANGE_TO` Today variant `4303:20913`, Tomorrow `4303:20923`, This week `4303:20933`; each variant's chips similarly CHANGE_TO other selected variants with `SMART_ANIMATE`, EASE_OUT, **0.25s**. States: All/Today/Tomorrow/This week.
  - AR mobile: from Selected=الكل (`4303:21252`), click chips → `CHANGE_TO` اليوم `4303:21242`, غدًا `4303:21232`, هذا الأسبوع `4303:21222`; same SMART_ANIMATE EASE_OUT 0.25s transitions. State ids match `4303:21222` (هذا الأسبوع), `4303:21232` (غدًا), `4303:21242` (اليوم), `4303:21252` (الكل).
  - These chip interactions only swap the selected chip visual state; no alternate class listing/message variants exist in Figma. All chips remain visible; card content/empty message is unchanged across states.
- **Desktop Tabs interactions:** none. Desktop `Tabs` are plain Frames/divs with no ON_CLICK reactions; only mobile components are interactive.
- **Other interactions:** Hero Home breadcrumb (Hero handoff); no reactions on empty card/icon/message/heading.
- **Motion data:** `get_motion_context` returned `nodes: []` for all 8 Classes section roots → **no Figma motion** for this section. Implementer-owned animation per owner rule: e.g., header reveal + tabs/message/icon subtle staggered entrance, chip selection transition ~0.25s EASE_OUT-style (motion/color), button hover; keep content visible without JS, transform/opacity based, reduced motion static, cleanup listeners/observers, no dependency added. Mark as implementation motion, not Figma motion.
- **Accessibility:** section `<section aria-labelledby>`; single section `h2`; filter chips as real buttons with accessible state (`aria-pressed` or tablist with `aria-selected` + arrow-key navigation) and focus-visible; card message announce/region; icon decorative; button keyboard/focus; contrast in both themes; reduced-motion static; focus-visible global lime outline preserved.

---

## 7. Asset inventory with verified local paths

| Local path | Purpose / Figma slot | Figma evidence | Verified actual file | Notes |
| --- | --- | --- | --- | --- |
| `public/icons/classes/calendar-desktop.svg` | Empty-state calendar icon (desktop ≥768, displayed 33.12×33.12 inside 72×72 lime square) | Official C1 `icon/calendar` component (`4251:2598` etc; image fills `1ced34526282a8b3.svg` EN / `9310650c013e1b8a.svg` AR, identical artwork) | SVG, viewBox `0 0 33.12 33.12`, 658 bytes, stroke `#0C0C0C` width 2, round caps/joins | Same SVG content for EN and AR desktop, both themes. |
| `public/icons/classes/calendar-mobile.svg` | Empty-state calendar icon (mobile ≤767, displayed 25.76×25.76 inside 56×56 lime square) | Official C1 `icon/calendar` (`4251:2932` etc; `ed96cb97512c7463.svg` EN / `68e746dc3cf28c0e.svg` AR) | SVG, viewBox `0 0 25.76 25.76`, 691 bytes, stroke `#0C0C0C` width 2, round caps/joins | Same content EN/AR mobile; separate file preserves exact stroke ratio at mobile size. |

- **No photographic assets** in this section. Hero photo asset belongs to `classes-hero.md` (`public/images/classes/hero.webp`).
- No Riyal/other icons; arrows/ampersand are text. No missing assets.

---

## 8. Responsive behavior

Figma 1440/390 only; derived plan (non-token), exact at reference widths (except D-C1 owner confirmation on AR desktop header).

| Range | Header | Tabs | Empty card / type |
| --- | --- | --- | --- |
| ≥ 1440 (wrapper max 1440) | `padding: 120px 80px`; gap 56; Row 1280; Col 720; EN left; AR verified left-block/right-text per D-C1; Title 52px | Exact desktop: container pad6 gap8; chip pad 20×10, 14px; EN width 381 x=80; AR width 346 right-aligned | Card full width 1280; height content-driven (~350/356 at Figma); padding 72; icon 72/radius21.6 + SVG 33.12; message 20; button same; radius 32 |
| 1100–1439 (fluid desktop) | Inline padding `clamp(40px, 5.55vw, 80px)`; block 120; gap 56; Title `clamp(40px, 3.62vw, 52px)`; Col width `min(720px, 60%)` / responsive | Keep pill single row, auto width; chips pad clamp(16px,1.4vw,20px) ×10; label 14 | Card padding `clamp(48px, 5vw, 72px)`; icon 72; message 20; button; card height content-driven |
| 768–1099 / ≤1023 (tablet derived) | `padding: 80px 40px`; gap 40; full-width header stacked; EN left / AR right (recommended logical for tablet; D-C1 applies desktop 1440 reference); Title `clamp(36px, 4.5vw, 44px)` | Pill auto width; chip pad 16×10, label 14; left/right aligned per locale; wrap/scroll if needed | Card padding 48; icon 64–72; message 18–20; radius 32; button unchanged |
| ≤ 767 (mobile reference 390) | Exact: `padding: 64px 20px`; gap 28; Row/Col full width; Title 32 (.92/1.25); EN left / AR right | Exact mobile: container pad6 gap8; chip pad 12×10; label 13; EN 305 left (x=20); AR 272 right (x=98..370); total height 47 | Exact: card 350 wide, padding 36, gap 20, radius 32, dashed border; icon 56/radius16.8 + SVG 25.76; message 17; button outline 16/18 padding16/26 |
| ≤ 360 (narrow guard) | Same mobile; title `clamp(28px, 8.2vw, 32px)`; ensure Arabic wraps safely | At 320 inner width 280: EN tabs 305 would overflow → shrink chip padding to 10px, gap 6, label 12px (≈270px) and/or `max-width:100%; overflow-x:auto` hidden scrollbar with focusable container; AR 272 fits 280. Keep all four chips usable/keyboard accessible; no page-level horizontal scroll | Card 280 wide; padding 24; message 16; icon 56; button width ~181 fits 232 inner; card height grows naturally; no clipping of Arabic descenders |

- Avoid fixed heights at responsive widths where text wraps; card height can grow (Figma fixed ~350/284 only at reference). Keep dashed border/radius/overflow visible focus outlines (avoid `overflow:hidden` clipping focus ring of button—use inner padding).

---

## 9. RTL requirements

- `dir="rtl"`; logical CSS. AR title/eyebrow/message right/center per frame; AR desktop header follows D-C1 (literal left-block/right-aligned text vs logical right-aligned mirror).
- **Tabs logical order:** DOM [الكل, اليوم, غدًا, هذا الأسبوع]; under RTL, الكل appears rightmost active, then اليوم, غدًا, هذا الأسبوع leftward (matches AR screenshots). Tabs container right aligned (desktop ends x=1360; mobile x=98..370). Active chip Arabic Readex Pro SemiBold 14/13; inactive Readex Pro Medium; labels no uppercase/tracking.
- **Empty card:** full width centered; icon lime square centered (black calendar stroke fixed); message Readex Pro Medium 20/17px lh 1.65 centered; button `عرض الجدول` with arrow `←` visually left of label (logical DOM label then arrow at inline-end; verify shared Button RTL or scoped order); text primary; border/focus tokens.
- **Typography:** AR eyebrow Readex Pro Medium 13/1.65 tracking 0; title Alexandria Black 52/32 lh 1.25 right aligned; keep `والقادمة.` period and `غدًا` tanween; no italic/uppercase/negative tracking; ensure glyphs `حصص اليوم`/`والقادمة.` not clipped (natural wrapping; no fixed height clipping).
- **Mixed content:** AR has digits in `04 — الجدول`; no Latin abbreviations except none; keep digits/dash bidi-safe. EN `TODAY &` ampersand stays.
- **Motion in RTL:** implementer-owned reveal stagger follows logical DOM; chip selection animation direction-neutral; no clipping; reduced-motion static.
- Verify EN/AR independently at 390, 768, 1024, 1440, 1920+ in both themes.

---

## 10. Implementation notes

- **Suggested files:** `src/components/classes/classes-schedule.tsx` (server: copy, layout), `schedule-tabs.tsx` (`"use client"`: accessible filter chips state), `classes-schedule.module.css`. Compose after Hero/Marquee; global CTA/footer remain from layout (do not duplicate).
- **Tokens/CSS:** `bg-base`, `bg-surface`, `border-subtle`, `border-strong`, `accent-lime`, `accent-on-lime`, `accent-text`, `text-primary`, `text-secondary`; scope direct values (radius 32, padding 72/36, dash 8 8, icon sizes/radii 21.6/16.8, tabs/chips paddings/labels, type sizes, button padding/border) in module; `:global(html[lang="ar"])` overrides; logical properties.
- **Tabs implementation:** unified real buttons all breakpoints; state selectedIndex initial 0 (`All`/`الكل`); on select update chip visuals with ~0.25s EASE_OUT-style color/background transition (respect reduced motion); no alternate content exists → keep same empty message for every tab (provisional; D-C2); accessible labels, `aria-pressed` (or tablist roles + arrow-key support), focus-visible.
- **Button:** reuse shared `Button` outline (`showArrow`, `direction`, `label`) with scoped class; until Timetable route approved (D-C3) render visible unbound/callback `<button type="button">` (no dead href). AR arrow visual order verify.
- **Calendar icons:** `<Image src="/icons/classes/calendar-desktop.svg">` / mobile variant via CSS `<picture>` or `<Image>` sized 33.12/25.76, `aria-hidden` decorative; white? black SVG already #0C0C0C; do not recolor; ensure circle lime square.
- **Card border:** CSS `border: 1px dashed var(--border-strong)` (Figma dash [8,8]; default CSS dashed approximation acceptable; or SVG/background pattern if exact dash needed).
- **Motion:** implementer-owned header/tabs/card reveal + chip select transition; CSS + minimal client state; reduced-motion short/static; cleanup timers; no new dependency.
- **Do not touch:** shared shell/Navbar/Footer/GlobalCTA/Marquee, Hero/Marquee handoff files or other pages/sections, concurrent work; no fake routes/preview; no runtime Figma URLs; no new deps.
- **Verification:** lint/tsc/build; browser 320–1920+ × EN/AR × Dark/Light; tab keyboard/focus/aria; button focus; dashed card/icon rendering; reduced motion; no overflow/clipping; shell once on composed page.

---

## 11. Unresolved owner decisions

### D-C1 — AR desktop header placement anomaly

**Verified:** AR Desktop Dark/Light `02 Classes` header Col (720px) sits at Row x=0..720 (page x=80..800, left side) with **right-aligned text**, so the title ends at page x=800 (left-of-center) while tabs are right-aligned at page x=1014..1360 and the card spans full width. EN header Col is left at x=80..800 with left-aligned text. Feature context: section `items-end` in AR; Col auto-layout direction in Figma appears unmirrored (likely artifact), but the frame is the approved C1 reference.
- **Options:**
  1. **Recommended for C1 fidelity:** reproduce verified Figma AR desktop geometry (Col block left x=80..800 with right-aligned text; tabs right-aligned; card full width), isolated in CSS so switching later is trivial.
  2. Logical RTL mirror: Col block at right (x=640..1360 page) with right-aligned text at page right margin, tabs right-aligned; more conventional RTL but diverges from the raw AR Figma placement.
  3. Center header across the page in both locales (new design; requires owner approval for EN too).
- **Recommendation:** Option 1 for literal C1 parity (matches verified AR frame screenshots), unless owner judges the Figma placement unintended, in which case Option 2.
- **Provisional assumption:** Option 1 (isolated CSS rule for AR desktop header alignment).
- **Impact:** AR desktop header horizontal position only; EN/mobile unaffected; no copy/typography change.

### D-C2 — Filter tabs behavior + missing class schedule data

**Verified:** Desktop Tabs are static divs with **no** prototype reactions; mobile Chips are interactive component instances with 4 selected states (`Selected=All/Today/Tomorrow/This week`; AR equivalents) switching with `SMART_ANIMATE`, EASE_OUT, 0.25s; ONLY the selected chip visual changes — there are no filtered class list variants, no other messages, and no class schedule rows anywhere in the Classes page frames. The only content state is the empty message (`No today or upcoming classes are scheduled yet.` / Arabic) + View timetable CTA.
- **Options:**
  - **A (recommended provisional):** Implement unified interactive filter tabs at all breakpoints (real buttons, accessible state, 0.25s selection transition) but keep the single empty-state message for every filter because C1 exposes no schedule/filtered content. Do not invent classes.
  - **B:** Match Figma literally — desktop tabs are decorative/inert text, mobile chips interactive (inconsistent semantics/keyboard behavior; not recommended).
  - **C:** Owner supplies verified class schedule/filtered data and per-filter messages to populate real listings (requires content + interactions; not in C1).
- **Recommendation:** A now; upgrade to C when schedule data is owner-approved.
- **Provisional assumption:** A (tabs change selected state only; static empty message).
- **Impact:** interactivity/content; no visual difference from Figma initial state. If C, section becomes a real schedule list and needs new data/rules.

### D-C3 — View timetable destination / Timetable route + Classes route

**Verified:** Both locales' View timetable button navigate to Timetable page flow frames (`4251:3171` EN desktop dark, `4251:3377` EN desktop light, `4251:3563` EN mobile dark, `4251:3746` EN mobile light, `4252:2880` AR desktop dark, `4252:3086` AR desktop light, `4252:3272` AR mobile dark, `4252:3467` AR mobile light). Current repo has no Classes/Timetable routes (only Home plus concurrent About/Services work).
- **Options:** (a) **recommended** keep button visible as accessible unbound/callback-driven control (optional `onViewTimetable` prop) until Timetable route exists; (b) add Timetable route/pages now (out of scope); (c) placeholder/fake route (not allowed).
- **Recommendation:** (a).
- **Provisional assumption:** (a) no `href`/dead link.
- **Impact:** navigation/semantics only; visual unchanged.

### Evidence notes (not decisions)

- **Arabic title line-height:** verified AR frames use 1.25 for 52/32px title (vs generic 1.18) and 1.65 for Readex body/eyebrow/chip labels; implement section-specific verified values; keep global token unchanged.
- **Calendar icon:** desktop/mobile exported SVGs have different viewBoxes (33.12 vs 25.76) both with stroke-width 2; local files preserve exact Figma artwork; icon stays black (`#0C0C0C`) on lime square in both themes.
- **Section numbering:** eyebrow reads `04 — SCHEDULE` / `04 — الجدول`; keep as authored.
- **Empty card border:** 1px dashed, dash pattern [8,8], `border/strong`; radius 32 direct (not `radius/lg` 28).

---

## 12. Acceptance criteria

- [ ] `02 Classes` matches C1 at 1440/390 EN/AR Dark/Light: section bg `bg/base`, padding 120/80 desktop & 64/20 mobile, gap 56/28, header Col 720, eyebrow 13px, title 52/32px lines primary+accent, exact copy per §3.1 (including `غدًا`, `والقادمة.`, full Arabic message/button), section heights 880/921 desktop and 607/637 mobile at reference widths.
- [ ] Desktop tabs: surface pill container pad6 gap8 radius999 border subtle; chips pad 20×10, label 14px bold/medium; active chip lime/on-lime; EN width 381 left, AR width 346 right; logical order; unified interactive buttons per D-C2 with accessible state/keyboard/focus.
- [ ] Mobile chips: exact pad 12×10, label 13px, height 47; EN 305 left x20, AR 272 right; selected state switches with ~0.25s transition; shared accessibility behavior; no layout shift.
- [ ] Empty card: width full container, surface bg, 1px dashed `border/strong` [8,8], radius 32; padding 72 desktop / 36 mobile; gap 20; icon square 72/radius21.6 + calendar SVG 33.12 desktop, 56/radius16.8 + SVG 25.76 mobile; message 20/17px medium centered per locale; button outline 1.5px text-primary padding16/26 gap10 label16 arrow18, EN label→ / AR ←label; AR/EN copies exact; no missing/broken icon assets.
- [ ] Dark/Light tokens per §4 (Light bg `#f4f4f1`, surface `#ffffff`, subtle border `#e0e0da`, dashed `#c9c9c2`, accent `#0052cc`, primary `#0c0c0c`; active lime/on-lime fixed; calendar stroke fixed black; both themes/locales checked).
- [ ] Interactions: View timetable per D-C3 (no dead links/fake route); mobile/desktop tabs per D-C2; no other unintended controls; keyboard reachable/focus-visible; AR button arrow visual correct.
- [ ] AR desktop header placement per D-C1 (provisional literal Figma left-block/right-text); AR mobile header/card right/center aligned; tabs right aligned; empty card centered; no Arabic glyph clipping; EN unaffected.
- [ ] Motion: intentional Implementer-owned reveal/chip transition/hover treatment present (not static), reduced-motion static/short, cleanup/console clean, no new dependency, no Figma motion claimed.
- [ ] Responsive: no horizontal page scroll/overlap/clipped text at 320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1440, 1920+; narrow guard keeps tabs usable and card fitting; tablet/fluid rules intentional.
- [ ] Accessibility: section labelled, single `h2`, filter buttons accessible states & keyboard, decorative icon hidden, card message accessible, button focus, contrast both themes, reduced motion.
- [ ] Global shell mounted once via shared layout when page composed; no duplication in section; Hero/Marquee remains per separate handoff.
- [ ] `npm run lint`, `npx tsc --noEmit`, `npm run build` recorded; owner resolves D-C1–D-C3 and performs final manual acceptance.
