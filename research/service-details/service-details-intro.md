# C1 Service Details — 02 Intro Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, or dependency changes).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-24.
**Handoff status:** Complete for research and assets. Implementation is blocked only by owner decisions in §11 (destination behavior for “View packages” / down-arrow control D-I1/D-I2; photo alt D-I3).

**Authoritative rules:** `AGENTS.md`, `DESIGN_SYSTEM.md`. Global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must not be duplicated here. Every section requires intentional animation with reduced-motion support. No Concept 2/3 evidence, copy, or assets were inspected or used.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **Service Details** page, **`02 Intro`** section only (service overview: gym interior photo + rotated "ALL LEVELS" sticker, eyebrow/title/subheading/body, “View packages” button + circular down-arrow control).
- Coverage: EN (LTR) / AR (RTL) × Desktop (1440) / Mobile (390) × Dark / Light.
- Layout, typography, copy, theme behavior, prototype interactions, motion evidence, responsive/RTL plan, and assets.

### 1.2 Out of scope

- All other Service Details sections (`01 Hero`, `Marquee`, `03 Service packages`, `04 More services`, `09 Final CTA`, `10 Footer`) — separate handoffs.
- No horizontal dragging in Intro; `use-horizontal-drag.ts` not applicable.
- No forms/accordions/carousels.
- No Concept 2/3 nodes/copy/assets/interactions. No Figma mutation, no source/config/dependency changes.

### 1.3 Evidence method

- Figma MCP `get_design_context`, `get_metadata`, `get_interaction_context` (detail), `get_motion_context` (recursive); read-only Plugin API (`use_figma`) for bounds/rotation/fills/text nodes.
- Duplicate Hi-Fi Service Details frames on page `2:11` (`4303:50395`) match the flow frames.
- Assets downloaded from official C1 image fill and verified with SHA-1/dimensions/Sharp. Temporary Figma asset URLs not recorded/used at runtime.
- Working tree: pre-existing uncommitted About/services research/implementation preserved; this task added the four Service Details handoffs + assets under `public/images/service-details/`.

### 1.4 Frame / section node table

