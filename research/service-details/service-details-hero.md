# C1 Service Details — Hero (+ Marquee inside Hero) Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, or dependency changes).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-24.
**Handoff status:** Complete for research and assets. Implementation is blocked only by owner decisions in §11 (motion loop/once D-H1, Services breadcrumb destination D-H2, photo alt D-H3, and the shared Marquee variant naming note).

**Authoritative rules:** `AGENTS.md`, `DESIGN_SYSTEM.md`. The global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must not be duplicated in a page; the existing `src/components/design-system/marquee.tsx` must be reused inside this Hero; every section requires intentional animation with reduced-motion support. No Concept 2/3 evidence, copy, or assets were inspected or used.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **Service Details** page, **`01 Hero`** section only, plus its immediately adjacent **`Marquee`** frame because every page Hero must compose the existing shared Marquee inside Hero.
- Coverage: English (LTR) / Arabic (RTL) × Desktop (1440px) / Mobile (390px) × Dark / Light.
- Layout, typography, theme treatment, copy, breadcrumb (Home → Services → Strength Training), float tag ("All levels / STRENGTH TRAINING"), vertical desktop text, photo/duotone, prototype interactions, verified Figma motion, responsive/RTL plan, assets.

### 1.2 Out of scope

- Other Service Details sections (`00 Header`, `02 Intro`, `03 Service packages`, `04 More services`, `09 Final CTA`, `10 Footer`) — separate handoffs in this folder.
- No horizontal-drag interaction exists in Hero/Marquee, so `src/hooks/use-horizontal-drag.ts` is not applicable here.
- Do not modify the shared `Navbar` (its Figma frame motion is out of scope), `GlobalCTA`, `SiteFooter`, Home default Marquee behavior, or other approved/handoff sections.
- No Concept 2/3 nodes, copy, assets, or interactions were inspected or used.
- No Figma mutation, no source/config/dependency changes.

### 1.3 Evidence method

- Figma MCP `get_design_context`, `get_metadata`, `get_interaction_context` (detail), `get_motion_context` (recursive) on the C1 Service Details flow frames; duplicated Hi-Fi Service Details frames on page `2:11` (`4303:50395` section) were verified to match.
- Read-only Plugin API (`use_figma`) for exact typography/stroke/bounds, motion member IDs, and image-fill audit (SHA-1 verified for downloaded asset).
- Temporary Figma asset URLs are not recorded or used at runtime.
- Working tree note: repo contains uncommitted work (About page research/components/assets, modified docs/navbar/marquee/design-system CSS, deleted legacy docs, new `public/images/services/hero.webp` from prior task). All pre-existing work preserved; this task added only the four Service Details handoffs and `public/images/service-details/*` assets (and `public/images/service-details/hero.webp` below).

### 1.4 Service Details frame / Hero / Marquee node table

Primary flow frames on `48:2`; duplicated Hi-Fi copies exist on pages `2:11`/`2:12` with identical content/dimensions.

