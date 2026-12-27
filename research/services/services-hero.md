# C1 Services — Hero (+ Marquee inside Hero) Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, or dependency changes).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-24.
**Handoff status:** Complete for research and assets. Implementation is blocked only by the owner motion decision in §11 (D-S1) and the shared-Marquee variant naming choice (D-S2); both are isolated/reversible.

**Authoritative rules:** `AGENTS.md`, `DESIGN_SYSTEM.md`. The global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must not be duplicated in the Services page; the existing `src/components/design-system/marquee.tsx` must be reused inside this Hero; every section requires intentional animation with reduced-motion support. No Concept 2/3 evidence, copy, or assets were inspected or used.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **Services** page, **`01 Hero`** section only, plus its immediately adjacent **`Marquee`** frame because every page Hero must compose the existing shared Marquee inside Hero.
- Coverage: English (LTR) / Arabic (RTL) × Desktop (1440px) / Mobile (390px) × Dark / Light.
- Layout, typography, theme treatment, copied text, float tag, breadcrumb, vertical text, image/duotone treatment, prototype interactions, verified Figma motion, responsive/RTL plan, and assets.

### 1.2 Out of scope

- All other Services page sections (`00 Header`, `02 Paths`, `09 Final CTA`, `10 Footer`) and all other pages.
- No horizontal-drag interaction exists in Hero/Marquee, so `src/hooks/use-horizontal-drag.ts` is not applicable here.
- Do not modify the shared `Navbar` (its Figma frame motion is out of scope), `GlobalCTA`, `SiteFooter`, `Marquee` defaults for Home, or other approved/handoff sections.
- No Concept 2/3 nodes, copy, assets, or interactions were inspected or used.
- No Figma mutation, no source edits, no config/dependency changes.

### 1.3 Evidence method

- Figma MCP `get_design_context`, `get_metadata`, `get_interaction_context` (detail), and `get_motion_context` (recursive) were used on the C1 Services flow frames and the duplicated Hi-Fi Services frames on page `2:11` (`4303:49542` section, frames `4303:49543` EN Desktop Dark, `4303:49729` EN Desktop Light, `4303:49915` EN Mobile Dark, `4303:50080` EN Mobile Light). Read-only Plugin API inspection (`use_figma`) was used for exact stroke weights/alignment, node rotation/bounds, and image-fill audit.
- Figma motion data was exported for Hero (see §6.2); Marquee had no motion nodes.
- Assets were downloaded from the official C1 Hero photo and verified with Sharp; target files exist under `public/`.
- Temporary Figma asset URLs are not recorded or used at runtime.
- Working tree note: the repo already contains uncommitted work (About page research/components/assets, modified docs/navbar/marquee/design-system CSS, legacy docs deleted). All pre-existing work was preserved; this task added only this handoff, the Paths handoff, and `public/images/services/hero.webp`.

### 1.4 Services frame / Hero / Marquee node table

All flow frames are the C1 inner-page Services flow frames; the Hi-Fi copies on page `2:11`/`2:12` are identical in content and dimensions.

