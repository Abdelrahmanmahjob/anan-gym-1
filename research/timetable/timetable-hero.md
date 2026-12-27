# C1 Timetable — Hero (+ shared Marquee inside Hero) Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, or dependency changes).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-26.
**Handoff status:** Complete for research and assets. Implementation awaits owner decisions in §11 (Hero loop treatment, photo alt, shared Marquee reuse note, plus the Timetable section decisions in `timetable-timetable.md`).

**Authoritative rules:** `AGENTS.md`, `DESIGN_SYSTEM.md`. The global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must not be duplicated; the existing `src/components/design-system/marquee.tsx` must be reused inside this Hero; every section requires intentional animation with reduced-motion support. No Concept 2/3 evidence, copy, or assets were inspected or used.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **Timetable** page, **`01 Hero`** section only, plus the immediately adjacent **`Marquee`** frame because every page Hero must compose the existing shared Marquee inside Hero.
- Coverage: EN (LTR) / AR (RTL) × Desktop (1440px) / Mobile (390px) × Dark / Light.
- Layout, typography, theme treatment, exact copy, three-level breadcrumb (Home / Classes / Timetable), float tag (week range / THIS WEEK), desktop vertical text, photo + lime duotone, prototype interactions, verified Figma Hero motion, shared Marquee geometry, responsive/RTL plan, and verified local assets.

### 1.2 Out of scope

- Other Timetable page sections: `00 Header`, `02 Timetable` (its own handoff `timetable-timetable.md`), `09 Final CTA`, `10 Footer`; global shell and page CTA/Footer are out of scope and mounted once by the shared locale layout.
- No horizontal drag interaction exists in Hero or Marquee; the shared `src/hooks/use-horizontal-drag.ts` hook is not used in this Hero. (It is required for the Timetable mobile chips — see the Timetable handoff.)
- Do not modify shared `Navbar`, `GlobalCTA`, `SiteFooter`, Home default Marquee, or other approved/handoff sections.
- No Concept 2/3 nodes, copy, assets, or interactions; no Figma mutation, no source/config/dependency changes.

### 1.3 Evidence method

- Read-only Figma MCP `use_figma` (Plugin API) inspection of frames, children, typography, fills, strokes, bounds, reactions, image hashes, component sets and overflow direction; `get_motion_context` on all 8 Hero frames and Marquee frames; recursive structural/text comparison against duplicate Hi-Fi sections.
- Duplicate Hi-Fi sections on page `2:11`/`2:12`: `4303:52157` (EN) and `4303:69774` (AR). Their desktop Hero/Marquee/Timetable signatures match the flow frames (`diff: 0`), including geometry/text/style; flow sections `4251:3170` and `4252:2879` are the canonical references in this handoff.
- Hero photo and clock vectors were exported/verified from official C1 content; no temporary Figma URLs recorded or used at runtime.
- Working tree: pre-existing uncommitted research and implementation preserved; this task adds only the two Timetable handoffs and the verified assets under `public/` listed in §7.

### 1.4 Frame / Hero / Marquee node table

| Locale / viewport / theme | Timetable page frame (`48:2` flow) | `01 Hero` frame | Hero size | `Marquee` frame | Marquee size |
| --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4251:3171` | `4251:3211` | 1440×584 | `4251:3234` | 1440×145 |
| EN Desktop Light | `4251:3377` | `4251:3407` | 1440×584 | `4251:3430` | 1440×145 |
| EN Mobile Dark | `4251:3563` | `4251:3582` | 390×493 | `4251:3604` | 390×88 |
| EN Mobile Light | `4251:3746` | `4251:3755` | 390×493 | `4251:3777` | 390×88 |
| AR Desktop Dark | `4252:2880` | `4252:2920` | 1440×584 | `4252:2943` | 1440×145 |
| AR Desktop Light | `4252:3086` | `4252:3116` | 1440×584 | `4252:3139` | 1440×145 |
| AR Mobile Dark | `4252:3272` | `4252:3291` | 390×526 | `4252:3313` | 390×88 |
| AR Mobile Light | `4252:3467` | `4252:3476` | 390×526 | `4252:3498` | 390×88 |

Page context (flow frames, direct page-frame measurements): Figma frame order is `00 Header` → **`01 Hero`** → **`Marquee`** → `02 Timetable` → page-local `09 Final CTA` → `10 Footer`. The global shell components (`Navbar`, `GlobalCTA`, `SiteFooter`) remain mounted once by `src/app/[locale]/layout.tsx`; page code composes only Hero + Marquee and the page's own section(s).
- EN desktop: `00 Header` 0–99, `01 Hero` 99–683, `Marquee` 683–828, `02 Timetable` starts **y=828** (height 676, ends 1504), `09 Final CTA` 1504–2037, `10 Footer` 2037–2603.
- AR desktop: `00 Header` 0–101, `01 Hero` 101–685, `Marquee` 685–830, `02 Timetable` starts **y=830** (height 685, ends 1515), `09 Final CTA` 1515–2094, `10 Footer` 2094–2676.
- Mobile pages include Figma-only mock chrome (`#keep Status bar` 0–47 and `#keep Home indicator` at the page bottom); those are not web UI. Below `#keep Status bar`, `00 Header` is 47–118. EN mobile: `01 Hero` 118–611, `Marquee` 611–699, `02 Timetable` starts **y=699** (height 463, ends 1162), `09 Final CTA` 1162–1518, `10 Footer` 1518–2462. AR mobile: `01 Hero` 118–644, `Marquee` 644–732, `02 Timetable` starts **y=732** (height 468, ends 1200), `09 Final CTA` 1200–1553, `10 Footer` 1553–2555.

### 1.5 Key child node IDs