| Locale / viewport / theme | Service Details page frame | `01 Hero` frame | Hero size | `Marquee` frame | Marquee size |
| --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4248:3023` | `4248:3062` | 1440×584 | `4248:3085` | 1440×145 |
| EN Desktop Light | `4248:3269` | `4248:3298` | 1440×584 | `4248:3321` | 1440×145 |
| EN Mobile Dark | `4248:3495` | `4248:3513` | 390×493 | `4248:3535` | 390×88 |
| EN Mobile Light | `4248:3721` | `4248:3729` | 390×493 | `4248:3751` | 390×88 |
| AR Desktop Dark | `4248:6400` | `4248:6439` | 1440×584 | `4248:6462` | 1440×145 |
| AR Desktop Light | `4248:6646` | `4248:6675` | 1440×584 | `4248:6698` | 1440×145 |
| AR Mobile Dark | `4248:6872` | `4248:6890` | 390×526 | `4248:6912` | 390×88 |
| AR Mobile Light | `4248:7110` | `4248:7118` | 390×526 | `4248:7140` | 390×88 |

Page order: `00 Header` → **`01 Hero`** → **`Marquee`** → `02 Intro` (y=828 EN desktop, 830 AR desktop, 699 EN mobile, 732 AR mobile) → Packages → More services → Global CTA (shared) → Footer (shared). Hero + Marquee share the same background with no gap. Desktop frame y: Header 0–99/101, Hero 99–683 (AR 101–685), Marquee 145 high, Intro starts 828/830. Mobile EN: Header 0–118, Hero 118–611, Marquee 88, Intro 699. Mobile AR: Header 0–118, Hero 118–644, Marquee 88, Intro 732.

### 1.5 Key child node IDs

| Element | EN Desktop Dark | EN Desktop Light | EN Mobile Dark | EN Mobile Light | AR Desktop Dark | AR Desktop Light | AR Mobile Dark | AR Mobile Light |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Row | `4248:3063` | `4248:3299` | `4248:3514` | `4248:3730` | `4248:6440` | `4248:6676` | `4248:6891` | `4248:7119` |
| Col | `4248:3064` | `4248:3300` | `4248:3515` | `4248:3731` | `4248:6441` | `4248:6686` | `4248:6892` | `4248:7120` |
| Eyebrow | `4248:3065` | `4248:3301` | `4248:3516` | `4248:3732` | `4248:6442` | `4248:6687` | `4248:6893` | `4248:7121` |
| Title | `4248:3066` | `4248:3302` | `4248:3517` | `4248:3733` | `4248:6443` | `4248:6688` | `4248:6894` | `4248:7122` |
| Title line 1 (outline) | `4248:3067` | `4248:3303` | `4248:3518` | `4248:3734` | `4248:6444` | `4248:6689` | `4248:6895` | `4248:7123` |
| Title line 2 (filled) | `4248:3068` | `4248:3304` | `4248:3519` | `4248:3735` | `4248:6445` | `4248:6690` | `4248:6896` | `4248:7124` |
| Breadcrumb | `4248:3069` | `4248:3305` | `4248:3520` | `4248:3736` | `4248:6446` | `4248:6691` | `4248:6897` | `4248:7125` |
| Visual | `4248:3075` | `4248:3311` | `4248:3526` | `4248:3742` | `4248:6452` | `4248:6677` | `4248:6903` | `4248:7131` |
| Hero photo | `4248:3076` | `4248:3312` | `4248:3527` | `4248:3743` | `4248:6453` | `4248:6678` | `4248:6904` | `4248:7132` |
| Lime duotone | `4248:3077` | `4248:3313` | `4248:3528` | `4248:3744` | `4248:6454` | `4248:6679` | `4248:6905` | `4248:7133` |
| Float tag | `4248:3078` | `4248:3314` | `4248:3529` | `4248:3745` | `4248:6455` | `4248:6680` | `4248:6906` | `4248:7134` |
| Vertical text | `4248:3084` | `4248:3320` | — | — | `4248:6461` | `4248:6697` | — | — |
| Marquee band | `4248:3086` | `4248:3322` | `4248:3536` | `4248:3752` | `4248:6463` | `4248:6699` | `4248:6913` | `4248:7141` |

Key texts: EN breadcrumb children `4248:3070` Home (link), `4248:3071` `/`, `4248:3072` Services (link), `4248:3073` `/`, `4248:3074` Strength Training (current); tag icon `4248:3079`/glyph `4248:3080`/frame `4248:3081` with `4248:3082` `All levels`, `4248:3083` `STRENGTH TRAINING`. AR breadcrumb logical children: `4248:6447` الرئيسية (link), `4248:6448` `/`, `4248:6449` الخدمات (link), `4248:6450` `/`, `4248:6451` تدريب القوة (current); tag frame `4248:6458` (`4248:6459` كل المستويات, `4248:6460` تدريب القوة), icon `4248:6456`/glyph `4248:6457`.

---

## 2. Desktop and Mobile specifications

All values are **direct Figma layer/frame measurements** unless marked Variable. Light variants share geometry; Dark/Light differ only in tokens (§4).

### 2.1 Desktop (1440px reference, EN and AR)

| Property | Verified Figma specification |
| --- | --- |
| Hero frame | 1440×**584**; `padding: 64px 80px 80px`; background `bg/base` (Variable); flex column, `items-start` EN / `items-end` AR. |
| Row | 1280×**440** at (80, 64); horizontal flex, gap **56px**, `align-items: center`; EN Col first/left + Visual right; AR Col logically right + Visual left. |
| Content Col | **664px** wide; vertical flex, gap **24px**; EN left aligned (Col 664×237 at y=101.5); AR right aligned (Col 664×292 at y=74); centered vertically within Row. |
| Eyebrow | EN `02 — SERVICES`; Space Grotesk Medium 13px / 150%, tracking 16% (`2.08px`), authored uppercase, `accent/text`. AR `02 — الخدمات`; Readex Pro Medium 13px / 165%, tracking 0, `accent/text`. |
| Title | Two block lines; width 664px. EN `Archivo Black Italic` **80px / 92%**, weight 900, uppercase: line 1 `STRENGTH` (no fill + **1.5px OUTSIDE stroke** `text/primary`), line 2 `TRAINING.` filled `accent/text`. AR `Alexandria Black` **80px / 125%**, weight 900, normal: line 1 `تدريب` (no fill + **1.5px OUTSIDE stroke** `text/primary`), line 2 `القوة.` filled `accent/text`. EN title block height 148px, AR 200px; both are 2 lines. |
| Breadcrumb | Horizontal flex gap **10px**, 14px, EN lh 150% / AR lh 165%. EN logical order: `Home` (link; Roboto Medium; `text/muted`) `/` (Roboto Regular; `text/muted`) `Services` (link; Roboto Medium; `text/primary`) `/` (muted) `Strength Training` (current plain; Roboto Medium; `text/primary`). AR logical order (right→left): `الرئيسية` (link; Readex Pro Medium; `text/muted`) `/` (Regular; muted) `الخدمات` (link; Readex Pro Medium; `text/primary`) `/` (muted) `تدريب القوة` (current plain; Readex Pro Medium; `text/primary`); right aligned. Breadcrumb height 21px desktop EN / 23px AR. |
| Visual | 560×**440**; relative container with `overflow: visible`; photo layer radius **28px**; EN at Row x=720 (page x=800); AR at Row x=0 (page x=80). |
| Hero photo | Full-bleed `next/image` fill 560×440; `object-fit: cover` (Figma default center); clipped 28px. Source asset 1536×1024 (§7). |
| Lime duotone | Rectangle inset 0, 560×440; background `accent/lime` `#d3fe31`; **blend mode `multiply`**; sits above photo inside rounded clip; identical both themes. |
| Float tag | Desktop EN: **198×65** at x=**−36**, y=**344** relative to Visual (overhangs inline-start/left edge by 36px into the 56px gap). AR: **229×66** at x=**367** (367+229=596 → overhangs right/inline-start edge by 36px), y=344. Horizontal flex gap **10px**, padding **12px 16px**, radius **18px**, background `bg/surface`, border 1px `border/strong`. |
| Float tag icon | 32×32 frame radius 10px fill `accent/lime`; glyph `↑` 13.44px / 100% EN Roboto Bold / AR Readex Pro SemiBold; color `accent/on-lime` `#0c0c0c`. Logical order icon first, then text (icon left EN / right AR). |
| Float tag text | EN: `All levels` (Archivo Black Italic 20px / 110%, `text/primary`) over `STRENGTH TRAINING` (Space Grotesk Medium 11px / 150%, tracking 10%, `text/muted`). AR: `كل المستويات` (Alexandria Black 20px / 110%, `text/primary`, right aligned) over `تدريب القوة` (Readex Pro Medium 11px / 165%, tracking 0, `text/muted`). |
| Vertical text | Desktop only. EN `EST. 2026 · RIYADH · ANAN SUSTAINABILITY`, Space Grotesk Medium 12px / 150%, tracking 20%, `text/muted`, rotated 90° clockwise (`matrix(0, 1, -1, 0, 0, 0)`), positioned at right edge approximately x=1378–1396, y=420–751 (18×331; 44px from page right). AR `تأسس 2026 · الرياض · عنان للاستدامة`, Readex Pro Medium 12px / 165%, tracking 0, `text/muted`, same rotation/translation, approx x=24–44, y=420–623 (24px from page left). Not present mobile. |
| Marquee (adjacent, inside Hero by owner rule) | 1440×**145**; bg `bg/base`; padding-block 36px; single straight lime band 1440×**73** at y=36, no rotation, full width; band bg `accent/lime`, text `accent/on-lime`; padding 18px 24px; gap 36px; EN words Archivo Black Italic 34px / 110% italic; separators `✦` Roboto Bold 20px; AR words Alexandria Black 34px / 110% non-italic, separators Readex Pro SemiBold 20px / 165%. Copy EN `MOVE ✦ LIFT ✦ SWEAT ✦ BREATHE ✦ REPEAT ✦` repeating; AR `تحرّك ✦ ارفع ✦ اعرق ✦ تنفّس ✦ كرّر ✦` repeating. |

