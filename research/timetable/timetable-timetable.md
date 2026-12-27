# C1 Timetable — Timetable Section (`02 Timetable`) Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, or dependency changes).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-26.
**Handoff status:** Research and assets complete; **implementation is blocked on owner decisions in §11** — especially the missing populated schedule data (all C1 Timetable frames show only the empty state), week-arrow behavior, mobile-chip semantics, approval to extend the shared horizontal-drag hook for chip buttons, and the mobile chip rail initial scroll window.

**Authoritative rules:** `AGENTS.md`, `DESIGN_SYSTEM.md`. The global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must not be duplicated; every section requires intentional animation with reduced-motion support; every applicable horizontal drag must reuse `src/hooks/use-horizontal-drag.ts`. No Concept 2/3 evidence, copy, or assets were inspected or used. Hero/Marquee for this page is covered by `research/timetable/timetable-hero.md`.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **Timetable** page, **`02 Timetable`** section only (week navigation, desktop timetable grid/empty state, mobile day chips, mobile empty-state card).
- Coverage: EN (LTR) / AR (RTL) × Desktop (1440px) / Mobile (390px) × Dark / Light, including component variants, prototype reactions, theme treatment, typography, responsive/RTL plan, and local assets.
- Explicit verified content state: **empty weekly schedule only** (`No classes are scheduled this week.` / `لا توجد حصص مجدولة هذا الأسبوع.`). No populated class rows, class names, times, trainers, or schedules exist anywhere in the inspected C1 Timetable frames/variants.

### 1.2 Out of scope

- Other page sections: `00 Header`, `01 Hero` + `Marquee` (own handoff `timetable-hero.md`), `09 Final CTA`, `10 Footer`; global shell and CTA/Footer are out of scope and mounted once by shared locale layout.
- Hero breadcrumb interactions and Hero motion belong to the Hero handoff; do not duplicate shared shell or Marquee inside this section.
- Classes page filters/chips (`research/classes/classes-classes.md`) are separate from Timetable week chips; Timetable has its own component sets listed in §6.
- No Concept 2/3 nodes, copy, assets, or interactions; no Figma mutation, no source/config/dependency changes.

### 1.3 Evidence method

- Read-only Figma Plugin API (`use_figma`) inspection of all 8 section variants, children, text styles, fill/stroke values, geometry, image/vector assets, reactions, chip component sets, and overflow direction; `get_motion_context` on all 8 section roots (zero motion nodes/timelines returned); structural comparison of duplicate Hi-Fi frames.
- Duplicate Hi-Fi sections exist on page `2:11`/`2:12`: `4303:52157` (EN) and `4303:69774` (AR). Inspected duplicate desktop signatures match canonical frames (`diff: 0` for EN/AR desktop Hero/Marquee/Timetable; same copy and dimensions across variants). Canonical flow sections: `4251:3170` (EN) and `4252:2879` (AR).
- Assets exported/verified locally under `public/`; no runtime Figma URLs.
- Working tree: pre-existing uncommitted owner/prior research and implementation preserved; this task adds only the two Timetable handoffs and verified assets under `public/` (see §7).

### 1.4 Frame / section node table

| Locale / viewport / theme | Section `02 Timetable` | Section size | `Week nav` | `Grid` / chips root | Key child nodes |
| --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4251:3254` | 1440×676 | `4251:3255` | desktop `Grid` `4251:3263` | `Head` `4251:3264`; `Divider` `4251:3288`; body `Frame` `4251:3289` (`Icon` `4251:3290`; `icon/clock` `4251:3291`; message `4251:3294`) |
| EN Desktop Light | `4251:3450` | 1440×676 | `4251:3451` | desktop `Grid` `4251:3459` | `Head` `4251:3460`; `Divider` `4251:3484`; body `Frame` `4251:3485` (`Icon` `4251:3486`; `icon/clock` `4251:3487`; message `4251:3490`) |
| EN Mobile Dark | `4251:3624` | 390×463 | `4251:3625` | Chips `4303:21169` (main `4303:21125` `Selected=TODAY`); card `Grid` `4251:3655` | card inner `Frame` `4251:3656`; `Icon` `4251:3657`; `icon/clock` `4251:3658`; message `4251:3661` |
| EN Mobile Light | `4251:3797` | 390×463 | `4251:3798` | Chips `4303:21191` (main `4303:21125`); card `Grid` `4251:3828` | inner `Frame` `4251:3829`; `Icon` `4251:3830`; `icon/clock` `4251:3831`; message `4251:3834` |
| AR Desktop Dark | `4252:2963` | 1440×685 | `4252:2964` | desktop `Grid` `4252:2972` | `Head` `4252:2973`; `Divider` `4252:2997`; body `Frame` `4252:2998` (`Icon` `4252:2999`; `icon/clock` `4252:3000`; message `4252:3003`) |
| AR Desktop Light | `4252:3159` | 1440×685 | `4252:3160` | desktop `Grid` `4252:3168` | `Head` `4252:3169`; `Divider` `4252:3193`; body `Frame` `4252:3194` (`Icon` `4252:3195`; `icon/clock` `4252:3196`; message `4252:3199`) |
| AR Mobile Dark | `4252:3333` | 390×468 | `4252:3334` | Chips `4303:21488` (main `4303:21306` `Selected=اليوم`); card `Grid` `4252:3364` | inner `Frame` `4252:3365`; `Icon` `4252:3366`; `icon/clock` `4252:3367`; message `4252:3370` |
| AR Mobile Light | `4252:3518` | 390×468 | `4252:3519` | Chips `4303:21510` (main `4303:21306`); card `Grid` `4252:3549` | inner `Frame` `4252:3550`; `Icon` `4252:3551`; `icon/clock` `4252:3552`; message `4252:3555` |

Page context (flow frames, direct page-stack measurements): Figma frame order is `00 Header` → `01 Hero` → `Marquee` → **`02 Timetable`** → page-local `09 Final CTA` → `10 Footer`.

- **EN desktop:** `00 Header` 0–99, `01 Hero` 99–683, `Marquee` 683–828, `02 Timetable` **y=828–1504** (height 676), `09 Final CTA` 1504–2037, `10 Footer` 2037–2603.
- **AR desktop:** `00 Header` 0–101, `01 Hero` 101–685, `Marquee` 685–830, `02 Timetable` **y=830–1515** (height 685), `09 Final CTA` 1515–2094, `10 Footer` 2094–2676.
- **Mobile:** pages include Figma-only mock chrome (`#keep Status bar` 0–47 and `#keep Home indicator` at the bottom); these are not web UI. Below the status bar `00 Header` is 47–118. **EN mobile:** `01 Hero` 118–611, `Marquee` 611–699, `02 Timetable` **y=699–1162** (height 463), `09 Final CTA` 1162–1518, `10 Footer` 1518–2462. **AR mobile:** `01 Hero` 118–644, `Marquee` 644–732, `02 Timetable` **y=732–1200** (height 468), `09 Final CTA` 1200–1553, `10 Footer` 1553–2555.

The Header/CTA/Footer listed above are Figma page references only; on the web the global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and never recreated in this section.

### 1.5 Key child nodes / variants

- **Week nav IDs:**
  - EN desktop dark `4251:3255`: left arrow frame `4251:3256` / glyph `4251:3257` (`‹`); center `4251:3258` / label `4251:3259` (`THIS WEEK`) / date `4251:3260`; right arrow frame `4251:3261` / glyph `4251:3262` (`›`). Light `4251:3451`: left `4251:3452` / glyph `4251:3453`; center `4251:3454` / label `4251:3455` / date `4251:3456`; right `4251:3457` / glyph `4251:3458`.
  - AR desktop dark `4252:2964` (physical layer order left→right): left arrow frame `4252:2970` / glyph `4252:2971` (`›`); center `4252:2967` / label `4252:2968` (`هذا الأسبوع`) / date `4252:2969`; right arrow frame `4252:2965` / glyph `4252:2966` (`‹`). Light `4252:3160`: left `4252:3161` / glyph `4252:3162`; center `4252:3163` / label `4252:3164` / date `4252:3165`; right `4252:3166` / glyph `4252:3167`.
  - EN mobile dark `4251:3625`: left arrow frame `4251:3626` / glyph `4251:3627` (`‹`); center `4251:3628` / label `4251:3629` / date `4251:3630`; right arrow frame `4251:3631` / glyph `4251:3632` (`›`). Light `4251:3798`: left `4251:3799` / glyph `4251:3800`; center `4251:3801` / label `4251:3802` / date `4251:3803`; right `4251:3804` / glyph `4251:3805`.
  - AR mobile dark `4252:3334` (physical layer order left→right): left arrow frame `4252:3340` / glyph `4252:3341` (`›`); center `4252:3337` / label `4252:3338` / date `4252:3339`; right arrow frame `4252:3335` / glyph `4252:3336` (`‹`). Light `4252:3519`: left `4252:3520` / glyph `4252:3521`; center `4252:3522` / label `4252:3523` / date `4252:3524`; right `4252:3525` / glyph `4252:3526`.