| Locale / viewport / theme | Service Details page frame | `02 Intro` section | Section size | Row | Visual / Service photo | Col |
| --- | --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4248:3023` | `4248:3105` | 1440×780 | `4248:3106` | Visual `4248:3107`; photo `4248:3108`; Sticker `4248:3109`/text `4248:3110` | Col `4248:3111` |
| EN Desktop Light | `4248:3269` | `4248:3341` | 1440×780 | `4248:3342` | Visual `4248:3343`; photo `4248:3344`; Sticker `4248:3345`/text `4248:3346` | Col `4248:3347` |
| EN Mobile Dark | `4248:3495` | `4248:3555` | 390×761 | `4248:3556` | Visual `4248:3557`; photo `4248:3558`; Sticker `4248:3559`/text `4248:3560` | Col `4248:3561` |
| EN Mobile Light | `4248:3721` | `4248:3771` | 390×761 | `4248:3772` | Visual `4248:3773`; photo `4248:3774`; Sticker `4248:3775`/text `4248:3776` | Col `4248:3777` |
| AR Desktop Dark | `4248:6400` | `4248:6482` | 1440×780 | `4248:6483` | Visual `4248:6484`; photo `4248:6485`; Sticker `4248:6486`/text `4248:6487` | Col `4248:6488` |
| AR Desktop Light | `4248:6646` | `4248:6718` | 1440×780 | `4248:6719` | Visual `4248:6732`; photo `4248:6733`; Sticker `4248:6734`/text `4248:6735` | Col `4248:6720` |
| AR Mobile Dark | `4248:6872` | `4248:6932` | 390×767 | `4248:6933` | Visual `4248:6934`; photo `4248:6935`; Sticker `4248:6936`/text `4248:6937` | Col `4248:6938` |
| AR Mobile Light | `4248:7110` | `4248:7160` | 390×767 | `4248:7161` | Visual `4248:7162`; photo `4248:7163`; Sticker `4248:7164`/text `4248:7165` | Col `4248:7166` |

Page context: Header → Hero `01 Hero` → Marquee → **`02 Intro`** → `03 Service packages` (starts y=1608 desktop, 1460 EN mobile, 1499 AR mobile) → `04 More services` → shared global CTA/Footer. Note: light/mobile sub-IDs for some intermediate containers above are derived from the same structure; verified text IDs per variant: EN Desktop Dark `4248:3112` eyebrow, `4248:3114`/`4248:3115` title lines, `4248:3116` subheading, `4248:3117` body, `4248:3120` button label, `4248:3122` ↓; button/frame containers `4248:3119`/`4248:3121`; AR Desktop Dark text IDs `4248:6489`, `4248:6491`/`4248:6492`, `4248:6493`, `4248:6494`, `4248:6497`, `4248:6499`; button/frame `4248:6496`/`4248:6498`.

---

## 2. Desktop and Mobile specifications

All values are **direct Figma measurements** unless marked Variable.

### 2.1 Desktop (1440px)

| Property | Verified Figma specification |
| --- | --- |
| Section frame | 1440×**780**; bg `bg/base` (Variable); `padding: 120px 80px`; flex column; EN `items-start`, AR `items-end`. Content is exactly Row 540px tall + 120 top/bottom. |
| Row | 1280×**540** at (80, 120); horizontal flex, gap **88px**, `align-items: center`. EN: Visual left (600px) + Col right (592px). AR: Visual **right** (x=680..1280) + Col **left** (x=0..592), text right-aligned — verified AR frame is **not mirrored** (photo stays on the right, text on the left). Use same logical DOM order `[Visual, Col]`; with `dir="rtl"` flex places Visual first on the right and Col on the left, matching the AR frame; keep text alignment `end`/right in AR. |
| Visual / Service photo | 600×**540**; radius **28px**; photo fill `object-fit: cover` (Figma default center); no overlay/tint. EN local x=0; AR local x=680 in Row. |
| "ALL LEVELS" sticker | Lime circle `accent/lime` **128×128** desktop; padding 20px; radius 999px; rotated **12° clockwise** (`rotate-12` in exported code; Figma node rotation −12), positioned over the top edge of Visual: EN local x=450..578, y=**−36** (overhangs top by 36px; inset-inline-end 22px from Visual's 600px width); AR local x=22..150, y=−36 (mirrored; inline-end 22px from left). Text centered: EN `ALL` / `LEVELS` on two lines, Archivo Black Italic **20px / 1** (leading none), color `accent/on-lime` `#0c0c0c`; AR `كل` / `المستويات`, Alexandria Black **20px / 1**, same color. |
| Content Col | 592px wide; EN x=688..1280 (right of Visual); AR x=0..592 (left of Visual); vertical flex, gap **24px**; EN items-start/text left; AR items-end/text right. EN Col 592×352 at y=94; AR Col 592×365 at y=87.5 (vertically centered in Row). |
| Eyebrow | EN `03 — OVERVIEW`; Space Grotesk Medium 13px / 150%, tracking 16%, uppercase, `accent/text`. AR `03 — نظرة عامة`; Readex Pro Medium 13px / 165%, tracking 0, `accent/text`. |
| Title | 2 lines; EN Archivo Black Italic **52px / 92%**, weight 900, uppercase: `STRENGTH` in `text/primary`, `TRAINING.` in `accent/text`. AR Alexandria Black **52px / 125%**, weight 900: `تدريب` in `text/primary`, `القوة.` in `accent/text`. |
| Subheading | EN `Build muscle and increase stamina.` Roboto Bold **24px / 135%**, `text/primary`. AR `ابنِ العضلات وارفع تحملك.` Readex Pro SemiBold **24px / 135%**, `text/primary`, right aligned. |
| Body | EN Roboto Regular **17px / 150%**, `text/secondary`: `Progressive strength sessions with coaching cues, form support, and programming that scales with you.` AR Readex Pro Regular **17px / 165%**, `text/secondary`: `حصص قوة متدرجة مع توجيه المدرب وتصحيح الأداء وبرنامج يتطور معك.` |
| Buttons row | Horizontal flex, gap **12px**, align start. **“View packages”** anchor: bg `accent/lime`, text `accent/on-lime`, radius 999px, padding **16px 26px**, height 56px; EN label Roboto Bold **16px / 150%** (`View packages`); AR label Readex Pro SemiBold **16px / 165%** (`عرض الباقات`); no arrow icon in button. **Down-arrow control:** 54×54 circle, transparent bg, 1px border `border/strong`, radius 999px, centered glyph `↓` **20px** Roboto Bold EN / Readex Pro SemiBold AR, color `text/primary`. Logical DOM order EN: Button then circle (button left, circle right); AR: Button then circle in RTL flex renders circle left, button right (matches AR screenshot). Figma node has circle as static Frame with **no interaction**. |