### 2.2 Mobile (390px reference)

| Property | Verified Figma specification |
| --- | --- |
| Hero frame | EN 390×**493**, AR 390×**526**; `padding: 28px 20px 40px`; bg `bg/base`; flex column, items-start EN / items-end AR. Height content-driven (EN title 2 lines at 0.92 lh; AR 2 lines at 1.25 lh). |
| Row | 350 wide at (20, 28); vertical flex, gap **28px**; EN Row 350×425; AR Row 350×458; overflow clip. |
| Content Col | Full width 350; vertical flex gap **18px**; EN 350×157; AR 350×190; EN items-start/left; AR items-end/right. |
| Eyebrow | 13px; same fonts/tracking/colors as desktop; EN lh 150%, AR lh 165%. |
| Title | EN Archivo Black Italic **44px / 92%**; AR Alexandria Black **44px / 125%**; line 1 no fill + **1px OUTSIDE stroke** `text/primary`; line 2 filled `accent/text`; 2 lines each (`STRENGTH` / `TRAINING.`; `تدريب` / `القوة.`); width 350. |
| Breadcrumb | 14px gap 10; same 5 items as desktop in logical order; EN left aligned, AR right aligned; height ~21 EN / 23 AR. |
| Visual | 350×**240**; radius **20px**; EN y=185 within Row (after Col 157 + gap 28); AR y=218 (after Col 190); photo fill + `accent/lime` multiply overlay; same as desktop. |
| Float tag | EN **198×65** at x=**16**, y=**164** within 350 Visual (page inset 20+16=36; bottom gap 11). AR **229×66** at x=**105** within 350 Visual (105+229=334 → right inset 16; bottom gap 10). Same padding/gap/radius/border/colors/icons/text styles as desktop; logical inset-inline-start 16px. |
| Vertical text | Not present in any mobile Hero frame. |
| Marquee (adjacent, inside Hero by owner rule) | 390×**88**; bg `bg/base`; padding-block 20px; single straight lime band 390×**48** at y=20; padding 12px 24px; gap 22px; EN words Archivo Black Italic 22px / 110%, separators `✦` Roboto Bold 14px; AR words Alexandria Black 22px / 110%, separators Readex Pro SemiBold 14px / 165%; same copy sequences. |

- Hidden/visible differences: vertical text only on desktop; all other content visible in both viewports. AR mobile is 33px taller than EN mobile because Arabic title line-height 1.25 vs EN 0.92 (2 lines each). Do not force equal heights.

---

## 3. EN and AR differences (exact copy, independently transcribed)

### 3.1 Exact copy

| Element | English | Arabic |
| --- | --- | --- |
| Eyebrow | `02 — SERVICES` | `02 — الخدمات` |
| Title line 1 (outline) | `STRENGTH` | `تدريب` |
| Title line 2 (filled) | `TRAINING.` | `القوة.` |
| Breadcrumb link 1 | `Home` | `الرئيسية` |
| Breadcrumb separator | `/` | `/` |
| Breadcrumb link 2 | `Services` | `الخدمات` |
| Breadcrumb separator | `/` | `/` |
| Breadcrumb current | `Strength Training` | `تدريب القوة` |
| Float tag icon glyph | `↑` | `↑` |
| Float tag value | `All levels` | `كل المستويات` |
| Float tag label | `STRENGTH TRAINING` | `تدريب القوة` |
| Vertical text | `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` | `تأسس 2026 · الرياض · عنان للاستدامة` |
| Marquee words | `MOVE`, `LIFT`, `SWEAT`, `BREATHE`, `REPEAT` | `تحرّك`, `ارفع`, `اعرق`, `تنفّس`, `كرّر` |
| Marquee separator | `✦` | `✦` |

Notes:
- Keep Arabic diacritics exactly (`تدريب القوة` no diacritics; marquee `تحرّك`, `اعرق`? shared copy has `اعرق`; Figma AR Marquee text from page frames verified `تحرّك`, `ارفع`, `اعرق`, `تنفّس`, `كرّر`). Keep `القوة.` period.
- Both `Home`/`الرئيسية` and `Services`/`الخدمات` are links in Figma; current `Strength Training`/`تدريب القوة` is plain text.
- The vertical text uses Latin year `2026` and middle dots `·`; preserve bidi-safe order in AR.