| Locale / viewport / theme | Services page frame | `01 Hero` frame | Hero size | `Marquee` frame | Marquee size |
| --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4248:2287` | `4248:2326` | 1440×584 | `4248:2347` | 1440×145 |
| EN Desktop Light | `4248:2491` | `4248:2520` | 1440×584 | `4248:2541` | 1440×145 |
| EN Mobile Dark | `4248:2675` | `4248:2693` | 390×573 | `4248:2713` | 390×88 |
| EN Mobile Light | `4248:2859` | `4248:2867` | 390×573 | `4248:2887` | 390×88 |
| AR Desktop Dark | `4248:5652` | `4248:5691` | 1440×584 | `4248:5712` | 1440×145 |
| AR Desktop Light | `4248:5856` | `4248:5885` | 1440×584 | `4248:5906` | 1440×145 |
| AR Mobile Dark | `4248:6040` | `4248:6058` | 390×526 | `4248:6078` | 390×88 |
| AR Mobile Light | `4248:6236` | `4248:6244` | 390×526 | `4248:6264` | 390×88 |

Page context: `00 Header` → **`01 Hero`** → **`Marquee`** → `02 Paths` → `09 Final CTA` → `10 Footer`. Hero and Marquee share the same section background with no gap. Desktop frame y: Header 0–99, Hero 99–683, Marquee 683–828, Paths 828+. Mobile EN y: Header 0–118, Hero 118–691, Marquee 691–779, Paths 779+. Mobile AR y: Header 0–118, Hero 118–644, Marquee 644–732, Paths 732+.

### 1.5 Key child node IDs

| Element | EN Desktop Dark | EN Desktop Light | EN Mobile Dark | EN Mobile Light | AR Desktop Dark | AR Desktop Light | AR Mobile Dark | AR Mobile Light |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Row | `4248:2327` | `4248:2521` | `4248:2694` | `4248:2868` | `4248:5692` | `4248:5886` | `4248:6059` | `4248:6245` |
| Col | `4248:2328` | `4248:2522` | `4248:2695` | `4248:2869` | `4248:5693` | `4248:5896` | `4248:6060` | `4248:6246` |
| Eyebrow | `4248:2329` | `4248:2523` | `4248:2696` | `4248:2870` | `4248:5694` | `4248:5897` | `4248:6061` | `4248:6247` |
| Title | `4248:2330` | `4248:2524` | `4248:2697` | `4248:2871` | `4248:5695` | `4248:5898` | `4248:6062` | `4248:6248` |
| Title line 1 (outline) | `4248:2331` | `4248:2525` | `4248:2698` | `4248:2872` | `4248:5696` | `4248:5899` | `4248:6063` | `4248:6249` |
| Title line 2 (filled) | `4248:2332` | `4248:2526` | `4248:2699` | `4248:2873` | `4248:5697` | `4248:5900` | `4248:6064` | `4248:6250` |
| Breadcrumb | `4248:2333` | `4248:2527` | `4248:2700` | `4248:2874` | `4248:5698` | `4248:5901` | `4248:6065` | `4248:6251` |
| Visual | `4248:2337` | `4248:2531` | `4248:2704` | `4248:2878` | `4248:5702` | `4248:5887` | `4248:6069` | `4248:6255` |
| Hero photo | `4248:2338` | `4248:2532` | `4248:2705` | `4248:2879` | `4248:5703` | `4248:5888` | `4248:6070` | `4248:6256` |
| Lime duotone | `4248:2339` | `4248:2533` | `4248:2706` | `4248:2880` | `4248:5704` | `4248:5889` | `4248:6071` | `4248:6257` |
| Float tag | `4248:2340` | `4248:2534` | `4248:2707` | `4248:2881` | `4248:5705` | `4248:5890` | `4248:6072` | `4248:6258` |
| Float tag icon | `4248:2341` | `4248:2535` | `4248:2708` | `4248:2882` | `4248:5706` | `4248:5894` | `4248:6073` | `4248:6262` |
| Vertical text | `4248:2346` | `4248:2540` | — (not present) | — | `4248:5711` | `4248:5905` | — (not present) | — |
| Marquee band | `4248:2348` | `4248:2542` | `4248:2714` | `4248:2888` | `4248:5713` | `4248:5907` | `4248:6079` | `4248:6265` |

Additional verified text/icon node IDs (EN Desktop Dark / AR Desktop Dark): breadcrumb children `4248:2334` Home (link), `4248:2335` `/`, `4248:2336` Services; `4248:5699` الرئيسية (link), `4248:5700` `/`, `4248:5701` الخدمات. Float tag children EN: `4248:2341` Icon + `4248:2342` `↗`, `4248:2343` Frame with `4248:2344` `04` and `4248:2345` TRAINING PATHS; AR: `4248:5708` Frame with `4248:5709` `04` / `4248:5710` مسارات تدريب and `4248:5706` Icon / `4248:5707` `↗`.

---

## 2. Desktop and Mobile specifications

All values are **direct Figma layer/frame measurements** unless marked Variable. Desktop and Light variants share identical geometry; mobile EN and AR differ in height because the EN title wraps to four lines while AR fits two.

### 2.1 Desktop (1440px reference, EN and AR)

| Property | Verified Figma specification |
| --- | --- |
| Hero frame | 1440×**584**; `padding: 64px 80px 80px`; background `bg/base` (Variable); flex column; `items-start` EN, `items-end` AR. |
| Row | 1280×**440** at (80, 64); horizontal flex; `gap: 56px`; `align-items: center`; `overflow: clip`; EN Col first/left + Visual second/right; AR Col first logically at right + Visual at left. |
| Content Col | **664px** wide; vertical flex; gap **24px**; EN `items-start`/left-aligned, AR `items-end`/right-aligned. EN Col 664×385 at y=27.5; AR Col 664×292 at y=74 (vertically centered in the 440 Row). |
| Eyebrow | `02 — SERVICES` / `02 — الخدمات`; 13px; EN Space Grotesk Medium, lh 150%, tracking 16% (`2.08px`), authored uppercase; AR Readex Pro Medium, lh 165%, tracking 0; color `accent/text` (Variable). |
| Title | EN `Archivo Black Italic` **80px / 92%**, weight 900, authored uppercase, tracking 0. AR `Alexandria Black` **80px / 125%**, weight 900, normal style, tracking 0. Two block lines: line 1 (`ELEVATE YOUR` / `ارتقِ بتجربة`) has **no fill**, **1.5px OUTSIDE stroke** in `text/primary` (Variable; `#fcfcfc` Dark / `#0c0c0c` Light); line 2 (`WORKOUT EXPERIENCE.` / `تمرينك.`) is filled `accent/text`. Width 664px. EN wraps naturally into 4 display lines: `ELEVATE` / `YOUR` / `WORKOUT` / `EXPERIENCE.` (Title frame 664×296 = 4 × 74px). AR remains 2 lines (`ارتقِ بتجربة` / `تمرينك.`, Title frame 664×200 = 2 × 100px). |
| Breadcrumb | Horizontal flex, gap **10px**, height 21px desktop; 14px text. EN: `Home` (Roboto Medium, 500, `text/muted`) + `/` (Roboto Regular, `text/muted`) + `Services` (Roboto Medium, `text/primary`). AR (logical order): `الرئيسية` (link, Readex Pro Medium, `text/muted`) + `/` (Readex Pro Regular, `text/muted`) + `الخدمات` (current, Readex Pro Medium, `text/primary`); lh 165%; right-aligned, width 134px. `Home`/`الرئيسية` is the only linked breadcrumb; current page is plain text. |
| Visual | 560×**440**; `position: relative`; `overflow: visible` (float tag intentionally overhangs); border-radius of photo layer **28px**. EN Visual at Row x=720 (page x=800); AR Visual at Row x=0 (page x=80). |
| Hero photo | Full-bleed `next/image` fill of the 560×440 visual, `object-fit: cover` (Figma default center), rounded 28px, clipped. |
| Lime duotone | Rectangle 560×440 inset 0; background `accent/lime` `#d3fe31`; **blend mode `multiply`**; sits above the photo inside the rounded clip. Same in Dark and Light. |
| Float tag | Desktop EN: **174×65** at x=**−36**, y=**344** relative to Visual (overhangs Visual's inline-start/left edge by 36px into the 56px gap). AR: **148×66** at x=**448**, y=**344** relative to Visual (448 + 148 = 596 → overhangs Visual's inline-start/right edge by 36px). Flex row, gap **10px**, padding **12px 16px**, radius **18px**, background `bg/surface` (Variable), 1px stroke `border/strong` (Variable). |
| Float tag icon | 32×32 frame, radius 10px, fill `accent/lime`; glyph `↗` 13.44px / 100%; EN Roboto Bold, AR Readex Pro SemiBold; color `accent/on-lime` `#0c0c0c`. EN icon at inline-start (left of text); AR icon at inline-start (right of text) — use logical DOM order icon → text. |
| Float tag text | EN: `04` (Archivo Black Italic 20px / 110%, `text/primary`) over `TRAINING PATHS` (Space Grotesk Medium 11px / 150%, tracking 10%, `text/muted`). AR: `04` (Alexandria Black 20px / 110%, `text/primary`) over `مسارات تدريب` (Readex Pro Medium 11px / 165%, tracking 0, `text/muted`); text right-aligned. |
| Vertical text | Desktop only. EN `EST. 2026 · RIYADH · ANAN SUSTAINABILITY`, Space Grotesk Medium 12px / 150%, tracking 20%, `text/muted`; rotated 90° clockwise (exported transform `matrix(0, 1, -1, 0, 0, 0)`); occupies approximately x=1378–1396, y=420–751 (18px wide × 331px tall; 44px from page right edge). AR `تأسس 2026 · الرياض · عنان للاستدامة`, Readex Pro Medium 12px / 165%, tracking 0, `text/muted`; rotated 90° clockwise with RTL translation; occupies approximately x=24–44, y=420–623 (20px wide × 203px tall; 24px from page left edge). Both positioned absolute; not in mobile frames. |
| Marquee (adjacent, inside Hero by owner rule) | 1440×**145**; background `bg/base`; `padding-block: 36px`, band at y=36, band **1440×73**, full-bleed width, **no rotation**, single straight band. Band background `accent/lime`, text `accent/on-lime`; padding **18px 24px** (py 18, left 24); horizontal flex gap **36px**; EN words Archivo Black Italic 34px / 110% italic uppercase; separators `✦` Roboto Bold 20px / 150%; AR words Alexandria Black 34px / 110% non-italic, separators Readex Pro SemiBold 20px / 165%. Copy: EN `MOVE ✦ LIFT ✦ SWEAT ✦ BREATHE ✦ REPEAT ✦` repeating; AR `تحرّك ✦ ارفع ✦ اعرق ✦ تنفّس ✦ كرّر ✦` repeating. Figma shows a static cropped row; motion is handled by the existing shared Marquee component (see §6.3). |

### 2.2 Mobile (390px reference)