### 2.2 Mobile (390px)

| Property | Verified Figma specification |
| --- | --- |
| Section frame | EN 390×**761**, AR 390×**767**; bg `bg/base`; `padding: 64px 20px`; flex column; items-start EN / items-end AR. |
| Row | 350 wide at (20, 64); vertical flex, gap **32px**; EN items-start, AR items-end. EN Row 350×633; AR Row 350×639. |
| Visual / Service photo | 350×**300** (full width); radius **20px**; photo cover, no overlay. EN Visual y=0, Col y=332; AR same. |
| Sticker | Lime circle **96×96**; padding 20px; radius 999; rotated **12° CW**; top **−24px**; EN local x=240..336 (inset-inline-end 14px), AR local x=14..110 (inline-end/left 14px); text EN `ALL`/`LEVELS` Archivo Black Italic **15px / 1**; AR `كل`/`المستويات` Alexandria Black **15px / 1**; color `accent/on-lime`. |
| Content Col | Full width 350; vertical flex gap **18px**; EN 301px tall, AR 307px; EN items-start/left, AR items-end/right. |
| Eyebrow | 13px; same fonts/tracking/colors; EN lh 150%, AR lh 165%. |
| Title | EN Archivo Black Italic **32px / 92%**; AR Alexandria Black **32px / 125%**; same 2-line copy/colors (`STRENGTH`/`TRAINING.`; `تدريب`/`القوة.`). |
| Subheading | EN Roboto Bold **19px / 135%**, `text/primary`; AR Readex Pro SemiBold **19px / 135%`, `text/primary`. |
| Body | EN Roboto Regular **15px / 150%**, `text/secondary`; AR Readex Pro Regular **15px / 165%**, `text/secondary`. |
| Buttons row | Same controls: “View packages”/“عرض الباقات” button height 56px, padding 16px 26px, label 16px bold/semibold; 54×54 outlined circle with `↓` 20px; gap 12px; logical DOM order Button then circle (EN button left/circle right; AR circle left/button right). |

- Hidden/visible differences: none in copy; sizes scale as above; AR and EN mobile differ only by Arabic typography metrics (section 767 vs 761).

---

## 3. EN and AR differences (exact copy, independently transcribed)

### 3.1 Exact copy

| Element | English | Arabic |
| --- | --- | --- |
| Sticker | `ALL` + `LEVELS` (two lines) | `كل` + `المستويات` (two lines) |
| Eyebrow | `03 — OVERVIEW` | `03 — نظرة عامة` |
| Title line 1 | `STRENGTH` | `تدريب` |
| Title line 2 | `TRAINING.` | `القوة.` |
| Subheading | `Build muscle and increase stamina.` | `ابنِ العضلات وارفع تحملك.` |
| Body | `Progressive strength sessions with coaching cues, form support, and programming that scales with you.` | `حصص قوة متدرجة مع توجيه المدرب وتصحيح الأداء وبرنامج يتطور معك.` |
| Primary button | `View packages` | `عرض الباقات` |
| Circle glyph | `↓` | `↓` |

Notes: keep diacritics (`ابنِ`, `وفّر` in Packages not here), the period in `القوة.`, and the exact Arabic body wording.

### 3.2 Typography / layout differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Layout | Visual left (600), Col right (592); text left aligned. | Visual right (600), Col left (592); text right aligned (verified Figma AR positions; same DOM order Visual then Col under `dir=rtl` produces this, not a text/image side swap). |
| Sticker | 128/96px circle at inline-end 22px/14px, top −36/−24, rotate 12°, Archivo Black Italic 20/15px uppercase. | Same geometry mirrored; Alexandria Black 20/15px; Arabic two-line sticker text. |
| Eyebrow/Title | Space Grotesk Medium 13/1.5 tracking 16%; Archivo Black Italic 52/0.92 desktop, 32/0.92 mobile. | Readex Pro Medium 13/1.65 tracking 0; Alexandria Black 52/1.25, 32/1.25. |
| Subheading | Roboto Bold 24/1.35 desktop, 19/1.35 mobile. | Readex Pro SemiBold 24/1.35, 19/1.35; right aligned. |
| Body | Roboto Regular 17/1.5 desktop, 15/1.5 mobile. | Readex Pro Regular 17/1.65, 15/1.65; right aligned. |
| Buttons | Roboto Bold 16/1.5; circle arrow 20px Roboto Bold; DOM [Button, circle] → button left, circle right. | Readex Pro SemiBold 16/1.65; circle glyph 20 Readex Pro SemiBold; DOM [Button, circle] in RTL → button right, circle left. Figma physical DOM lists circle first on AR but logical order [Button, circle] reproduces the AR screenshot. |
| Section size | 780 desktop / 761 mobile. | 780 desktop / 767 mobile. |

---

## 4. Dark and Light differences

Intro is theme-aware; photo/sticker lime are fixed.

| Element | Dark | Light | Token |
| --- | --- | --- | --- |
| Section bg | `#0c0c0c` | `#f4f4f1` | `bg/base` |
| Eyebrow, title line 2 | `#d3fe31` | `#0052cc` | `accent/text` |
| Title line 1, subheading | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Body | `#b5b5b5` | `#4a4a4a` | `text/secondary` |
| Sticker circle / text | `#d3fe31` / `#0c0c0c` | same | `accent/lime` / `accent/on-lime` |
| Primary button bg / text | `#d3fe31` / `#0c0c0c` | same | `accent/lime` / `accent/on-lime` |
| Circle outline / glyph | `#3d3d3d` / `#fcfcfc` | `#c9c9c2` / `#0c0c0c` | `border/strong` / `text/primary` |
| Service photo | same official image | same | direct asset |

