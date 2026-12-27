# C1 About Us — 04 Video Section Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, or dependency changes).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-24.
**Handoff status:** Research complete. Implementation may proceed for the visual section and poster/play UI; final play behavior is blocked by an unresolved owner decision (§11, D-V1).

**Authoritative rules:** `AGENTS.md`, `DESIGN_SYSTEM.md` (shared shell, mandatory animation, and reuse-only horizontal-drag rules remain in force).

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **About Us** page, section **`04 Video`** only.
- Coverage: English (LTR) and Arabic (RTL) × Desktop (1440px) and Mobile (390px) × Dark and Light.
- Section structure, typography, colors/theme behavior, imagery, layout, interactions/prototype data, motion evidence, accessibility notes, responsive plan, RTL requirements, and assets.

### 1.2 Out of scope

- Every other About Us section (`01 Hero`, `02 Who we are`, `03 Core values`, `05 Meet the expert`, `06 Partners`, `09 Final CTA`, Header/Footer).
- No Hero/Marquee work applies here: this is not a page Hero, so the shared `Marquee` is not used in this section. `Navbar`, `GlobalCTA`, and `SiteFooter` are mounted once by the shared locale layout and must not be recreated here.
- No horizontal-drag interaction exists in this section, so `use-horizontal-drag.ts` is not applicable here.
- No Concept 2/3 nodes, copy, assets, or interactions were inspected or used.
- No Figma mutation, no source edits, no config/dependency edits.

### 1.3 Evidence method

- Inspected with Figma MCP `get_design_context`, `get_metadata`, `get_interaction_context` (detail), and `get_motion_context` (recursive) on the About Us flow frames and section nodes listed below.
- Assets downloaded from Figma MCP asset responses, converted/organized locally, and verified with Sharp metadata and file hashes (see §7).
- Temporary Figma asset URLs are not recorded or used at runtime.
- Working tree note: before this task the repo already contained uncommitted work (including modified `AGENTS.md`, `DESIGN_SYSTEM.md`, `README.md`, deleted legacy docs, modified `src/components/layout/navbar.*`, new `research/`, new About assets, and concurrently added About components/page folders). All pre-existing work was preserved; this task added only this handoff and the Video/Meet-the-Expert assets listed in §7.

### 1.4 About Us frame / section node table

All frames are the C1 inner-page About Us flow frames (same flow family recorded in `research/shared-shell/navigation-footer-links.md` §3.3). All section coordinates below are relative to the page frame; the section spans the full 1440px / 390px width.