| Property | Verified Figma specification |
| --- | --- |
| Hero frame | EN 390×**573**, AR 390×**526**; `padding: 28px 20px 40px` (pt 28, px 20, pb 40); background `bg/base`; flex column, `items-start` EN / `items-end` AR. Height is content-driven (EN title is 4 lines, AR is 2). |
| Row | 350px wide at (20, 28); **vertical** flex; gap **28px**; EN `items-start`, AR `items-end`; `overflow: clip`. EN Row 350×505; AR Row 350×458. |
| Content Col | Full width 350px; vertical flex; gap **18px**; EN 350×237, AR 350×190; EN items-start/left; AR items-end/right. |
| Eyebrow | 13px; same fonts/tracking/colors as desktop; EN lh 150%, AR lh 165%. |
| Title | EN Archivo Black Italic **44px / 92%**; AR Alexandria Black **44px / 125%**. Line 1 no fill + **1px OUTSIDE stroke** in `text/primary`; line 2 filled `accent/text`. EN wraps into 4 lines (`ELEVATE` / `YOUR` / `WORKOUT` / `EXPERIENCE.`, Title frame 350×160 = 4 × 40px). AR stays 2 lines (`ارتقِ بتجربة` / `تمرينك.`, Title frame 350×110 = 2 × 55px). |
| Breadcrumb | 14px, gap 10px; EN 118×21 (Roboto Medium `Home` link muted / Regular `/` muted / Medium `Services` primary). AR 134×23 (Readex Pro Medium `الرئيسية` link muted / Regular `/` muted / Medium `الخدمات` primary; lh 165%); right aligned. |
| Visual | 350×**240**; radius **20px**; full width; page-relative y=265 EN (after Col 237 + gap 28) / y=218 AR (after Col 190 + gap 28). Hero photo fill 350×240 + `accent/lime` multiply overlay, same as desktop. |
| Float tag | EN 174×65 at x=**16**, y=**164** within Visual (page inset 20+16=36; bottom gap 11px). AR 148×66 at x=**186**, y=**164** within 350 Visual (right inset 16px; bottom gap 10px). Same radius/padding/gap/colors/icons/fonts as desktop. Logical: inset-inline-start 16px; bottom 11px (EN) / 10px (AR) or top 164px. |
| Vertical text | Not present in any mobile Hero frame (EN or AR). |
| Marquee (adjacent, inside Hero by owner rule) | 390×**88**; background `bg/base`; `padding-block: 20px`, band 390×**48** at y=20, full width, no rotation. Band bg `accent/lime`, text `accent/on-lime`; padding **12px 24px**; gap **22px**; EN words Archivo Black Italic **22px** / 110%, separators `✦` Roboto Bold **14px**; AR words Alexandria Black **22px** / 110%, separators Readex Pro SemiBold **14px** / 165%. Same copy sequences as desktop. |

- Hidden/visible differences: vertical text only exists on desktop (1440) frames; all other content is visible in both viewports. EN mobile Hero is 47px taller than AR because of title wrapping; do not force equal heights.
- EN desktop title wraps because the text block is width-constrained (664px), not because of explicit line breaks; same text nodes in Figma. Preserve natural wrapping at the measured widths/font metrics.

---

## 3. EN and AR differences (exact copy, independently transcribed)

### 3.1 Exact copy

| Element | English | Arabic |
| --- | --- | --- |
| Eyebrow | `02 — SERVICES` | `02 — الخدمات` |
| Title line 1 (outline) | `ELEVATE YOUR` | `ارتقِ بتجربة` |
| Title line 2 (filled) | `WORKOUT EXPERIENCE.` | `تمرينك.` |
| Breadcrumb link (Home) | `Home` | `الرئيسية` |
| Breadcrumb separator | `/` | `/` |
| Breadcrumb current | `Services` | `الخدمات` |
| Float tag value | `04` | `04` |
| Float tag label | `TRAINING PATHS` | `مسارات تدريب` |
| Float tag icon glyph | `↗` | `↗` |
| Vertical text | `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` | `تأسس 2026 · الرياض · عنان للاستدامة` |
| Marquee words | `MOVE`, `LIFT`, `SWEAT`, `BREATHE`, `REPEAT` | `تحرّك`, `ارفع`, `اعرق`, `تنفّس`, `كرّر` |
| Marquee separator | `✦` | `✦` |

Notes:
- Keep the Arabic title diacritics exactly: `ارتقِ` (kasra under ق) and the final period in `تمرينك.`.
- Keep Arabic marquee diacritics exactly: `تحرّك`, `اعرق`? Figma AR Marquee text is `تحرّك`, `ارفع`, `اعرق`, `تنفّس`, `كرّر` (verify against shared component copy; shared component already contains these exact strings). Do not add/remove diacritics.
- The vertical text uses middle dots `·` with spaces and Latin year `2026`; keep bidi-safe in AR (`تأسس 2026 · الرياض · عنان للاستدامة`).
- No email/phone/URLs in this section.

### 3.2 Typography / layout differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Hero ordering/alignment | Col left (664px), Visual right (560px); left-aligned text. | Col right (664px), Visual left (560px); right-aligned text at Col inline-end. In RTL DOM order Col first → appears right; Visual second → left. |
| Eyebrow | Space Grotesk Medium 13px/1.5, tracking 16%, uppercase authored. | Readex Pro Medium 13px/1.65, tracking 0. |
| Title | Archivo Black Italic 80px/0.92 desktop, 44px/0.92 mobile; uppercase authored; 4 wrapped lines EN. | Alexandria Black 80px/1.25 desktop, 44px/1.25 mobile; normal style; 2 lines AR. |
| Title outline stroke | 1.5px OUTSIDE desktop / 1px OUTSIDE mobile, `text/primary`; no fill. | Same weights/align; 1.5px desktop / 1px mobile OUTSIDE, `text/primary`. |
| Breadcrumb | Roboto Medium/Regular 14px/1.5; Home muted, `/` muted, Services primary; logical order Home → / → Services. | Readex Pro Medium/Regular 14px/1.65; الرئيسية muted link, `/` muted, الخدمات primary; logical order Home → / → current; right aligned. |
| Float tag size/overhang | 174×65; desktop inline-start −36px overhang; mobile inset-inline-start 16px. | 148×66; desktop inline-start (right) −36px overhang; mobile inset-inline-start (right) 16px. |
| Float tag icon order | Icon left of text (inline-start). | Icon right of text (inline-start); use logical DOM `[icon, text]`. |
| Float tag fonts | `04` Archivo Black Italic 20px/1.1; label Space Grotesk Medium 11px/1.5 tracking 10%; glyph Roboto Bold. | `04` Alexandria Black 20px/1.1; label Readex Pro Medium 11px/1.65 tracking 0; glyph Readex Pro SemiBold. |
| Vertical text | Space Grotesk Medium 12px/1.5 tracking 20%, rotated 90° CW, right side (approx x=1378–1396, y=420–751). | Readex Pro Medium 12px/1.65 tracking 0, rotated 90° CW, left side (approx x=24–44, y=420–623). |
| Hero height | 584 desktop / 573 mobile. | 584 desktop / 526 mobile (shorter because title is 2 lines). |
| Motion sequence | Desktop/mobile EN order: Eyebrow → title line 1 → title line 2 → Breadcrumb → Visual (→ Vertical text on desktop). | **Desktop AR order:** Visual → Eyebrow → title line 1 → title line 2 → Breadcrumb → Vertical text. **Mobile AR order:** same as EN (Eyebrow → title 1 → title 2 → Breadcrumb → Visual). See §6.2. |
| Marquee copy/font | Archivo Black Italic 34px/1.1 desktop, 22px/1.1 mobile; Roboto Bold `✦` 20/14px. | Alexandria Black 34px/1.1 desktop, 22px/1.1 mobile, non-italic; Readex Pro SemiBold `✦` 20/14px, lh 1.65. |