- Light frames verified: Intro bg `#f4f4f1`; all text/controls switch tokens; photo unchanged. Geometry identical.

---

## 5. Layout and typography

### 5.1 Token vs direct measurements

| Item | Classification | Value |
| --- | --- | --- |
| Section bg, text/accent/button/border colors | Variables | `bg/base`, `accent/text`, `text/primary`, `text/secondary`, `accent/lime`, `accent/on-lime`, `border/strong` |
| Section padding | Direct | 120px 80px desktop / 64px 20px mobile |
| Row gap | Direct | 88px desktop / 32px mobile |
| Col gap | Direct | 24px desktop / 18px mobile |
| Visual | Direct | 600×540 desktop (radius 28) / 350×300 mobile (radius 20) |
| Col width | Direct | 592px desktop flexible / 350px mobile full width |
| Sticker | Direct | 128×128 desktop / 96×96 mobile; padding 20px; radius 999; rotate 12°; top −36/−24; inline-end 22/14px |
| Buttons | Direct | primary 56px high (16×26 padding, radius 999); circle 54×54, border 1px, gap 12 |
| Type sizes | Direct | in §2/§5.2 |

### 5.2 Typography summary

| Element | EN desktop | EN mobile | AR desktop | AR mobile |
| --- | --- | --- | --- | --- |
| Sticker | Archivo Black Italic 20/1.0, 2 lines | 15/1.0 | Alexandria Black 20/1.0 | 15/1.0 |
| Eyebrow | Space Grotesk Medium 13/1.5, .16em | same | Readex Pro Medium 13/1.65, 0 | same |
| Title | Archivo Black Italic 52/.92 | 32/.92 | Alexandria Black 52/1.25 | 32/1.25 |
| Subheading | Roboto Bold 24/1.35 | 19/1.35 | Readex Pro SemiBold 24/1.35 | 19/1.35 |
| Body | Roboto Regular 17/1.5 | 15/1.5 | Readex Pro Regular 17/1.65 | 15/1.65 |
| Button label | Roboto Bold 16/1.5 | 16/1.5 | Readex Pro SemiBold 16/1.65 | 16/1.65 |
| Circle glyph | Roboto Bold 20/1 | 20/1 | Readex Pro SemiBold 20/1 | 20/1 |