### 3.2 Typography / layout differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Hero ordering | Col left (664), Visual right (560); text left aligned. | Col right (664), Visual left (560); text right aligned. DOM order Col first → right; Visual second → left (logical RTL). |
| Eyebrow | Space Grotesk Medium 13/1.5, tracking 16%. | Readex Pro Medium 13/1.65, tracking 0. |
| Title | Archivo Black Italic 80/0.92 desktop, 44/0.92 mobile; uppercase; 2 lines. | Alexandria Black 80/1.25 desktop, 44/1.25 mobile; normal; 2 lines. |
| Title outline | 1.5px OUTSIDE desktop / 1px mobile `text/primary` (no fill). | Same weights/align; identical stroke sizes/color. |
| Breadcrumb | Roboto Medium/Regular 14/1.5; 5 items logical order; Home + Services links, current plain. | Readex Pro Medium/Regular 14/1.65; logical order Home → Services → current; Home and Services links, current plain; right aligned. |
| Float tag | 198×65; desktop overhang inline-start −36px top 344; mobile inset-inline-start 16 top 164. Icon left of text. Tag fonts: Archivo Black Italic 20/1.1; Space Grotesk Medium 11/1.5 tracking 10%; Roboto Bold glyph. | 229×66; desktop overhang inline-start (right) −36px top 344; mobile inset-inline-start (right) 16 top 164. Icon right of text. Tag fonts: Alexandria Black 20/1.1; Readex Pro Medium 11/1.65 tracking 0; Readex Pro SemiBold glyph. |
| Vertical text | Space Grotesk Medium 12/1.5 tracking 20%, rotated 90° CW, right edge (approx x=1378–1396, y=420–751). | Readex Pro Medium 12/1.65 tracking 0, rotated 90° CW, left edge (approx x=24–44, y=420–623). |
| Hero height | 584 desktop / 493 mobile. | 584 desktop / 526 mobile (larger AR mobile title line-height). |
| Motion order | Desktop/mobile EN: Eyebrow → title line 1 → title line 2 → Breadcrumb → Visual (→ Vertical text on desktop). | Desktop AR: Visual → Eyebrow → title line 1 → title line 2 → Breadcrumb → Vertical text. Mobile AR: same order as EN. See §6.2. |
| Marquee | Archivo Black Italic 34/22px; Roboto Bold ✦ 20/14px. | Alexandria Black 34/22px non-italic; Readex Pro SemiBold ✦ 20/14px lh 1.65. |

---

## 4. Dark and Light differences

Hero is **theme-aware** (follows global tokens); photo and lime multiply duotone are fixed; marquee band stays fixed lime.

| Element | Dark | Light | Token |
| --- | --- | --- | --- |
| Hero / Marquee background | `#0c0c0c` | `#f4f4f1` | `bg/base` |
| Eyebrow, title line 2 fill | `#d3fe31` | `#0052cc` | `accent/text` |
| Title line 1 outline stroke | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Breadcrumb Home + `/` (muted) | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Breadcrumb Services + current Strength Training | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Float tag background / border | `#161616` / `#3d3d3d` | `#ffffff` / `#c9c9c2` | `bg/surface` / `border/strong` |
| Float tag icon square / glyph | `#d3fe31` / `#0c0c0c` | same | `accent/lime` / `accent/on-lime` |
| Float tag value / label | `#fcfcfc` / `#8a8a8a` | `#0c0c0c` / `#6b6b6b` | `text/primary` / `text/muted` |
| Vertical text | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Hero photo | same official asset | same | direct |
| Lime duotone multiply | `#d3fe31` multiply | same | `accent/lime`, direct blend |
| Marquee band | `#d3fe31` / `#0c0c0c` | same | `accent/lime` / `accent/on-lime` |

- Verified with light node inspection: EN Light eyebrow/title line 2 `#0052cc`, outline stroke `#0c0c0c`, muted `#6b6b6b`, current `#0c0c0c`, etc.; AR Light same values (Arabic glyphs on tokens).
- Geometry/typography/assets/motion identical across themes.

---

## 5. Layout and typography

### 5.1 Token vs direct measurements

| Item | Classification | Value / evidence |
| --- | --- | --- |
| Background / accent / text / tag colors | Variables | `bg/base`, `accent/text`, `text/primary`, `text/muted`, `bg/surface`, `border/strong`, `accent/lime`, `accent/on-lime` |
| Title outline | Variable color + direct stroke | `text/primary`, 1.5px OUTSIDE desktop / 1px mobile (direct, not token) |
| Photo radius | Direct | 28px desktop / 20px mobile |
| Duotone | Direct effect | `accent/lime` multiply overlay inset 0 |
| Section padding / gaps | Direct | 64px 80px 80px desktop; 28px 20px 40px mobile; Row gap 56/28; Col gap 24/18 |
| Col/Visual geometry | Direct | Col 664px; Visual 560×440 desktop / 350×240 mobile |
| Float tag | Direct | EN 198×65 / AR 229×66; padding 12×16; gap 10; radius 18; icon 32×32 radius 10; desktop top 344, overhang −36 inline-start; mobile top 164, inset 16 |
| Vertical text | Direct | 12px; rotated 90° CW; positions per §2.1; desktop only |
| Marquee | Direct (matches shared variant CSS) | 145/88 section; band 73/48 at top 36/20; padding 18 24 / 12 24; gap 36/22; word size 34/22; separators 20/14 |

### 5.2 Typography summary