| Element | EN Desktop Dark | EN Desktop Light | EN Mobile Dark | EN Mobile Light | AR Desktop Dark | AR Desktop Light | AR Mobile Dark | AR Mobile Light |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Row | `4251:3212` | `4251:3408` | `4251:3583` | `4251:3756` | `4252:2921` | `4252:3117` | `4252:3292` | `4252:3477` |
| Col | `4251:3213` | `4251:3409` | `4251:3584` | `4251:3757` | `4252:2922` | `4252:3127` | `4252:3293` | `4252:3478` |
| Eyebrow | `4251:3214` | `4251:3410` | `4251:3585` | `4251:3758` | `4252:2923` | `4252:3128` | `4252:3294` | `4252:3479` |
| Title line 1 (outline) | `4251:3216` | `4251:3412` | `4251:3587` | `4251:3760` | `4252:2925` | `4252:3130` | `4252:3296` | `4252:3481` |
| Title line 2 (filled) | `4251:3217` | `4251:3413` | `4251:3588` | `4251:3761` | `4252:2926` | `4252:3131` | `4252:3297` | `4252:3482` |
| Breadcrumb | `4251:3218` | `4251:3414` | `4251:3589` | `4251:3762` | `4252:2927` | `4252:3132` | `4252:3298` | `4252:3483` |
| Visual | `4251:3224` | `4251:3420` | `4251:3595` | `4251:3768` | `4252:2933` | `4252:3118` | `4252:3304` | `4252:3489` |
| Float tag | `4251:3227` | `4251:3423` | `4251:3598` | `4251:3771` | `4252:2936` | `4252:3121` | `4252:3307` | `4252:3492` |
| Vertical text | `4251:3233` | `4251:3429` | — | — | `4252:2942` | `4252:3138` | — | — |

Key breadcrumb link IDs verified in dark frames: EN desktop Home `4251:3219`, Classes `4251:3221`; EN mobile Home `4251:3590`, Classes `4251:3592`; AR desktop الرئيسية `4252:2928`, الحصص `4252:2930`; AR mobile الرئيسية `4252:3299`, الحصص `4252:3301`. Marquee band text is inside each Marquee frame; both themes use the same official glyph art.

---

## 2. Desktop and Mobile specifications

All values are **direct Figma measurements** unless marked Variable/token. Light/Dark share geometry.

### 2.1 Desktop (1440px, EN and AR)

| Property | Verified Figma specification |
| --- | --- |
| Hero frame | 1440×**584**; `padding: 64px 80px 80px`; bg `bg/base` (Variable); flex column. |
| Row | 1280×440 at (80, 64); horizontal flex, gap **56px**, align-items center. EN: [Col 664 left, Visual 560 right]; AR: [Visual 560 left, Col 664 right]. |
| Content Col | **664px** wide; EN height **237** at y=101.5, left aligned; AR height **292** at y=74, right aligned. Vertical flex gap **24px** (eyebrow → title → breadcrumb). |
| Eyebrow | EN `03 — TIMETABLE`: Space Grotesk Medium 13px / 150%, tracking 16%, uppercase, `accent/text`. AR `03 — الجدول`: Readex Pro Medium 13px / 165%, tracking 0, `accent/text`. |
| Title | Two block lines, Col width 664. EN Archivo Black Italic **80px / 92%**, weight 900, uppercase: `CLASS` = transparent fill + **1.5px OUTSIDE stroke** `text/primary`; `TIMETABLE.` = fill `accent/text`. AR Alexandria Black **80px / 125%**, weight 900: `جدول` outline 1.5px OUTSIDE `text/primary`; `الحصص.` fill `accent/text`. EN each line box height 74px; AR each line box height 100px. |
| Breadcrumb | Horizontal flex gap **10px**, 14px; EN lh 150%, AR lh 165%. EN logical: `Home` link (Roboto Medium, `text/muted`) `/` (Regular, muted) `Classes` link (Medium, `text/primary`) `/` (Regular, muted) `Timetable` current plain (Medium, `text/primary`). AR logical: `الرئيسية` link (Readex Pro Medium, muted) `/` (Regular, muted) `الحصص` link (Medium, primary) `/` (Regular, muted) `الجدول` current plain (Medium, primary); right aligned. Three levels, unlike the two-level Classes Hero. |
| Visual | 560×440; radius **28px**; photo full-bleed; overflow visible for tag overhang. EN Visual at Row x=720 (page x=800); AR at x=0 (page x=80). |
| Hero photo | Full-bleed `next/image` fill 560×440, `object-fit: cover` (Figma default center), clipped radius 28px. Source asset is 1536×1024 (see §7). |
| Lime duotone | Rectangle inset 0 560×440, `accent/lime` `#d3fe31`, blend mode **multiply**, same in both themes, clipped to radius 28. |
| Float tag | EN **193×65** at x=**−36**, y=**344** relative to Visual (overhangs inline-start/left by 36px). AR **222×66** at x=**374**, y=**344** (374+222=596, overhangs inline-start/right by 36px). Horizontal flex gap **10px**, padding **12px 16px**, radius **18px**, bg `bg/surface`, 1px inside border `border/strong`. |
| Float tag icon | 32×32 frame radius 10px fill `accent/lime`; glyph **`•`** (U+2022 bullet) 13.44px / 100%; EN Roboto Bold, AR Readex Pro SemiBold; color `accent/on-lime` `#0c0c0c`. |
| Float tag text | EN value `Dec 13 – 19`: Archivo Black Italic 20px / 110%, `text/primary`; label `THIS WEEK`: Space Grotesk Medium 11px / 150%, tracking 10%, `text/muted`. AR value `13 – 19 ديسمبر`: Alexandria Black 20px / 110%, `text/primary`; label `هذا الأسبوع`: Readex Pro Medium 11px / 165%, tracking 0, `text/muted`; right aligned. Date stays LTR-isolated. |
| Vertical text | Desktop only. EN `EST. 2026 · RIYADH · ANAN SUSTAINABILITY`: Space Grotesk Medium 12px / 150%, tracking 20%, `text/muted`; Figma layer at x=**1396**, y=**420**, 331×18, rotation −90 (rotated vertical, right edge). AR `تأسس 2026 · الرياض · عنان للاستدامة`: Readex Pro Medium 12px / 165%, tracking 0, `text/muted`; Figma layer at x=**44**, y=**420**, 203×20, rotation −90 (left edge). Use the approved About/Classes vertical-text CSS pattern rather than re-deriving rotation. |
| Marquee (adjacent, composed inside Hero) | 1440×**145**; bg `bg/base`; padding-block 36px; single straight lime band 1440×**73** at y=36; bg `accent/lime`, text `accent/on-lime`; inner padding 18px 24px, gap 36px. EN words Archivo Black Italic 34px / 110%; separator `✦` Roboto Bold 20px / 150%. AR words Alexandria Black 34px / 110% non-italic; separator `✦` Readex Pro SemiBold 20px / 165%; right aligned. |