| Locale / viewport / theme | About Us page frame | `04 Video` section | Section size | Video container | Overlay | Play button | Play glyph | Ellipse ring | Caption | Eyebrow | Title | Body |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4247:2181` | `4247:2327` | 1440×840 | `4247:2328` | `4247:2329` | `4247:2330` | `4247:2331` | `4247:2332` | `4247:2333` | `4247:2334` | `4247:2335` | `4247:2336` |
| EN Desktop Light | `4247:2454` | `4247:2590` | 1440×840 | `4247:2591` | `4247:2592` | `4247:2593` | `4247:2594` | `4247:2595` | `4247:2596` | `4247:2597` | `4247:2598` | `4247:2599` |
| EN Mobile Dark | `4247:2707` | `4247:2831` | 390×468 | `4247:2832` | `4247:2833` | `4247:2834` | `4247:2835` | `4247:2836` | `4247:2837` | `4247:2838` | `4247:2839` | `4247:2840` |
| EN Mobile Light | `4247:2961` | `4247:3075` | 390×468 | `4247:3076` | `4247:3077` | `4247:3078` | `4247:3079` | `4247:3080` | `4247:3081` | `4247:3082` | `4247:3083` | `4247:3084` |
| AR Desktop Dark | `4247:4743` | `4247:4889` | 1440×840 | `4247:4890` | `4247:4891` | `4247:4892` | `4247:4893` | `4247:4894` | `4247:4895` | `4247:4896` | `4247:4897` | `4247:4898` |
| AR Desktop Light | `4247:5016` | `4247:5152` | 1440×840 | `4247:5153` | `4247:5154` | `4247:5155` | `4247:5156` | `4247:5157` | `4247:5158` | `4247:5159` | `4247:5160` | `4247:5161` |
| AR Mobile Dark | `4247:5269` | `4247:5389` | 390×468 | `4247:5390` | `4247:5391` | `4247:5392` | `4247:5393` | `4247:5394` | `4247:5395` | `4247:5396` | `4247:5397` | `4247:5398` |
| AR Mobile Light | `4247:5531` | `4247:5641` | 390×468 | `4247:5642` | `4247:5643` | `4247:5644` | `4247:5645` | `4247:5646` | `4247:5647` | `4247:5648` | `4247:5649` | `4247:5650` |

Page-section context (section order in the About frames): `00 Header` → `01 Hero` → `02 Who we are` → `03 Core values` → **`04 Video`** → `05 Meet the expert` → `06 Partners` → `09 Final CTA` → `10 Footer`. `04 Video` sits between Core values and Meet the expert.

---

## 2. Desktop and Mobile specifications

All values below are **direct Figma layer/frame measurements** unless explicitly identified as a Figma variable. All elements are absolutely composed inside a full-width media container.

### 2.1 Desktop (1440px reference; identical frame dimensions for EN/AR and Dark/Light)

| Property | Verified Figma specification |
| --- | --- |
| Section frame | 1440×840; background `bg/base` (variable). |
| Section padding | 120px block, 80px inline (left/right). Content block = 1280×600. Flex column; `items-start` in EN, `items-end` in AR. |
| Media container | 1280×600; border radius **36px** (direct, not a token); `overflow: hidden`; image fills container with `object-fit: cover`. |
| Poster image | C1 Video image layer, absolute inset 0, covers container, clipped by 36px radius. |
| Gradient overlay | Absolute inset 0; linear gradient top→bottom: `rgba(10, 10, 10, 0)` from 30%, to `rgba(10, 10, 10, 0.9)` (`#0a0a0ae6`) at bottom. Direct effect. |
| Play button | Lime circle `accent/lime` `#d3fe31`; **112×112**; radius 999px; horizontally centered (x=584 within 1280; page x=664) and vertically centered at y=244 within 600 (center y=300). Contains the glyph `▶` at 34px, color `accent/on-lime` `#0c0c0c`. |
| Play ring (Ellipse) | **148×148** transparent circle centered on the play button: top-left 18px outside the button (left 566, top 226). 1.5px stroke `#D3FE31` (`accent/lime`), no fill. Decorative outline. |
| Caption block | Positioned **48px from the inline-start edge** and **48px from the bottom** of the media container; width **640px**; flex column, gap **8px**, text align start (EN left / AR right). |
| Eyebrow | `04 — EXPERIENCE`; 13px / 1.5; Space Grotesk Medium (label role); tracking **16%** (`0.16em`); color **`#d4ff30`** (direct, not a token). EN only: authored uppercase. |
| Title | `EXPERIENCE THE GYM`; 48px / **0.92**; Archivo Black Italic (display); color **`#fcfcfc`** (direct); uppercase as authored. |
| Body | `Where your fitness journey thrives`; 18px / 1.5; Roboto Regular; color **`#d9d9d9`** (direct). |

**AR desktop deltas:** section `items-end`; caption is right-aligned with 48px inset from the right edge (code physical left 592 + width 640 inside 1280 = right inset 48). Caption code top 425 vs EN top 445 — both are bottom-inset 48px when line boxes are included, so position from the bottom per §2 above. Play button/ring same physical geometry as EN. Eyebrow is `Readex Pro Medium` 13px / **1.65**, tracking **0**; title is `Alexandria Black` 48px / **1.25**, color `#fcfcfc`; body is `Readex Pro Regular` 18px / **1.65**, color `#d9d9d9`. Play glyph is `Readex Pro SemiBold` 34px.

### 2.2 Mobile (390px reference; identical frame dimensions for EN/AR and Dark/Light)