---

## 4. Dark and Light differences

Hero is **theme-aware** (unlike the fixed-dark Home Hero): its background, text accent, outline stroke, breadcrumb colors, float tag surface/border/text, and vertical text all follow the global theme tokens. The photo, lime multiply duotone, and lime marquee band remain fixed in both themes.

| Element | Dark | Light | Token |
| --- | --- | --- | --- |
| Hero / Marquee section background | `#0c0c0c` | `#f4f4f1` | `bg/base` |
| Eyebrow, title line 2 fill | `#d3fe31` | `#0052cc` | `accent/text` |
| Title line 1 outline stroke | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Breadcrumb Home link + `/` (EN) / `الرئيسية` + `/` (AR) | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Breadcrumb current `Services` / `الخدمات` | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Float tag background | `#161616` | `#ffffff` | `bg/surface` |
| Float tag border | `#3d3d3d` | `#c9c9c2` | `border/strong` |
| Float tag icon square | `#d3fe31` (fixed) | `#d3fe31` (fixed) | `accent/lime` |
| Float tag icon glyph `↗` | `#0c0c0c` | `#0c0c0c` | `accent/on-lime` |
| Float tag `04` | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Float tag label | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Vertical text | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Hero photo | same C1 image | same C1 image | direct asset |
| Lime duotone multiply | `#d3fe31` multiply | `#d3fe31` multiply | `accent/lime`, direct blend |
| Marquee band | `#d3fe31` bg + `#0c0c0c` text | same | `accent/lime` / `accent/on-lime` |

- Verified against paired Dark/Light node properties and code contexts: Light frame uses `#f4f4f1` background, `#0052cc` eyebrow/line 2, `#0c0c0c` outline stroke and current breadcrumb, `#6b6b6b` muted text and `#ffffff`/`#c9c9c2` float tag.
- Geometry, typography, assets, and motion are identical between themes; only token values change.

---

## 5. Layout and typography

### 5.1 Token vs direct measurements

| Item | Classification | Value / evidence |
| --- | --- | --- |
| Hero/Marquee background | Variable | `bg/base` |
| Eyebrow / title line 2 | Variable | `accent/text` |
| Title line 1 outline stroke | Variable color + direct stroke | `text/primary`, 1.5px OUTSIDE desktop / 1px OUTSIDE mobile (direct; not a token) |
| Breadcrumb / float tag / vertical text colors | Variables | `text/primary`, `text/muted`, `bg/surface`, `border/strong`, `accent/lime`, `accent/on-lime` |
| Hero photo radius | Direct | 28px desktop / 20px mobile |
| Duotone blend | Direct effect | `accent/lime` fill, `mix-blend-mode: multiply`, inset overlay |
| Section padding | Direct | 64px 80px 80px desktop; 28px 20px 40px mobile |
| Row gap | Direct | 56px desktop / 28px mobile |
| Col gap | Direct | 24px desktop / 18px mobile |
| Col width / Visual size | Direct | 664px col; 560×440 Visual desktop; 350×240 mobile (full-width col 350px) |
| Float tag geometry | Direct | EN 174×65, AR 148×66; padding 12px 16px; gap 10px; radius 18px; icon 32×32 radius 10px; desktop offset inline-start −36px top 344px; mobile inset 16px top 164px |
| Vertical text | Direct | 12px; rotation 90° CW; positions noted in §2.1; desktop only |
| Marquee dimensions/type | Direct (also matches existing shared variant CSS) | 145/88 section; 73/48 band at top 36/20; padding 18px 24px / 12px 24px; gap 36/22; type 34/22px; separators 20/14px |

### 5.2 Typography summary

| Element | EN desktop | EN mobile | AR desktop | AR mobile |
| --- | --- | --- | --- | --- |
| Eyebrow | Space Grotesk Medium 13/1.5, 0.16em | same | Readex Pro Medium 13/1.65, 0 | same |
| Title | Archivo Black Italic 80/0.92 | Archivo Black Italic 44/0.92 | Alexandria Black 80/1.25 | Alexandria Black 44/1.25 |
| Outline stroke | 1.5px OUTSIDE `text/primary` | 1px OUTSIDE `text/primary` | 1.5px OUTSIDE `text/primary` | 1px OUTSIDE `text/primary` |
| Title filled line | `accent/text` | `accent/text` | `accent/text` | `accent/text` |
| Breadcrumb | Roboto Medium/Regular 14/1.5 | same | Readex Pro Medium/Regular 14/1.65 | same |
| Tag value `04` | Archivo Black Italic 20/1.1 | same | Alexandria Black 20/1.1 | same |
| Tag label | Space Grotesk Medium 11/1.5, 0.10em | same | Readex Pro Medium 11/1.65, 0 | same |
| Tag glyph `↗` | Roboto Bold 13.44/1 | same | Readex Pro SemiBold 13.44/1 | same |
| Vertical text | Space Grotesk Medium 12/1.5, 0.20em | — | Readex Pro Medium 12/1.65, 0 | — |
| Marquee words | Archivo Black Italic 34/1.1 & 22/1.1 | 22/1.1 | Alexandria Black 34/1.1 & 22/1.1 | 22/1.1 |
| Marquee separators | Roboto Bold 20/1.5 & 14 | 14 | Readex Pro SemiBold 20/1.65 & 14 | 14 |

---

## 6. Components and interactions

### 6.1 Reuse / component shape