---

## 6. Components and interactions

### 6.1 Reuse / component shape

- **Global shell:** no Navbar/GlobalCTA/Footer here; mounted once by shared locale layout.
- **Section:** suggested `src/components/service-details/intro.tsx` (server) + `intro.module.css` + optional data file. No client JS needed unless motion interaction requires; no Marquee in this section; no drag hook needed.
- **Primary button:** reuse shared `Button` primitive (`variant="primary"`, `direction`, `label`, `showArrow={false}`) or equivalent with scoped class; Figma button padding 16px 26px and height 56px vs shared `.c1-button` padding 18px 28px — scope override if needed, do not fork. Button is an anchor in Figma (`<a>`) with click reaction (see §6.2); pending route D-I1 keep unbound/callback-driven visible control, not a dead link.
- **Down-arrow circle:** static non-interactive Frame in Figma (no reaction, no `aria-label`, not a button). Render as a decorative visual span (`aria-hidden`) next to primary button unless owner chooses to make it scroll to Packages (D-I2); do not make an unlabeled/unwired `<button>`.
- **Sticker:** decorative lime circle with text; rotated 12°; should not be read redundantly if adjacent title conveys same meaning? Text "ALL LEVELS" is meaningful content (all levels), may be exposed or decorative; if meaningful, ensure readable by AT (logical text "ALL LEVELS"/"كل المستويات"); CSS rotate does not affect reading order. Do not use `aria-hidden` if it's the only place level info appears (it is); keep accessible.
- **Photo:** `next/image` fill 600×540/350×300 with radius clipping; `sizes`; no overlay; alt per D-I3.

### 6.2 Verified interactions and motion

- **Primary button (“View packages”/“عرض الباقات”):** `ON_CLICK` → `NAVIGATE_TO` Membership Packages page flow frame with DISSOLVE, EASE_OUT, 0.35s, resetScrollPosition true. Destinations: EN desktop dark `4251:4533`, EN desktop light `4251:4822`, EN mobile dark `4251:5091`, EN mobile light `4251:5357`, AR desktop dark `4252:4266`, AR desktop light `4252:4555`, AR mobile dark `4252:4824`, AR mobile light `4252:5102`.
- **Down-arrow circle:** no interaction/reaction in Figma.
- **Hover/focus/active states:** none defined in Figma for the button or circle; implement standard focus-visible and a subtle hover.
- **Motion data:** `get_motion_context` returned `nodes: []` for all Intro variants → **no Figma motion**. Implementer owns intentional animation per owner rule: e.g., photo reveal (clip/scale/opacity) with sticker settling into its 12° tilt (rotate from ~0–6° + scale/fade), copy stagger (eyebrow/title lines/subheading/body/buttons), subtle button hover; keep content visible without JS, transform/opacity only, support `prefers-reduced-motion` static, cleanup observers/listeners, no animation library. Mark as implementation motion.
- **Accessibility:** section `<section aria-labelledby>`; single section `<h2>` with two lines; subheading `<p>` or `<h3>` (it is a supporting statement, keep `<p>` strong or `<h3>` not required; avoid duplicate heading clutter — `<p>` styled bold is faithful); body `<p>`; button accessible name from visible label; decorative circle `aria-hidden`; sticker text exposed; photo alt per D-I3; focus-visible; contrast check for lime button/on-lime and accent/text on light/dark; reduced motion.

---

## 7. Asset inventory with verified local paths