| Property | Verified Figma specification |
| --- | --- |
| Section frame | 390×468; background `bg/base` (variable). |
| Section padding | 64px block, **20px** inline (left/right). Content block = 350×340. Flex column; `items-start` in EN, `items-end` in AR. |
| Media container | 350×340; border radius **24px** (direct); `overflow: hidden`; poster `object-fit: cover`. |
| Gradient overlay | Same gradient as desktop: transparent from 30% → `rgba(10, 10, 10, 0.9)` at bottom. |
| Play button — EN | Lime circle **72×72**; horizontally centered (left 139 inside 350; center x=175); **top 84** (center y=120 — note: not vertically centered in the 340 container). Glyph `▶` **24px**, Roboto Bold, `accent/on-lime`. |
| Play ring — EN | **108×108** circle centered on the button (left 121, top 66); 1.5px `#D3FE31` stroke. |
| Play button — AR | Lime circle **64×64**; left 143 inside 350 (center x=175); top **88** (center y=120). Glyph `▶` 24px, Readex Pro SemiBold. |
| Play ring — AR | **100×100** circle centered on the button (left 125, top 70); 1.5px `#D3FE31` stroke. |
| Caption block | Positioned **20px from the inline-start edge** and **20px from the bottom**; width **300px** (EN physical left 20; AR physical left 30 = 20px from right edge inside 350); flex column, gap **8px**, text align start. |
| Eyebrow | Same as desktop: 13px, EN tracking 16% / AR tracking 0; colors/families same. |
| Title (EN) | 22px / 0.92; Archivo Black Italic; `#fcfcfc`. |
| Title (AR) | 22px / 1.25; Alexandria Black; `#fcfcfc`. |
| Body (EN) | 14px / 1.5; Roboto Regular; `#d9d9d9`. |
| Body (AR) | 14px / 1.65; Readex Pro Regular; `#d9d9d9`. |

- **Hidden/visible differences:** none. All three caption lines and the play control are visible on mobile and desktop in both locales. Only sizes/positions/typography scale; copy is identical across viewport sizes per locale.
- **The poster is the same image on desktop and mobile** (object-cover crops it differently).

---

## 3. EN and AR differences (exact copy, independently transcribed)

### 3.1 Exact copy

| Element | English (all EN frames) | Arabic (all AR frames) |
| --- | --- | --- |
| Eyebrow | `04 — EXPERIENCE` | `04 — التجربة` |
| Title | `EXPERIENCE THE GYM` | `عِش تجربة النادي` |
| Body | `Where your fitness journey thrives` | `حيث تزدهر رحلتك الرياضية` |
| Play glyph | `▶` (U+25B6) | `▶` (same glyph, not mirrored) |

Notes:
- Arabic title begins with `عِش` (with kasra diacritic on the ع) — keep the diacritic exactly as authored.
- Arabic eyebrow keeps the Latin digits `04` and em dash format `04 — التجربة`; in RTL, isolate/bidi-safe rendering should keep the number sequence visually stable (the Figma layout shows `04 —` at the right start of the Arabic eyebrow).
- EN copy is authored uppercase in Figma. Do not apply global uppercase to Arabic (no uppercase transform).

### 3.2 Typography / layout differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Direction/alignment | LTR; caption aligned to the left edge (48px desktop / 20px mobile). | RTL; caption aligned to the right edge (48px desktop / 20px mobile). |
| Eyebrow font | Space Grotesk Medium 13px / 1.5, tracking 16% (2.08px). | Readex Pro Medium 13px / 1.65, tracking 0. |
| Title font | Archivo Black Italic 48px / 0.92 desktop; 22px / 0.92 mobile. | Alexandria Black 48px / 1.25 desktop; 22px / 1.25 mobile; non-italic. |
| Body font | Roboto Regular 18px / 1.5 desktop; 14px / 1.5 mobile. | Readex Pro Regular 18px / 1.65 desktop; 14px / 1.65 mobile. |
| Play glyph font | Roboto Bold 34px desktop / 24px mobile. | Readex Pro SemiBold 34px desktop / 24px mobile. |
| Play button diameter | 112 desktop; 72 mobile. | 112 desktop; 64 mobile. |
| Ring diameter | 148 desktop; 108 mobile. | 148 desktop; 100 mobile. |
| Play/ring geometry | Centered horizontally; desktop vertically centered; mobile center y=120 within the 340 container. | Same centers as EN, with the smaller 64/100 mobile sizes. |

- No Arabic line-height 1.18 is used in this section; the verified AR frames set title leading to **1.25** and eyebrow/body to **1.65**. See §11 for the DESIGN_SYSTEM line-height note.
- No negative tracking for Arabic; no italic/uppercase transforms for Arabic.