### 2.2 Mobile (390px)

| Property | Verified Figma specification |
| --- | --- |
| Hero frame | EN 390×**493**, AR 390×**526**; `padding: 28px 20px 40px`; bg `bg/base`; flex column. |
| Row | 350 wide at (20, 28); vertical flex, gap **28px**. EN Row 350×425; AR Row 350×458. |
| Content Col | Full width 350; vertical flex gap **18px**; EN 350×157 left aligned; AR 350×190 right aligned. |
| Eyebrow | Same styles/colors as desktop; EN lh 150%, AR lh 165%; 13px. |
| Title | EN Archivo Black Italic **44px / 92%**; AR Alexandria Black **44px / 125%**; line 1 transparent + **1px OUTSIDE stroke** `text/primary`; line 2 fill `accent/text`; 2 lines each. EN each line 40px tall; AR each line 55px tall. |
| Breadcrumb | 14px, gap 10px; EN lh 150%, AR lh 165%; same three logical items/colors as desktop; left aligned EN, right aligned AR. |
| Visual | 350×**240**; radius **20px**; EN at Row y=185 (Col 157 + gap 28), AR at Row y=218 (Col 190 + gap 28); photo fill + lime multiply clipped to radius 20. |
| Float tag | EN **193×65** at x=**16**, y=**164** within Visual (inset-inline-start 16; bottom gap 11). AR **222×66** at x=**112**, y=**164** (112+222=334; right inset 16; bottom gap 10). Same padding/gap/radius/colors/icon/text styles; logical inset-inline-start 16px. |
| Vertical text | Not present in any mobile Hero frame. |
| Marquee (adjacent, composed inside Hero) | 390×**88**; bg `bg/base`; padding-block 20px; single lime band 390×**48** at y=20; inner padding 12px 24px, gap 22px. EN words Archivo Black Italic 22px / 110%, separator `✦` Roboto Bold 14px / 150%; AR words Alexandria Black 22px / 110%, separator `✦` Readex Pro SemiBold 14px / 165%; same copy. |

- Hidden/visible differences: vertical text is desktop-only; everything else visible in both locales/viewports. AR mobile is 33px taller than EN mobile due to 1.25 vs 0.92 title line-height (2 lines each). Do not force equal heights.

---

## 3. EN and AR differences (exact copy)

### 3.1 Exact copy

| Element | English | Arabic |
| --- | --- | --- |
| Eyebrow | `03 — TIMETABLE` | `03 — الجدول` |
| Title line 1 (outline) | `CLASS` | `جدول` |
| Title line 2 (filled) | `TIMETABLE.` | `الحصص.` |
| Breadcrumb link 1 | `Home` | `الرئيسية` |
| Breadcrumb separator | `/` | `/` |
| Breadcrumb link 2 | `Classes` | `الحصص` |
| Breadcrumb separator | `/` | `/` |
| Breadcrumb current | `Timetable` | `الجدول` |
| Float tag glyph | `•` | `•` |
| Float tag value | `Dec 13 – 19` | `13 – 19 ديسمبر` |
| Float tag label | `THIS WEEK` | `هذا الأسبوع` |
| Vertical text | `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` | `تأسس 2026 · الرياض · عنان للاستدامة` |
| Marquee words | `MOVE`, `LIFT`, `SWEAT`, `BREATHE`, `REPEAT` | `تحرّك`, `ارفع`, `اعرق`, `تنفّس`, `كرّر` |
| Marquee separator | `✦` | `✦` |

Notes:
- Arabic copy is independently authored from the Arabic frames; keep diacritics in `تحرّك`, `تنفّس`, `كرّر` and the period in `الحصص.`.
- Both tag values keep Latin digits and an en dash (`Dec 13 – 19` / `13 – 19 ديسمبر`); use bidi isolation (`<bdi dir="ltr">` or equivalent) for the numeric date span inside Arabic.
- Vertical text keeps Latin year `2026`, middle dots `·`, and the exact Arabic order `تأسس 2026 · الرياض · عنان للاستدامة`. Isolate digits/year where needed.
- The float tag icon is the literal bullet glyph `•`, not a calendar icon. Week arrows in the Timetable section are text glyphs (`‹`/`›`), not icon assets.