| Local path | Purpose / Figma slot | Figma evidence | Verified actual file | Notes |
| --- | --- | --- | --- | --- |
| `public/images/service-details/intro.webp` | Intro service/gym interior photo (Visual, all locales/themes/viewports) | Image fill imageHash **`8606a2aed094e90d7ac1a84a6ae8e6e00f41d854`** (same image as C1 Assets `img/gym-interior`); downloaded PNG SHA-1 matches imageHash; source 1536×1024 PNG, 2,176,649 bytes | WebP **1536×1024**, **163,516 bytes** | Display slots 600×540 desktop (radius 28) and 350×300 mobile (radius 20), object-fit cover center. 2× ideal desktop 1200×1080 → source width 1536 adequate but source ratio 1.5 vs slot 1.11 (cover crops sides). Same asset all 8 variants. |

- Sticker circle is CSS (no asset). No icons/SVGs required (`↓` is text glyph). No additional images. Existing `public/icons/saudi-riyal.svg` not used here.

---

## 8. Responsive behavior

Figma supplies 1440/390 only; derived plan (non-token), exact at reference widths.

| Range | Layout | Visual/Sticker | Typography/controls |
| --- | --- | --- | --- |
| ≥ 1440 (max wrapper 1440) | `padding: 120px 80px`; Row 1280×540; Visual 600×540 + gap 88 + Col 592; EN photo left/text right; AR photo right/text left (logical DOM Visual→Col with `dir=rtl`) | 600×540 radius 28; sticker 128 circle, top −36, inset-inline-end 22, rotate 12° | Exact desktop §2.1 |
| 1100–1439 (fluid desktop) | Inline padding `clamp(40px, 5.55vw, 80px)`; block 120px; Row columns `minmax(0,600fr) minmax(0,592fr)` gap `clamp(40px, 6.1vw, 88px)`; Visual `aspect-ratio: 600/540` height auto; Col min-width 0 | Sticker size `clamp(96px, 8.9vw, 128px)` (128 at 1440); top offset `clamp(-32px, -2.5vw, -36px)`; inset-inline-end 22; padding scales proportionally (min 16–20) | Title `clamp(40px, 3.62vw, 52px)`; subheading `clamp(21px, 1.67vw, 24px)`; body 17; buttons unchanged |
| 768–1099 / ≤1023 (tablet derived) | Stack vertically: `padding: 80px 40px`; Row column gap 32; Visual full width max 600 centered, `aspect-ratio: 600/540` (or height `clamp(320px, 44vw, 420px)`), radius 28; Col full width max 640; text alignment start (EN) / right (AR) | Sticker 96–112 scaled; top −24/−30; inset-inline-end 20–22 | Title `clamp(38px, 5vw, 44px)`; subheading 20–22; body 16; buttons same row (wrap allowed if needed) |
| ≤ 767 (mobile reference 390) | Exact Figma: `padding: 64px 20px`; Row column gap 32; Visual 350×300 (width 100%, aspect-ratio 350/300), radius 20; Col gap 18 full width | Sticker 96 circle, top −24, inset-inline-end 14, padding 20; text 15px | Eyebrow 13; title 32 (.92/1.25); subheading 19/1.35; body 15 (1.5/1.65); buttons row gap 12; button height 56, circle 54 |
| ≤ 360 (narrow guard) | Same mobile; ensure Visual aspect-ratio keeps height (at 320 inner 280 → height 240); sticker 96 top −24 inset-inline-end 14 must fit: sticker x range 280-14-96=170..266 fits. | Sticker Arabic text `المستويات` at 15px must fit/overflow visibly inside circle; keep no-wrap, line-height 1, center; do not clip the circle; test 320 | Title `clamp(28px, 8.2vw, 32px)` if needed; body/subheading wrap naturally; button + circle row: button label `View packages`/`عرض الباقات` at 16px + circle 54 + gap 12 may exceed 280px: `عرض الباقات` button ~? (padding 52 + text ~75 = 127) + 54 + 12 = 193 fits; EN `View packages` ~ (52+110=162)+54+12=228 fits 280. Allow wrap if long; no horizontal overflow. |

- Avoid fixed heights clipping Arabic; row children `min-width:0`; photo/sticker overflow visible inside Row while page controls overflow-x. Sticker overhang must sit above visual and not be clipped by Row `overflow: clip`? Figma Row has overflow clip but sticker extends above Visual into Row; Row has 120px top padding outside; ensure visual wrapper doesn't clip the sticker (overflow visible) while photo clip rounded.