---

## 4. Dark and Light differences

| Element | Dark theme | Light theme |
| --- | --- | --- |
| Section background | `bg/base` = `#0c0c0c` (variable) | `bg/base` = `#f4f4f1` (variable) |
| Poster image | Same C1 poster | Same C1 poster |
| Gradient overlay | Same fixed `rgba(10,10,10,0)` → `rgba(10,10,10,0.9)` | Same fixed gradient |
| Play button fill | `accent/lime` `#d3fe31` (same) | `accent/lime` `#d3fe31` (same) |
| Play glyph | `accent/on-lime` `#0c0c0c` | `accent/on-lime` `#0c0c0c` |
| Ring stroke | `#d3fe31` (fixed SVG) | `#d3fe31` (fixed SVG) |
| Eyebrow / title / body | `#d4ff30` / `#fcfcfc` / `#d9d9d9` (direct fixed text colors over the photo) | Identical fixed colors (verified in EN/AR Light frames) |

- The media container is a **fixed dark photographic treatment** inside a theme-aware section: only the page background outside the rounded container changes between Dark and Light. Caption colors, gradient, lime play button, and lime ring do not change with theme.
- Verified directly from paired Dark/Light code contexts (identical color classes and SVG) and Light/Dark screenshots.

---

## 5. Layout and typography

### 5.1 Token vs direct usage

| Item | Classification | Value |
| --- | --- | --- |
| Section background | Figma variable | `bg/base` (`#0c0c0c` dark / `#f4f4f1` light) |
| Play button fill / glyph | Figma variables | `accent/lime` `#d3fe31` / `accent/on-lime` `#0c0c0c` |
| Ring stroke | Direct (SVG) | `#d3fe31`, 1.5px |
| Eyebrow color | Direct | `#d4ff30` |
| Title / body colors | Direct | `#fcfcfc` / `#d9d9d9` |
| Gradient | Direct effect | `linear-gradient(180deg, rgba(10,10,10,0) 30%, rgba(10,10,10,0.9) 100%)` |
| Container radius | Direct | 36px desktop / 24px mobile (not `radius/lg` 28px; keep scoped) |
| Section padding | Direct | 120/80 desktop; 64/20 mobile |
| Play/ring sizes | Direct | 112/148 desktop; EN 72/108 mobile; AR 64/100 mobile |
| Caption gap/insets | Direct | gap 8px; inline-start 48px + bottom 48px desktop; inline-start 20px + bottom 20px mobile; width 640 / 300 |

### 5.2 Type summary

| Locale / viewport | Eyebrow | Title | Body |
| --- | --- | --- | --- |
| EN desktop | Space Grotesk Medium 13px/1.5, 0.16em tracking, `#d4ff30`, uppercase | Archivo Black Italic 48px/0.92, `#fcfcfc` | Roboto Regular 18px/1.5, `#d9d9d9` |
| EN mobile | same eyebrow | Archivo Black Italic 22px/0.92, `#fcfcfc` | Roboto Regular 14px/1.5, `#d9d9d9` |
| AR desktop | Readex Pro Medium 13px/1.65, 0 tracking, `#d4ff30` | Alexandria Black 48px/1.25, `#fcfcfc` | Readex Pro Regular 18px/1.65, `#d9d9d9` |
| AR mobile | same eyebrow | Alexandria Black 22px/1.25, `#fcfcfc` | Readex Pro Regular 14px/1.65, `#d9d9d9` |

---

## 6. Components and interactions

### 6.1 Reuse / implementation shape

- No existing shared "Video section" primitive exists. Build a new About-specific section component (suggested `src/components/about/about-video.tsx` + `about-video.module.css`) following the project's Server Component-first convention; add `"use client"` only if the play behavior becomes interactive.
- Reuse `next/image` with `fill` and `sizes`; follow the existing Home asset-existence guard pattern (`existsSync(path.join(process.cwd(), "public", ...))` in `src/components/home/trainers.tsx`) so a missing file cannot issue a broken request.
- The play control is not the shared `Button` primitive (it is a custom circular lime control with a text glyph and separate ring asset). Render it as a real `<button type="button">` with a localized accessible name (e.g., EN “Play video”, AR “تشغيل الفيديو”) and `aria-hidden` on the decorative `▶` glyph/ring.
- The ring is an official decorative SVG; use the supplied local SVGs (desktop 148 / mobile EN 108 / mobile AR 100) or preserve the exact 1.5px stroke when scaling.