- **Desktop grid text and icon nodes:**
  - EN desktop dark `4251:3263`: `TIME` `4251:3266`; `SUN` `4251:3268` / `13 Dec` `4251:3269`; `MON` `4251:3271` / `14 Dec` `4251:3272`; `TUE` `4251:3274` / `15 Dec` `4251:3275`; `WED` `4251:3277` / `16 Dec` `4251:3278`; `THU` `4251:3280` / `17 Dec` `4251:3281`; `FRI` `4251:3283` / `18 Dec` `4251:3284`; `TODAY` `4251:3286` / `19 Dec` `4251:3287`; message `4251:3294`; clock vectors `4251:3292` (22.1×22.1) / `4251:3293` (3.7×8.6) inside `icon/clock` `4251:3291` under `Icon` `4251:3290`.
  - EN desktop light `4251:3459`: `TIME` `4251:3462`; `SUN` `4251:3464` / `13 Dec` `4251:3465`; `MON` `4251:3467` / `14 Dec` `4251:3468`; `TUE` `4251:3470` / `15 Dec` `4251:3471`; `WED` `4251:3473` / `16 Dec` `4251:3474`; `THU` `4251:3476` / `17 Dec` `4251:3477`; `FRI` `4251:3479` / `18 Dec` `4251:3480`; `TODAY` `4251:3482` / `19 Dec` `4251:3483`; message `4251:3490`; clock vectors `4251:3488` / `4251:3489` inside `icon/clock` `4251:3487` under `Icon` `4251:3486`.
  - AR desktop dark `4252:2972` (listed in physical layer order left→right): `اليوم` `4252:2995` / `19 ديسمبر` `4252:2996`; `الجمعة` `4252:2992` / `18 ديسمبر` `4252:2993`; `الخميس` `4252:2989` / `17 ديسمبر` `4252:2990`; `الأربعاء` `4252:2986` / `16 ديسمبر` `4252:2987`; `الثلاثاء` `4252:2983` / `15 ديسمبر` `4252:2984`; `الاثنين` `4252:2980` / `14 ديسمبر` `4252:2981`; `الأحد` `4252:2977` / `13 ديسمبر` `4252:2978`; `الوقت` `4252:2975`; message `4252:3003`; clock vectors `4252:3001` / `4252:3002` inside `icon/clock` `4252:3000` under `Icon` `4252:2999`. Header cell frames: `اليوم` lime `4252:2994` (159.75×94); `الوقت` elevated `4252:2974` (159.75×64, x=1118.25 physical far right).
  - AR desktop light `4252:3168` (physical layer order left→right): `اليوم` `4252:3171` / `19 ديسمبر` `4252:3172`; `الجمعة` `4252:3174` / `18 ديسمبر` `4252:3175`; `الخميس` `4252:3177` / `17 ديسمبر` `4252:3178`; `الأربعاء` `4252:3180` / `16 ديسمبر` `4252:3181`; `الثلاثاء` `4252:3183` / `15 ديسمبر` `4252:3184`; `الاثنين` `4252:3186` / `14 ديسمبر` `4252:3187`; `الأحد` `4252:3189` / `13 ديسمبر` `4252:3190`; `الوقت` `4252:3192`; message `4252:3199`; clock vectors `4252:3197` / `4252:3198` inside `icon/clock` `4252:3196` under `Icon` `4252:3195`. Header cell frames: `اليوم` lime `4252:3170` (159.75×94); `الوقت` elevated `4252:3191` (159.75×64, x=1118.25).
- **Mobile card nodes:** EN dark card `4251:3655` → inner `Frame` `4251:3656` → `Icon` `4251:3657` / `icon/clock` `4251:3658` (vectors `4251:3659` 19.3×19.3, `4251:3660` 3.2×7.5) + message `4251:3661`. EN light card `4251:3828` → inner `4251:3829` → `Icon` `4251:3830` / `icon/clock` `4251:3831` (vectors `4251:3832`, `4251:3833`) + message `4251:3834`. AR dark card `4252:3364` → inner `4252:3365` → `Icon` `4252:3366` / `icon/clock` `4252:3367` (vectors `4252:3368`, `4252:3369`) + message `4252:3370`. AR light card `4252:3549` → inner `4252:3550` → `Icon` `4252:3551` / `icon/clock` `4252:3552` (vectors `4252:3553`, `4252:3554`) + message `4252:3555`.
- **Mobile chips component sets and variants:**
  - **EN set** `4303:21126` (`Chips · SUN 13|MON 14|TUE 15|…`), 7 variants each 473×69, `clipsContent: true`, `overflowDirection: HORIZONTAL`: `Selected=SUN` `4303:20987`, `Selected=MON` `4303:21010`, `Selected=TUE` `4303:21033`, `Selected=WED` `4303:21056`, `Selected=THU` `4303:21079`, `Selected=FRI` `4303:21102`, `Selected=TODAY` `4303:21125`. Both EN mobile instances (`4303:21169` dark, `4303:21191` light) reference main `4303:21125` (`Selected=TODAY`).
  - **AR set** `4303:21445` (`Chips · اليوم 19|الجمعة 18|الخميس 17|…`), 7 variants each 472×70, `clipsContent: true`, `overflowDirection: HORIZONTAL`: `Selected=الأحد` `4303:21444`, `Selected=الاثنين` `4303:21421`, `Selected=الثلاثاء` `4303:21398`, `Selected=الأربعاء` `4303:21375`, `Selected=الخميس` `4303:21352`, `Selected=الجمعة` `4303:21329`, `Selected=اليوم` `4303:21306`. Both AR mobile instances (`4303:21488` dark, `4303:21510` light) reference main `4303:21306` (`Selected=اليوم`).

---

## 2. Desktop and Mobile specifications

All values are **direct Figma measurements** unless marked Variable/token. Dark/Light geometry is identical.

### 2.1 Desktop (1440px, EN and AR)

| Property | Verified Figma specification |
| --- | --- |
| Section | EN 1440×**676**; AR 1440×**685**; `padding: 120px 80px`; vertical flex gap **32px**; bg `bg/base`. |
| Week nav | 1280 wide; EN 1280×**57**, AR 1280×**59**; horizontal flex, align center, space-between; arrow frames 56×56 radius **999px**, transparent fill, 1px inside stroke `border/strong` (`#3d3d3d` dark / `#c9c9c2` light), frame layer opacity **0.4**. EN arrows: physical left `4251:3256` (`‹` glyph `4251:3257`) / right `4251:3261` (`›` glyph `4251:3262`), frame y=0.5; AR physical layer order: left `4252:2970` (`›` glyph `4252:2971`) / right `4252:2965` (`‹` glyph `4252:2966`), frame y=1.5. Glyphs 18px / 100% (EN Roboto Bold `#fcfcfc` dark / `#0c0c0c` light; AR Readex Pro SemiBold same). **Opacity fact:** the 0.4 opacity is on the arrow frame; the text layer and fill are opacity 1 but inherit the frame's 0.4, so the whole control including the `‹`/`›` glyph renders at 40% in Figma. |
| Week nav center | EN 288×57 at x=496 (`4251:3258`, dark; `4251:3454`, light); AR 324×59 at x=478 (`4252:2967` dark; `4252:3163` light) — horizontally centered within the 1280 row in both locales; vertical flex gap **4px**, internal text aligned start (EN `LEFT`, AR `RIGHT`). Label `THIS WEEK` / `هذا الأسبوع`: 12px, `accent/text`; EN Space Grotesk Medium 150%, tracking 16%, uppercase; AR Readex Pro Medium 165%, tracking 0. Date `Dec 13 – 19, 2026` / `13 – 19 ديسمبر 2026`: Archivo Black Italic 32px / 110% / Alexandria Black 32px / 110%, `text/primary`; EN left aligned, AR right aligned. |
| Grid surface | EN 1280×**347** at y=209; AR 1280×**354** at y=211; bg `bg/surface` (`#161616` dark / `#ffffff` light); 1px inside border `border/subtle` (`#2a2a2a` dark / `#e0e0da` light); radius **28px**; overflow clipped to radius. Inner content width 1278 due to 1px borders on each side. |
| Grid header | EN `Head` 1278×**90**; AR 1278×**94**; **8 columns each 159.75px** (1278 / 8), no horizontal gap; cells vertical flex gap 4px, padding `22px 20px`. EN: `TIME` cell `4251:3265`/`4251:3461` is 159.75×**62px** at physical far left, bg `bg/elevated` (`#1f1f1f` dark / `#eaeae5` light), label `text/muted`; day cells height 90px. AR: logical `الوقت` cell is physically far right (`4252:2974` dark / `4252:3191` light), 159.75×**64px**, bg `bg/elevated`; day cells height 94px; physical left→right layer order is `اليوم` (lime cell `4252:2994`/`4252:3170`) then `الجمعة` … `الأحد` then `الوقت`. Day labels 12px (EN Space Grotesk Medium 150%, tracking 12%; AR Readex Pro Medium 165%), color `text/muted`, aligned start (EN left / AR right). Dates 16px (EN Roboto Bold 150%; AR Readex Pro SemiBold 165%), color `text/primary`, aligned start. Today column (`TODAY` / `اليوم`) cell fill `accent/lime` `#d3fe31` with `accent/on-lime` `#0c0c0c` for day label and date in both themes. |
| Divider | 1px full-width horizontal `border/subtle` under header (EN `4251:3288`/`4251:3484`; AR `4252:2997`/`4252:3193`). |
| Empty body | EN 1278×**254**; AR 1278×**257**; padding `72px 24px`; vertical flex gap **16px**, centered horizontally/vertically. Clock `Icon` 64×64 radius **19.2px** bg `accent/lime`; inner `icon/clock` 30×30 official SVG; message EN `No classes are scheduled this week.` Roboto Medium **20px / 150%**, AR `لا توجد حصص مجدولة هذا الأسبوع.` Readex Pro Medium **20px / 165%**, color `text/primary`, text centered. |