---

## 9. RTL requirements

- Locale sets `dir="rtl"`; logical CSS/properties. Critical verified C1 AR layout: **Visual stays on the right** (`x=680` in Row) and **Col on the left** (`x=0`) with right-aligned text; same DOM order `[Visual, Col]` as EN under `dir=rtl` yields Visual right/Col left automatically. Do not mirror text to the right side; follow Figma positions.
- Sticker: mirrored to Visual's inline-end (left in AR) 22px desktop / 14px mobile; top −36/−24; rotate 12° clockwise same; text `كل` / `المستويات` Alexandria Black 20/15px centered, right/center alignment; line-height 1; do not clip.
- Text: eyebrow/title/subheading/body right aligned; AR fonts/pacing (Alexandria Black title 52/1.25 desktop, 32/1.25 mobile; Readex Pro SemiBold 24/19 lh 1.35 subheading; Readex Pro Regular 17/15 lh 1.65 body); no italic/uppercase/negative tracking; keep `ابنِ`, `وفّر` etc exact; punctuation `القوة.`.
- Buttons: logical DOM `[Button, circle]`; in RTL Button appears right, circle left (matches AR screenshot); primary label Readex Pro SemiBold 16/1.65; circle border/text tokens; glyph `↓` not mirrored (points down).
- Mixed content: none besides Arabic + numerals in other sections; no phone/email here.
- Motion in RTL: implementer-owned reveal/scale/sticker settle must not clip Arabic text or alter layout; sticker rotate positive same; reduced motion static; verify 390/768/1024/1440/1920+ both themes.

---

## 10. Implementation notes