| Element | EN desktop | EN mobile | AR desktop | AR mobile |
| --- | --- | --- | --- | --- |
| Eyebrow | Space Grotesk Medium 13/1.5, .16em | same | Readex Pro Medium 13/1.65, 0 | same |
| Title | Archivo Black Italic 80/0.92 | Archivo Black Italic 44/0.92 | Alexandria Black 80/1.25 | Alexandria Black 44/1.25 |
| Outline stroke | 1.5px OUTSIDE `text/primary` | 1px OUTSIDE `text/primary` | 1.5px | 1px |
| Breadcrumb | Roboto Medium/Regular 14/1.5 | same | Readex Pro Medium/Regular 14/1.65 | same |
| Tag value | Archivo Black Italic 20/1.1 | same | Alexandria Black 20/1.1 | same |
| Tag label | Space Grotesk Medium 11/1.5, .10em | same | Readex Pro Medium 11/1.65, 0 | same |
| Tag glyph `↑` | Roboto Bold 13.44/1 | same | Readex Pro SemiBold 13.44/1 | same |
| Vertical text | Space Grotesk Medium 12/1.5, .20em | — | Readex Pro Medium 12/1.65, 0 | — |
| Marquee words / separators | Archivo Black Italic 34/1.1 (22 mobile) / Roboto Bold 20 (14) | 22 / 14 | Alexandria Black 34/1.1 (22) / Readex Pro SemiBold 20 (14) | 22 / 14 |

---

## 6. Components and interactions

### 6.1 Reuse / component shape

- **Global shell:** `Navbar`, `GlobalCTA`, `SiteFooter` mounted once by `src/app/[locale]/layout.tsx`; never duplicate in Hero/page. Do not add Figma Header motion to shared Navbar in this task.
- **Hero:** page-specific component under a Service Details component folder (suggested `src/components/service-details/hero.tsx` + `hero.module.css` + optional `hero-data.ts`), server-rendered by default; motion CSS-expressible.
- **Marquee reuse (mandatory owner rule):** reuse `src/components/design-system/marquee.tsx` inside the Hero component; never fork/duplicate. Current shared component already has `variant="about"` single-band treatment whose CSS matches Services/Service Details Marquee exactly (145/88 section, 73/48 band top 36/20, padding 18/24 & 12/24, gap 36/22, EN italic Archivo 34/22, separators ✦ 20/14, AR Alexandria 34/22 non-italic, Arabic copy `تحرّك / ارفع / اعرق / تنفّس / كرّر` — shared copy verified matches the C1 frames, RTL reversal, reduced motion, accessible group label). Reuse the existing single-band capability (optionally generalize variant name with backwards-compatible alias; see §11 D-H4/D-S2-like note). Compose inside Hero after the Row so Hero contains the Marquee; Figma shows it immediately after Hero at y=683 desktop/691 mobile with no gap. Home default dual-band behavior must remain unchanged.
- **Breadcrumb:** semantic `<nav aria-label="Breadcrumb">` with ordered list/links. `Home`/`الرئيسية` links to locale Home; `Services`/`الخدمات` links to Services page (destination decision D-H2); current `Strength Training`/`تدريب القوة` plain text with `aria-current="page"`; `/` separators decorative (`aria-hidden`).
- **Float tag:** static non-interactive badge (no link/reaction); logical DOM icon → text; text reads `↑ All levels STRENGTH TRAINING` / Arabic equivalents; icon square/glyph decorative (`aria-hidden` on glyph if duplicated by text); no tabindex.
- **Visual:** `next/image` fill with `sizes="(max-width: 767px) 350px, 560px"` and `priority`; wrapper radius clip + `isolation: isolate`; multiply overlay pseudo-element; float tag positioned absolute with overhang visible.
- **Buttons/links:** no CTA button in Hero; breadcrumbs are plain anchors styled as text.

### 6.2 Verified Figma motion (Hero)

Figma motion context returns real timelines for all 8 Hero variants (same in flow and Hi-Fi frames), identical choreography to the Services page Hero: **durationMs 2000**, **loopMode "loop"**, exported CSS `animation-iteration-count: infinite`; opacity/transform keyframes ease-out at hold points; translateY 24px→0; Visual scale 1.06→1.

**EN Desktop + EN Mobile + AR Mobile order:**

| Order | Element | Opacity | Transform |
| --- | --- | --- | --- |
| 1 | Eyebrow | 0 until 7.5% → 1 at 37.5% | translateY 24px until 7.5% → 0 at 42.5% |
| 2 | Title line 1 (`STRENGTH` / `تدريب`) | 0 until 11.5% → 1 at 41.5% | y 24px until 11.5% → 0 at 46.5% |
| 3 | Title line 2 (`TRAINING.` / `القوة.`) | 0 until 15.5% → 1 at 45.5% | y 24px until 15.5% → 0 at 50.5% |
| 4 | Breadcrumb | 0 until 19.5% → 1 at 49.5% | y 24px until 19.5% → 0 at 54.5% |
| 5 | Visual (photo + float tag) | 0 until 23.5% → 1 at 53.5% | scale 1.06 until 23.5% → 1 at 68.5% |
| 6 | Vertical text (EN desktop only) | 0 until 27.5% → 1 at 57.5% | none |

**AR Desktop order:**

| Order | Element | Opacity | Transform |
| --- | --- | --- | --- |
| 1 | Visual | 0 until 7.5% → 1 at 37.5% | scale 1.06 until 7.5% → 1 at 52.5% |
| 2 | Eyebrow | 0 until 11.5% → 1 at 41.5% | y 24px until 11.5% → 0 at 46.5% |
| 3 | Title line 1 | 0 until 15.5% → 1 at 45.5% | y 24px until 15.5% → 0 at 50.5% |
| 4 | Title line 2 | 0 until 19.5% → 1 at 49.5% | y 24px until 19.5% → 0 at 54.5% |
| 5 | Breadcrumb | 0 until 23.5% → 1 at 53.5% | y 24px until 23.5% → 0 at 58.5% |
| 6 | Vertical text | 0 until 27.5% → 1 at 57.5% | none |