### 3.2 Typography / layout differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Ordering/alignment | Col left (664), Visual right (560); text left aligned. | Visual left (560), Col right (664); text right aligned. Under `dir=rtl` DOM [Col, Visual] places Col right and Visual left, matching the frame. |
| Eyebrow/title | Space Grotesk Medium 13/1.5 tracking 16%; Archivo Black Italic 80/0.92 desktop, 44/0.92 mobile; uppercase. | Readex Pro Medium 13/1.65 tracking 0; Alexandria Black 80/1.25 desktop, 44/1.25 mobile; normal, no italic/uppercase/tracking. |
| Outline stroke | 1.5px OUTSIDE desktop / 1px mobile, `text/primary`. | Same widths; outline layer `جدول` with transparent fill. |
| Breadcrumb | Roboto Medium/Regular 14/1.5; Home link muted, `/` muted, Classes link primary, current Timetable primary; left aligned. | Readex Pro Medium/Regular 14/1.65; الرئيسية muted link, `/` muted, الحصص primary link, current الجدول primary; right aligned. |
| Float tag | 193×65; desktop inline-start −36 top 344; mobile inset 16 top 164; icon left; value Archivo Black Italic 20/1.1; label Space Grotesk Medium 11/1.5 tracking 10%; glyph Roboto Bold. | 222×66; desktop inline-start −36 top 344; mobile inset 16 top 164; icon at inline-start (right); value Alexandria Black 20/1.1; label Readex Pro Medium 11/1.65 tracking 0; glyph Readex Pro SemiBold. |
| Vertical text | Space Grotesk Medium 12/1.5 tracking 20%, right edge desktop only. | Readex Pro Medium 12/1.65 tracking 0, left edge desktop only. |
| Hero height | 584 desktop / 493 mobile. | 584 desktop / 526 mobile. |
| Motion order (verified) | EN desktop/mobile/light/dark: Eyebrow → CLASS → TIMETABLE. → Breadcrumb → Visual (→ Vertical text desktop). | AR desktop: Visual → Eyebrow → جدول → الحصص. → Breadcrumb → Vertical text. AR mobile: Eyebrow → جدول → الحصص. → Breadcrumb → Visual. |
| Marquee | Archivo Black Italic 34/22; Roboto Bold `✦` 20/14. | Alexandria Black 34/22 non-italic; Readex Pro SemiBold `✦` 20/14 lh 1.65. |

---

## 4. Dark and Light differences

Hero and Marquee are theme-aware like Services/Service Details/About/Classes inner pages; the photo + lime duotone and the Marquee lime band stay fixed.

| Element | Dark | Light | Token / type |
| --- | --- | --- | --- |
| Hero/Marquee bg | `#0c0c0c` | `#f4f4f1` | `bg/base` |
| Eyebrow, title line 2 | `#d3fe31` | `#0052cc` | `accent/text` |
| Title line 1 outline stroke | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Breadcrumb Home/الرئيسية + first `/` | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Breadcrumb Classes/الحصص link | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Breadcrumb current Timetable/الجدول | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Float tag bg / border | `#161616` / `#3d3d3d` | `#ffffff` / `#c9c9c2` | `bg/surface` / `border/strong` |
| Float tag icon square / glyph | `#d3fe31` / `#0c0c0c` | same | `accent/lime` / `accent/on-lime` |
| Float tag value / label | `#fcfcfc` / `#8a8a8a` | `#0c0c0c` / `#6b6b6b` | `text/primary` / `text/muted` |
| Vertical text | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Hero photo / lime duotone | same photo / `#d3fe31` multiply | same | direct/asset |
| Marquee band / text | `#d3fe31` / `#0c0c0c` | same | `accent/lime` / `accent/on-lime` |

Light verified by direct inspection of all four Light variants (EN/AR desktop/mobile): only token colors change; geometry identical. Outline stroke widths remain 1.5px desktop / 1px mobile.

---

## 5. Layout and typography

### 5.1 Token vs direct measurements

| Item | Classification | Value / evidence |
| --- | --- | --- |
| Hero bg, accent text, outline/primary, muted, surface, border strong, lime, on-lime | Token | `--bg-base`, `--accent-text`, `--text-primary`, `--text-muted`, `--bg-surface`, `--border-strong`, `--accent-lime`, `--accent-on-lime` |
| Hero padding desktop/mobile, Row gap 56/28, Col gap 24/18 | Direct | Desktop padding `64px 80px 80px`, mobile padding `28px 20px 40px`; Row gap 56 desktop / 28 mobile; Col gap 24 desktop / 18 mobile. |
| Col width 664, Visual 560×440 desktop / 350×240 mobile | Direct | Same dimensions as approved inner-page Heroes; radius 28/20 |
| Title sizes 80/44px, outline stroke 1.5/1px, line-heights 0.92 EN / 1.25 AR | Direct | Keep exact per locale; no clipping |
| Tag dimensions 193×65 EN / 222×66 AR; overhang 36 desktop / inset 16 mobile; top 344 desktop / 164 mobile | Direct | Use logical inset-inline-start |
| Vertical text coords/rotation | Direct | EN right edge x=1396 y=420; AR left edge x=44 y=420; desktop only |
| Marquee 145/88, band 73/48, y=36/20, pad 18/12 × 24, gap 36/22 | Direct | Shared `variant="about"` CSS currently matches these values |

### 5.2 Key layout behavior

- The Hero text column is vertically centered against the 440px Visual on desktop; the float tag overhangs the Visual's inline-start edge by 36px without clipping. Keep overflow visible on the Visual/tag wrapper and ensure the parent row does not clip the tag.
- On mobile, Col and Visual stack with 28px gap; the tag sits at y=164 within the 240px Visual, inset 16px from inline-start; no vertical text.
- Hero `h1` is the two-line title. Eyebrow is a paragraph/label; breadcrumb is a `<nav>` landmark; tag is static metadata.
- Arabic title must not receive italic, uppercase, or negative tracking; preserve line-height 1.25 and natural glyph descenders. Do not force fixed heights on the title/Col at derived widths.

---

## 6. Components and interactions

### 6.1 Reusable components and global shell