### 2.2 Mobile (390px)

| Property | Verified Figma specification |
| --- | --- |
| Section | EN 390×**463**; AR 390×**468**; `padding: 64px 20px`; vertical flex gap **20px**; bg `bg/base`. |
| Week nav | 350 wide; EN 350×**46** at y=64, AR 350×**48** at y=64; space-between, align center. Arrow frames 44×44 radius **999px**, transparent, 1px inside border `border/strong`, frame layer opacity **0.4** (applies to frame and glyph); glyphs `‹`/`›` 18px/100% (EN Roboto Bold, AR Readex Pro SemiBold) primary text color. EN physical left `‹` (`4251:3626`/glyph `4251:3627` dark; `4251:3799`/`4251:3800` light) / right `›` (`4251:3631`/`4251:3632` dark; `4251:3804`/`4251:3805` light). AR physical layer order: left `›` (`4252:3340`/`4252:3341` dark; `4252:3520`/`4252:3521` light) / right `‹` (`4252:3335`/`4252:3336` dark; `4252:3525`/`4252:3526` light). Center block is horizontally centered in the 350 row in both locales: EN 198×46 at x=76 (dark `4251:3628`; light `4251:3801`), AR 223×48 at x=63.5 (dark `4252:3337`; light `4252:3522`); vertical flex gap 4px, internal text aligned start (EN `LEFT`, AR `RIGHT`). Label `THIS WEEK` / `هذا الأسبوع` 12px accent (EN Space Grotesk Medium 150% tracking 16%; AR Readex Pro Medium 165% tracking 0); date `Dec 13 – 19, 2026` / `13 – 19 ديسمبر 2026` 22px / 110% (EN Archivo Black Italic; AR Alexandria Black), primary. |
| Day chips row | EN instance 350×**69** at (20,130); AR 350×**70** at (20,132); horizontal flex, gap **8px**; `clipsContent: true`; `overflowDirection: HORIZONTAL`. EN physical layer order left→right: `SUN` 60×69 at x=0, `MON` x=68, `TUE` x=136, `WED` x=204, `THU` x=272, `FRI` 60×69 at x=340, `TODAY` 65×67 at x=408; total content width **473px** (TODAY extends past the 350 viewport). AR physical layer order left→right: `اليوم` selected 52×68 at x=0, `الجمعة` x=60 (65×70), `الخميس` x=133 (71×70), `الأربعاء` x=212 (62×70), `الثلاثاء` x=282 (60×70), `الاثنين` x=350 (60×70), `الأحد` x=418 (54×70); total content width **472px**. Each chip is vertical flex gap **4px**, padding `12px 14px`, radius **18px**, bg `bg/surface`; non-selected chips 1px inside border `border/subtle`, no lime; selected chip bg `accent/lime`, no visible border, text `accent/on-lime`. Day label 11px (EN Space Grotesk Medium 150%, tracking 8%; AR Readex Pro Medium 165%), muted on non-selected; number 22px / 100% (EN Archivo Black Italic; AR Alexandria Black 22/100%), primary on non-selected; selected label/number `#0c0c0c`. **Variant sizes:** selecting another day applies that day's component variant (e.g., EN `Selected=SUN` `4303:20987` has SUN 58×67 lime and non-selected TODAY 67×69 surface/subtle; AR variants similarly make the chosen day lime and return `اليوم` to surface styling); total content width stays 473 EN / 472 AR. |
| Mobile empty card | 350 wide; EN 350×**180** at (20,219), AR 350×**182** at (20,222); bg `bg/surface`; 1px inside border `border/subtle`; radius **28px**; inner padding `40px 24px`; vertical flex gap **16px**, centered; clock `Icon` 56×56 radius **16.8px** bg `accent/lime`; inner `icon/clock` 26×26 official SVG; message EN `No classes are scheduled this week.` Roboto Medium **17px / 150%**, AR `لا توجد حصص مجدولة هذا الأسبوع.` Readex Pro Medium **17px / 165%**, color `text/primary`, centered. |
| Today chip details | EN default selected `TODAY` / `19` is lime 65×67 at x=408 (fully clipped beyond x=350 in the static frame); AR default selected `اليوم` / `19` is lime 52×68 at physical x=0 (leftmost visible in the static frame). All other chips follow the variant sizes above. No week rows or class cards below the empty card. |

### 2.3 Exact EN/AR chip copy and order

| Position (logical reading) | EN label / date | AR label / date |
| --- | --- | --- |
| Day 1 | `SUN` / `13` | `الأحد` / `13` |
| Day 2 | `MON` / `14` | `الاثنين` / `14` |
| Day 3 | `TUE` / `15` | `الثلاثاء` / `15` |
| Day 4 | `WED` / `16` | `الأربعاء` / `16` |
| Day 5 | `THU` / `17` | `الخميس` / `17` |
| Day 6 | `FRI` / `18` | `الجمعة` / `18` |
| Day 7 (today/current) | `TODAY` / `19` | `اليوم` / `19` |

- **Order and physical layout:** EN logical/DOM order is `SUN 13` → `MON 14` → … → `TODAY 19`; in the 350px LTR viewport, `SUN` at x=0 through `THU` at x=272 are fully visible, `FRI` at x=340 is partially clipped (10px visible), and `TODAY` at x=408 is fully beyond the clip (total content 473px). AR logical/RTL reading order is `الأحد 13` → `الاثنين 14` → … → `اليوم 19`. The Figma AR instance's physical layer order left→right is the reverse (`اليوم` at x=0 52×68 selected lime, `الجمعة` x=60, `الخميس` x=133, `الأربعاء` x=212, `الثلاثاء` x=282, `الاثنين` x=350, `الأحد` x=418 54×70; total 472px), so the AR static frame shows `اليوم` at physical left and clips `الأحد`/`الاثنين` past the physical right edge of the 350px container. A browser `dir="rtl"` overflow rail normally sits at its inline-start (physical right) initially, which differs from that Figma static clip; handle initial rail scroll per D-TT5 without custom RTL scroll math (§8/§9). Desktop grid columns use the same seven days plus `TIME`/`الوقت`; desktop has no day-chip interaction.

---

## 3. EN and AR differences (exact copy)

### 3.1 Exact copy

| Element | English | Arabic |
| --- | --- | --- |
| Week nav label | `THIS WEEK` | `هذا الأسبوع` |
| Week range desktop | `Dec 13 – 19, 2026` | `13 – 19 ديسمبر 2026` |
| Week range mobile | `Dec 13 – 19, 2026` | `13 – 19 ديسمبر 2026` |
| Arrow glyphs | `‹`, `›` | `‹`, `›` |
| Time column heading | `TIME` | `الوقت` |
| Day labels | `SUN`, `MON`, `TUE`, `WED`, `THU`, `FRI`, `TODAY` | `الأحد`, `الاثنين`, `الثلاثاء`, `الأربعاء`, `الخميس`, `الجمعة`, `اليوم` |
| Dates | `13 Dec`, `14 Dec`, `15 Dec`, `16 Dec`, `17 Dec`, `18 Dec`, `19 Dec` | `13 ديسمبر`, `14 ديسمبر`, `15 ديسمبر`, `16 ديسمبر`, `17 ديسمبر`, `18 ديسمبر`, `19 ديسمبر` |
| Mobile chip date numbers | `13` … `19` | `13` … `19` |
| Empty-state message | `No classes are scheduled this week.` | `لا توجد حصص مجدولة هذا الأسبوع.` |