**Motion member node IDs:** EN Desktop Dark `4248:3065`, `4248:3067`, `4248:3068`, `4248:3069`, `4248:3075`, `4248:3084`; EN Desktop Light `4248:3301`, `4248:3303`, `4248:3304`, `4248:3305`, `4248:3311`, `4248:3320`; EN Mobile Dark `4248:3516`, `4248:3518`, `4248:3519`, `4248:3520`, `4248:3526`; EN Mobile Light `4248:3732`, `4248:3734`, `4248:3735`, `4248:3736`, `4248:3742`; AR Desktop Dark `4248:6452` (Visual), `4248:6442`, `4248:6444`, `4248:6445`, `4248:6446`, `4248:6461`; AR Desktop Light `4248:6677` (Visual), `4248:6687`, `4248:6689`, `4248:6690`, `4248:6691`, `4248:6697`; AR Mobile Dark `4248:6893`, `4248:6895`, `4248:6896`, `4248:6897`, `4248:6903`; AR Mobile Light `4248:7121`, `4248:7123`, `4248:7124`, `4248:7125`, `4248:7131`.

**Prototype interactions:**
- Breadcrumb `Home`/`الرئيسية`: `ON_CLICK` → `NAVIGATE_TO` Home flow frame (`56:2916` EN desktop dark, `56:3428` EN desktop light, `61:6259` EN mobile dark, `61:6479` EN mobile light, `56:3940` AR desktop dark, `56:4452` AR desktop light, `61:6699` AR mobile dark, `61:6919` AR mobile light); transition DISSOLVE, EASE_OUT, 0.35s, resetScrollPosition true.
- Breadcrumb `Services`/`الخدمات`: `ON_CLICK` → `NAVIGATE_TO` Services page frame (`4248:2287` EN desktop dark, `4248:2491` EN desktop light, `4248:2675` EN mobile dark, `4248:2859` EN mobile light, `4248:5652` AR desktop dark, `4248:5856` AR desktop light, `4248:6040` AR mobile dark, `4248:6236` AR mobile light); same transition.
- No reactions on eyebrow, title, visual, float tag, vertical text; no hover/active states in Figma for Hero elements. Marquee has no motion/interaction nodes.

**Motion recommendation:** reproduce exact keyframes with CSS (`animation-fill-mode: both`, per-element delays/easing), no client JS or dependency; under `prefers-reduced-motion: reduce` set final visible state with no animation; Marquee drift disabled by existing shared CSS. Do not use generated `motion/react` import. Loop-vs-once owner decision D-H1.

### 6.3 Accessibility notes

- Single page `<h1>` = Service Details title (two block spans inside `h1`: outline line + filled line). Outline line is real text; ensure contrast (`text/primary` stroke over `bg/base`) and no clipped outline/ascenders.
- Breadcrumb semantic nav/list; links keyboard focusable with visible focus; current `aria-current="page"`; separators decorative; localized `aria-label` for nav.
- Float tag static; readable logical order; icon decorative; not focusable; no misleading role.
- Hero photo `priority`; `sizes`; alt per D-H3 (provisional decorative `alt=""` matching Figma; if informative, localize description of weightlifter/strength scene).
- Motion reduced-motion static; ensure transform/scale doesn't clip Arabic glyphs/outline; no layout shift; maintain `overflow` so outline stroke/overhang isn't clipped.
- Global focus style `2px accent/lime` + 4px offset preserved.

---

## 7. Asset inventory with verified local paths

| Local path | Purpose / Figma slot | Figma evidence | Verified actual file | Notes |
| --- | --- | --- | --- | --- |
| `public/images/service-details/hero.webp` | Service Details Hero photo (Visual, all locales/themes/viewports; duotone applied in CSS) | Image fill `02ed2b1002160d4352ca5e20f51496052ba201c1` (Figma asset file name f4c28868b4f48841.png); downloaded PNG SHA-1 matches imageHash exactly; source 1536×1024 PNG (1,874,157 bytes) | WebP **1536×1024**, **74,790 bytes** | Display slot 560×440 desktop / 350×240 mobile; 2× desktop ideal 1120×880 → source exceeds; mobile ideal 700×480 → source exceeds. Same image bytes/hash as C1 Services Paths "Strength Training" card photo (`research/services/services-paths.md` §7.2, previously blocked; this export path proves the image bytes are available). Same for all 8 variants. |

- **Marquee:** no image asset; use shared `Marquee` component.
- **No other Hero assets:** float tag icon `↑`, breadcrumb `/`, vertical text are text; duotone CSS.
- `public/icons/saudi-riyal.svg` not used in Hero; no new icons/SVGs required.
- Pre-existing assets untouched.

---

## 8. Responsive behavior

Figma supplies 1440px and 390px only; derived plan below is non-token. Exact match at reference widths required.

| Range | Hero layout | Typography/elements | Marquee |
| --- | --- | --- | --- |
| ≥ 1440 (content wrapper max 1440) | `padding: 64px 80px 80px`; Row 1280 wide; Col 664 + gap 56 + Visual 560×440; EN Col left/Visual right; AR Visual left/Col right | Exact desktop values §2.1; vertical text desktop (EN right/AR left); tag overhang −36 inline-start top 344; tag sizes EN 198×65 / AR 229×66 | Exact 1440×145 single lime band shared variant; full-bleed; continuous drift |
| 1100–1439 (desktop fluid) | Inline padding `clamp(40px, 5.55vw, 80px)`; block `64px 0 80px`; Row columns `minmax(0,664fr) minmax(0,560fr)` gap `clamp(32px, 3.9vw, 56px)`; Visual `aspect-ratio: 560 / 440` height auto; Col min-width 0 | Title `clamp(56px, 5.56vw, 80px)` with 0.92/1.25 lh; outline stroke 1.5px; tag top `clamp(220px, 23.9vw, 344px)` or bottom-anchored; keep overhang within gap; vertical text keep edge insets or hide below 1200 if tight | Shared desktop single-band 145px |
| 768–1099 (tablet, derived) | Stack vertically like mobile: `padding: 48px 40px 64px`; Row column gap 28–32; Col full width; Visual full width with `aspect-ratio: 560/440` or height `clamp(280px, 45vw, 380px)`; radius 28 | Title `clamp(48px, 6vw, 64px)`; outline stroke 1.25–1.5px; tag inset-inline-start 20–24px bottom 16px no overhang; hide vertical text; tag sizes unchanged EN 198×65 / AR 229×66 | Shared 145px single-band; overflow clipped |
| ≤ 767 (mobile reference 390) | Exact Figma: `padding: 28px 20px 40px`; Row column gap 28; Col gap 18 full width; Visual 350×240 (width 100%, aspect-ratio 350/240 or fixed 240 high; radius 20); tag top 164 inset-inline-start 16; vertical text absent; EN 493 / AR 526 at 390 content-driven | Title 44px (EN .92 / AR 1.25); outline stroke 1px; EN/AR breadcrumb 14px; tag EN 198×65 / AR 229×66; gap 10, icon 32px | Exact 390×88 shared single-band (band 48 at top 20, type 22, gap 22, separators 14) |
| ≤ 360 (narrow guard) | Same mobile rules; no horizontal page scroll; visual width 100% (280 at 320) with aspect-ratio 350/240; tag EN 198 at inset 16 fits (16+198=214<280), AR 229 fits (16+229=245<280) | Title reduce to `clamp(36px, 11.28vw, 44px)` if long EN word overflows 280px (`STRENGTH`/`TRAINING.` at 44px: verify; reduce to 36–40px at 320); allow natural wrap; avoid fixed heights; breadcrumb 5 items at 14px may wrap; allow flexible wrap/gap without overflow; keep outline stroke visible | Shared mobile 88px variant; ensure no page overflow |