### 6.2 Verified interactions and motion

- **Prototype interactions:** none. `get_interaction_context` on the `04 Video` section root and on the Play node (`4247:2330`, plus ring) returned empty sources/actions for all About frames. There is no click reaction, link, modal, URL, or video destination attached to the play control in the Figma prototype.
- **Motion data:** `get_motion_context` (recursive) on the Video section and Play/ellipse returned no nodes/keyframes/timelines. Figma exports no motion specification for this section.
- **States:** no hover, active, focus, or pressed variant of the play button exists in C1.
- **Mandatory animation rule (owner decision):** this section must still receive an intentional animation treatment. Because Figma is silent, the Implementer owns the motion design and must document it as an implementation decision (not Figma motion). A suitable direction is a subtle scroll-triggered reveal of the media container (opacity + slight scale/translate, with the caption rising by a small stagger), plus a restrained hover/focus treatment on the play control (ring scale/opacity). Keep content visible without JS, use transform/opacity, clean up observers/timers, avoid layout shift, and provide a complete `prefers-reduced-motion: reduce` static treatment. No animation library is installed; CSS + a small `IntersectionObserver` island (the pattern already used by the working-tree `SectionReveal` for other About sections) is sufficient without a dependency.

### 6.3 Accessibility notes

- Use a semantic `<section aria-labelledby="...">` with the visible title (`EXPERIENCE THE GYM` / `عِش تجربة النادي`) as the section `h2` (the section has no other heading). Eyebrow remains a non-heading `<p>`; body a `<p>`.
- Poster is a background photograph with all meaning carried by the visible caption; use `alt=""` (Figma `<img alt="">`, decorative) and `aria-hidden` on the ring. If the owner prefers a descriptive poster alt, that is a minor open choice; see D-V3.
- Ensure the play button meets target size (112px desktop; ≥64px mobile), has a visible focus indicator (project `:focus-visible` 2px lime outline, offset 4px — verify contrast over the photo; add a scoped focus ring if needed), and is keyboard operable.
- Poster text contrast is controlled by the fixed gradient; keep the gradient present in both themes.

---

## 7. Asset inventory with verified local paths

All paths below were downloaded from official C1 Figma layers, organized under `public/`, and verified with Sharp (`metadata`) and file size/hash checks. They exist in the repository now.

| Local path | Purpose / Figma slot | Source evidence | Verified actual file | Notes |
| --- | --- | --- | --- | --- |
| `public/images/about/video-poster.webp` | Video background poster for the `04 Video` container (all locales/themes/viewports) | C1 Video image layer (`4247:2328` EN desktop dark; same image fill across variants) | WebP, **1792×768**, 50,046 bytes | Display slot is 1280×600 desktop and 350×340 mobile (cover crop). 1792px wide is adequate at 1× and ~1.4× on desktop; 2× desktop ideal would be 2560×1200. The other Figma variants (light/AR/mobile) resolved to a 32×32 placeholder image from the MCP response, so the verified full-resolution EN Dark poster is used as the single shared poster. See D-V2. |
| `public/icons/about/play-ring.svg` | Desktop play ring (Ellipse), decorative | Figma Ellipse `4247:2332` / `2595` / `4894` / `5157` (desktop 148px) | SVG, 148×148 viewBox, circle `r=73.25`, stroke `#D3FE31` 1.5px, 262 bytes | Use at 148×148 desktop. |
| `public/icons/about/play-ring-mobile-en.svg` | EN mobile play ring (Ellipse), decorative | Figma Ellipse `4247:2836` / `3080` (108px) | SVG, 108×108 viewBox, circle `r=53.25`, stroke `#D3FE31` 1.5px, 262 bytes | Use at 108×108 EN mobile. Separate file preserves the 1.5px stroke at the mobile size. |
| `public/icons/about/play-ring-mobile-ar.svg` | AR mobile play ring (Ellipse), decorative | Figma Ellipse `4247:5394` / `5646` (100px) | SVG, 100×100 viewBox, circle `r=49.25`, stroke `#D3FE31` 1.5px, 262 bytes | Use at 100×100 AR mobile. Separate file preserves the 1.5px stroke at the mobile size. |