- **Global shell reuse:** `Navbar`, `GlobalCTA`, and `SiteFooter` remain mounted once in `src/app/[locale]/layout.tsx`; never recreate or import them into the Timetable page/Hero.
- **Shared Marquee reuse (mandatory owner rule):** reuse `src/components/design-system/marquee.tsx` **inside** the Hero section, below the Hero Row, exactly as the approved About/Classes Hero pattern (`<Marquee locale={locale} variant="about" />`). The existing `variant="about"` single-band presentation matches Timetable's 1440×145/390×88 single lime band, exact EN/AR lime copy, typography, and `dir` handling; the shared component sets `dir={locale === "ar" ? "rtl" : "ltr"}` with a localized group label, renders only the lime band, and keeps the shared reduced-motion rule. Do not fork the component or duplicate animation logic. Do not render another Marquee sibling in the page.
  - **Verified shared CSS nuance (documented, not changed):** in `design-system.css`, the generic `.c1-marquee[dir="rtl"] .c1-marquee__track--lime { animation-direction: reverse; }` rule is declared earlier than the equally specific `.c1-marquee[data-variant="about"] .c1-marquee__track { animation: c1-marquee-drift-right 30s linear infinite; }` shorthand; the later about-variant shorthand resets `animation-direction` to `normal`. Therefore the existing shared `variant="about"` track uses the same drift-right keyframes in both LTR and RTL, while the lime band keeps `:dir(rtl)` typography overrides (`font-style: normal; letter-spacing: 0`) and a later reduced-motion rule disables the animation. Preserve this existing approved shared behavior; if the owner wants mirrored RTL track motion, treat it as a separate shared-component scope change.
- **Breadcrumb:** use `Link` from `@/i18n/navigation` for Home and Classes links, with localized labels and locale preservation; the current Timetable/الجدول is a plain span with `aria-current="page"`. Separators `/` are decorative (`aria-hidden`). Keep the logical DOM order Home → separator → Classes → separator → current in both locales; with `dir=rtl`, Arabic reads right-to-left matching the frame. Home/Classes destinations must use the project's existing approved Home/Classes routes (do not create new routes).
- **Hero photo:** `next/image` `fill` with `priority` (above-the-fold), container-appropriate `sizes`, local asset path in §7, and CSS `object-fit: cover; object-position: center top` per the project image rule and the approved About/Classes Hero pattern (`.photo img` / `.heroPhoto img`). Figma image fills default to center; the project pattern anchors top, so follow the existing approved Hero pattern and confirm framing during browser QA. Lime duotone via pseudo-element/absolutely positioned overlay with `mix-blend-mode: multiply`, clipped to the same radius; decorative overlay `aria-hidden`.
- **Typography:** use existing font variables loaded by `layout.tsx`; preserve `space-grotesk`, `archivo`, `roboto`, `readex-pro`, `alexandria` roles from `DESIGN_SYSTEM.md`. Title outline via `-webkit-text-stroke` and transparent fill (Figma OUTSIDE stroke approximation); verify cross-browser rendering/clipping at 80px and 44px.

### 6.2 Prototype interactions (verified)

- **Hero EN desktop (`4251:3211`):** `Home` breadcrumb link (`4251:3219`) → `ON_CLICK` navigate to local Home; `Classes` breadcrumb link (`4251:3221`) → local Classes; current `Timetable` has no reaction. Transition DISSOLVE per prototype.
- **Hero EN mobile (`4251:3582`):** `Home` (`4251:3590`) → Home; `Classes` (`4251:3592`) → Classes; current no reaction.
- **Hero AR desktop (`4252:2920`):** `الرئيسية` (`4252:2928`) → Home; `الحصص` (`4252:2930`) → Classes; current `الجدول` no reaction.
- **Hero AR mobile (`4252:3291`):** `الرئيسية` (`4252:3299`) → Home; `الحصص` (`4252:3301`) → Classes; current no reaction.
- No reactions on Hero eyebrow/title, float tag, Visual/photo, vertical text, or Marquee frame. No explicit hover, pressed, loading, or active states are defined for Hero links/tag in C1; preserve global `:focus-visible` style and provide accessible focus on links (do not invent new destinations).

### 6.3 Verified Hero motion (Figma `get_motion_context`)

All 8 Hero variants carry a **2000ms timeline cohort** (`durationMs: 2000`, `loopMode: "loop"`; exported as infinite repeat). Each element starts hidden and animates in with a staggered delay; opacity holds at 0, then eases to 1; text/breadcrumb translateY 24px→0; Visual opacity 0→1 with scale 1.06→1; vertical text opacity only.

Verified timing (per element, from exported keyframes; approximate start delays):
- EN desktop/light & EN mobile/light order: Eyebrow at ~0.15s → `CLASS` ~0.23s → `TIMETABLE.` ~0.31s → Breadcrumb ~0.39s → Visual ~0.47s (→ Vertical text ~0.55s desktop).
- AR mobile dark/light order: Eyebrow ~0.15s → `جدول` ~0.23s → `الحصص.` ~0.31s → Breadcrumb ~0.39s → Visual ~0.47s.
- AR desktop dark/light order: Visual ~0.15s → Eyebrow ~0.23s → `جدول` ~0.31s → `الحصص.` ~0.39s → Breadcrumb ~0.47s → Vertical text ~0.55s.
- Opacity/translate keyframe pattern example (Eyebrow): opacity 0 at 0%, 0 until 7.5%, reaches 1 at 37.5%, holds to 100%; translateY 24px until 7.5%, reaches 0 at 42.5%. Other stagger timings shift by ~4% each; Visual scale reaches 1 at 68.5%. Full timeline ends at 2s.
- **Marquee motion:** `get_motion_context` returned no exported motion nodes for Marquee roots (`4251:3234`/`4251:3430`/`4251:3604`/`4251:3777`/`4252:2943`/`4252:3139`/`4252:3313`/`4252:3498`). The shared `marquee.tsx` already owns its approved continuous CSS track animation (`30s linear infinite`, reduced-motion disable; see the verified RTL direction nuance in §6.1/§9); do not claim Figma motion for it.