### 3.2 Typography / layout differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Week nav alignment | Center block horizontally centered within the row; internal text left aligned; arrows physical left `‹`/right `›`; label Space Grotesk Medium 12/1.5 tracking 16%; date Archivo Black Italic 32/1.1 desktop, 22/1.1 mobile. | Center block horizontally centered within the row; internal text right aligned; arrows physical left `›`/right `‹`; label Readex Pro Medium 12/1.65 tracking 0; date Alexandria Black 32/1.1 desktop, 22/1.1 mobile. |
| Grid direction | Logical order TIME, SUN, MON, TUE, WED, THU, FRI, TODAY; physical left→right same; labels/dates left aligned; column cell padding `22px 20px`. | Logical order الوقت, الأحد, الاثنين, الثلاثاء, الأربعاء, الخميس, الجمعة, اليوم; logical flow displays right→left so physical left→right is اليوم, الجمعة, …, الأحد, الوقت; labels/dates right aligned; cell padding `22px 20px`. |
| Grid typography | Day label Space Grotesk Medium 12/1.5 tracking 12% muted; date Roboto Bold 16/1.5 primary; today lime/on-lime. | Day label Readex Pro Medium 12/1.65 muted; date Readex Pro SemiBold 16/1.65 primary; today lime/on-lime; no tracking. |
| Grid/border heights | Desktop grid 347, head 90, body 254; TIME cell 62; mobile card 180. | Desktop grid 354, head 94, body 257; الوقت cell 64; mobile card 182. |
| Mobile chips | Labels Space Grotesk Medium 11/1.5 tracking 8%; numbers Archivo Black Italic 22/1.0; default widths 60 (TODAY 65×67); selected variant chip slightly narrower/shorter per component variants (e.g., SUN 58×67, non-selected TODAY 67×69); total content 473px within 350 overflow rail; physical/layer order left→right SUN→TODAY. | Labels Readex Pro Medium 11/1.65 tracking 0; numbers Alexandria Black 22/1.0; default widths: اليوم 52×68 selected, others 54–71×70; total content 472px within 350 overflow rail; logical RTL order الأحد→اليوم, Figma physical layer order left→right اليوم→الأحد. |
| Empty-state message | Roboto Medium 20/1.5 desktop, 17/1.5 mobile; centered. | Readex Pro Medium 20/1.65 desktop, 17/1.65 mobile; centered. |
| Arrow glyph font | Roboto Bold 18/1.0. | Readex Pro SemiBold 18/1.0. |

- Keep exact Arabic diacritics/wording (`الأحد`, `الاثنين`, `الثلاثاء`, `الأربعاء`, `الخميس`, `الجمعة`, `اليوم`, `الوقت`, `لا توجد حصص مجدولة هذا الأسبوع.`).
- Both locales use Western/Latin digits for dates/times (`13`…`19`, `2026`); do not convert to Arabic-Indic digits. Isolate mixed date/number spans where needed to prevent bidi reordering (e.g., `13 – 19 ديسمبر 2026`, `Dec 13 – 19, 2026`). No class names/times exist to transcribe.
- Selected chip semantics in C1 variants: whichever day is selected renders lime `#d3fe31` with `#0c0c0c` text and no visible border; all other chips—including `TODAY`/`اليوم` when another day is selected—render `bg/surface` with 1px `border/subtle`, muted day label, and primary number. The Figma selected variant slightly adjusts the selected chip's width/height (e.g., EN SUN 58×67, AR selected day narrower by ~2px); keep chip metrics stable enough to avoid jarring layout shifts while preserving the verified look, and keep total content at 473/472px.

---

## 4. Dark and Light differences

Section is theme-aware; lime today highlight, icon square, and clock glyph remain fixed in both themes.

| Element | Dark | Light | Token / type |
| --- | --- | --- | --- |
| Section bg | `#0c0c0c` | `#f4f4f1` | `bg/base` |
| Grid/card bg | `#161616` | `#ffffff` | `bg/surface` |
| Grid/card border, divider, inactive chip border | `#2a2a2a` | `#e0e0da` | `border/subtle` 1px inside |
| Elevated TIME/الوقت cell | `#1f1f1f` | `#eaeae5` | `bg/elevated` |
| Week nav arrow border | `#3d3d3d` at frame layer opacity 0.4 | `#c9c9c2` at frame layer opacity 0.4 | `border/strong` |
| Week nav arrow glyph | `#fcfcfc` (text layer opacity 1; inherits frame 0.4) | `#0c0c0c` (text layer opacity 1; inherits frame 0.4) | `text/primary` |
| Week nav label | `#d3fe31` | `#0052cc` | `accent/text` |
| Week range date | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Day labels / TIME label | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Day date numbers | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Today column / selected chip bg | `#d3fe31` | `#d3fe31` | `accent/lime` fixed |
| Today/selected text | `#0c0c0c` | `#0c0c0c` | `accent/on-lime` fixed |
| Non-selected chip bg / border | `#161616` / `#2a2a2a` | `#ffffff` / `#e0e0da` | `bg/surface` / `border/subtle` |
| Non-selected chip day / number | `#8a8a8a` / `#fcfcfc` | `#6b6b6b` / `#0c0c0c` | `text/muted` / `text/primary` |
| Clock icon square / vector | `#d3fe31` / `#0c0c0c` | same | fixed official `clock-*.svg` artwork |
| Empty message | `#fcfcfc` | `#0c0c0c` | `text/primary` |

Light differences verified directly from Light variants (`4251:3450`, `4251:3797`, `4252:3159`, `4252:3518`): surfaces switch, geometry unchanged; lime today/selected chip and icon and black clock artwork remain fixed. Light grid border is `#e0e0da` (not stronger `#c9c9c2`); light elevated TIME cell is `#eaeae5` (global `--bg-elevated` light token matches).

**Selected-chip state:** In every mobile chip variant, the chosen selected chip is lime with `#0c0c0c` text and no visible border; all other six chips (including `TODAY`/`اليوم` when another day is selected) use `bg/surface`, 1px `border/subtle`, `text/muted` day label, and `text/primary` number. The desktop grid has no selection state: `TODAY`/`اليوم` column is always lime in every C1 frame, and the empty message stays `text/primary`.

**Arrow opacity:** Figma applies opacity 0.4 to the arrow frame itself (stroke color `border/strong` opacity 1 inside the frame, glyph fill opacity 1 inside the frame). The whole arrow—including `‹`/`›`—therefore renders at 40% effective opacity in both themes. Since provisional D-TT2 makes arrows non-interactive decorative spans, no interactive component contrast requirement applies; if the owner upgrades arrows to real controls (D-TT2 B/C), confirm contrast treatment (and keep visible global `:focus-visible`) rather than silently changing Figma geometry.

---

## 5. Layout and typography

### 5.1 Token vs direct measurements

| Item | Classification | Value / evidence |
| --- | --- | --- |
| Colors: base, surface, elevated, subtle/strong borders, primary/muted text, accent text, lime/on-lime | Token | Semantic CSS variables per §4 |
| Section padding/gaps | Direct | Desktop `120px 80px`, gap 32px; mobile `64px 20px`, gap 20px |
| Week nav arrow buttons | Direct | 56×56 radius 999 desktop; 44×44 mobile; 1px inside border + frame opacity 0.4 (border and glyph inherit 0.4); glyph 18px; desktop frames y=0.5 EN / 1.5 AR; mobile y=1 EN / 2 AR |
| Week nav center dimensions/type | Direct | 288×57 at x=496 / 324×59 at x=478 desktop; 198×46 at x=76 / 223×48 at x=63.5 mobile; date 32px desktop / 22px mobile; label 12px; internal text aligned start (EN left / AR right) |
| Desktop grid | Direct | 1280×347 EN / 1280×354 AR; radius 28; head 90/94; 8 columns 159.75 each; cell padding 22×20; body padding 72×24 gap16; TIME/الوقت cell 62 EN / 64 AR |
| Desktop icon/message | Direct | Icon 64×64 radius 19.2; clock SVG 30×30; message 20px / 150% EN, 20px / 165% AR |
| Mobile chips | Direct | Container 350×69 EN / 350×70 AR, gap 8; chip pad 12×14, gap 4, radius 18; content widths 473 EN / 472 AR; default heights 69 EN / 70 AR (selected TODAY 67 EN / 68 AR) |
| Mobile card/icon/message | Direct | Card 350×180 EN / 350×182 AR radius 28; inner padding 40×24 gap16; icon 56×56 radius 16.8; SVG 26×26; message 17px / 150% EN, 17px / 165% AR |