- Keep Row/Col overflow safe: avoid clipping outline stroke, Arabic descenders, or float tag overhang; set page-level overflow-x guard only if needed. Do not hard-code section heights; heights follow padding/content (EN mobile 493 vs AR 526).

---

## 9. RTL requirements

- Locale sets `dir="rtl"`; use logical CSS. AR Hero mirrors structurally: Col right, Visual left; right-aligned text; logical DOM Col first then Visual. Don't use physical left/right or row-reverse hacks.
- **Float tag:** desktop inline-start (right) −36px overhang; mobile inset-inline-start 16px; icon at inline-start (right of text in AR) with logical DOM [icon, text]; AR tag 229×66 vs EN 198×65; text block right aligned; keep Arabic copy exact (`كل المستويات` / `تدريب القوة`).
- **Vertical text:** AR at left edge approx x=24–44 (y=420–623), rotated 90° CW; copy `تأسس 2026 · الرياض · عنان للاستدامة`; bidi-isolate year `2026`; hidden mobile/tablet stack.
- **Breadcrumb:** logical order Home → / → Services → / → Strength Training; in RTL home appears right, current left; right aligned; Home muted link, Services primary link, current primary plain; separators muted; exact Arabic labels and lh 1.65; use next-intl Links.
- **Title:** Arabic line 1 outline + line 2 accent; `تدريب` / `القوة.`; Alexandria Black normal, 80/1.25 desktop, 44/1.25 mobile; no italic/uppercase/negative tracking; keep period; ensure glyph ascenders/descenders/stroke not clipped; no fixed heights.
- **Tag/eyebrow/vertical:** Readex Pro Medium with tracking 0; 1.65 line-height; icon glyph Readex Pro SemiBold; no uppercase transform.
- **Mixed content:** `02 — الخدمات`, digits `2026`, `EST.` (EN only), separators `·`; isolate if needed. No email/phone/Latin abbreviations except year.
- **Marquee:** shared component handles RTL direction/reversal; keep Arabic copy/fonts and no tracking; reduced motion.
- **Motion in RTL:** opacity/translateY/scale direction-neutral; AR desktop uses Visual-first sequence (vs EN eyebrow-first); AR mobile same as EN; verify Arabic text not clipped during scale/translate; reduced-motion static final state.
- Verify EN/AR independently at 390, 768, 1024, 1440, 1920+ in both themes.

---

## 10. Implementation notes

- **Suggested files:** `src/components/service-details/hero.tsx` (server) + `hero.module.css` + optional `hero-data.ts`; compose shared `Marquee` inside Hero below Row (using existing single-band variant; see §11). Do not duplicate global shell components; page layout will later compose Hero → Intro → Packages → More services.
- **Marquee reuse:** reuse `src/components/design-system/marquee.tsx`; current working-tree `variant="about"` matches dimensions/copy/CSS exactly. Prefer generalizing the shared variant name with backwards-compatible alias if in scope; otherwise reuse `variant="about"` provisionally; never fork or duplicate drift logic; preserve Home default two-band and reduced-motion behavior.
- **Tokens/CSS:** use `bg-base`, `accent-text`, `text-primary`, `text-muted`, `bg-surface`, `border-strong`, `accent-lime`, `accent-on-lime`; scope direct values (radius 28/20, paddings/gaps, tag geometry/sizes, stroke 1.5/1px, vertical positions, font sizes) in CSS module. Use `:global(html[lang="ar"])` overrides matching project patterns. `isolation: isolate` + multiply pseudo-element for duotone.
- **Title outline:** `-webkit-text-stroke: 1.5px var(--text-primary)` desktop / `1px` mobile on transparent-fill line 1 (Figma OUTSIDE stroke; centered webkit stroke approximation; preserve weight/legibility). Render both lines as block spans inside single `<h1>`; keep natural wrapping (both locales 2 lines at Figma widths).
- **Breadcrumb:** next-intl Links: Home `href="/"`, Services `href` pending D-H2 (no fake route; provisional render Services as styled text/span or optional callback until Services route approved); current plain with `aria-current`; slash decorators `aria-hidden`.
- **Motion:** CSS keyframes matching exact 2s timings/stagger/scale/opacity per §6.2, one-shot per provisional D-H1; isolate loop switch; no JS dependency; under reduced motion no animation/final visible state; verify no clipping.
- **Images:** `next/image` fill sizes `(max-width: 767px) 350px, 560px`, priority; `object-fit: cover; object-position: center` per Figma default; existence guard via `existsSync` optional; alt per D-H3.
- **Do not touch:** shared shell/Navbar/Footer/GlobalCTA/Marquee defaults, Home/About/Services sections, other Service Details handoffs/components, docs/README; no fake routes/preview pages; no new dependencies; no Figma URLs at runtime.
- **Verification after implementation:** lint, tsc, build; browser checks 320–1920+ × EN/AR × Dark/Light; motion/reduced motion; shared Marquee single instance inside Hero; no horizontal overflow; breadcrumbs/focus; asset rendering; shell exactly once on composed page.