### 6.4 Motion implementation direction (Implementer-owned decision)

- **Figma evidence first:** reproduce the verified 2s stagger/keyframes/timing and AR desktop order difference. Because the exported loop repeats the entrance every 2 seconds (which would repeatedly hide/fade content), see D-TH1 in §11 for the owner decision; provisional implementation is **play once on initial load** with the exact keyframes/easing/stagger and hold the final visible state, isolated so it can be switched if the owner prefers literal looping.
- Keep motion CSS/transform/opacity based, no new animation dependency. Hero is above the fold; ensure content is visible if JS fails (CSS animation should not leave content hidden permanently; use a base final-visible style or animation-fill-mode with reduced-motion override). Respect `prefers-reduced-motion: reduce`: render all Hero content at final state without transforms/opacity animation; Marquee tracks static via existing shared reduced-motion CSS. Clean up any animation/listener work on unmount; don't animate layout properties.

---

## 7. Asset inventory with verified local paths

All paths below now exist locally and were verified with Sharp metadata and byte hashes; no asset is missing for this Hero/Marquee.

| Asset | Purpose / Figma slot | Local path | Verified facts |
| --- | --- | --- | --- |
| Timetable Hero photo | Hero Visual background, all locales/themes/viewports; CSS lime multiply duotone applied over it | `public/images/timetable/hero.webp` | WebP, **1536×1024**, **187,554 bytes**, no alpha, SHA-256 starts `2231d32713ea3d4e91270187`. Official C1 image hash `04061e2a26e4f6030924f9b84d2547c6a03c2682` (original Figma PNG 2,400,709 bytes); copied from the existing project-verified conversion `public/images/service-details/more-services/flexibility.webp` which has the same image hash. |
| Timetable clock — desktop | Timetable section empty-state icon, desktop variants; official vector paths `4251:3292`/`4251:3293` inside `icon/clock` (`4251:3291`), also AR desktop `4252:3001`/`4252:3002` | `public/icons/timetable/clock-desktop.svg` | SVG, `width=30 height=30`, `viewBox="0 0 30 30"`, 540 bytes, SHA-256 starts `4e8d92eaf50b6e735b40d128`; stroke `#0C0C0C`, stroke-width 2, round caps/joins, transparent background; exact Figma export. |
| Timetable clock — mobile | Timetable section empty-state icon, mobile variants; official vector paths `4251:3659`/`4251:3660` inside `icon/clock` (`4251:3658`), also AR mobile `4252:3368`/`4252:3369` | `public/icons/timetable/clock-mobile.svg` | SVG, `width=26 height=26`, `viewBox="0 0 26 26"`, 536 bytes, SHA-256 starts `0e96962b6cb5f560b814d943`; stroke `#0C0C0C`, stroke-width 2, round caps/joins, transparent background; exact Figma export. |

Asset notes:
- Hero photo is fixed across both themes (no separate dark/light image); lime multiply overlay creates the duotone. Keep the photo's natural 3:2 aspect (1536×1024) and crop cover into 560×440/350×240; no alpha.
- Clock SVGs are monochrome black-on-transparent official artwork designed to sit inside the lime square (`#d3fe31`); preserve them and do not recolor destructively. Use `clock-desktop.svg` at desktop and `clock-mobile.svg` at mobile (or existing pattern for responsive rendering); mark decorative with `aria-hidden` because the message carries the state.
- No other image/icon assets are required for Hero/Marquee; tag bullet, breadcrumb slashes, marquee sparkle separator, and arrow glyphs are text glyphs from the design, not supplied SVGs. Never use temporary Figma URLs at runtime.

---

## 8. Responsive behavior

Figma supplies 1440px desktop and 390px mobile references; intermediate widths are derived implementation decisions (non-token). Keep exact reference match at 1440 and 390 and verify all widths in §12.

| Range | Hero layout | Typography / tag | Marquee |
| --- | --- | --- | --- |
| ≥1440 (wrapper max 1440) | Exact desktop: padding `64px 80px 80px`; Row 1280; Col 664 + gap 56 + Visual 560×440; EN Col left/Visual right; AR Visual left/Col right; vertical text desktop only | Exact §2.1; tag EN 193×65 / AR 222×66 overhang −36 at top 344; vertical text at edge coords | Shared single-band 145px (`variant="about"`), 73px lime band |
| 1100–1439 (fluid desktop) | Inline padding `clamp(40px, 5.55vw, 80px)`; block padding 64/80; Row columns `minmax(0,664fr) minmax(0,560fr)` gap `clamp(32px, 3.9vw, 56px)`; Visual keeps 560/440 aspect ratio; allow tag overhang within row/gutter | Title `clamp(56px, 5.56vw, 80px)` (EN 0.92 / AR 1.25); stroke 1.5px; tag top scales around `clamp(240px, 23.9vw, 344px)` or bottom-anchor; keep overhang inside gutter; hide vertical text below ~1200px if it collides | Shared 145px |
| 768–1099 (tablet derived) | Stack vertically: `padding: 48px 40px 64px`; Row flex column gap 28–32; Col full width; Visual full width with 560/440 aspect or height clamp(280px,45vw,380px), radius 28; EN left / AR right | Title `clamp(48px, 6vw, 64px)`; outline 1.25–1.5px; tag inset-inline-start 20–24, bottom 16, no overhang; hide vertical text | Shared 145px |
| ≤767 (mobile reference 390) | Exact mobile: `padding: 28px 20px 40px`; Row column gap 28; Col gap 18; Visual 350×240 (aspect 350/240), radius 20; tag top 164 inset-inline-start 16; no vertical text; natural heights EN 493 / AR 526 | Title 44px (EN .92 / AR 1.25); outline 1px; tag EN 193×65 / AR 222×66; breadcrumb 14px | Shared 88px (`variant="about"` mobile: band 48px top 20, type 22px, gap 22, sep 14px) |
| ≤360 / 320 (narrow guard) | Same mobile; Visual width 100% with aspect-ratio 350/240 (at 320 inner width 280 gives ~192px height); tag EN 193 / AR 222 fits at inset 16 (16+222=238 < 280); no page-level horizontal overflow | Title use `clamp(34px, 11.28vw, 44px)` or equivalent safe fluid value at ≤390; EN `TIMETABLE.` and AR `الحصص.` must not overflow; breadcrumb wraps/fits; keep line-height 1.25 Arabic; no clipping of outline glyphs | Shared 88px |