- **Suggested files:** `src/components/service-details/intro.tsx` + `intro.module.css` (+ optional `intro-data.ts`). Compose in Service Details page after Marquee and before Packages.
- **Tokens/CSS:** `bg-base`, `accent-text`, `text-primary`, `text-secondary`, `accent-lime`, `accent-on-lime`, `border-strong`; direct values (dims 600×540 / 350×300, radius 28/20, gap 88/32, sticker sizes/offsets/rotation, padding) scoped in module with comments. `:global(html[lang="ar"])` for AR fonts/sizes/alignment; logical properties (`inset-inline-end` for sticker, `gap`, `padding-inline`). Use `transform-origin: center` for sticker rotation; avoid clipping.
- **Button reuse:** reuse shared `Button` primary with `showArrow={false}`, `direction`, `label`; override padding 16px 26px/height 56px via scoped class; until destination approved (D-I1) render visible unbound `<button type="button">`/callback (no dead link). Circle arrow as static decorative span (D-I2).
- **Sticker accessibility:** text exposed `ALL LEVELS` / `كل المستويات`; CSS rotation; no focus.
- **Photo:** `next/image` fill; sizes `(max-width: 767px) 350px, 600px`; object-fit cover center; radius wrapper overflow hidden; alt per D-I3 (suggest descriptive localized alt because it's a meaningful gym environment photo; Figma alt="" is decorative default).
- **Animation:** implementer-owned entrance/sticker/button hover using CSS keyframes + optional IntersectionObserver island; cleanup; reduced-motion static; no GSAP/Framer without approval; content visible without JS.
- **Do not touch:** shared shell/Navbar/Footer/GlobalCTA/Marquee, other pages/sections, concurrent work; no fake routes/preview; no runtime Figma URLs; no new dependencies.
- **Verification:** lint/tsc/build; browser 320–1920+ × EN/AR × Dark/Light; AR layout (Visual right/Col left), sticker rotation/clip, buttons order, keyboard/focus, reduced motion, console cleanup, no overflow; shell once on composed page.

---

## 11. Unresolved owner decisions

### D-I1 — “View packages” destination / Membership Packages route

**Verified:** Figma primary button navigates to Membership Packages page frames (`4251:4533` EN desktop dark etc; full list §6.2); current app has no Membership Packages route.
- **Options:** (a) **recommended** keep button visible as an accessible unbound/callback-driven control (optional `onViewPackages` prop) until the Membership Packages route exists; (b) add route now (out of scope); (c) link to unapproved/placeholder URL (not allowed).
- **Recommendation:** (a).
- **Provisional assumption:** (a) no `href` / no dead link.
- **Impact:** semantics/navigation only; visuals unchanged.

### D-I2 — Down-arrow circle behavior/semantics

**Verified:** In Figma the 54×54 outline circle with `↓` is a static Frame with **no prototype reaction**, sitting beside “View packages” (which navigates to Membership Packages page).
- **Options:** (a) **recommended** keep it static decorative (`aria-hidden`), matching Figma no-interaction; (b) make it a second button that scrolls to the `03 Service packages` section on this page (requires owner-approved behavior; adds real button/label; adds accessible name e.g. “Scroll to packages”/“انتقل إلى الباقات”); (c) visually remove it (diverges from Figma).
- **Recommendation:** (a) unless owner wants scroll behavior; do not leave an unlabeled inert `<button>`.
- **Provisional assumption:** (a) static decorative span.
- **Impact:** accessibility/interaction only; layout unchanged.

### D-I3 — Intro photo alt treatment

**Verified:** Figma image `alt=""`; photo depicts a dark gym interior with lime light strips.
- **Options:** (a) **recommended** localized descriptive alt (e.g. EN “Dark gym floor lined with strength equipment and lime lighting”; AR localized) because it conveys service environment; (b) decorative `alt=""` (matches Figma default, avoids verbose alt); (c) `aria-hidden` wrapper decorative.
- **Recommendation:** (a) for meaningful environment imagery (or (b) if owner prefers Figma default); both acceptable.
- **Provisional assumption:** (a) localized descriptive alt.
- **Impact:** screen-reader content only.

### Evidence note — Arabic headings line-height

Verified AR frames use 1.25 for 52/32px title (vs global 1.18) and 1.35 for subheading/1.65 body. Implement section-specific verified values; leave global tokens unchanged.

---

## 12. Acceptance criteria

- [ ] Intro matches C1 at 1440/390 EN/AR Dark/Light: section padding (120/80 desktop, 64/20 mobile), Row gap 88/32, Visual 600×540 / 350×300 radius 28/20, Col 592 / full width, title 52/32 with primary/accent lines, exact copy (sticker, eyebrow, title, subheading, body, buttons), AR right-aligned text with Visual right / Col left per Figma.
- [ ] Sticker: lime circle 128/96, rotate 12°, top −36/−24, inset-inline-end 22/14, padding 20, EN/AR two-line text exact sizes; not clipped; readable by AT; mirrors correctly in AR (inline-end left).
- [ ] Buttons row: primary lime button 56px high/padding 16 26/label 16 bold-semibold; circular 54×54 1px `border/strong` with `↓` 20px; gap 12; logical DOM [Button, circle] yields EN button left/circle right and AR button right/circle left; no dead links; D-I1/D-I2 provisional behavior.
- [ ] Intro photo from `public/images/service-details/intro.webp` via `next/image` fill/sizes/cover center, radius clip; alt per D-I3; no Figma URLs/broken requests.
- [ ] Dark/Light tokens per §4 (Light bg `#f4f4f1`, accent `#0052cc`, text `#0c0c0c`/`#4a4a4a`, circle border `#c9c9c2`, lime sticker/button fixed); EN/AR both themes checked.
- [ ] Motion: intentional Implementer-owned entrance/reveal/sticker/hover treatment present (not static), reduced-motion static visible, no layout shift/clipping of Arabic or sticker/outline, cleanup/console clean, no new dependency; no claim of Figma motion.
- [ ] Responsive: no horizontal scroll/overlap/clipping at 320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1440, 1920+; tablet stack deliberate; sticker/circle/buttons fit narrow widths; RTL verified.
- [ ] Accessibility: section labelled, single `h2`, semantic button (or unbound control), decorative circle handled, sticker/photo alt appropriate, focus-visible preserved, contrast checked both themes, reduced motion.
- [ ] Global shell mounted once via layout when page composed; no duplication here.
- [ ] `npm run lint`, `npx tsc --noEmit`, `npm run build` recorded; owner resolves D-I1–D-I3 and performs final manual acceptance.