**Missing / not supplied:**

- **No video file or stream URL** exists in the C1 file/prototype for this section (the Play control has no interaction and no video asset exists). Do not invent an embed/URL. See D-V1.
- **No separate light-theme poster** is exposed; the four other variants resolved to a placeholder image. See D-V2.
- The play triangle is a text glyph `▶`, not an asset. No icon library asset is required.
- Pre-existing About assets (`public/images/about/hero.webp`, `public/images/about/who-we-are-photo-*.webp`, `public/icons/about/eye.svg`, `public/icons/about/instagram.svg`) belong to other About sections and were not touched.

---

## 8. Responsive behavior

Figma supplies only Desktop (1440px) and Mobile (390px). Intermediate widths are implementer-owned derivations; the table below gives a deliberate plan consistent with the project's breakpoint conventions (`AGENTS.md` §11, `DESIGN_SYSTEM.md` §4).

| Range | Section padding / container | Play + ring | Caption / typography |
| --- | --- | --- | --- |
| ≥ 1440 (reference, capped wrapper 1440px) | 120px 80px; media max-width 1280px (inner width 1440 − 160), height 600px, radius 36px | 112px button / 148px ring, centered both axes | Inline-start 48px, bottom 48px, width 640px; desktop sizes in §2.1 |
| 1100–1439 (desktop) | Keep 80px gutters (or fluid 40–80px if needed to keep comfortable line widths); block padding 120px; media height **`clamp(460px, 41.7vw, 600px)`** (recommended); radius 36px. At 1440 this resolves exactly to 600px. | 112px / 148px | Inline-start 48px, bottom 48px, width `min(640px, calc(100% - 96px))`; desktop type sizes |
| 768–1099 (tablet, derived) | 40px inline gutters; block padding 96px; media height **`clamp(360px, 52vw, 520px)`**; radius 28px | Scale with **`clamp(84px, 9vw, 112px)`** button, ring = button + 36px (or fixed 96px/132px; keep 1.5px stroke) | Inline-start 40px, bottom 40px, width `min(640px, calc(100% - 80px))`; title `clamp(32px, 4.2vw, 44px)`; body 17px; eyebrow 13px |
| ≤ 767 (mobile reference 390) | 64px 20px; media 350px wide (100% of inner), height 340px, radius 24px | EN 72px / 108px ring; AR 64px / 100px ring; centered horizontally; center y=120px within the 340 container | Inline-start 20px, bottom 20px, width 300px (max-width `calc(100% - 40px)`); title 22px; body 14px; eyebrow 13px |
| ≤ 360 (narrow guard) | Same mobile rules; allow caption width to shrink (`max-width: calc(100% - 40px)`) and keep `overflow: hidden` clipping; avoid fixed widths on text | Keep buttons ≥64px; ensure centered | Ensure Arabic title/body wraps naturally if needed rather than clipping; no horizontal page scroll |

- Use logical inset properties (inline-start + bottom) so EN and AR caption positions are exact without physical left/right exceptions. The play/ring center is the same in both locales.
- On ≤767 the caption is bottom-aligned (line-height differences explain the different Figma `top` values for EN/AR); do not position by fixed top offsets that would break Arabic wrapping.
- Preserve the fixed 2.133:1 desktop aspect feel with fluid heights; avoid fixed heights that could clip Arabic ascenders/descenders when the caption wraps at narrow widths. At the two Figma reference widths, match the exact dimensions.
- Poster `sizes`: `(max-width: 767px) 350px, 1280px` (adjust to actual responsive widths; never load wider than needed).

---

## 9. RTL requirements