- Do not hard-code hero heights; let content define height and allow Arabic glyph descenders. Keep tag overhang/rotation visual overflow safe without causing horizontal scroll. Verify at 320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1366, 1440, 1920, 2560.
- Shared Marquee remains full width, single lime band; no duplicate Marquee in page; verify existing shared CSS breakpoints match 145/88 at all widths.

---

## 9. RTL requirements

- `dir="rtl"` on Arabic; use logical CSS properties (`margin-inline`, `padding-inline`, `inset-inline-*`, `text-align: start`, `border-inline`) instead of physical left/right wherever possible.
- **DOM order/flow:** AR Hero uses [Col, Visual] in logical DOM; with `dir=rtl`, Col sits right (664) and Visual left (560). Text/right alignment: eyebrow, two-line title, breadcrumb, float tag text, vertical text. Keep title lines as two block spans; no italic/uppercase/letter-spacing in Arabic.
- **Breadcrumb:** logical DOM [الرئيسية link, `/`, الحصص link, `/`, الجدول current] displays right-to-left as in Figma (`الرئيسية / الحصص / الجدول`). Right aligned; ensure slashes are not mirrored/removed. Links preserve locale and use accessible names. `aria-current="page"` on current.
- **Float tag:** AR width 222×66 (desktop inline-start/right overhang 36 at x=374 within Visual; mobile inset-inline-start 16 at x=112). Icon sits at inline-start (right of text); date `13 – 19 ديسمبر` and digits stay readable/ordered (isolate with `<bdi dir="ltr">` for numeric span if needed, never break the date); label `هذا الأسبوع` right aligned. Bullet glyph is non-directional.
- **Vertical text:** AR only desktop, left edge x=44 y=420, Readex Pro Medium 12/1.65 tracking 0, color `text/muted`, reading direction as Figma/approved About/Classes pattern; keep `2026` bidi-safe; hide on mobile/tablet stack where it would collide.
- **Marquee:** reuse the shared component; `marquee.tsx` sets `dir="rtl"` for Arabic, keeps the exact Arabic lime words/diacritics with Arabic fonts (`--font-display-family` Alexandria / `--font-body-family` Readex Pro via `html[lang="ar"]`), and applies the shared about-variant `:dir(rtl)` typography (`font-style: normal; letter-spacing: 0`). **Verified shared motion fact:** because the later `.c1-marquee[data-variant="about"] .c1-marquee__track` shorthand resets `animation-direction`, the about track uses the same `c1-marquee-drift-right` keyframes in RTL as in LTR; a later reduced-motion rule sets `animation: none`. Preserve this existing approved shared behavior; do not add per-section RTL animation forks or silently change shared Marquee CSS.
- **Motion in RTL:** verified AR desktop order starts with Visual then text (reverse of EN desktop); AR mobile matches EN text-first order. Verify no clipping/overflow in RTL at both themes and all widths; reduced-motion static final state.
- Verify EN and AR independently, not as mirrored screenshots.

---

## 10. Implementation notes

- **Suggested files (when implementation is approved):** `src/components/timetable/timetable-hero.tsx`, `timetable-hero.module.css` (or page-scoped module if following existing page folder naming); keep server component; no `"use client"` needed for Hero motion (CSS-only) unless adding browser-dependent enhancement. Compose shared `<Marquee locale={locale} variant="about" />` inside the Hero section after the Hero Row, mirroring approved About/Classes pattern; remove/avoid any extra Marquee sibling in the page.
- **Global shell:** page route/layout composes only Hero + Timetable; `Navbar`, `GlobalCTA`, `SiteFooter` stay in `src/app/[locale]/layout.tsx` once. Do not add header/footer imports or duplicate landmarks.
- **Tokens/CSS:** use semantic variables for colors/theme. Scope direct values (padding, gaps, widths, radii, tag geometry/overhang, stroke widths, type sizes, vertical text coordinates) in the CSS module; add `:global(html[lang="ar"])` overrides for Arabic typography/positions. Use `isolation: isolate` and multiply overlay clipped to photo radius. Keep shared `design-system.css` styles untouched unless an approved shared improvement is strictly required.
- **Photo:** use `next/image` with `src="/images/timetable/hero.webp"`, `fill`, `priority`, `sizes="(max-width: 767px) 100vw, (max-width: 1023px) 560px, 40vw"` (tune to actual container), `alt` per D-TH2, and CSS `object-fit: cover` centered per project image rule. Existence guard is optional since asset is verified local; never runtime-fetch Figma.
- **Title/outline:** `h1` contains two block spans; first transparent with `-webkit-text-stroke: 1.5px` desktop / `1px` mobile `var(--text-primary)`; second `var(--accent-text)`. Verify Arabic title uses `line-height: 1.25` and EN uses `0.92` block-level; no fixed clipping heights.
- **Motion:** CSS keyframes matching verified 2s timings/stagger/opacity/translate/scale, reduced-motion media query static; provisional one-shot per D-TH1; ensure final state visible if animation unsupported/disabled; no new dependency. Marquee animation remains shared component's responsibility.
- **Accessibility:** one `h1`; `<section aria-labelledby>`; semantic breadcrumb `<nav aria-label>` with links/current; decorative slashes/bullet/duotone/marquee bands hidden from AT; float tag readable date/label (bullet decorative); photo alt per D-TH2; preserve global `:focus-visible`; contrast verified both themes; keyboard-operable links; reduced motion honored.
- **Do not touch:** shared shell, Navbar, Footer, GlobalCTA, existing Marquee defaults/Home sections, other approved section files, or existing `use-horizontal-drag.ts` unless scoped for Timetable chips in the Timetable handoff; no preview/demo routes; no new dependencies; no Figma URLs in runtime code.