### 5.2 Layout notes

- The desktop grid is a single surface card with 8 header columns and one full-width empty body; no scrollable body or class rows exist in C1. The `TIME`/`الوقت` header cell is shorter (62px EN / 64px AR) than day header cells (90/94px), leaving its elevated background only under the label; all header cells start at the top of `Head` and align to the 159.75px column grid.
- Today is the final logical day column and is highlighted lime. On desktop it appears at the trailing edge (EN physical right, AR physical left). On mobile the rail content is 473/472px inside a 350px clipped viewport: in the EN static frame `TODAY` at x=408 is fully beyond the initial clip (SUN→THU visible, FRI partially clipped), while in the AR static frame `اليوم` sits at physical x=0 (leftmost visible) with the remaining chips extending right to `الأحد` at x=418 (clipped at right). A browser `dir="rtl"` scroll container normally starts at the inline-start (physical right) edge, so its initial visible window differs from that Figma static clip; handle initialization per D-TT5 without duplicating RTL scroll normalization. Do not force a redesign of chip widths.
- Mobile card is a compact empty-state replacement for the desktop grid, not a scaled table; it has no visible heading or day labels, only icon + message.
- Ensure the empty message never clips or truncates at any width; Arabic line-height 1.65 and glyph descenders must remain visible. Avoid fixed heights at derived widths where message wraps.

---

## 6. Components and interactions

### 6.1 Reusable components / shared architecture