- Root direction comes from locale (`dir="rtl"` for Arabic); set `dir` on the section only if needed for inline behavior. Use logical CSS (`inset-inline-start`, `margin-inline`, `padding-inline`, `text-align: start`).
- **Caption:** anchor from inline-start (right) and bottom; width 300/640; all text right-aligned in AR; EN left-aligned. Do not mirror via `row-reverse` hacks — the flex column with text-align start handles both.
- **Play/ring:** horizontally centered; do not mirror the `▶` glyph (Figma uses the same `▶` in AR). Ring sizes differ in AR mobile (100 vs 108) and the button is 64 vs 72; honor the locale-specific sizes.
- **Eyebrow digits:** `04 — التجربة` contains Latin digits before Arabic text. Keep it rendered as a single string; use bidi isolation/`dir` handling if needed so “04 —” stays in the expected order at the start of the RTL line.
- **Typography:** Arabic title 48/22px line-height **1.25**, Alexandria Black, no italic, no negative tracking, no uppercase transform. Arabic eyebrow/body Readex Pro Medium/Regular, line-height 1.65, tracking 0. Do not force EN `letter-spacing` on Arabic.
- **Mixed content:** no emails/phones/Latin abbreviations in this section; only the eyebrow number/dash and the title `عِش` diacritic need care.
- Verify both desktop and mobile AR in Dark and Light (caption inset/right alignment, 64/100 mobile play sizes, Arabic wrapping, no clipped glyphs).

---

## 10. Implementation notes

- **Suggested files (non-binding names):** `src/components/about/about-video.tsx` (+ `about-video.module.css`). Compose it in the About page in the verified order (after Core values, before Meet the expert) when the About page task is approved. Do not touch `src/app/[locale]/layout.tsx` — the global shell is already mounted once there; never add Navbar/GlobalCTA/SiteFooter here.
- **Do not recreate shared primitives:** no Marquee in this section, no custom horizontal-drag logic, no new preview/demo route, no new dependency, no Figma runtime URLs.
- **Tokens/CSS:** use `var(--bg-base)`, `var(--accent-lime)`, `var(--accent-on-lime)`; scope direct values (radius 36/24, gradient, caption colors `#d4ff30/#fcfcfc/#d9d9d9`, spacing/sizes) in the CSS module with comments marking them as direct Figma measurements, not global tokens. Use `:global(html[lang="ar"])` overrides for AR font sizes/line heights/fonts in the CSS module (matching existing section patterns) and logical properties.
- **Play control provisional implementation:** render the visible lime button + ring (exact Figma visual) as an accessible `<button type="button">` with localized `aria-label`; do not attach a fake URL/embed. Leave the click handler unbound, a no-op callback, or an optional `onPlay` prop so the owner can wire the real behavior once D-V1 is answered.
- **Poster guard:** use `existsSync`/`hasPublicAsset` guard like Home sections; if missing, preserve the gradient/rounded container without a broken image request.
- **Image semantics:** `next/image` fill, `sizes="(max-width: 767px) 350px, 1280px"`, `object-fit: cover; object-position: center` (Figma uses default center crop for this full-bleed poster; this differs from the `center top` rule used for portrait/card photos — confirm visually at desktop/mobile). Decorative `alt=""` per Figma; see D-V3.
- **Animation:** implement intentional reveal/hover treatment as described in §6.2; reuse the project's existing About `SectionReveal` island only if it remains in the approved working tree, otherwise use an equivalent minimal client observer; mark motion as Implementer-owned. Respect `prefers-reduced-motion`; ensure content is visible if JS fails; clean up observers/timeouts/listeners.
- **Preserve:** all concurrently authored About files/assets in the working tree, Home sections, shared design-system primitives, and global layout. Do not rename/overwrite existing assets.
- **Verification after implementation:** `npm run lint`, `npx tsc --noEmit`, `npm run build`; browser checks at 320/360/375/390/768/820/1024/1280/1440/1920+ widths, EN/AR × Dark/Light, keyboard/focus, reduced-motion on/off, no horizontal overflow, asset rendering/proportions, and console cleanup.

---

## 11. Unresolved owner decisions

Verified facts are separated from open choices below.

### D-V1 — Play behavior / video source (blocking for final interaction)

- **Question:** What should the lime Play button do? C1 provides no video file, no stream URL, and no prototype interaction on the play node (`4247:2330` etc. have zero reactions; no video asset exists in the file).
- **Options:**
  1. Inline HTML5 video player using an owner-supplied local MP4/WebM (`<video controls poster=...>`), replacing the static poster/play composition when played.
  2. Accessible modal/lightbox video player opened by the Play button (focus trap, Escape, scroll lock, restored focus, reduced motion) with an owner-supplied local video.
  3. External video link/embed (e.g., YouTube/Vimeo) opened in a new tab or accessible iframe.
  4. Keep the Play button visible as a non-navigating placeholder/callback until an asset/destination is supplied.