---

## 11. Unresolved owner decisions

### D-TH1 — Production Hero motion treatment (verified 2s Figma loop)

**Verified:** all 8 Hero variants export a 2000ms looping stagger (`loopMode: "loop"`, repeat infinite): opacity 0→1, translateY 24→0, Visual scale 1.06→1, with AR desktop Visual-first order and AR mobile text-first order.
- **Options:** (A) literal infinite 2s loop (content resets/re-animates continuously); (B) **recommended** play once on initial load with exact keyframes/stagger/timings, hold final state; (C) play once when Hero scrolls into view (above-the-fold, may delay visible content).
- **Recommendation:** B; **provisional assumption:** B (isolated CSS animation class, easy to switch to A/C).
- **Impact:** feel and motion fidelity only; no copy/layout/asset changes.

### D-TH2 — Hero photo alt treatment

**Verified:** Figma image fills have empty alt; title and float tag carry the page message; source is the official C1 photo (`04061e...`, already used under service-details more-services).
- **Options:** (a) **recommended** decorative `alt=""` (matches Figma); (b) localized descriptive alt reusing approved description of the same photo if available; (c) decorative + `aria-hidden`.
- **Recommendation:** (a); provisional `alt=""`.
- **Impact:** screen-reader verbosity only. Confirm during manual accessibility acceptance.

### D-TH3 — Shared Marquee variant naming (reuse note, minor)

**Verified:** existing `Marquee` `variant="about"` supplies the exact single lime band 145/88, copy, typography, RTL, and reduced-motion behavior needed by Timetable Hero; existing approved About/Classes/Services Heroes already reuse it. Home default two-band variant must remain unchanged.
- **Options:** reuse `variant="about"` as-is (provisional, no shared API change) or generalize the prop name with backwards-compatible alias as a shared change; never fork.
- **Recommendation:** reuse `variant="about"` for this scoped work; revisit neutral naming only in a separate shared-component task.
- **Verified nuance:** shared about-variant RTL track direction currently resolves to `normal` (not reversed) because its later shorthand overrides the generic RTL reverse rule (see §6.1/§9). Preserve that existing behavior in this scoped task; any desire to mirror RTL track motion is a separate shared-component owner scope change affecting Home/About/Classes/Services/Service Details.

### Cross-reference — Timetable section owner decisions

The separate `timetable-timetable.md` handoff records the C1 empty-state/schedule-data gap and decisions for week arrows, mobile chips behavior, shared drag-hook extension, and mobile chip rail initial scroll window. Hero implementation must not invent schedule content; week-nav/chips interactions are scoped there.

---

## 12. Acceptance criteria

- [ ] C1 Timetable Hero matches 1440 and 390 references in EN/AR and Dark/Light: exact copy (`03 — TIMETABLE`, `CLASS`/`TIMETABLE.`, `Home / Classes / Timetable`, `Dec 13 – 19`, `THIS WEEK`, vertical text; Arabic equivalents), three-level breadcrumb, title outline/accent, tag placement/dimensions/overhang, vertical text desktop-only, mobile heights 493 EN / 526 AR and desktop 584.
- [ ] Hero photo renders from `public/images/timetable/hero.webp` via `next/image` with priority/sizes/cover, radius clip, lime multiply duotone; no broken requests or Figma URLs; clock asset paths valid for later section.
- [ ] Breadcrumb is keyboard-accessible, has semantic nav labels, localized Home/Classes links, `aria-current="page"` current item, decorative separators hidden, and visible focus; no dead routes invented.
- [ ] Shared `Marquee` is reused once **inside** Hero (not a duplicate page sibling), preserving exact single-band desktop/mobile geometry, copy in both locales, `dir="rtl"` typography/layout, current shared about-variant motion behavior (same drift-right keyframes in both locales; disabled under reduced motion), and unchanged Home default; no fork or shared CSS changes.
- [ ] Dark/Light tokens match §4 for all hero/tag/breadcrumb/eyebrow/title/text elements; photo/duotone/lime band fixed; both themes visually checked.
- [ ] Hero verified stagger motion implemented per §6.3 (EN/AR desktop order distinction and AR mobile order), provisional one-shot per D-TH1, content visible without animation/JS, reduced-motion static, no clipping or hydration/layout shift; no new dependency; cleanup where any JS used.
- [ ] Responsive checks show no horizontal page scroll, overlap, clipped text, or clipped outline at 320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1366, 1440, 1920, 2560; tablet/fluid layouts intentional; Arabic line-height/descenders and tag fit; vertical text hidden below desktop.
- [ ] Global shared shell remains mounted exactly once via `src/app/[locale]/layout.tsx`; no Navbar/Footer/CTA duplication in Hero or page.
- [ ] Accessibility: one `h1`, section labelled, image alt per D-TH2, decorative bullet/slashes/duotone hidden, contrast and focus-visible checked both themes/locales; owner resolves D-TH1/D-TH2 and approves before implementation.