- **Global shell:** `Navbar`, `GlobalCTA`, `SiteFooter` are mounted once by `src/app/[locale]/layout.tsx`. Do not render or duplicate them in Hero or the Services page. Do not add the Figma Header's prototype/motion to the shared Navbar in this section task.
- **Hero:** new page-specific section component under a Services component folder (suggested `src/components/services/hero.tsx` + `hero.module.css` + optional `hero-data.ts` for localized copy). Keep it server-rendered by default; the verified motion is CSS-expressible (no client JS or dependency required).
- **Marquee reuse (mandatory owner rule):** reuse `src/components/design-system/marquee.tsx` inside the Hero composition; never fork or write a second marquee. The current working tree already extends this shared component with `variant?: "default" | "about"` (single-band treatment). Its `variant="about"` CSS already matches the Services Figma Marquee exactly: height 145px desktop / 88px mobile, single straight lime band top 36px / 20px, band height 73px / 48px, padding 18px 24px desktop / 12px 24px mobile, EN italic 34px/1.1 (mobile 22px), separators `✦` 20px/14px, Arabic non-italic Alexandria Black 34/22, AR separators Readex Pro, gap 36px/22px, no blue band, existing EN/AR lime copy, RTL reversal, reduced-motion disabling, accessible `role="group"` label. Reuse this existing single-band capability (prefer generalizing the variant name in the shared component with a backwards-compatible alias if desired; do not fork). Home's default dual-band behavior must remain unchanged. The Marquee must be composed **inside the Hero component** (after the Hero Row, before Paths) so the owner rule is satisfied; Figma shows it as the immediately following sibling frame at y=683 desktop / y=691 mobile with no gap.
- **Breadcrumb:** render a semantic breadcrumb (`nav`/list or labelled group) with the Home item as a real locale-aware link (e.g., next-intl `Link` to `/`, which renders `/${locale}` Home) and the current page as plain text (`aria-current="page"`); separator is decorative text (`aria-hidden` optional) in `text/muted`. Only the Home item is a link in Figma.
- **Float tag:** static non-interactive visual badge (no link/reaction in Figma). Use logical DOM order icon → text; render as a `<div>`/`<span>` (not a button); expose readable text `04 Training Paths` / `04 مسارات تدريب`; icon square/glyph are decorative composition (glyph `↗` could be `aria-hidden` or naturally read; ensure accessible name isn't duplicated).
- **Visual:** `next/image` fill with `sizes="(max-width: 767px) 350px, 560px"` (adjust per responsive rules), `priority` (above-the-fold hero), radius clip with `isolation: isolate` and a multiply overlay layer. Use the new local hero asset (§7).

### 6.2 Verified Figma motion (Hero)

Figma motion context returned real timelines for all eight Hero variants (same in flow and Hi-Fi frames). Cohort: **durationMs 2000**, **loopMode "loop"**; exported CSS uses `animation-iteration-count: infinite` on every animated node. All opacity/transform keyframes use `ease-out` at the hold-point (linear between keyframes otherwise); transforms are opacity, `translateY(24px → 0)`, and Visual `scale(1.06 → 1)`. No other motion (no header/hero parallax etc.).

**EN Desktop + EN Mobile + AR Mobile order** (same percentages; vertical text exists only on EN Desktop):

| Order | Element | Opacity keyframe | Transform keyframe |
| --- | --- | --- | --- |
| 1 | Eyebrow | 0 until **7.5%**, ease-out → 1 at **37.5%** | translateY 24px until 7.5%, ease-out → 0 at **42.5%** |
| 2 | Title line 1 (`ELEVATE YOUR` / `ارتقِ بتجربة`) | 0 until **11.5%** → 1 at **41.5%** | translateY 24px until 11.5% → 0 at **46.5%** |
| 3 | Title line 2 (`WORKOUT EXPERIENCE.` / `تمرينك.`) | 0 until **15.5%** → 1 at **45.5%** | translateY 24px until 15.5% → 0 at **50.5%** |
| 4 | Breadcrumb | 0 until **19.5%** → 1 at **49.5%** | translateY 24px until 19.5% → 0 at **54.5%** |
| 5 | Visual (photo + float tag cluster) | 0 until **23.5%** → 1 at **53.5%** | scale 1.06 until 23.5% → 1 at **68.5%** |
| 6 | Vertical text (EN Desktop only) | 0 until **27.5%** → 1 at **57.5%** | none |

**AR Desktop order** (different layer/cohort order):

| Order | Element | Opacity keyframe | Transform keyframe |
| --- | --- | --- | --- |
| 1 | Visual | 0 until **7.5%** → 1 at **37.5%** | scale 1.06 until 7.5% → 1 at **52.5%** |
| 2 | Eyebrow | 0 until **11.5%** → 1 at **41.5%** | translateY 24px until 11.5% → 0 at **46.5%** |
| 3 | Title line 1 | 0 until **15.5%** → 1 at **45.5%** | translateY 24px until 15.5% → 0 at **50.5%** |
| 4 | Title line 2 | 0 until **19.5%** → 1 at **49.5%** | translateY 24px until 19.5% → 0 at **54.5%** |
| 5 | Breadcrumb | 0 until **23.5%** → 1 at **53.5%** | translateY 24px until 23.5% → 0 at **58.5%** |
| 6 | Vertical text | 0 until **27.5%** → 1 at **57.5%** | none |

**Motion member node IDs (verified):**

| Variant | Member nodes (in order) |
| --- | --- |
| EN Desktop Dark / Light | `4248:2329`, `4248:2331`, `4248:2332`, `4248:2333`, `4248:2337`, `4248:2346` / `4248:2523`, `4248:2525`, `4248:2526`, `4248:2527`, `4248:2531`, `4248:2540` |
| EN Mobile Dark / Light | `4248:2696`, `4248:2698`, `4248:2699`, `4248:2700`, `4248:2704` / `4248:2870`, `4248:2872`, `4248:2873`, `4248:2874`, `4248:2878` |
| AR Desktop Dark / Light | `4248:5702` (Visual), `4248:5694`, `4248:5696`, `4248:5697`, `4248:5698`, `4248:5711` / `4248:5887`, `4248:5897`, `4248:5899`, `4248:5900`, `4248:5901`, `4248:5905` |
| AR Mobile Dark / Light | `4248:6061`, `4248:6063`, `4248:6064`, `4248:6065`, `4248:6069` / `4248:6247`, `4248:6249`, `4248:6250`, `4248:6251`, `4248:6255` |

**Prototype interaction evidence:** only the Breadcrumb Home link is interactive. On click it navigates with `NAVIGATE_TO`, transition `DISSOLVE`, `EASE_OUT`, **0.35s**, `resetScrollPosition: true` to the Home flow frame: EN desktop dark `56:2916`, EN desktop light `56:3428`, EN mobile dark `61:6259`, EN mobile light `61:6479`, AR desktop dark `56:3940`, AR desktop light `56:4452`, AR mobile dark `61:6699`, AR mobile light `61:6919`. No reactions exist on the eyebrow, title, float tag, visual, or vertical text; no hover/active states exist in Figma for Hero elements. Marquee had no prototype interactions or motion nodes.

**Motion implementation recommendation:** reproduce the exact 2s stagger/keyframes with CSS animations (`animation-fill-mode: both`; CSS custom properties or per-element delay based on the percentages above), keep content visible if animations fail, and under `prefers-reduced-motion: reduce` disable all Hero animations and Marquee drift while rendering the final visible state. The generated Figma code's `import { motion } from "motion/react"` is a Figma preview artifact; neither `motion` nor Framer Motion is installed in the project — do not add a dependency for this. See §11 D-S1 for the loop-vs-once decision.

### 6.3 Marquee motion/behavior

- Figma has no motion nodes for the Services Marquee; the shared component's existing behavior applies: continuous lime-track drift (`30s linear infinite`, reversed in RTL, Frame B behavior preserved), `prefers-reduced-motion: reduce` disables track animation, accessible labelled group, decorative bands `aria-hidden`. Do not invent a new marquee animation or fork the component. The shared component's current single-band variant has exact Services dimensions; see §6.1 and §11 D-S2.

### 6.4 Accessibility notes

- Page heading hierarchy: Services Hero title is the page `<h1>` (one `h1` per page); render line 1 and line 2 as block spans inside the `h1` so wrapping works. Outline-only line is still real text (not an image); ensure contrast: outlined text over `bg/base` in theme `text/primary` meets contrast; line 2 uses `accent/text` (lime on dark / blue on light) — check contrast in both themes and preserve focus-visible outline.
- Breadcrumb: localized `<nav aria-label="Breadcrumb">` (aria label localized) with Home link (`next/link` to `/${locale}` or `"/"`), `aria-current="page"` on current; focus-visible on link; separator decorative.
- Float tag: static non-interactive; text readable by AT in logical order `04` → label; icon/glyph decorative (`aria-hidden` on square glyph; ensure label not duplicated). No tabindex.
- Hero image: `next/image` `fill`, `priority`, appropriate `sizes`; alt treatment per §11 D-S3 (Figma `alt=""`; decorative is defensible because title/tag carry the message; if descriptive alt is chosen, localize EN/AR). Decorative duotone overlay `aria-hidden`/pseudo-element.
- Motion: exact timings above; reduced-motion static; ensure no content hidden when animations are disabled; transform/opacity only; no layout shift (reserve final space; transforms don't affect layout). Verify Arabic glyphs don't clip during translateY/scale (outline stroke may clip if overflow hidden; keep overflow visible on Col; Row overflow clip per Figma may clip tag overhang? Check carefully: Figma Row says `overflow-clip` but tag is inside Row bounds; row is 1280 wide with visual/tag inside; Col text stroke extends ~1.5px outside glyphs; parent Col/Row `overflow-clip` in generated code could clip stroke or descenders — test; keep overflow visible where needed for Arabic ascenders/descenders while preventing page horizontal overflow).
- No forms/accordions/carousels in Hero.

---

## 7. Asset inventory with verified local paths

| Local path | Purpose / Figma slot | Source evidence | Verified actual file | Notes |
| --- | --- | --- | --- | --- |
| `public/images/services/hero.webp` | Services Hero photo (Visual background, both themes/locales/viewports; duotone applied in CSS) | C1 Services Hero image fill (`4248:2338` etc; imageHash `8734085c2e15cb38a99cc6fce5d122183de72234`) | WebP, **1280×1024**, 53,478 bytes (converted from official 1280×1024 PNG, 1,417,830 bytes) | Display slot 560×440 desktop, 350×240 mobile; 2× desktop ideal 1120×880 → source 1280×1024 exceeds; mobile ideal 700×480 → exceeds. `object-fit: cover`; Figma uses default center crop (project image rule prefers `center top` for card photos — verify crop against Figma; see §10). Same source asset for all 8 variants; no separate light poster. |

- **Marquee:** no image/SVG asset required; use shared `Marquee` component (existing copy, CSS bands).
- **No other assets** in Hero/Marquee: float tag icon is a glyph `↗`; breadcrumb slash is text `/`; vertical text is text; lime duotone is CSS multiply.
- The C1 "Generated images" assets on page `2:24` (`img/hero-sprint`, `g1`–`g6`) are **different stylized illustrations**, not this hero photo (`hero.png` is the realistic/illustrative runner shown in the Services frame; verified distinct image hash/content). Do not substitute them.
- Existing pre-approved assets (`public/images/home/*`, `public/brand/*`, etc.) are untouched.

---

## 8. Responsive behavior

Figma supplies 1440px and 390px only. The following is a derived implementation plan (non-token decisions) consistent with `AGENTS.md` §11 / `DESIGN_SYSTEM.md` §4; exact match at 1440 and 390 is required.

| Range | Hero layout | Typography / elements | Marquee |
| --- | --- | --- | --- |
| ≥ 1440 (wrapper max-width 1440 centered; background full-bleed) | `padding: 64px 80px 80px`; Row 1280 wide, Col 664 + gap 56 + Visual 560×440; EN Col left / Visual right, AR Visual left / Col right. | Exact desktop values in §2.1; vertical text present desktop (EN right / AR left); float tag overhang −36px inline-start at top 344. | Exact 1440×145 shared single-band variant; full-bleed width; continuous drift. |
| 1100–1439 (desktop fluid) | Keep 2-column layout; inline padding `clamp(40px, 5.55vw, 80px)` (80 at 1440); block `64px 0 80px`; Row grid/flex `minmax(0, 664fr) minmax(0, 560fr)` with gap `clamp(32px, 3.9vw, 56px)`; Visual aspect-ratio `560 / 440`, height auto; Col min-width 0. | Title `clamp(56px, 5.56vw, 80px)` with same 0.92/1.25 line-heights; stroke scale 1.5px; eyebrow/breadcrumb fixed; float tag top `clamp(220px, 23.9vw, 344px)` or bottom-anchored `clamp(18px, 2.15vw, 31px)` with inline-start −36px, keeping overhang inside Row gap; vertical text keep Figma edge inset (approx 44px EN right / 24px AR left) or hide below 1200 if tight. | Shared variant desktop geometry (145px); may remain desktop until ≤767 per existing shared component. |
| 768–1099 (tablet, derived recommendation) | Stack vertically (like mobile) to avoid cramped columns: `padding: 48px 40px 64px`; Row flex-column gap 28–32; Col width 100%; Visual width 100% with aspect-ratio ~560/440 or height `clamp(280px, 45vw, 380px)`; keep 28px radius; Col centered text? Keep locale start alignment. | Title `clamp(48px, 6vw, 64px)` (EN 0.92 / AR 1.25); stroke 1.25–1.5px; tag: inset-inline-start 20–24px, bottom 16px, no overhang; hide vertical text (desktop-only detail; prevents edge clipping); float tag sizes unchanged EN 174×65 / AR 148×66. | 145px desktop single-band layout; ensure track drift continuous and overflow clipped; or shared component breakpoint if later generalized (do not add a new marquee). |
| ≤ 767 (mobile reference 390; 320–390) | Exact Figma mobile: `padding: 28px 20px 40px`; Row column gap 28; Col gap 18 full width; Visual 350px wide × 240px high (percent width, fixed height 240 or aspect-ratio 350/240; radius 20); float tag top 164px, inset-inline-start 16px; vertical text absent. EN title 44px/0.92, AR 44px/1.25; outline stroke 1px; height content-driven (EN 573 / AR 526 at 390). | EN/AR mobile typography in §2.2; tag EN 174×65 / AR 148×66; gap 10 inside tag; 32px icon. | Exact 390×88 shared single-band variant (band 48 at top 20, type 22px, gap 22, separators 14px). |
| ≤ 360 (narrow guard) | Same mobile rules; ensure no horizontal page scroll. Visual width 100%; float tag at inset 16 fits (EN tag 174 within visual min width 280 at 320 → 16+174=190 < 280; AR tag 148 fits). Title: reduce font-size if needed `clamp(36px, 11.28vw, 44px)` EN (at 390 = 44px; at 320 = 36px) so long EN word `EXPERIENCE.` doesn't overflow 280px inner width; AR keep 44px only if line fits else clamp min 36px; allow natural wrapping; do not use fixed heights; ensure breadcrumb/vertical gaps safe. `overflow-x` must stay hidden/clip on page; Row clip should not cut Arabic glyphs/tag (use overflow visible inside bounded wrapper if needed). | Use mobile Marquee; verify track content doesn't introduce page scrollbar. |

- `overflow: clip` on Row in Figma: in implementation avoid clipping the 1.5px outline stroke/descenders or the float tag overhang at any locale; use safe `overflow: visible` on inner content while controlling page overflow at section level. Verify at all test widths.
- Do not hard-code Hero heights; heights result from padding + content (note EN mobile taller than AR because title wraps 4 vs 2 lines).

---

## 9. RTL requirements

- Locale sets `dir="rtl"` for Arabic; use logical CSS (`padding-inline`, `margin-inline`, `inset-inline-start/end`, `text-align: start`, `gap`). Hero layout mirrors structurally: Col on right, Visual on left; text right-aligned; do not simply use physical left/right or `row-reverse` hacks — DOM order Col then Visual with flex direction handled by `dir` gives the correct sides.
- **Float tag overhang:** desktop always at inline-start `−36px` relative to Visual (EN left; AR right); mobile inset-inline-start 16px. Icon at inline-start (EN left of text; AR right of text) with logical DOM `[icon, text]`; text block right-aligned in AR; keep exact EN 174×65 vs AR 148×66 sizes (different intrinsic width due to copy).
- **Vertical text:** EN at right edge (approx x=1378–1396), AR at left edge (approx x=24–44, width 20px); rotation 90° clockwise via `matrix(0,1,-1,0,0,0)` (or CSS writing-mode equivalent); keep bidi-safe Arabic copy; hidden mobile; verify placement at tablet/wide.
- **Breadcrumb:** logical order Home link → separator `/` → current page; in RTL Home appears on the right, current on the left; right-aligned; link text muted, current primary; AR separator/links use Readex Pro 14px/1.65; keep `الرئيسية` (homeland/Home) exact. Do not reverse by JS.
- **Title:** Arabic line 1 outline-only (`text/primary` stroke 1.5px desktop / 1px mobile, OUTSIDE) + line 2 `accent/text`, right-aligned; keep `ارتقِ بتجربة` diacritic; Alexandria Black normal (no italic, no uppercase, no negative tracking) 80px/1.25 desktop, 44px/1.25 mobile; allow natural wrapping and enough line-height; avoid fixed heights clipping glyphs/stroke.
- **Typography:** Arabic eyebrow/body/tag label/breadcrumb/vertical text Readex Pro (Medium/Regular/SemiBold for glyph) with tracking 0, line-height 1.65; Arabic title 1.25; no uppercase transform; `text/muted` color; `accent/text` changes to `#0052cc` in Light.
- **Mixed content:** `02 — الخدمات` (digits + dash), `04` + Arabic label, vertical text `تأسس 2026 · الرياض · عنان للاستدامة`, marquee Arabic words with `✦`; keep digits/separators visually in order; use `<bdi>`/`dir` isolation if mixed runs reorder. No phone/email/Latin abbreviations besides `2026` and `EST.` (EN only).
- **Marquee in RTL:** shared component already sets `dir` and reverses animation; keep its Arabic copy/fonts and separator handling; verify Arabic lavender? no — lime band with black Arabic display text; no italics, no negative tracking.
- **Motion in RTL:** transforms are vertical (translateY) and scale only (direction-neutral); AR desktop uses the different stagger order (Visual first); AR mobile matches EN order. Verify Arabic glyphs/outline don't clip during scale/translate; reduced-motion static visible.
- Verify EN/AR independently at 390, 768, 1024, 1440, 1920+ in Dark and Light.

---

## 10. Implementation notes

- **Suggested files:** `src/components/services/hero.tsx` (server) + `hero.module.css` + optional `hero-data.ts`; compose `Marquee` inside this Hero component (e.g., render `<Marquee locale={locale} variant="about" className={styles.marquee} />` below the Row inside the same `<section>` or inside the Hero wrapper; ensure only one Hero section background and no seam/gap). The Services page file will later compose `Hero` → `Paths`; do not duplicate global shell components (`Navbar`/`GlobalCTA`/`SiteFooter` come from layout).
- **Marquee:** reuse existing `src/components/design-system/marquee.tsx`; current working tree already has `variant="about"` single-band implementation matching Services dimensions/copy. Prefer generalizing the variant name (e.g., `variant="single"` / `singleBand` with `about` kept as alias) only as a small shared-component change if approved; otherwise reuse `variant="about"` as provisional without forking. Preserve Home default two-band behavior, existing copy, RTL rules, and reduced motion.
- **Tokens/CSS:** use `--bg-base`, `--accent-text`, `--text-primary`, `--text-muted`, `--bg-surface`, `--border-strong`, `--accent-lime`, `--accent-on-lime`; scope direct measurements (radii 28/20, padding, gaps, tag geometry, type sizes, stroke widths 1.5/1px, rotation) in CSS module with comments as direct Figma values, not global tokens. Use `:global(html[lang="ar"])` overrides for fonts/line-heights/tracking/alignment matching existing section patterns. Use `isolation: isolate` + pseudo-element multiply overlay for duotone; ensure rounded clipping.
- **Title outline:** implement with `-webkit-text-stroke: 1.5px var(--text-primary)` desktop / `1px` mobile on transparent-fill line 1 (Figma stroke is OUTSIDE; webkit-text-stroke is centered — if visual weight looks heavier, use a paint-order/text-stroke technique or double-stroke trick; document as implementation approximation). Keep line 1/line 2 as block spans inside a single `<h1>`; let EN wrap naturally (verify wraps `ELEVATE / YOUR / WORKOUT / EXPERIENCE.` at 664px/80px and 350px/44px; use actual font metrics; don't insert hard `<br>` that would hurt responsive wrapping or semantics).
- **Breadcrumb:** use next-intl `Link` to home (`href="/"` localized) for Home/الرئيسية; current `Services`/`الخدمات` span; separator `/` decorative; `<nav aria-label={...}>`.
- **Motion:** implement verified 2s timelines in CSS keyframes (with exact percentages/easing and locale/viewport-specific order); `animation-fill-mode: both`; default final state visible if CSS/JS fails; under `prefers-reduced-motion: reduce` set `animation: none` and ensure final opacity/transform. Do not use Figma's generated `motion/react` import; no dependency addition. Mark the loop-vs-once behavior per D-S1 (provisional: play once on load/entry with exact timings; isolate by a class/data attribute so switching to literal loop is trivial). No JS cleanup burden with CSS; if an IntersectionObserver one-shot variant is chosen, use a minimal client island and disconnect on unmount.
- **Images:** `next/image` fill with `sizes="(max-width: 767px) 350px, 560px"`; `priority`; existence guard (existing `existsSync` pattern from Home) optional/belt-and-suspenders; `object-fit: cover; object-position: center` per Figma FOV; verify crop and adjust to `center top` only if Figma crop requires. Alt per D-S3 (provisional decorative `alt=""`).
- **Do not touch:** shared Navbar/Footer/GlobalCTA, Home sections, other Services sections, concurrently added About work, docs/README; no new preview routes; no Figma URLs at runtime; no new dependencies.
- **Verification after implementation:** `npm run lint`, `npx tsc --noEmit`, `npm run build`; browser check at 320/360/375/390/414/768/820/1024/1280/1440/1920+ widths × EN/AR × Dark/Light; verify title wrapping/stroke, tag overhang/position, vertical text, breadcrumb link/focus, one shared Marquee instance inside Hero, animation keyframes/timing, reduced-motion static, console cleanup, no horizontal overflow, assets, shared shell present once via layout.

---

## 11. Unresolved owner decisions

### D-S1 — Production motion treatment for Services Hero (verified 2s Figma timeline)

**Verified facts:** all 8 Hero variants contain a 2-second Figma motion timeline (`durationMs: 2000`, `loopMode: "loop"`, exported CSS `animation-iteration-count: infinite`) with staggered opacity/translateY 24px→0 and Visual scale 1.06→1 (exact percentages in §6.2). Loop restarts every 2s; at 0% all animated elements are opacity 0 again, so a literal implementation makes content disappear/replay continuously.

- **Options:**
  - **A — Literal Figma loop:** implement the 2s timeline as infinite loop exactly as exported (most literal to Prototype; repeated full-section fade-out/replay every 2s).
  - **B — Play once with exact verified timing/easing (recommended):** same keyframes/percentages/order/scale, but run once on initial load (Hero is above the fold) and hold final visible state; no repeated hide/show. Keep CSS keyframes isolated so A can be toggled by a CSS property/attribute if the owner later wants literal loop.
  - **C — Play once on scroll into view:** same timings but triggered by IntersectionObserver when Hero enters viewport; adds a small client island and is unnecessary for the above-the-fold Hero unless requested.
- **Recommendation:** **B** — preserves the verified choreography while avoiding repeated content hiding, accessibility/readability issues, and screenshot/UX flicker; reduced-motion renders the final state immediately.
- **Provisional assumption:** B (play once on load, exact 2s timings, final state persistent; reduced-motion static).
- **Impact:** animation feel/fidelity; no layout/asset/copy changes. A is more literal; B/C are visually calmer after first 2s. The Marquee's existing continuous drift is independent and should remain unchanged.

### D-S2 — Shared Marquee single-band variant naming / reuse

**Verified facts:** Services Marquee is a single straight lime band 145/88px, matching the shared component's current `variant="about"` CSS exactly; Home default must remain two-band/150/90. The shared `variant` prop was just added for About in the working tree.

- **Options:**
  - **A (provisional, recommended if minimizing shared changes):** reuse `variant="about"` unchanged for Services (no shared file edit; semantically odd name).
  - **B (cleaner):** generalize the shared prop to a neutral name such as `variant="single"`/`singleBand` with `about` retained as a backwards-compatible alias; reuse for both About and Services; preserve Home default and all existing behavior.
  - **C:** add a Services-specific branch/prop (avoid; risk of forking logic).
- **Recommendation:** B when shared-component scope permits; otherwise A.
- **Provisional assumption:** A (`variant="about"`) until implementation scopes a shared rename.
- **Impact:** shared component API only; visual/behavior identical; B touches `marquee.tsx`/CSS/tests while A is zero-diff shared.

### D-S3 — Hero photo alt treatment (minor accessibility choice)

**Verified facts:** Figma image layers have `alt=""`; the hero title/tag carry the message.

- **Options:** (a) decorative `alt=""` (recommended, matches Figma and avoids duplicate/stylistic alt); (b) localized descriptive alt (e.g., EN “Runner sprinting in a dark gym”, AR equivalent) for a richer screen-reader image description; (c) decorative with `aria-hidden` wrapper.
- **Recommendation:** (a).
- **Provisional assumption:** `alt=""`.
- **Impact:** screen-reader verbosity only; no visual/layout change.

### Evidence note — Arabic title line-height (not blocking)

`DESIGN_SYSTEM.md` general Arabic display rule says 1.18; this section's verified AR frames specify **1.25** for the 80/44px title (and 1.65 for body/eyebrow). Implement the section-specific verified `1.25` (consistent with concurrently authored About sections) and leave the global token unchanged; owner may confirm at acceptance.

### Non-decision notes

- Figma frame motion includes `00 Header` (`translateY(-16px) → 0`, opacity 0→1 at 25%, 2s loop) in the Hi-Fi Services frame; this belongs to the shared Navbar (out of scope) — do not modify the approved Navbar from this section task.
- No hover/pressed/active states exist in Figma for Hero breadcrumb/link/tag; existing global focus-visible style applies.

---

## 12. Acceptance criteria

- [ ] `01 Hero` matches C1 Services in EN/AR, Desktop/Mobile, Dark/Light: padding (64/80/80 desktop; 28/20/40 mobile), Row gap 56/28, Col widths/heights, title 80/44px, outline stroke 1.5/1px OUTSIDE `text/primary` + filled `accent/text` line 2, eyebrow/breadcrumb/tag/vertical-text typography and exact copy, hero height 584 desktop and content-driven 573 EN / 526 AR mobile.
- [ ] Hero photo renders from `public/images/services/hero.webp` via `next/image` (`priority`, appropriate `sizes`, cover crop, radius 28/20) with `accent/lime` multiply duotone; no broken/missing assets; no Figma URLs.
- [ ] Float tag exact dimensions/overhang (EN 174×65 / AR 148×66; desktop −36px inline-start at top 344; mobile inset 16 top 164), icon square/glyph, copy, logical placement in AR; vertical text present desktop only at verified sides/rotation, hidden mobile; breadcrumb Home links to locale Home with accessible markup/focus and current page is plain text.
- [ ] Existing shared `Marquee` is reused **inside Hero** (single instance), single-band 145/88 exact Figma dimensions/typography/copy; no forked marquee; Home default two-band unchanged; RTL drift/reduced-motion behavior preserved; no gap between Hero and Marquee.
- [ ] Dark/Light tokens match §4; Light theme uses `#f4f4f1` background, `#0052cc` accent, `#0c0c0c` stroke/current, `#6b6b6b` muted, `#ffffff`/`#c9c9c2` tag; photo/duotone/lime marquee fixed; EN/AR both themes checked.
- [ ] Motion: exact 2s keyframes/stagger/scale/opacity per §6.2 (EN/AR desktop sequence differences honored; mobile no vertical text), one-shot vs loop per D-S1 provisional, reduced-motion disables all Hero + Marquee animation and shows final visible state; content visible without JS; no layout shift/clipping of Arabic or outline strokes; no new dependency.
- [ ] Responsive: no horizontal page scroll/overlap/clipping at 320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1440, 1920+; derived tablet stack and fluid desktop behave intentionally; tag remains readable; title wraps cleanly; RTL mirrored correctly.
- [ ] Accessibility: single page `h1`, semantic breadcrumb nav/link/`aria-current`, decorative icon/duotone hidden, meaningful alt or decorative per D-S3, keyboard focus-visible preserved, contrast checked in both themes, tag and vertical text readable/not focusable.
- [ ] Global shell appears exactly once via `src/app/[locale]/layout.tsx` when the Services page is composed (no Navbar/GlobalCTA/Footer duplication in Hero).
- [ ] `npm run lint`, `npx tsc --noEmit`, `npm run build` recorded; owner resolves D-S1/D-S2 and performs final manual acceptance.