- **Recommendation:** Option 2 (or Option 1 if a single inline player is preferred) once the owner supplies the video asset; until then use Option 4.
- **Provisional assumption:** Option 4 — visible accessible button with localized label, no URL/embed, no fake dialog.
- **Impact of changing it:** Adds video asset handling, player UI/dialog accessibility, focus management, performance/poster considerations; visual poster composition can remain unchanged. No design tokens change.

### D-V2 — Poster source/resolution (especially light/other variants)

- **Question:** Accept the single verified 1792×768 EN Dark poster for all locales/themes/viewports, or supply separate/higher-resolution posters? Figma’s other variants currently resolve to a 32×32 placeholder image from the tooling.
- **Options:** (a) Use the single verified 1792×768 poster everywhere (current assets); (b) owner supplies a 2560×1200 (2×) and/or separate light-theme poster; (c) crop/optimize per breakpoint.
- **Recommendation:** (a) until the owner supplies a final video/poster; upgrade to (b) when available.
- **Provisional assumption:** shared `public/images/about/video-poster.webp` for all variants.
- **Impact:** sharpness/art-direction only; layout unaffected. Changing asset path later requires updating code + handoff together.

### D-V3 — Poster alt text (minor accessibility choice)

- **Question:** Is the poster purely decorative (Figma `alt=""`, with the caption text carrying the message) or should it have a localized descriptive alt?
- **Options:** (a) `alt=""` decorative (recommended, matches Figma and avoids redundancy with the visible caption); (b) localized descriptive alt describing the gym scene; (c) mark as decorative via `aria-hidden` container + empty alt (equivalent to a).
- **Recommendation:** (a).
- **Provisional assumption:** `alt=""`; ring/glyph decorative.
- **Impact:** screen-reader verbosity only; no visual change.

### Evidence note — Arabic title line-height (not a blocking choice)

`DESIGN_SYSTEM.md` §3/§9 states Arabic display headings use line-height 1.18; this section’s verified AR frames specify **1.25** for the title (and 1.65 for eyebrow/body). Recommend implementing the section-specific verified value `1.25` for the Video title (consistent with the concurrently added About `who-we-are` CSS which also uses `1.25` for its AR title) while leaving the global 1.18 token unchanged. Owner may confirm during manual acceptance.

---

## 12. Acceptance criteria

- [ ] `04 Video` section matches the C1 About frames in EN and AR at 1440px and 390px: section padding, 36/24px radius, 600/340px media height, exact poster crop, gradient, centered play button/ring sizes and positions, caption copy and bottom/inline-start placement, typography sizes/families/colors/line-heights/tracking.
- [ ] Exact copy matches §3.1 in both locales (including `عِش` diacritic and `04 —` eyebrow strings); no invented copy.
- [ ] Dark/Light: only the page background `bg/base` changes; poster, gradient, lime play, lime ring, and caption colors stay fixed; both themes visually checked in EN and AR.
- [ ] Play control is a keyboard-focusable real button with localized accessible name and visible focus; ring/triangle decorative to AT; section heading is an `<h2>` labelled section.
- [ ] Local assets resolve from `public/images/about/video-poster.webp` and the three `public/icons/about/play-ring*.svg` files; no Figma URLs; missing-asset guard works; poster uses `next/image` with appropriate `sizes`.
- [ ] Intentional Implementer-owned animation exists (reveal/hover treatment) with cleanup and full `prefers-reduced-motion` support; content remains visible without JS.
- [ ] No horizontal overflow, overlap, clipped caption, or broken Arabic glyphs at 320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1440, 1920+ px; tablet/fluid rules look intentional.
- [ ] Global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is not duplicated in this section; no Marquee/drag-hook misuse; no new dependency/preview route.
- [ ] When the About page is composed, shared shell is present exactly once via the locale layout and this section appears between Core values and Meet the expert.
- [ ] `npm run lint`, `npx tsc --noEmit`, `npm run build` recorded; owner performs final manual acceptance and resolves D-V1/D-V2 before final media sign-off.