- **Global shell:** never import/recreate `Navbar`, `GlobalCTA`, `SiteFooter` in this section; they remain mounted once by `src/app/[locale]/layout.tsx`.
- **Shared horizontal drag hook — mandatory:** `src/hooks/use-horizontal-drag.ts` is the only allowed horizontal-drag primitive. The mobile chips rail is horizontally overflowing (`overflowDirection: HORIZONTAL`; 473/472px content in 350px viewport), so its horizontal drag interaction must use this hook. Do not write custom pointer/mouse/touch drag logic or an alternative hook.
  - Existing API: `useHorizontalDrag(isRtl, { allowLinkDrag? }) → { dragHandlers, isDragging }`; cached browser RTL scroll-model detection (`negative`/`default`/`reverse`) with normalization; `scrollToInlineStart(viewport, target, isRtl, behavior)` (aligns the target's inline-start edge to the viewport inline-start minus `scroll-padding-inline-start`; there is currently no inline-end helper).
  - Current drag semantics: pointer-down is ignored on interactive targets `button, a, input, textarea, select, [data-no-drag]` unless `allowLinkDrag` matches `a[data-drag-link]`; movement starts after an **8px** threshold; inline scroll is adjusted by `+totalDeltaX` in RTL / `-totalDeltaX` in LTR (so pointer moving left→right advances inline position in RTL and pointer left advances LTR); a moved drag suppresses the following click; pointerup/cancel/lostpointercapture/window blur clean up state. Pointer capture is set on the drag viewport (or on a permitted link).
  - **Verified gap requiring shared-hook extension (D-TT4):** if chips are real `<button>` elements (recommended for accessibility), dragging that begins on a chip is ignored by the current interactive-target guard. Extend the existing shared hook backward-compatibly with an option to allow drag from selected interactive/chip elements while preserving click selection on non-drag clicks, the 8px threshold, click suppression after drag, capture/blur cleanup, and single RTL normalization. If D-TT5 requires initializing the rail to the inline-end/selected chip, add/extend a shared scroll helper in the same hook module rather than writing per-section `scrollLeft` math.
  - `scrollToInlineStart` can bring a focused/selected chip to the inline-start edge with `behavior: reducedMotion ? "auto" : "smooth"`; initial rail placement follows D-TT5; respect reduced motion and never add per-section RTL scroll inversions. Native touch scrolling/wheel/scrollbar may coexist, but pointer drag must be wired through the shared hook once extended.
- **Week navigation:** build one semantic header per breakpoint. Center label/date can be a `<div>`/`<p>` group; no section heading exists in C1. Use an accessible section name (localized existing copy, e.g. hidden label/`aria-label` from page title `Timetable`/`الجدول`) without adding new visible copy. Figma arrow frames are unbound; provisional D-TT2 renders decorative non-interactive spans (or disabled/real buttons only if owner selects another option), with exact opacity/colors from §2.
- **Desktop grid:** recommended real semantic `<table>` with visually hidden `<caption>` or `aria-label`, `<th scope="col">` for TIME/الوقت and each day/date, and a `<tbody>` row with one `<td colSpan={8}>` containing decorative clock icon + message. Preserve exact 8-column (159.75px at reference) geometry, background/borders, today lime cell, and start alignment with CSS. Keep RTL logical column order in DOM; CSS direction handles physical reversal.
- **Mobile day chips:** real `<button type="button">` elements in a horizontal scroll/drag rail, with `aria-pressed` (or equivalent selected state) for the selected day; accessible name composed from localized day + date (e.g., visible `SUN` + `13` with locale-appropriate day/date wording), default selected `TODAY`/`اليوم`. Do not use non-interactive divs for verified interactive chips. A `<ul>` list of buttons with a localized `aria-label` for the day rail is suitable. If using tablist semantics instead, implement full arrow-key navigation and roving tabindex; a simpler button group is acceptable because only chip highlight changes. In every state, the message/card stays the verified weekly empty state. Rail initial visible window/scroll position per D-TT5.
- **Clock icon:** use official local SVG via `next/image` or inline image element; desktop `clock-desktop.svg` 30×30 inside 64×64 lime radius19.2; mobile `clock-mobile.svg` 26×26 inside 56×56 lime radius16.8; decorative `aria-hidden` because message carries meaning. Do not put raw redrawn SVG paths in source; preserve official files.
- **CSS approach:** CSS Modules scoped to the section (follow existing Home/Classes patterns), semantic tokens, logical properties (`padding-inline`, `margin-inline`, `inset-inline-*`, `text-align: start`), Arabic overrides via `:global(html[lang="ar"])`; theme colors via global variables; no global token changes without scope/approval.

### 6.2 Verified prototype interactions

- **Hero breadcrumbs** belong to Hero handoff; not here.
- **Week nav arrows:** all 8 section roots have **zero** prototype reactions on arrow frames/containers/center. They are visually rendered 56/44px circular controls but unbound in C1; no hover/pressed/focus/disabled state specified. See D-TT2.
- **Desktop grid:** zero reactions on grid/card/icon/message; no day selection on desktop.
- **Mobile chips — verified interactive:** every non-selected chip has `ON_CLICK` → `NODE` / `CHANGE_TO` another variant of the same chips component set, transition **SMART_ANIMATE**, easing **EASE_OUT**, duration **0.25s**. The selected chip has no reaction. Verified mappings:
  - EN from default `Selected=TODAY` (`4303:21125`): SUN frame `4303:21104` → `4303:20987` (`Selected=SUN`), MON `4303:21107` → `4303:21010`, TUE `4303:21110` → `4303:21033`, WED `4303:21113` → `4303:21056`, THU `4303:21116` → `4303:21079`, FRI `4303:21119` → `4303:21102`; the TODAY chip has no action. From each selected variant, the other six chips similarly call `CHANGE_TO` the corresponding selected variant; the selected chip has no action (spot-checked `Selected=SUN` `4303:20987`: non-selected MON→`4303:21010`, TUE→`4303:21033`, WED→`4303:21056`, THU→`4303:21079`, FRI→`4303:21102`, TODAY→`4303:21125`).
  - AR from default `Selected=اليوم` (`4303:21306`): الجمعة frame `4303:21288` → `4303:21329`, الخميس `4303:21291` → `4303:21352`, الأربعاء `4303:21294` → `4303:21375`, الثلاثاء `4303:21297` → `4303:21398`, الاثنين `4303:21300` → `4303:21421`, الأحد `4303:21303` → `4303:21444`; selected اليوم has no action; other variants swap selection similarly (spot-checked `Selected=الأحد` `4303:21444` reactions target `4303:21306`/`4303:21329`/`4303:21352`/`4303:21375`/`4303:21398`/`4303:21421`).
  - **Critical scope fact:** these prototype transitions only change which chip is selected/highlighted. The grid/card/empty message is identical in every selected variant; no filtered class data, day-specific messages, scroll reactions, or schedule listings exist. Do not invent content when a chip is selected; update selected chip visual/accessible state only (D-TT3).
- **Reaction cleanup/behavior:** implement chip selection with local React state in a minimal `"use client"` island; no route navigation, no layout shift; initial rail scroll per D-TT5. Clean up timers/observers/listeners on unmount; keep selection state accessible and keyboard operable.

### 6.3 Motion evidence

- `get_motion_context` on all 8 `02 Timetable` roots returned **zero** motion nodes/timelines (`total: 0`). There is no exported Figma scroll animation or timeline for this section. The only verified prototype motion is the chip selection `SMART_ANIMATE` EASE_OUT 0.25s described above.
- **Implementer-owned animation is mandatory per `AGENTS.md` §8** even though Figma gives no timeline. Design an intentional, section-appropriate treatment, not a generic copy of other sections. Suggested direction (non-Figma recommendation):
  - On first scroll into view, reveal the week nav with a short fade/translateY 12–16px (e.g., 450–550ms, cubic-bezier(0.2, 0.7, 0.2, 1)); reveal the grid/card with a subtle elevation/translateY 16–20px and opacity fade (~500ms) slightly delayed; if staggering header cells, stagger ~20–30ms in reading direction (EN left→right; AR right→left) without animating layout dimensions.
  - Treat the empty-state icon with a gentle one-time settle (scale 0.96→1, opacity 0→1) and/or slow clock hand rotation once on reveal; avoid continuous distracting looping. Chip selection uses the verified 0.25s EASE_OUT color/background/border transition (not a sliding carousel).
  - Week arrows have no motion spec; if decorative, no idle animation; if upgraded to buttons, use a subtle transform/opacity hover/focus response.
  - Keep content visible without JS/animation failure; prefer CSS transforms/opacity; if using an IntersectionObserver or small animation island, clean up observer/listeners/timers on unmount and avoid duplicate triggers. Do not add GSAP/Framer Motion or any new dependency without owner approval.
  - **Reduced motion:** under `prefers-reduced-motion: reduce`, disable reveal/stagger/scale/rotate and smooth scroll; keep selected chip state changes immediate (or minimal non-motion); keep all content visible and operable. Marquee reduced motion remains handled by shared Marquee (Hero).

### 6.4 Accessibility behavior

- Section landmark with accessible name derived from existing page/section label (`Timetable` / `الجدول`) using a visually hidden heading/caption if needed; avoid inventing new visible copy.
- Desktop grid semantics: table/headers describe columns; empty message is readable text in cell; clock icon aria-hidden; today highlight should not rely on color alone—label `TODAY`/`اليوم` provides text cue; verify contrast in both themes.
- Mobile chips: real buttons, keyboard focusable in reading order, visible focus (global lime outline), selected state exposed (`aria-pressed`/`aria-selected`). Accessible names include localized day + date and today status (e.g., visible label + date; ensure screen reader announces selected). Support Enter/Space naturally; if using tablist, implement arrow keys/Home/End. Selected style must update immediately on keyboard activation (reduced-motion-aware transition).
- Week arrows per D-TT2: provisional decorative spans hidden from assistive tech; if upgraded to real buttons, localized accessible names with previous/next semantics, keyboard operation, and contrast treatment for the 0.4-opacity Figma treatment; if disabled, `aria-disabled` and explanation/appropriate contrast. Do not leave focusable controls that do nothing.
- Horizontal chips rail: keyboard users can tab through chips; if overflow hides the selected/focused chip, ensure focus scrolls it into view via shared `scrollToInlineStart` or an extended shared helper (D-TT4), never custom RTL scroll math. Maintain touch scrolling; avoid trapping focus or preventing vertical page scroll. Ensure no page-level horizontal scrollbar from the clipped chip rail. Plan initial visible window per D-TT5.
- Reduced motion and focus-visible checked; no color-only status.

---

## 7. Asset inventory with verified local paths

All paths below exist locally and were verified with Sharp metadata and byte hashes; no asset is missing for the Timetable section.

| Asset | Purpose / Figma slot | Local path | Verified facts |
| --- | --- | --- | --- |
| Clock icon — desktop | Empty-state icon in desktop grid EN/AR Dark/Light; Figma `icon/clock` `4251:3291` vectors `4251:3292`/`4251:3293` (AR `4252:3000` vectors `4252:3001`/`4252:3002`) | `public/icons/timetable/clock-desktop.svg` | SVG, `30×30`, `viewBox="0 0 30 30"`, 540 bytes, SHA-256 starts `4e8d92eaf50b6e735b40d128`; stroke `#0C0C0C`, stroke-width 2, round caps/joins, transparent; exact official C1 export. |
| Clock icon — mobile | Empty-state icon in mobile card EN/AR Dark/Light; Figma `icon/clock` `4251:3658` vectors `4251:3659`/`4251:3660` (AR `4252:3367` vectors `4252:3368`/`4252:3369`) | `public/icons/timetable/clock-mobile.svg` | SVG, `26×26`, `viewBox="0 0 26 26"`, 536 bytes, SHA-256 starts `0e96962b6cb5f560b814d943`; stroke `#0C0C0C`, stroke-width 2, round caps/joins, transparent; exact official C1 export. |

- **No additional image assets** are used by this section: today highlight, chip surfaces, arrows, weekday/day numbers, dividers, and empty messages are text/CSS shapes. The Hero photo asset belongs to `timetable-hero.md`.
- Use `clock-desktop.svg` / `clock-mobile.svg` inside the lime square (square itself is CSS `accent/lime`); preserve aspect ratio and official black stroke; do not recolor destructively. Because the same official vectors serve both themes, the icon remains black on lime in both.
- Verify asset existence in implementation; no runtime Figma URLs, no redrawn/invented vectors, no C2/C3 assets.

---

## 8. Responsive behavior

Figma provides desktop 1440 and mobile 390 references; intermediate/tablet layouts below are **derived implementation decisions (non-token)**. Keep exact reference geometry at 1440/390 and verify all ranges.

| Range | Section/layout | Week nav | Grid / chips / card |
| --- | --- | --- | --- |
| ≥1440 (wrapper max 1440) | Exact desktop: padding `120px 80px`; gap 32; EN height 676, AR 685 | 1280 wide; 56px arrows; center block 288 EN / 324 AR horizontally centered; label 12, date 32 | Exact desktop 8-column grid (each 159.75px): EN 1280×347, AR 1280×354; radius 28; TIME/الوقت cell 62 EN / 64 AR; icon 64; message 20 |
| 1100–1439 (fluid desktop) | Inline padding `clamp(40px, 5.55vw, 80px)`; block 120; gap clamp(24px, 2.2vw, 32px); grid width 100%; height content-driven | 56px arrows; center block centered with available space; date `clamp(26px, 2.22vw, 32px)`; label 12; keep one line | 8-column grid: `grid-template-columns: repeat(8, minmax(0,1fr))` or `table-layout: fixed`; cell padding `22px clamp(12px, 1.4vw, 20px)`; day label 12, date `clamp(14px, 1.12vw, 16px)`; body padding `72px 24px`; ensure AR dates fit without clipping; no wrapping of date into cramped two lines |
| 768–1099 (tablet derived) | Stacked compact: padding `80px 40px`; vertical gap 28; content max-width ~720 centered; bg base | 48px arrows (or responsive 44–48); center block centered; label 12; date `clamp(24px, 2.6vw, 28px)`; keep internal text alignments (EN left / AR right) | **Hybrid recommended:** use 7-day chip rail (mobile chip visuals scaled to available width; all seven may fit without forced overflow) + compact empty card full width with icon 56–64, radius 28, inner padding 40–56px 24px, message 18–20px; height content-driven. Avoid cramped 8-column table with Arabic date overflow; alternatively keep desktop grid only if verified at ≥1024 with Arabic dates not clipping |
| ≤767 (mobile reference 390) | Exact mobile: padding `64px 20px`; gap 20; EN 463, AR 468 | 44px arrows; center block 198 EN / 223 AR horizontally centered, text EN left / AR right; label 12; date 22; nav height 46/48 | 350px wide; chips 350×69/70 with horizontal overflow rail and shared drag; content width 473/472; card 350×180/182, icon 56 radius 16.8, inner pad 40×24 gap16, message 17 |
| ≤360 / 320 (narrow guard) | Same mobile with inline padding 16px (content 288 at 320); natural height; no page overflow | Keep 44px arrows within width; center `min-width:0`, date `clamp(18px, 5.6vw, 22px)`, label 12; allow center shrink and prevent overlap | Chips rail remains horizontally scrollable/draggable within content width; card width 100%, inner padding `32px 20px`, icon 56, message `clamp(15px, 4.3vw, 17px)`, wrap naturally; all seven chips reachable via shared drag/native scroll, no page-level horizontal scroll |

- Keep horizontal overflow contained to the chip rail (`overflow-x: auto`/hidden scrollbar + shared drag), never on the section/page. Ensure focus outline is not clipped by overflow container (padding/scroll-padding, `overflow-clip` caution).
- **RTL rail scroll/drag verification:** the shared hook detects the browser's RTL `scrollLeft` model (`negative`/`default`/`reverse`) and normalizes inline position/drag direction in one place. Pointer drag moving left→right advances inline position in RTL (toward inline-end), matching the hook; a plain click ≤8px still selects the chip. Test AR initial/edge positions and drag in real browsers at 390 and 320; do not add section-specific RTL scroll inversion. For initial visible window, see D-TT5 and §9; if the rail is initialized to inline-end for AR, do that through a shared helper (D-TT4) with `behavior: "auto"` (no load animation, reduced-motion-safe).
- Verify intermediate widths with long Arabic labels (`الأربعاء`, `الخميس`, `ديسمبر`) and desktop dates at 1024/1100 to ensure no clipping; adjust derived clamp/padding values rather than shrinking hit targets below 44px where possible.

---

## 9. RTL requirements

- `dir="rtl"` for Arabic; logical CSS properties throughout; Arabic typography uses Readex Pro for labels/body/dates and Alexandria Black for week range/time numbers where specified; no italic/uppercase/letter-spacing in Arabic; preserve 1.65 line-height and enough height for descenders.
- **Week nav (physical order):** Figma's AR desktop/mobile frames list layers left→right as physical-left button `›`, center label/date, physical-right button `‹`. Under `dir="rtl"`, implement logical DOM `[inline-start button, center, inline-end button]`, which renders inline-start at physical right and inline-end at physical left. Therefore assign the `‹` glyph to the inline-start/physical-right button and the `›` glyph to the inline-end/physical-left button so the rendered result matches the Figma physical order (physical left `›`, center, physical right `‹`). If arrows are decorative per D-TT2, hide them from AT. Ensure order matches frames at 1440 and 390 (do not mirror EN blindly). Week label `هذا الأسبوع`, date `13 – 19 ديسمبر 2026` right aligned; keep digits/date bidi-safe (`<bdi dir="ltr">` or Unicode isolates as needed).
- **Desktop grid:** logical DOM column order [الوقت, الأحد, الاثنين, الثلاثاء, الأربعاء, الخميس, الجمعة, اليوم]; under `dir=rtl` table/reversed grid places الوقت at far right and اليوم at far left, matching Figma physical positions. Labels/dates right aligned; today cell lime with dark text; empty message centered; clock icon fixed/black.
- **Mobile chips:** logical DOM order [الأحد 13, الاثنين 14, الثلاثاء 15, الأربعاء 16, الخميس 17, الجمعة 18, اليوم 19] to display right→left; chip widths vary in Arabic (today 52, others 54–71) and preserve padding 12×14; selected اليوم lime; non-selected surface/border/muted day/primary number. Because the rail is horizontally overflowing, browser RTL scroll model varies; use shared hook normalization and verify initial visible chips and drag gesture in real browsers (Chrome/Firefox/Safari/Edge). Pointer moving left→right should advance in RTL as defined by shared hook; do not duplicate inversion logic.
- **Copy/bidi:** all Arabic labels exact (`الأحد`, `الاثنين`, `الثلاثاء`, `الأربعاء`, `الخميس`, `الجمعة`, `اليوم`, `الوقت`, `هذا الأسبوع`, `13 – 19 ديسمبر 2026`, `لا توجد حصص مجدولة هذا الأسبوع.`); isolate mixed numerals/dates if visual order breaks; do not convert Arabic-Indic digits (Frames use Western digits).
- **Motion in RTL:** implementer reveal/stagger should follow reading direction (right→left for header cells) or be direction-neutral; chip selection transition direction-neutral; reduced-motion static; verify no clipping/overflow in both themes and at desktop/mobile.
- Verify EN and AR separately, both themes, at mobile/tablet/desktop widths; do not claim RTL completion from one viewport.

---

## 10. Implementation notes

- **Suggested files (when approved):**
  - `src/components/timetable/timetable-section.tsx` (server component: section shell, week nav static structure, desktop semantic table, mobile card shell; receives `locale` typed `AppLocale`).
  - `src/components/timetable/timetable-chips.tsx` (`"use client"`: mobile chip selection state, buttons, shared `useHorizontalDrag`/`scrollToInlineStart`, cleanup). Keep client island minimal.
  - `src/components/timetable/timetable-section.module.css` (scoped C1 geometry/typography/theme overrides and responsive rules).
  - Page composition: Timetable page mounts Hero (which includes shared Marquee) then this section; shared shell remains once in `src/app/[locale]/layout.tsx`.
- **Data state:** implement the only verified content state: empty weekly schedule. Build data shape ready for future schedule rows only if approved; do not invent times/classes/trainers. Section label/heading accessible without new visible copy.
- **Week nav:** build exact arrows/center sizes/colors; provisional decorative spans per D-TT2; if owner upgrades to buttons, add localized aria-labels (e.g., previous/next week) and real behavior without dead controls.
- **Desktop table:** semantic `<table>` with `thead` cells including day/date; time header cell elevated/shorter; today `th` lime; body `td colSpan={8}` with centered icon/message; `border-collapse: separate`/CSS border-radius clip; verify border 1px inside and radius 28 with overflow hidden; avoid layout shift when font loads.
- **Mobile chips:** horizontal rail `overflow-x: auto`, `scrollbar-width` hidden/accessible alternative; `dir` inherited; chip buttons with `aria-pressed`; initial selected `TODAY`/`اليوم`; transition 250ms EASE_OUT on background/border/color, disabled/reduced to instant under reduced motion. Reuse shared hook after extending it (D-TT4); bind `dragHandlers` to rail viewport, attach cursor/grabbing styles and `touch-action: pan-x`/appropriate; ensure plain click still selects chip (hook threshold 8px/click cancellation); use `scrollToInlineStart` for selected chip visibility with reduced-motion-aware behavior; clean up state/timers.
- **Icon:** `<Image src="/icons/timetable/clock-desktop.svg" ...>` / `clock-mobile.svg` sized 30/26 inside CSS lime square; `aria-hidden`; `alt=""`; no destructive filters.
- **Motion:** no Figma section timeline; implement intentional reveal/chip transition per §6.3, content visible without JS, transform/opacity only, reduced-motion static/no smooth scroll, cleanup observers/listeners; no new dependency.
- **Tokens/CSS:** use semantic globals (`bg-base`, `bg-surface`, `bg-elevated`, `border-subtle`, `border-strong`, `text-primary`, `text-muted`, `accent-text`, `accent-lime`, `accent-on-lime`); scope direct dimensions/padding/radii/type sizes; use logical properties and `:global(html[lang="ar"])` overrides; do not change shared global tokens casually.
- **Preserve:** approved global shell, Hero/Marquee implementation/handoff, other Home/classes/services sections, shared Marquee, and existing files. Do not add preview routes/temporary pages, runtime Figma URLs, or dependencies.
- **Shared-hook change coordination:** if D-TT4 approved, update `src/hooks/use-horizontal-drag.ts` minimally/backwards-compatibly and verify existing Trainers/Plans/Reviews consumers still pass; record the new option in the handoff/README if it establishes a reusable API.

---

## 11. Unresolved owner decisions

### D-TT1 — Missing populated schedule data (blocking content decision)

**Verified:** all 8 C1 Timetable variants (EN/AR × desktop/mobile × Dark/Light) show only the empty-state icon + `No classes are scheduled this week.` / `لا توجد حصص مجدولة هذا الأسبوع.`. No class rows, session times, trainers, or filtered variants exist in C1; duplicate Hi-Fi frames match.
- **Options:** (A) **recommended provisional** — implement the verified empty-state-only section/route exactly as C1, with day selection visual-only and no invented classes; (B) owner supplies approved schedule data (days/times/classes/trainers/capacity/status) and commissions a separate populated-row design/component before building listings; (C) hide/remove the Timetable page/section until data exists (breaks Navbar/footer links and C1 page scope; not recommended).
- **Recommendation:** A now; upgrade to B when owner-approved data + design exist.
- **Provisional assumption:** A. **Impact:** without data/approval the section cannot show real sessions; choosing B adds content design and data-model scope; choosing C removes an approved C1 route.

### D-TT2 — Week-nav arrow behavior

**Verified:** arrow buttons exist visually at 56×56 desktop / 44×44 mobile with `‹`/`›` glyphs, but all 8 section variants have **zero** prototype reactions/destinations on them; no hover/focus/disabled states defined.
- **Options:** (A) **recommended provisional** — render arrows as visible non-interactive decorative spans (`aria-hidden`) while the week range is static text; matches unbound C1 prototype and avoids dead buttons/focus traps; (B) real `<button>` controls that update the displayed week range in client state (requires date-range logic/behavior not designed in C1; no schedule content to show); (C) disabled `<button aria-disabled="true">` controls with accessible names/explanation (retains button styling but still no action).
- **Recommendation:** A; if owner wants interactive weeks, choose B only with approved behavior/data. **Provisional assumption:** A. **Impact:** keyboard/AT semantics and affordance only; no layout change.

### D-TT3 — Mobile day-chip selection semantics

**Verified:** mobile chips are interactive with `ON_CLICK` → `CHANGE_TO` selected variants, `SMART_ANIMATE`, `EASE_OUT`, **0.25s**; only selected-chip visuals change. Empty card/message is identical in every variant; no day-specific schedule or message exists. Desktop has no chip interaction.
- **Options:** (A) **recommended provisional** — real mobile `<button>` chips with accessible selected state; initial selected today; clicking another chip changes only selected visual/`aria-pressed` with 0.25s EASE_OUT transition (reduced-motion instant), message stays the verified weekly empty state; (B) render chips static/decorative (loses verified mobile prototype interaction and accessible day controls); (C) implement real day filtering with owner-supplied schedule data and approved per-day empty/populated states.
- **Recommendation:** A now; C only with data/design. **Provisional assumption:** A. **Impact:** if C chosen later, chip state must filter real data and potentially change empty message/layout; no current content change possible.

### D-TT4 — Extend shared horizontal-drag hook for chip buttons

**Verified:** mobile chips rail is horizontally overflowing (`overflowDirection: HORIZONTAL`; content 473px EN / 472px AR inside 350px container). Owner rule requires reusing `src/hooks/use-horizontal-drag.ts` for all applicable horizontal drag. Current hook ignores pointerdown on interactive targets (`button`, `a`, etc.) unless `allowLinkDrag` matches an `a[data-drag-link]`, so drag starting on chip buttons cannot work with current API.
- **Options:** (A) **recommended** — extend the existing shared hook backwards-compatibly with an option to allow drag starting from interactive/button elements (e.g., `allowButtonDrag`/`allowInteractiveDrag`), preserving 8px threshold, click suppression after drag, pointer/keyboard semantics, pointer-capture/blur cleanup, and single RTL scroll normalization; reuse it for chip rail and re-verify Trainers/Plans/Reviews; (B) rely on native touch scrolling/wheel/scrollbar only without pointer drag on chips (does not satisfy mandatory mouse/touch drag reuse for this horizontal rail); (C) add a separate non-button drag surface/handle (less faithful, extra interaction; still must use shared hook and requires owner approval).
- **Recommendation:** A; scope the shared-hook change explicitly because it affects existing consumers. **Provisional assumption:** no code change yet; implementation of chip drag is blocked until approved. **Impact:** without A, mobile chip rail cannot honestly meet both real-button accessibility and shared pointer-drag requirement; only touch/native scroll would work.

### D-TT5 — Mobile chip rail initial visible window / scroll position

**Verified:** the mobile chip rail is 350px wide with clipped horizontal content (473px EN / 472px AR). In the EN static frame, `SUN` starts at physical x=0 and `TODAY` (x=408) is fully clipped past the right edge; `FRI` (x=340) is partly clipped. In the AR static frame, `اليوم` (selected) sits at physical x=0, with `الجمعة`…`الأحد` extending right to x=418 and `الأحد` clipped at the right edge. A browser `dir="rtl"` overflow rail normally starts at its inline-start (physical right) edge, which would initially show the `الأحد` side and hide/reverse the Figma static AR clip. The shared hook normalizes RTL scroll models but does not define initial rail position.
- **Options:** (A) **recommended provisional** — style the rail so initial visual scroll matches the Figma static frame in both locales (EN starts at physical left/inline-start showing `SUN`…`FRI`; AR starts at physical left showing `اليوم`… or otherwise initialize via a shared helper used only for initial placement, e.g. scroll to inline-end in AR with `behavior: "auto"`), while preserving logical DOM order and all drag RTL semantics through the shared hook; (B) let native RTL scroll position stand (AR initially shows the `الأحد`/inline-start end, EN shows `SUN`); document the intentional divergence from the AR static frame; (C) change chip DOM/order or reverse AR layout to match the static x=0 visual (not recommended; breaks logical RTL order and shared drag normalization).
- **Recommendation:** A if practical via a backward-compatible shared scroll helper (paired with D-TT4); otherwise B with explicit owner sign-off. **Provisional assumption:** A pending owner approval; no section-specific `scrollLeft` math or RTL inversion.
- **Impact:** only the initial visible chips in the clipped rail (all chips remain reachable by drag/native scroll); no copy/layout/size changes. Needs real-browser verification (Chrome/Firefox/Safari/Edge) at 390 and 320.

### Small implementation note (no owner decision required unless objection)

- **Tablet/grid derived behavior:** C1 has no tablet reference; this handoff recommends mobile-style chip rail + compact card at 768–1099 to avoid cramped 8-column Arabic dates. This is a non-token implementation derivation; verify with owner visual QA.
- **Arabic/Timetable micro-typography:** Arabic grid header uses Readex Pro 12/1.65 and dates 16/1.65; week range uses Alexandria Black 32/1.1 desktop / 22/1.1 mobile; exact Arabic strings/digits preserved. If owner prefers the native language-specific typography adjustments during acceptance, update scoped CSS only.

---

## 12. Acceptance criteria

- [ ] C1 Timetable section matches 1440/390 EN/AR Dark/Light: padding 120×80 desktop / 64×20 mobile; gap 32/20; desktop EN 1440×676 / AR 1440×685, mobile EN 390×463 / AR 390×468 at reference widths; exact typography, borders, radii, and surfaces from §2–§5.
- [ ] Week nav: arrow 56×56 / 44×44 circular, opacity 0.4 border, glyph fonts/placement; center label/date exact copy and alignment; behavior per approved D-TT2; no dead focusable controls; visible focus if interactive.
- [ ] Desktop grid: 8 columns (TIME + 7 days; logical order correct per locale; AR physical reversal matches frame), day/date labels exact, today lime column with dark text, elevated TIME cell, 1px subtle border/divider, radius 28; empty body exact padding/gap/icon 64×64 + official clock-desktop.svg + message 20px; message `No classes are scheduled this week.` / `لا توجد حصص مجدولة هذا الأسبوع.`.
- [ ] Mobile chips: 350-wide clipped horizontal rail with exact seven chips in locale order, widths/padding/radius/colors/typography; today lime default; content overflow matches 473/472; real buttons with accessible selected state and keyboard/focus per approved D-TT3; 0.25s EASE_OUT selection visual transition (reduced-motion instant); grid/card message unchanged; initial rail visible window per approved D-TT5 with no custom RTL scroll math.
- [ ] Shared horizontal drag: chip rail uses `src/hooks/use-horizontal-drag.ts` only (after D-TT4 approval); no custom drag logic; RTL direction/normalization correct; mouse/touch drag and plain clicks work; pointer capture/blur cleanup; selected chip scroll-into-view works with reduced-motion-aware behavior; existing consumers unaffected.
- [ ] Mobile card: exact 350×180/182 radius 28, padding 40×24 gap 16, lime 56×56 icon square radius 16.8 + official clock-mobile.svg, message 17px centered; no clipping/wrapping defects in either language.
- [ ] Assets exist and render from `public/icons/timetable/clock-desktop.svg` and `clock-mobile.svg`; dimensions/format verified; no broken requests/Figma URLs/C2-C3 assets; decorative icons hidden from AT.
- [ ] Dark/Light tokens match §4 in all four locale/viewport combinations; lime today/icon and black clock fixed; contrast and focus checked.
- [ ] Motion: intentional Implementer-owned section reveal/stagger/empty-state treatment present (no Figma timeline claimed), chip selection transition matches verified 0.25s EASE_OUT, transforms/opacity performant, content visible without JS, reduced-motion static/immediate, observers/timers cleaned up, console clean, no new dependency.
- [ ] Responsive: no page-level horizontal scroll, overlap, clipped text, or inaccessible controls at 320, 360, 375, 390, 414, 768, 820, 1024, 1100, 1280, 1366, 1440, 1920, 2560; tablet hybrid or verified grid avoids Arabic date clipping; chip rail scroll/drag contained within section.
- [ ] RTL: Arabic DOM order/alignment/typography exact on desktop and mobile; mixed digits/dates bidi-safe; drag gesture/direction and initial/edge scroll verified in real browser; no mirrored-English assumptions.
- [ ] Accessibility: section landmark/name, table headers/colspan empty body or equivalent semantics, chip buttons accessible selected state/keyboard/focus, arrows per D-TT2, decorative icons hidden, reduced motion honored, visible global focus, sufficient contrast in both themes.
- [ ] Global shared shell remains mounted once via `src/app/[locale]/layout.tsx`; no shared shell or Marquee duplication in this section; approved Hero/Marquee and other sections preserved; `npm run lint`, `npx tsc --noEmit`, `npm run build` reported honestly when implementation occurs; owner resolves D-TT1–D-TT5 and performs manual acceptance.