---

## 11. Unresolved owner decisions

### D-H1 — Production motion treatment (verified 2s Figma loop)

**Verified:** All 8 Hero variants carry a 2s Figma motion timeline (`durationMs: 2000`, `loopMode: "loop"`, exported CSS infinite) with staggered opacity/translateY 24px→0 and Visual scale 1.06→1; AR desktop order differs (Visual first).
- **Options:** (A) literal infinite 2s loop (content resets/reappears every 2s — visually distracting/accessibility concern); (B) **recommended** play once on initial load using exact keyframes/easing/timings, hold final state; (C) play once on scroll into view (requires client island; Hero is above fold).
- **Recommendation:** B (same choreography, no repeated hiding; reduced-motion static final).
- **Provisional assumption:** B (one-shot CSS, final state persistent).
- **Impact:** feel/fidelity only; no layout/assets/copy; CSS-isolated so A can be toggled.

### D-H2 — Breadcrumb `Services` destination / Services route

**Verified:** Figma breadcrumb `Services`/`الخدمات` links to Services page frames; current repo has no Services route (Home exists; About work in progress). Home link can use existing locale Home.
- **Options:** (a) **recommended** render Home link now; render Services breadcrumb as visible text/styled non-link (or optional callback prop) until the Services route exists, then wire to `/${locale}/services` (or approved path); (b) add a Services route as part of implementation (out of page scope); (c) link to a placeholder/fake route (not allowed).
- **Recommendation:** (a).
- **Provisional assumption:** (a) — Home as Link; Services as styled non-link text with no dead href until route approved.
- **Impact:** link semantics/keyboard/analytics; visual unchanged; easy to wire later.

### D-H3 — Hero photo alt treatment (minor a11y)

**Verified:** Figma image fills use `alt=""`; title/tag carry the message.
- **Options:** (a) **recommended** decorative `alt=""` (matches Figma); (b) localized descriptive alt describing the weightlifter/barbell scene; (c) decorative with `aria-hidden`.
- **Recommendation:** (a).
- **Provisional assumption:** (a).
- **Impact:** screen-reader verbosity only.

### D-H4 / Evidence note — Shared Marquee single-band variant naming

**Verified:** Service Details Marquee matches shared `variant="about"` single-band CSS exactly; Home default must stay two-band/150/90. Options: reuse `variant="about"` as-is (provisional, no shared diff) or generalize shared prop to neutral name with backwards-compatible alias (cleaner; touches shared component); do not fork. Recommendation: generalize if shared scope allows, else reuse `variant="about"`. Impact: API naming only; visuals unchanged.

### Evidence note — Arabic title line-height

`DESIGN_SYSTEM.md` generic Arabic display rule 1.18 vs verified AR frames using **1.25** for this title (and 1.65 body). Use section-specific verified 1.25 (consistent with other concurrently authored pages), keep global token unchanged; owner may confirm at acceptance.

---

## 12. Acceptance criteria

- [ ] Hero matches C1 Service Details at 1440/390 in EN/AR, Dark/Light: padding (64/80/80 desktop; 28/20/40 mobile), Row gap 56/28, Col 664, Visual 560×440 / 350×240 radius 28/20, title 80/44px with 1.5/1px OUTSIDE stroke line 1 + accent line 2, exact copy (including `القوة.`, `تدريب القوة`, `كل المستويات`), breadcrumb 5 items/links, tag EN 198×65 / AR 229×66 with correct overhang/inset, vertical text desktop-only, heights 584 desktop / 493 EN mobile / 526 AR mobile at reference widths.
- [ ] Hero photo from `public/images/service-details/hero.webp` via `next/image` priority/sizes/cover, radius clip + `accent/lime` multiply duotone; no Figma URLs; no broken requests.
- [ ] Breadcrumb semantics/localized nav/links/focus/aria-current; Home links to locale Home; Services per D-H2; separators decorative.
- [ ] Existing shared `Marquee` reused inside Hero (single instance), exact single-band 145/88 geometry/copy/typography, RTL/reduced-motion preserved; no forked marquee; Home default unchanged; no gap between Hero/Marquee.
- [ ] Dark/Light tokens per §4 (Light `#f4f4f1` bg, `#0052cc` accent, `#0c0c0c` outline/current, `#6b6b6b` muted, `#ffffff`/`#c9c9c2` tag); photo/duotone/lime band fixed; both locales/themes checked.
- [ ] Motion: exact 2s keyframes/stagger/scale/opacity per §6.2, EN/AR desktop sequence difference honored, one-shot per D-H1 provisional, reduced-motion static visible, no content hidden without JS/CSS failure, no dependency added, no clipping/layout shift.
- [ ] Responsive: no horizontal scroll/overlap/clipped text at 320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1440, 1920+; derived tablet/fluid layouts intentional; tag fits; title wraps without overflow; RTL order/alignment correct.
- [ ] Accessibility: single `h1`, semantic breadcrumb nav/links/aria-current, decorative icon/duotone hidden, alt per D-H3, focus-visible preserved, contrast verified both themes.
- [ ] Global shell appears exactly once via locale layout on composed page; no shell duplication in Hero.
- [ ] `npm run lint`, `npx tsc --noEmit`, `npm run build` recorded; owner resolves D-H1–D-H4 and performs manual acceptance.
