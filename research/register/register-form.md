# C1 Register — 02 Form Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, dependency, or Figma mutations; only the verified research asset listed in §7 was added under `public/images/register/`).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-27.
**Handoff status:** Complete for research and verified asset. Implementation remains blocked on the owner decisions in §11 because C1 has **no form component set** and does not specify Register validation, error, loading, disabled, checked-checkbox, or account-creation/auth behavior. The verified visual specification from the Register Hi-Fi frames is complete below.

**Authoritative rules:** `AGENTS.md` and `DESIGN_SYSTEM.md`. The global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must never be re-created inside Register. Register Form has **no horizontal drag** interaction; `src/hooks/use-horizontal-drag.ts` is not applicable and no custom drag logic may be added. Every section requires intentional animation with reduced-motion support; Figma provides no Form motion timeline, so Form motion is Implementer-owned (§6.4). No Concept 2/3 evidence, copy, or assets were inspected or used.

**Authoritative Design System gap:** `DESIGN_SYSTEM.md` §6 ("Forms and inputs") and §12 item 4 state that **no C1 input/select/checkbox/validation/form component set exists** and no form styles/tokens should be invented. `AGENTS.md` §12 records the same open item; `src/app/globals.css` has no error/danger color token. The Register Form specs below are verified **direct page-level Hi-Fi frame measurements**, not a Design System component set or global tokens; see D-RF1.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **Register** page, **`02 Form`** section only, across all 8 variants: EN/AR × Desktop (1440) / Mobile (390) × Dark / Light. Hi-Fi pages `2:11` (EN) and `2:12` (AR); prototype page `48:2`.
- Desktop two-column composition (image/intro Panel + form Card), mobile single Card composition with folded intro and below-card back row; fields; password and confirm-password eye icons; hint banner; unchecked consent checkbox + Terms/Privacy text; submit button; sign-in row; Panel gradient; exact EN/AR copy; Dark/Light token mapping; prototype interactions; absence of Form motion data; responsive/RTL plan; accessibility requirements; asset verification; and owner decisions.
- Verified local Panel image asset `public/images/register/register-panel.webp`.

### 1.2 Out of scope

- Register `01 Hero` — separate handoff `research/register/register-hero.md` (including mandatory shared Marquee integration and verified Hero motion). Note: Hero's mandatory Marquee extension increases Hero section height and therefore shifts Form's vertical start position relative to the raw Figma frame; Form flows naturally after Hero and must not compensate with negative margins.
- Shared `00 Header`, `GlobalCTA`, and `Footer` — layout-managed. The C1 Register frame shows `Header → Hero → Form → Footer` with no separate GlobalCTA band, but the permanent shared-layout rule still mounts GlobalCTA once before Footer on every page; do not add/remove shell elements inside Form.
- Registration backend/session implementation, account creation, real credential handling, auth provider integration, and Login/Home pages — Form controls may target those flows only after owner decisions; do not create or design those pages here.
- Shared `Marquee` or Navbar/Footer changes; no horizontal drag hook; no preview/demo routes; no source implementation or route creation in this research task; no Figma mutations; no Concept 2/3.

### 1.3 Evidence method and constraints

- Figma MCP `use_figma` read-only queries for exact node trees, bounds, fills/strokes, typography, variable bindings, radii, prototype reactions, and Light-theme node verification.
- All 8 prototype frames were checked for reactions; all Form sections were checked with `get_motion_context` — every Form frame returns **zero animated nodes** / no timeline.
- Figma `download_assets` / `get_screenshot` were unavailable with view-only access ("Looks like you don't have edit access to this file"). The Panel image fill's official C1 `imageHash` `cbd6e96ece6177a22f64ad9f3a934abe6e21263f` was matched to the verified byte-identical local WebP (`public/images/about/hero.webp` / `public/images/terms-conditions/hero.webp`) and copied byte-for-byte to `public/images/register/register-panel.webp`; metadata/hash verified with Node `sharp` and SHA-256 (see §7).
- Dark/Light geometry and copy parity verified for all 4 locale/viewport pairs; theme differences are color bindings only (see §4), except the Panel which keeps a fixed dark treatment in both themes. Light Form internal node IDs were not individually captured; structure mirrors Dark and bound variables were verified.

### 1.4 Hi-Fi page and Form frame table (all 8 variants)

| Locale / viewport / theme | Hi-Fi page frame | `02 Form` frame | Form size | Form y in page | Layout / Panel / Card |
| --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:59561` | `4303:59603` | 1440×835 | y=480 | Layout `4303:59604`; Panel `4303:59605` (left, x=0); Card `4303:59614` (right, x=608) |
| EN Desktop Light | `4303:59715` | `4303:59757` | 1440×835 | y=480 | Same structure/Light tokens; Panel fixed dark |
| EN Mobile Dark | `4303:59869` | `4303:59889` | 390×1060 | y=343 | Layout `4303:59890`; Card `4303:59891` only; back row `4303:59938` |
| EN Mobile Light | `4303:59998` | `4303:60018` | 390×1060 | y=343 | Same structure/Light tokens; Card contains folded intro; no Panel |
| AR Desktop Dark | `4303:77178` | `4303:77220` | 1440×845 | y=537 | Layout `4303:77221`; Card `4303:77222` (left, x=0); Panel `4303:77267` (right, x=720) |
| AR Desktop Light | `4303:77332` | `4303:77374` | 1440×845 | y=537 | Same structure/Light tokens; Panel fixed dark |
| AR Mobile Dark | `4303:77486` | `4303:77506` | 390×1087 | y=376 | Layout `4303:77507`; Card `4303:77508` only; back row `4303:77555` |
| AR Mobile Light | `4303:77615` | `4303:77635` | 390×1087 | y=376 | Same structure/Light tokens; Card contains folded intro; no Panel |

**Prototype duplicates matching these variants (page `48:2`):** EN Desktop Dark `4255:5005` (Hero `4255:5045`, Form `4255:5057`), EN Desktop Light `4255:5185`, EN Mobile Dark `4255:5345`, EN Mobile Light `4255:5501`; AR Desktop Dark `4255:11546`, AR Desktop Light `4255:11726`, AR Mobile Dark `4255:11886`, AR Mobile Light `4255:12054`. Geometry and copy match the Hi-Fi frames; Form node IDs for the Dark prototypes are recorded in the sections below where relevant.

### 1.5 Internal Form node structure (Dark frames; Light mirrors structure)

**EN Desktop Dark `4303:59603`**
- Frame `4303:59603` (1440×835 at y=480): VERTICAL auto-layout, gap 56, padding 40/80/120/80, fill `#0c0c0c` (`bg/base`).
- Layout `4303:59604` (1280×675): HORIZONTAL auto-layout, gap 48; Panel `4303:59605` 560×640 and Card `4303:59614` 672×675; Layout height follows the taller Card.
  - Panel `4303:59605` (560×640, radius 32, image fill `cbd6e96...`, clipped): gradient overlay `4303:59606`; Intro `4303:59607` (480×237 at x=40, y=363, VERTICAL gap 16): eyebrow `4303:59608`, heading `4303:59609`, description `4303:59610`, back pill `4303:59611` (158×55; arrow `4303:59612`, label `4303:59613`).
  - Card `4303:59614` (672×675, radius 32, padding 44, VERTICAL gap 20, fill `#161616` (`bg/surface`), border 1px `#2a2a2a` (`border/subtle`)): heading `4303:59615`; Row1 `4303:59616` (y=93, 582×84, gap 14: Full name `4303:59617` + Phone `4303:59621`); Row2 `4303:59625` (y=197, Email `4303:59626` 582×55 input `4303:59628`); Row3 `4303:59630` (y=301, 582×84, gap 14: Password `4303:59631` + Confirm password `4303:59638`); Hint banner `4303:59645` (582×64, y=405); Checkbox row `4303:59650` (582×21, y=489); Submit `4303:59653` (582×59, y=530); Sign-in row `4303:59656` (582×21, y=609).
    - Full name field `4303:59617`: label `4303:59618`; input `4303:59619` (284×55); placeholder `4303:59620`.
    - Phone field `4303:59621`: label `4303:59622`; input `4303:59623` (284×55); placeholder `4303:59624`.
    - Email field `4303:59626`: label `4303:59627`; input `4303:59628` (582×55); placeholder `4303:59629`.
    - Password field `4303:59631`: label `4303:59632`; input `4303:59633` (284×55); masked placeholder `4303:59634`; eye icon `4303:59635` (18×18 at x=247, y=18.5) with vectors `4303:59636`/`4303:59637`.
    - Confirm password field `4303:59638`: label `4303:59639`; input `4303:59640` (284×55); masked placeholder `4303:59641`; eye icon `4303:59642` (18×18 at x=247, y=18.5) with vectors `4303:59643`/`4303:59644`.
    - Hint banner `4303:59645` (582×64, padding 12/14, radius 14, fill `#1f1f1f`, gap 10): lock `4303:59646` (16×16 at x=14, y=12; vector strokes `#d3fe31`); text `4303:59649` (x=40, y=12, width 528).
    - Checkbox row `4303:59650` (582×21, gap 10, counter-axis centered): checkbox box `4303:59651` (20×20 at x=0, y=0.5, radius 6, 1.5px inside stroke `#3d3d3d`, no fill/check); text `4303:59652` (x=30).
    - Submit `4303:59653` (582×59, gap 10, padding 16/26, radius 999, fill `#d3fe31`, centered): label `4303:59654` + arrow `4303:59655` (`→`).
    - Sign-in row `4303:59656` (582×21, gap 6, centered): question `4303:59657` + link `4303:59658`.

**EN Mobile Dark `4303:59889`**
- Frame `4303:59889` (390×1060 at y=343): VERTICAL auto-layout, gap 28, padding 8/20/64/20, fill `#0c0c0c` (`bg/base`).
- Layout `4303:59890` (350×936, gap 24): Card `4303:59891` (350×936, VERTICAL gap 16, padding 22, radius 32, fill `#161616`, border 1px `#2a2a2a`). Back row `4303:59938` is outside the Card/Layout below it (x=20, y=972, 109×24, gap 8; arrow `4303:59939`, label `4303:59940`).
  - Card children: Eyebrow `4303:59892`; heading `4303:59893`; description `4303:59894`; fields wrapper `4303:59895` (width 304, gap 14): Full name field `4303:59896` (label `4303:59897`, input `4303:59898` 304×55, placeholder `4303:59899`); Phone field `4303:59900` (label `4303:59901`, input `4303:59902`, placeholder `4303:59903`); Email field `4303:59904` (label container `4303:59905`/label `4303:59906`, input `4303:59907`, placeholder `4303:59908`); password group `4303:59909` (Password field `4303:59910`: label `4303:59911`, input `4303:59912`, masked `4303:59913`, eye `4303:59914` at x=267 with vectors `4303:59915`/`4303:59916`; Confirm field `4303:59917`: label `4303:59918`, input `4303:59919`, masked `4303:59920`, eye `4303:59921` at x=267 with vectors `4303:59922`/`4303:59923`); Hint `4303:59924` (304×84, gap 10, padding 12/14, radius 14, fill `#1f1f1f`: lock `4303:59925` at x=14 with vectors `4303:59926`/`4303:59927` stroke `#d3fe31`; text `4303:59928` x=40, width 250); Checkbox row `4303:59929` (304×42, gap 10: box `4303:59930` 20×20 at x=0, y=11, radius 6, 1.5px stroke `#3d3d3d`; text `4303:59931` x=30, width 274); Submit `4303:59932` (304×59, padding 16/26, radius 999, fill `#d3fe31`: label `4303:59933`, arrow `4303:59934` `→`); Sign-in row `4303:59935` (304×21, gap 6, centered: question `4303:59936`, link `4303:59937`).

**AR Desktop Dark `4303:77220`**
- Frame `4303:77220` (1440×845 at y=537): VERTICAL auto-layout, gap 56, padding 40/80/120/80, fill `#0c0c0c` (`bg/base`).
- Layout `4303:77221` (1280×685, gap 48): Card `4303:77222` (x=0, 672×685) and Panel `4303:77267` (x=720, 560×640).
  - Card `4303:77222` (672×685, VERTICAL gap 20, padding 44, radius 32, fill `#161616`, border 1px `#2a2a2a`): heading `4303:77223`; Row1 `4303:77224` (y=103, 582×88, gap 14): **Phone left** `4303:77225` (label `4303:77226`, input `4303:77227` 284×57, placeholder `4303:77228`) + **Full name right** `4303:77229` (x=298, label `4303:77230`, input `4303:77231`, placeholder `4303:77232`); Row2 `4303:77233` (y=211, Email `4303:77234` width 582: label `4303:77235`, input `4303:77236` 582×57, placeholder `4303:77237`); Row3 `4303:77238` (y=319, 582×88, gap 14): **Confirm password left** `4303:77239` (label `4303:77240`, input `4303:77241`, eye `4303:77242` at x=19, masked `4303:77245` at x=223) + **Password right** `4303:77246` (x=298, label `4303:77247`, input `4303:77248`, eye `4303:77249` at x=19, masked `4303:77252` at x=223); Hint `4303:77253` (582×45, gap 10, padding 12/14, radius 14, fill `#1f1f1f`: text `4303:77254` at x=14, width 528; lock `4303:77255` at x=552, 16×16, vectors stroke `#d3fe31`); Checkbox row `4303:77258` (582×23, gap 10): text `4303:77259` at x=0, width 552; box `4303:77260` at x=562, 20×20, radius 6, 1.5px stroke `#3d3d3d`; Submit `4303:77261` (582×62, gap 10, padding 16/26, radius 999, fill `#d3fe31`: arrow `4303:77262` at x=232, label `4303:77263` at x=260); Sign-in row `4303:77264` (582×23, gap 6, centered: link `4303:77265` at x=177.5, question `4303:77266` at x=278.5).
  - Panel `4303:77267` (560×640, radius 32, image fill `cbd6e96...`, clipped): gradient `4303:77268`; Intro `4303:77269` (480×214 at x=40, y=386, VERTICAL gap 16): eyebrow `4303:77270`, heading `4303:77271`, description `4303:77272`, back pill `4303:77273` (178×57 at x=302, y=157, gap 10, padding 14/22, radius 999, 1.5px inside stroke 60% white): text `4303:77274` at x=23.5, arrow `4303:77275` at x=138.5.

**AR Mobile Dark `4303:77506`**
- Frame `4303:77506` (390×1087 at y=376): VERTICAL auto-layout, gap 28, padding 8/20/64/20, fill `#0c0c0c`.
- Layout `4303:77507` (350×961, gap 24): Card `4303:77508` (350×961, VERTICAL gap 16, padding 22, radius 32, fill `#161616`, border 1px `#2a2a2a`); back row `4303:77555` outside Card below Layout (x=241, y=997, 129×26, gap 8; text `4303:77556`, arrow `4303:77557`).
  - Card children: Eyebrow `4303:77509`; heading `4303:77510`; description `4303:77511`; Fields `4303:77512` (y=177, width 304, height 190, gap 14): Full name `4303:77513` (label `4303:77514`, input `4303:77515` 304×57, placeholder `4303:77516`) + Phone `4303:77517` (label `4303:77518`, input `4303:77519`, placeholder `4303:77520`); Email field `4303:77521` (y=383; label `4303:77523`, input `4303:77524`, placeholder `4303:77525`); Password group `4303:77526` (y=487, height 190): Password `4303:77527` (label `4303:77528`, input `4303:77529`, eye `4303:77530` at x=19, masked `4303:77533` at x=243) + Confirm `4303:77534` (label `4303:77535`, input `4303:77536`, eye `4303:77537`, masked `4303:77540` at x=243); Hint `4303:77541` (304×66, gap 10, padding 12/14, radius 14, fill `#1f1f1f`: text `4303:77542` at x=14, width 250; lock `4303:77543` at x=274, 16×16, stroke `#d3fe31`); Checkbox row `4303:77546` (304×46, gap 10): text `4303:77547` at x=0, width 274; box `4303:77548` at x=284, y=13, 20×20, radius 6, 1.5px stroke `#3d3d3d`; Submit `4303:77549` (304×62, padding 16/26, radius 999, fill `#d3fe31`: arrow `4303:77550` at x=93, label `4303:77551` at x=121); Sign-in row `4303:77552` (304×23, gap 6: link `4303:77553` at x=38.5, question `4303:77554` at x=139.5).

**Known Light frames:** EN Desktop Light Form `4303:59757`; EN Mobile Light Form `4303:60018`; AR Desktop Light Form `4303:77374`; AR Mobile Light Form `4303:77635`. Light structure mirrors Dark; colors follow §4.

---

## 2. Desktop and Mobile specifications

All values are **direct Figma measurements** unless explicitly identified as a Figma Variable/token. Exact copy strings are in §3.1.

### 2.1 Desktop (1440px)

| Property | EN Desktop Dark `4303:59603` | AR Desktop Dark `4303:77220` |
| --- | --- | --- |
| Section frame | 1440×835 at y=480; VERTICAL gap 56; padding 40/80/120/80; background `bg/base` | 1440×845 at y=537; VERTICAL gap 56; padding 40/80/120/80; background `bg/base` |
| Layout | 1280×675; HORIZONTAL gap 48; Panel left x=0 (560×640), Card right x=608 (672×675) | 1280×685; HORIZONTAL gap 48; Card left x=0 (672×685), Panel right x=720 (560×640) |
| Panel | 560×640, radius 32, image fill cover (`cbd6e96...`) clipped; gradient overlay `4303:59606` (linear `#080808` full-overlay layer); fixed dark treatment in both themes; **do not force stretch to Card height** (Card is 35px taller EN / 45px taller AR) | 560×640, radius 32, image fill cover clipped; gradient `4303:77268`; fixed dark treatment; Card taller by 45px |
| Panel Intro | 480×237 at x=40, y=363; VERTICAL gap 16; bottom-anchored within Panel padding (use bottom-aligned flex + 40px padding, natural height) | 480×214 at x=40, y=386; VERTICAL gap 16; alignment right per RTL |
| Panel eyebrow | `• — MEMBER ACCESS` `4303:59608`; Space Grotesk Medium 13/150%; tracking 16%; `#d4ff30` (fixed Panel accent) | `• — دخول الأعضاء` `4303:77270`; Readex Pro Medium 13/165%; tracking 0; `#d4ff30` |
| Panel heading | `CREATE ACCOUNT` `4303:59609`; Archivo Black Italic 48/92%; `#fcfcfc` | `إنشاء حساب` `4303:77271`; Alexandria Black 48/125%; `#fcfcfc` |
| Panel description | `Create a member account to train with Anan Sustainability.` `4303:59610`; Roboto Regular 17/150%; `#d9d9d9` | `أنشئ حساب عضوية وابدأ التدريب مع Anan Sustainability.` `4303:77272`; Readex Pro Regular 17/165%; `#d9d9d9` |
| Panel back pill | `4303:59611` 158×55; gap 10; padding 14/22; radius 999; 1.5px **inside** stroke `#ffffff` at 60% opacity; arrow `4303:59612` `←` + label `4303:59613` `Back to home` Roboto Bold 16/150%, `#ffffff`; transparent fill | `4303:77273` 178×57 at x=302, y=157 within Intro; gap 10; padding 14/22; radius 999; 1.5px inside stroke white 60%; text `4303:77274` `العودة للرئيسية` Readex Pro SemiBold 15/165% `#fff` (x=23.5); arrow `4303:77275` `→` Readex Pro SemiBold 16/165% `#fff` (x=138.5) |
| Card | `4303:59614` 672×675; VERTICAL gap 20; padding 44; radius 32; fill `#161616` (`bg/surface`); border 1px `#2a2a2a` (`border/subtle`) | `4303:77222` 672×685; VERTICAL gap 20; padding 44; radius 32; fill `#161616`; border 1px `#2a2a2a` |
| Card heading | `CREATE ACCOUNT` `4303:59615`; Archivo Black Italic 30/92%; `#fcfcfc` (`text/primary`) | `إنشاء حساب` `4303:77223`; Alexandria Black 30/125%; `#fcfcfc` |
| Field row 1 | `4303:59616` 582×84, gap 14; Full name 284 wide (x=0) + Phone 284 wide; both fields stack label + input; field height 84; inputs 284×55 | `4303:77224` 582×88, gap 14; **Phone left** 284 wide, **Full name right** 284 wide at x=298; logical RTL order Full name (right) → Phone (left); inputs 284×57 |
| Field row 2 | `4303:59625` 582×84; Email full width 582; input 582×55 | `4303:77233` 582×88; Email full width 582; input 582×57 |
| Field row 3 | `4303:59630` 582×84, gap 14; Password 284 wide (left) + Confirm password 284 wide (right); inputs 284×55; each has eye at x=247, y=18.5 (18×18) | `4303:77238` 582×88, gap 14; **Confirm left** 284 wide, **Password right** 284 wide at x=298; inputs 284×57; each eye at x=19 (18×18); masked bullets at x=223 |
| Labels | Roboto Medium 14/150%; `#fcfcfc`; label→input visual gap 8px (derived from field height 84 = 21 + 8 + 55 for EN; AR 88 ≈ 23 + 8 + 57) | Readex Pro Medium 14/165%; `#fcfcfc` |
| Inputs | 55px height (57px AR); padding 15/18; radius 16; fill `#1f1f1f` (`bg/elevated`); border 1px `#3d3d3d` (`border/strong`); text Roboto Regular 15/150%; placeholder/masked `#8a8a8a` (`text/muted`) | 57px height; padding 15/18; radius 16; fill `#1f1f1f`; border 1px `#3d3d3d`; text Readex Pro Regular 15/165%; placeholder/masked `#8a8a8a` |
| Hint banner | `4303:59645` 582×64; gap 10; padding 12/14; radius 14; fill `#1f1f1f`; lock 16×16 at inline-start (`#d3fe31` stroke); text `4303:59649` Roboto Regular 13/150%; `#b5b5b5` (`text/secondary`), width 528 | `4303:77253` 582×45; gap 10; padding 12/14; radius 14; fill `#1f1f1f`; text `4303:77254` Readex Pro Regular 13/165%; `#b5b5b5`, x=14 width 528; lock 16×16 at x=552 (inline-start right), `#d3fe31` stroke |
| Checkbox row | `4303:59650` 582×21; gap 10; box 20×20 (x=0), radius 6, **1.5px inside stroke `#3d3d3d`, no fill/checkmark** (unchecked visual); text `4303:59652` at x=30 Roboto Regular 14/150%; `#b5b5b5` | `4303:77258` 582×23; gap 10; text `4303:77259` at x=0 width 552 Readex Pro Regular 14/165% `#b5b5b5`; box `4303:77260` at x=562 (inline-start right) 20×20 radius 6 stroke `#3d3d3d` 1.5 |
| Submit | `4303:59653` 582×59; gap 10; padding 16/26; radius 999; fill `#d3fe31`; centered; label `4303:59654` `Create account` Roboto Bold 16/150% `#0c0c0c` + arrow `4303:59655` `→` Roboto Bold 18/150% `#0c0c0c` | `4303:77261` 582×62; gap 10; padding 16/26; radius 999; fill `#d3fe31`; arrow `4303:77262` `←` at x=232 Readex Pro SemiBold 18/165% `#0c0c0c`; label `4303:77263` `إنشاء حساب` at x=260 Readex Pro SemiBold 16/165% `#0c0c0c` |
| Sign-in row | `4303:59656` 582×21; gap 6; centered; question `4303:59657` `Already have an account?` Roboto Regular 14/150% `#b5b5b5`; link `4303:59658` `Sign in` Roboto Bold 14/150% `#d3fe31` (`accent/text`) | `4303:77264` 582×23; gap 6; centered; link `4303:77265` `تسجيل الدخول` at x=177.5 Readex Pro SemiBold 14/165% `#d3fe31`; question `4303:77266` `لديك حساب بالفعل؟` at x=278.5 Readex Pro Regular 14/165% `#b5b5b5` |

**Panel/card height note:** EN desktop Card 672×675 vs Panel 560×640; AR desktop Card 672×685 vs Panel 560×640. Preserve the measured sizes (Panel natural/min 640, Card auto height with content) and verify vertical alignment from the frame; do not blindly stretch the Panel to match the taller Card if it distorts the 560×640 reference.

### 2.2 Mobile (390px)

| Property | EN Mobile Dark `4303:59889` | AR Mobile Dark `4303:77506` |
| --- | --- | --- |
| Section frame | 390×1060 at y=343; VERTICAL gap 28; padding 8/20/64/20; `bg/base` | 390×1087 at y=376; VERTICAL gap 28; padding 8/20/64/20; `bg/base` |
| Layout / Card | Layout `4303:59890` 350×936 gap 24; Card `4303:59891` 350×936, padding 22, gap 16, radius 32, fill `#161616`, border 1px `#2a2a2a`; no Panel | Layout `4303:77507` 350×961 gap 24; Card `4303:77508` 350×961, padding 22, gap 16, radius 32, fill `#161616`, border 1px `#2a2a2a`; no Panel |
| Folded intro in Card | Eyebrow `4303:59892` `• — MEMBER ACCESS` Space Grotesk Medium 13/150% tracking 16% `#d3fe31`; heading `4303:59893` `CREATE ACCOUNT` Archivo Black Italic 28/92% `#fcfcfc`; description `4303:59894` same copy Roboto Regular 15/150% `#b5b5b5` | Eyebrow `4303:77509` `• — دخول الأعضاء` Readex Pro Medium 13/165% `#d3fe31`; heading `4303:77510` `إنشاء حساب` Alexandria Black 28/125% `#fcfcfc`; description `4303:77511` same copy Readex Pro Regular 15/165% `#b5b5b5` |
| Fields | `4303:59895` width 304, gap 14: Full name `4303:59896` (label `4303:59897`, input 304×55, placeholder `4303:59899`); Phone `4303:59900` (label `4303:59901`, input 304×55, placeholder `4303:59903`); Email `4303:59904` (label `4303:59906`, input 304×55, placeholder `4303:59908`); Password group `4303:59909`: Password `4303:59910` (label `4303:59911`, input 304×55, masked `4303:59913`, eye `4303:59914` at x=267) + Confirm `4303:59917` (label `4303:59918`, input 304×55, masked `4303:59920`, eye `4303:59921` at x=267). Fields stack in one column full width 304 | `4303:77512` width 304, height 190, gap 14: Full name `4303:77513` (label `4303:77514`, input 304×57, placeholder `4303:77516`); Phone `4303:77517` (label `4303:77518`, input 304×57, placeholder `4303:77520`); Email `4303:77521` (label `4303:77523`, input 304×57, placeholder `4303:77525`); Password group `4303:77526` height 190: Password `4303:77527` (label `4303:77528`, input 304×57, eye `4303:77530` at x=19, masked `4303:77533` at x=243) + Confirm `4303:77534` (label `4303:77535`, input 304×57, eye `4303:77537`, masked `4303:77540` at x=243) |
| Hint | `4303:59924` 304×84, gap 10, padding 12/14, radius 14, fill `#1f1f1f`: lock `4303:59925` x=14 (16×16 `#d3fe31` stroke); text `4303:59928` x=40 width 250 Roboto Regular 13/150% `#b5b5b5` (wraps 3 lines) | `4303:77541` 304×66, gap 10, padding 12/14, radius 14, fill `#1f1f1f`: text `4303:77542` x=14 width 250 Readex Pro Regular 13/165% `#b5b5b5` (wraps 3 lines); lock `4303:77543` x=274 16×16 `#d3fe31` stroke |
| Checkbox row | `4303:59929` 304×42, gap 10: box `4303:59930` x=0 y=11 20×20 radius 6 stroke `#3d3d3d` 1.5 (unchecked); text `4303:59931` x=30 width 274 Roboto Regular 14/150% `#b5b5b5` (wraps 2 lines) | `4303:77546` 304×46, gap 10: text `4303:77547` x=0 width 274 Readex Pro Regular 14/165% `#b5b5b5` (wraps 2 lines); box `4303:77548` x=284 y=13 20×20 radius 6 stroke `#3d3d3d` 1.5 |
| Submit | `4303:59932` 304×59, padding 16/26, radius 999, fill `#d3fe31`: label `4303:59933` `Create account` Roboto Bold 16/150% `#0c0c0c` + arrow `4303:59934` `→` Roboto Bold 18/150% `#0c0c0c` | `4303:77549` 304×62, padding 16/26, radius 999, fill `#d3fe31`: arrow `4303:77550` `←` x=93 Readex Pro SemiBold 18/165% `#0c0c0c`; label `4303:77551` `إنشاء حساب` x=121 Readex Pro SemiBold 16/165% `#0c0c0c` |
| Sign-in row | `4303:59935` 304×21, gap 6, centered: question `4303:59936` `Already have an account?` Roboto Regular 14/150% `#b5b5b5`; link `4303:59937` `Sign in` Roboto Bold 14/150% `#d3fe31` | `4303:77552` 304×23, gap 6: link `4303:77553` `تسجيل الدخول` x=38.5 Readex Pro SemiBold 14/165% `#d3fe31`; question `4303:77554` `لديك حساب بالفعل؟` x=139.5 Readex Pro Regular 14/165% `#b5b5b5` |
| Back row (outside Card, below Layout) | `4303:59938` x=20 y=972 109×24, gap 8; no pill/border/bg; arrow `4303:59939` `←` Roboto Bold 16/150% `#fcfcfc` x=0; label `4303:59940` `Back to home` Roboto Bold 15/150% `#fcfcfc` x=16; left aligned | `4303:77555` x=241 y=997 129×26, gap 8; no pill/border/bg; text `4303:77556` `العودة للرئيسية` x=0 Readex Pro SemiBold 15/165% `#fcfcfc`; arrow `4303:77557` `→` x=113 Readex Pro SemiBold 16/165% `#fcfcfc`; right aligned |

**Key mobile content rule:** the mobile Card is not just the desktop Card narrowed — it folds the desktop Panel's eyebrow, heading, and description into the top of the Card (same text/copy as Panel), removes the Panel image/gradient/pill entirely, and moves `Back to home` into a plain row below the Card with no pill/border. On mobile the Card has no duplicate desktop `Card heading`; the folded intro serves as the heading area. Use natural height; exact Figma Card heights (936 EN / 961 AR) include content and padding, not fixed clipping constraints.

---

## 3. EN and AR differences

### 3.1 Exact copy (authored independently per C1 frame — not mechanically translated)

| Element | English | Arabic |
| --- | --- | --- |
| Panel / mobile folded-intro eyebrow | `• — MEMBER ACCESS` | `• — دخول الأعضاء` |
| Panel heading (desktop) | `CREATE ACCOUNT` | `إنشاء حساب` |
| Intro description (Panel desktop / mobile folded intro) | `Create a member account to train with Anan Sustainability.` | `أنشئ حساب عضوية وابدأ التدريب مع Anan Sustainability.` |
| Back label (desktop pill / mobile row) | `Back to home` | `العودة للرئيسية` |
| Back arrow (desktop pill / mobile row) | `←` | `→` |
| Card heading (desktop) | `CREATE ACCOUNT` | `إنشاء حساب` |
| Full name label | `Full name` | `الاسم الكامل` |
| Full name placeholder | `Your full name` | `اسمك الكامل` |
| Phone label | `Phone` | `الجوال` |
| Phone placeholder | `+966 5X XXX XXXX` | `+966 5X XXX XXXX` |
| Email label | `Email` | `البريد الإلكتروني` |
| Email placeholder | `you@example.com` | `you@example.com` |
| Password label | `Password` | `كلمة المرور` |
| Confirm password label | `Confirm password` | `تأكيد كلمة المرور` |
| Masked password placeholder (both password fields) | `••••••••` | `••••••••` |
| Hint banner text | `Use at least 8 characters with an uppercase letter, a lowercase letter, a number, and a special character.` | `استخدم 8 أحرف على الأقل، مع حرف كبير وحرف صغير ورقم ورمز خاص.` |
| Consent checkbox text | `I agree to the Terms & Conditions and Privacy Policy of Anan Sustainability.` | `أوافق على الشروط والأحكام وسياسة الخصوصية من Anan Sustainability.` |
| Submit label | `Create account` | `إنشاء حساب` |
| Submit arrow | `→` | `←` |
| Sign-in question | `Already have an account?` | `لديك حساب بالفعل؟` |
| Sign-in link | `Sign in` | `تسجيل الدخول` |
| Eye controls (both password fields) | Icon-only 18×18; no visible C1 text | Icon-only 18×18; no visible C1 text (accessible labels provisional per D-RF5) |

Notes:
- Keep exact punctuation and characters: `Terms & Conditions` uses `&`; the intro description and consent sentence end with a period; the AR hint uses the Arabic comma `،` and Latin digit `8`; phone placeholder begins with `+966` and uses `5X XXX XXXX`; email placeholder stays lowercase Latin `you@example.com`; masked password placeholder is 8 bullet characters `••••••••` (not dots/asterisks); back arrow is `←` EN and `→` AR; submit arrow is `→` EN and `←` AR.
- Keep brand string `Anan Sustainability` in Latin script inside Arabic copy exactly as authored; do not translate brand names or city/legal names.
- Desktop shows `CREATE ACCOUNT`/`إنشاء حساب` twice (Panel heading + Card heading). Mobile shows it once (folded intro inside the Card). Panel copy is hidden on mobile; its eyebrow/heading/description are repeated inside the Card with mobile-specific sizes (not separate copy).
- Light frames use the same copy as Dark; mobile and desktop use the same field copy, placeholders, hint, consent text, submit, sign-in row, and back label (no mobile copy differences verified).
- `Terms & Conditions` and `Privacy Policy` exist only as part of the single localized consent text node; no link nodes/URLs are present in C1 (D-RF4).

### 3.2 Typography, alignment, and ordering differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Panel eyebrow | Space Grotesk Medium 13/150%, tracking +16%, `#d4ff30` | Readex Pro Medium 13/165%, tracking 0, `#d4ff30`, right aligned |
| Panel heading | Archivo Black Italic 48/92%, `#fcfcfc`, left | Alexandria Black 48/125%, `#fcfcfc`, right (no italic) |
| Panel description | Roboto Regular 17/150%, `#d9d9d9` | Readex Pro Regular 17/165%, `#d9d9d9` |
| Panel back pill | 158×55; text `Back to home` Roboto Bold 16/150% + arrow `←`; padding 14/22; gap 10; visual arrow left, label right | 178×57; text `العودة للرئيسية` Readex Pro SemiBold 15/165% + arrow `→` Readex Pro SemiBold 16/165%; visual text left, arrow right (x=23.5 / x=138.5) |
| Card heading | Archivo Black Italic 30/92% desktop, 28/92% mobile, `#fcfcfc` | Alexandria Black 30/125% desktop, 28/125% mobile, `#fcfcfc` |
| Labels | Roboto Medium 14/150%, `#fcfcfc` | Readex Pro Medium 14/165%, `#fcfcfc`, right aligned |
| Inputs | Height 55px, padding 15/18, radius 16; text Roboto Regular 15/150%; placeholder/masked `#8a8a8a` | Height 57px, padding 15/18, radius 16; text Readex Pro Regular 15/165%; placeholder/masked `#8a8a8a`, right aligned |
| Field order desktop | Row 1 left→right: Full name, Phone. Row 2: Email. Row 3 left→right: Password, Confirm password. | Row 1 visual left→right: Phone, Full name (logical RTL Full name right → Phone left). Row 2: Email. Row 3 visual left→right: Confirm password, Password (logical RTL Password right → Confirm left). |
| Field order mobile | Full name → Phone → Email → Password → Confirm password (top-to-bottom) | Full name → Phone → Email → Password → Confirm password (top-to-bottom), right aligned |
| Password eye placement | Right side of input (inline-end), x=247 desktop / x=267 mobile within 284/304px input | Left side of input (inline-end in RTL), x=19 within 284/304px input; masked bullets occupy the right side (x=223 desktop / x=243 mobile) |
| Hint banner | 582×64 desktop / 304×84 mobile; lock icon at left inline-start (x=14), text after (x=40; width 528 desktop / 250 mobile); Roboto Regular 13/150% | 582×45 desktop / 304×66 mobile; text at left side (x=14; width 528 desktop / 250 mobile); lock icon at right inline-start (x=552 desktop / x=274 mobile); Readex Pro Regular 13/165% |
| Consent checkbox row | 582×21 desktop / 304×42 mobile; box at left inline-start (x=0), text after (x=30; width 528/274); Roboto Regular 14/150% | 582×23 desktop / 304×46 mobile; text at left (x=0; width 552 desktop / 274 mobile), box at right inline-start (x=562 desktop / x=284 mobile); Readex Pro Regular 14/165% |
| Submit button | 582×59 desktop / 304×59 mobile; Roboto Bold label 16/150% + arrow `→` 18/150%, `#0c0c0c` on `#d3fe31`; label left, arrow right | 582×62 desktop / 304×62 mobile; arrow `←` 18/165% left of label `إنشاء حساب` 16/165%, Readex Pro SemiBold, `#0c0c0c` on `#d3fe31`; visual arrow left, label right |
| Sign-in row | 582×21 desktop / 304×21 mobile; question then link visually left→right; gap 6 | 582×23 desktop / 304×23 mobile; visual link left (x=177.5 / x=38.5) and question right (x=278.5 / x=139.5); logical RTL reading question → link; gap 6 |
| Desktop placement | Panel left (x=0), Card right (x=608) | Card left (x=0), Panel right (x=720) — natural RTL flow of Panel→Card DOM or equivalent |
| Section / Card heights | Desktop Form 835; Card 675; Mobile Form 1060; Card 936; hint 64/84, checkbox row 21/42 | Desktop Form 845; Card 685; Mobile Form 1087; Card 961; hint 45/66, checkbox row 23/46 (taller due to Arabic line-heights/wrapping) |

- **Arabic form is not a mechanical mirror of English:** desktop field order in RTL is authenticated by Figma x positions (Row1 Full name at x=298 right, Phone at x=0 left; Row3 Password at x=298 right, Confirm at x=0 left), while mobile stacks Full name → Phone → Email → Password → Confirm. Respect verified order per viewport; do not blindly reorder with CSS `order` that fights RTL flow.
- Arabic labels, placeholders, card headings, hint/consent text, and Panel intro are right aligned; EN left aligned. Do not apply italic, uppercase transforms, or negative letter-spacing to Arabic; use line-heights 1.25/1.65 exactly as measured.
- Mixed LTR strings inside Arabic (`you@example.com`, `+966 5X XXX XXXX`, `Anan Sustainability`) need bidi isolation/direction handling; preserve typo/readability and caret behavior (see §9).

---

## 4. Dark and Light differences

The Register Form section/Card/fields are **theme-aware** in both themes (colors bound to semantic tokens); geometry and copy are identical between Dark and Light. The desktop **Panel keeps a fixed dark treatment in both themes** (image + dark gradient + fixed light text/accent/back pill). Verified Dark→Light pairs:

| Element | Dark | Light | Token / evidence |
| --- | --- | --- | --- |
| Section background | `#0c0c0c` | `#f4f4f1` | `bg/base` |
| Card fill | `#161616` | `#ffffff` | `bg/surface` |
| Card border | `#2a2a2a` | `#e0e0da` | `border/subtle` |
| Primary text (Card heading, input text, labels, mobile back row) | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Input fill | `#1f1f1f` | `#eaeae5` | `bg/elevated` |
| Input border | `#3d3d3d` | `#c9c9c2` | `border/strong` |
| Placeholder / masked bullets / eye icon | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Hint banner fill | `#1f1f1f` | `#eaeae5` | `bg/elevated` |
| Hint banner lock icon stroke | `#d3fe31` | `#0052cc` | `accent/text` |
| Hint text, consent checkbox text, sign-in question | `#b5b5b5` | `#4a4a4a` | `text/secondary` |
| Checkbox border (unchecked visual) | `#3d3d3d` | `#c9c9c2` | `border/strong` |
| Sign-in link (`Sign in` / `تسجيل الدخول`) | `#d3fe31` | `#0052cc` | `accent/text` |
| Mobile folded-intro eyebrow (`• — …`) | `#d3fe31` | `#0052cc` | `accent/text` |
| Submit button background | `#d3fe31` | `#d3fe31` | `accent/lime` (fixed lime in both themes) |
| Submit label + arrow | `#0c0c0c` | `#0c0c0c` | `accent/on-lime` (fixed dark in both themes) |
| **Fixed dark Panel (both themes):** image + gradient overlay `#080808`; Panel eyebrow `#d4ff30`; Panel heading `#fcfcfc`; Panel description `#d9d9d9`; back pill stroke `rgba(255,255,255,0.6)`, text/arrow `#ffffff` | Unchanged in Light | Unchanged in Dark | Fixed dark treatment verified; do not swap Panel text to light-theme tokens |

- Light Form internal node IDs were not individually captured; structure/geometry/copy mirror Dark and variable bindings were verified (Light Form frames: `4303:59757`, `4303:60018`, `4303:77374`, `4303:77635`).
- There is **no error/danger color token** in `globals.css` / `DESIGN_SYSTEM.md`; error visual treatment requires owner decision (D-RF1/D-RF3) and must not invent a global token.
- Checked checkbox visual is not shown on Register frames (only unchecked); provisional checked treatment uses existing lime/dark tokens (D-RF6).
- Theme switching must not alter locale/direction; locale switching must not alter theme. Test EN/AR × Dark/Light independently at desktop and mobile.

---

## 5. Layout and typography

### 5.1 Token vs direct measurement

| Item | Classification | Value |
| --- | --- | --- |
| Section background / Card surface / elevated fills / borders | Figma Variables/tokens | `bg/base`, `bg/surface`, `bg/elevated`, `border/subtle`, `border/strong` |
| Text / secondary / muted / accent | Figma Variables/tokens | `text/primary`, `text/secondary`, `text/muted`, `accent/text`, `accent/lime`, `accent/on-lime` |
| Section padding | Direct measurement | Desktop 40px top / 80px inline / 120px bottom; mobile 8px top / 20px inline / 64px bottom |
| Layout width / gap | Direct measurement | Desktop max 1280px (Panel 560 + gap 48 + Card 672); mobile 350px (390 − 20px inline padding each side), gap 24, section gap 28 (Card → back row) |
| Panel | Direct measurement | 560×640, radius 32, padding 40, Intro width 480, gap 16; desktop only; fixed dark |
| Card | Direct measurement | Desktop 672×675 EN / 672×685 AR, padding 44, radius 32, gap 20; mobile 350×936 EN / 350×961 AR, padding 22, gap 16 |
| Field grid | Direct measurement | Desktop row1/row3 2 columns 284 + gap 14 = 582; row2 full width 582; inputs 55px EN / 57px AR, padding 15/18, radius 16 (matches `--radius-md`), field gap 14 |
| Label → input gap | Inferred from measured field heights | 8px (EN 84 = 21 + 8 + 55; AR 88 ≈ 23 + 8 + 57); verify visually |
| Hint banner | Direct measurement | Desktop 582×64 EN / 582×45 AR; mobile 304×84 EN / 304×66 AR; padding 12/14, radius 14, gap 10 |
| Consent row | Direct measurement | Desktop 582×21 EN / 582×23 AR; mobile 304×42 EN / 304×46 AR; gap 10; box 20×20 radius 6 |
| Submit | Direct measurement | Desktop 582×59 EN / 582×62 AR; mobile 304×59 EN / 304×62 AR; padding 16/26, radius 999, gap 10 |
| Sign-in row | Direct measurement | Desktop 582×21 EN / 582×23 AR; mobile 304×21 EN / 304×23 AR; gap 6 |
| Panel/Card radius | Direct measurement | 32px (Panel/Card, scope locally; not `--radius-lg` 28px) |
| Error/danger color | Missing gap | No C1 token; owner decision (D-RF1/D-RF3) |

### 5.2 Typography summary

| Element | EN desktop | EN mobile | AR desktop | AR mobile |
| --- | --- | --- | --- | --- |
| Panel eyebrow | Space Grotesk Medium 13/1.5, +0.16em, `#d4ff30` | (hidden; Card eyebrow below) | Readex Pro Medium 13/1.65, tracking 0, `#d4ff30` | (hidden; Card eyebrow below) |
| Panel heading | Archivo Black Italic 48/0.92 | (hidden) | Alexandria Black 48/1.25 | (hidden) |
| Panel description | Roboto Regular 17/1.5 | (hidden) | Readex Pro Regular 17/1.65 | (hidden) |
| Panel back pill | Roboto Bold 16/1.5 + arrow `←` | Plain back row below Card: arrow `←` Roboto Bold 16/1.5 + label Roboto Bold 15/1.5 | Readex Pro SemiBold 15/1.65 label + 16/1.65 arrow `→` | Plain back row below Card: label Readex Pro SemiBold 15/1.65 + arrow `→` 16/1.65 |
| Card / folded eyebrow | (no Card eyebrow on desktop) | Space Grotesk Medium 13/1.5, +0.16em, `accent/text` | (none desktop) | Readex Pro Medium 13/1.65, tracking 0, `accent/text` |
| Card / folded heading | Archivo Black Italic 30/0.92 | Archivo Black Italic 28/0.92 | Alexandria Black 30/1.25 | Alexandria Black 28/1.25 |
| Folded description | (none desktop) | Roboto Regular 15/1.5 | (none desktop) | Readex Pro Regular 15/1.65 |
| Field labels | Roboto Medium 14/1.5 | Same | Readex Pro Medium 14/1.65 | Same |
| Inputs / placeholders / masked | Roboto Regular 15/1.5 | Same | Readex Pro Regular 15/1.65 | Same |
| Hint text | Roboto Regular 13/1.5 | Same | Readex Pro Regular 13/1.65 | Same |
| Consent text | Roboto Regular 14/1.5 | Same | Readex Pro Regular 14/1.65 | Same |
| Submit label | Roboto Bold 16/1.5 | Same | Readex Pro SemiBold 16/1.65 | Same |
| Submit arrow | Roboto Bold 18/1.5 (`→`) | Same | Readex Pro SemiBold 18/1.65 (`←`) | Same |
| Sign-in question / link | Roboto Regular 14/1.5 / Roboto Bold 14/1.5 | Same | Readex Pro Regular 14/1.65 / Readex Pro SemiBold 14/1.65 | Same |

- Fonts come from existing `next/font` families loaded in `src/app/[locale]/layout.tsx` (`Archivo` italic display, `Roboto`, `Space_Grotesk`, `Readex_Pro`, `Alexandria`). No additional font weights/subsets or raw font files are needed.
- Do not force fixed heights that clip Arabic ascenders/descenders or wrapped validation errors; the measured heights in this section are reference outcomes, not clipping constraints.
- Error messages/inline validation text will increase field/Card/section height naturally when approved (D-RF3); do not reserve fake empty error rows unless owner approves a design.

---

## 6. Components and interactions

### 6.1 Reuse, component shape, and mandatory shared elements

- **Global shell:** `Navbar`, `GlobalCTA`, and `SiteFooter` are mounted once in `src/app/[locale]/layout.tsx` for the composed page. Do not render them inside `RegisterForm` or the Register page. The C1 Register frame shows `Header → Hero → Form → Footer` with no separate GlobalCTA band, but the permanent shared-layout rule still mounts GlobalCTA once; do not remove/duplicate it.
- **Hero Marquee:** the existing `src/components/design-system/marquee.tsx` is reused inside the Register Hero (see `research/register/register-hero.md`). Do not add another Marquee inside Form, and do not modify/fork the shared Marquee for Register.
- **No horizontal drag:** Register Form has no carousel/slider/horizontal drag surface. `src/hooks/use-horizontal-drag.ts` is not applicable; do not import it or add custom pointer/touch/mouse drag logic.
- **Shared `Button` — reuse for Submit:** import `@/components/design-system/button`. Verified API: `variant?: "primary" | "outline" | "inverse"` (default `primary`), `direction?: "ltr" | "rtl"` (default `ltr`), `label?`, `showArrow?` (default `true`), `href?`, `type?` (default `button`), `className?`, plus native button attributes. Submit should use `type="submit"`, `label` from localized copy, `direction={locale === "ar" ? "rtl" : "ltr"}`, default arrow enabled (shared Button renders EN `→` after label and AR `←` before label), and a scoped `className` for Register sizing/typography. Shared defaults are padding `18px 28px`, label 16px/700/1.2, arrow 18px/700; Register verified spec is padding `16px 26px`, gap 10, radius 999, EN label Roboto Bold 16/1.5 + arrow 18/1.5, AR Readex Pro SemiBold label 16/1.65 + arrow 18/1.65, height 59px EN / 62px AR, full width (582px desktop / 304px mobile). Apply those as scoped overrides in `register-form.module.css`; do not edit global Button CSS. Existing untracked Login code uses `<Button ...>` as a precedent only; verify Register overrides against §2/§5.
- **Back controls:** desktop Panel back pill is a link/control styled with transparent fill, `1.5px solid rgba(255,255,255,0.6)` inside stroke, radius 999, padding 14/22, gap 10, white text/arrow, fixed dark treatment; EN `←` + `Back to home` Roboto Bold 16/1.5; AR `العودة للرئيسية` Readex Pro SemiBold 15/1.65 + `→` Readex Pro SemiBold 16/1.65 (visual text left / arrow right; verified Figma x positions). Mobile back row sits **outside the Card** below the Layout: no pill/border/background, theme `text/primary`, EN arrow `←` Roboto Bold 16/1.5 + label Roboto Bold 15/1.5 left aligned; AR label Readex Pro SemiBold 15/1.65 + arrow `→` Readex Pro SemiBold 16/1.65 right aligned. Do not use the shared `Button` for back controls because the AR back arrow is `→` (not shared Button's RTL `←`) and the desktop/mobile styling differs; implement as a styled link/control. Link to existing locale Home (`/`) per D-RF4; if owner leaves any control unbound, keep it visible/keyboard-accessible without dead `href="#"` (callback/button or approved placeholder pattern).
- **Sign-in row:** centered row with question + accent link/control (`Sign in`/`تسجيل الدخول`); real keyboard-focusable element; target per D-RF4; no fake Login route created by Form; hover/focus states derived accessibly.
- **Fields:** use real semantic native `<input>` elements with explicit visible `<label htmlFor>` above each input (placeholders are not labels). Field names/labels/placeholders per §3.1; `type="email"` for email, `type="tel"` with `inputMode="tel"` for phone, `type="password"` (toggled by eye) for both password fields, `type="text"` for full name; sensible `autoComplete` attributes (`name`, `tel`, `email`, `new-password`) are implementation details to verify, not C1 copy. Use `required`/validation per D-RF3.
- **Eye controls:** real `<button type="button">` icon-only controls (one per password field) toggling each field independently between `password` and `text`; 18×18 two-stroke icon at inline-end (EN right x=247/267, AR left x=19); icon/eye styling and accessible labels per D-RF5; ensure typing/caret/autofill remain usable and text does not collide with the icon (reserve inline padding as needed without changing field height/radius).
- **Hint banner & consent checkbox:** hint banner is a visual helper block (lock icon 16×16 + text); associate the password hint with the password field(s) via `aria-describedby` if appropriate while keeping visible layout. Consent checkbox is a real `<input type="checkbox">` with associated label; visual box 20×20 radius 6, 1.5px border `#3d3d3d` Dark / `#c9c9c2` Light, no fill/check in verified unchecked visual; initial state/checked visual/required behavior per D-RF6. Full row label clickable; support keyboard Space.
- **Panel:** desktop-only CSS grid/flex child; `position: relative; overflow: hidden; border-radius: 32px;` with image (`next/image fill`, cover, decorative `alt=""` per D-RF7) + CSS gradient overlay + bottom-anchored Intro; fixed dark colors in both themes; no Panel on mobile/tablet collapsed composition. Guard local asset per project local-asset pattern so a missing file degrades without a broken request; avoid downloading the large Panel image on mobile where feasible (e.g., CSS-hidden with tiny `sizes`/conditional render that hydrates cleanly; verify no layout shift).
- **Card:** form surface containing desktop heading (Card heading) + fields/hint/checkbox/submit/sign-in; on mobile the same Card gains folded intro (eyebrow/heading/description) at the top and no duplicate desktop heading. Radius 32, padding 44 desktop / 22 mobile, gap 20 desktop / 16 mobile, surface/border tokens; natural height growth for Arabic, fonts, errors, and status text.
- **Suggested files (future implementation only):** `src/components/register/register-form.tsx` (`"use client"` island for form state, validation, password visibility, checkbox, submit/status handling) optionally with co-located typed `en`/`ar` copy or `register-form-data.ts`; `src/components/register/register-form.module.css`. Do not create files or routes in research; do not modify shared design-system files beyond scoped reuse if owner approves a necessary extension.

### 6.2 Verified prototype interactions

Prototype reactions are demo navigation only (all verified prototype variants). They are **not** real account-creation/auth behavior and must not be implemented as fake success/navigation without owner approval (D-RF2/D-RF4).

| Prototype frame (page `48:2`) | Locale / viewport / theme | Breadcrumb `Home`/`الرئيسية` destination | Submit `Create account` destination | `Sign in`/`تسجيل الدخول` destination |
| --- | --- | --- | --- | --- |
| `4255:5005` | EN Desktop Dark | Home `56:2916` (`4255:5053` clicked) | Home `56:2916` (`4255:5107` clicked) | Login `4255:4445` (`4255:5112` clicked) |
| `4255:5185` | EN Desktop Light | Home `56:3428` (`4255:5223` clicked) | Home `56:3428` (`4255:5277` clicked) | Login `4255:4607` (`4255:5282` clicked) |
| `4255:5345` | EN Mobile Dark | Home `61:6259` (`4255:5372` clicked) | Home `61:6259` | Login `4255:4749` |
| `4255:5501` | EN Mobile Light | Home `61:6479` | Home `61:6479` | Login `4255:4887` |
| `4255:11546` | AR Desktop Dark | Home `56:3940` | Home `56:3940` | Login `4255:10974` |
| `4255:11726` | AR Desktop Light | Home `56:4452` | Home `56:4452` | Login `4255:11136` |
| `4255:11886` | AR Mobile Dark | Home `61:6699` | Home `61:6699` | Login `4255:11278` |
| `4255:12054` | AR Mobile Light | Home `61:6919` | Home `61:6919` | Login `4255:11428` |

- **Home `Get started` destination is prototype demo only:** Submit `Create account` sends Home flow frames in the prototype; it does not verify that account creation succeeds or should navigate Home. Do not reproduce this navigation as real registration without a configured backend/owner approval.
- **No reactions** verified on: desktop/mobile `Back to home`/`العودة للرئيسية`, both password eye icons, consent checkbox, Terms/Privacy words (they are plain text inside one node, no separate link/reaction), field inputs, and labels.
- **Existing source routes at research time:** Home route exists (`src/app/[locale]/page.tsx` and `src/app/[locale]/home` working-tree route); Login page exists as untracked concurrent work (`src/app/[locale]/login/page.tsx` + `src/components/login/*`); Terms/Privacy directories exist in the untracked working tree; **Register route does not exist** (`Test-Path src/app/[locale]/register` false). Do not interpret prototype Login/Home links as approval to wire `/login` or legal links; D-RF4 covers destinations.

### 6.3 Verified Figma motion evidence (Form)

- Recursive `get_motion_context` on Form frames (`4303:59603`, `4303:59889`, `4303:77220`, `4303:77506`, and Light counterparts) returns **zero animated nodes**; no Form node has a timeline/keyframe export. All verified Register motion (2s looping timeline) applies only to `00 Header`, Hero eyebrow/title/breadcrumb/desktop vertical text (see `register-hero.md` §6.3). The shared Header timeline is out of scope.
- No verified hover/focus/active/press/expanded motion or state transitions exist for Form fields, eye controls, checkbox, submit, sign-in, or back controls in the prototype/export. Do not claim Figma-specified Form motion; motion treatment for Form is Implementer-owned under the permanent animation rule (`AGENTS.md` §8).

### 6.4 Implementer-owned Form motion direction (not Figma-specified)

Every page/section requires intentional animation, even when Figma exports none. For Register Form:

- **Direction (recommended, implementation decision):** give the Form a calm, form-focused entrance distinct from the Hero's verified staggered heading timeline — for example Panel/Card fade + slight vertical translate (`8–16px`) once when the Form enters view, with a restrained stagger across Card heading → field rows → hint/consent → submit/sign-in (short delays, opacity/transform only); optionally a subtle Panel image scale settle (e.g., `1.03→1`) within the clipped radius. Keep it purposeful and quiet: no looping/autoplay, no pinning/parallax, no horizontal sliding, no flashy per-keystroke effects. All form controls must remain immediately interactive; do not animate typed input text or delay usability.
- **Hover/focus/active micro-states:** implement scoped, accessible transitions for inputs (border/focus ring), eye/back/sign-in controls, checkbox, and submit (subtle background/opacity/translate feedback) derived from existing tokens; focus-visible indication must remain clearly visible and never be replaced by color-only/hover-only states. Global focus-visible outline (2px lime, 4px offset) may have low contrast on the lime submit button itself; keep a visible focus treatment with sufficient contrast on the submit button (scoped outline offset/color/shadow acceptable) without removing focus indication.
- **Reduced motion:** under `@media (prefers-reduced-motion: reduce)` disable all entrance animations, transitions, and transform effects; render final static state immediately with all content visible and controls usable. Respect the preference even if JS fails.
- **RTL/responsive/performance:** use direction-neutral opacity/vertical transforms only; behavior identical EN/AR, Desktop/Mobile/tablet; no horizontal slide that could clip Arabic glyphs or create overflow; animate transform/opacity (avoid layout thrash), no layout shift/hydration mismatch; base styles must not leave content permanently invisible if CSS/JS animation fails (progressive enhancement; `animation-fill-mode: both` over final-visible base or equivalent).
- **Cleanup:** if using IntersectionObserver, React effects, timers, or animation listeners, clean up on unmount/dependency re-run and avoid duplicate triggers in Strict Mode/dev; no new dependencies (GSAP/Framer Motion not installed; adding requires owner approval). Prefer CSS keyframes/transitions or a minimal client island.
- **Shared Hero/Marquee:** Register Form must not re-create or control the Hero/Marquee timelines; Hero motion is handled in the Hero component (and Header by approved shared layout). The Form entrance is independent and documented as Implementer-owned.

### 6.5 Accessibility requirements

- **Landmarks/headings:** `<main id="main-content">` wraps the composed Register page (page level); Hero owns the single `<h1>`; Form is a labeled `<section>`/`<form>` landmark with an accessible name. Desktop shows `CREATE ACCOUNT`/`إنشاء حساب` in both Panel and Card; avoid confusing duplicate screen-reader headings (for example, use the Card heading as the form heading and treat the Panel heading as complementary/decorative or differentiated heading level, ensuring visible text remains intact and the accessibility tree announces a coherent hierarchy; mobile folded intro supplies the form heading). Do not add another `<h1>`.
- **Labels and descriptions:** every field has a visible associated `<label htmlFor>`; no placeholder-only fields. Associate hint text and inline errors with relevant fields using `aria-describedby`; expose invalid state with `aria-invalid` when validation is approved; group/hint copy is readable by screen readers. Required field indication must not rely on color alone.
- **Inline validation/status:** when D-RF3 approved, show inline localized error text associated with the invalid field, move focus to the first invalid field on submit, use `role="alert"`/`role="status"` or live region appropriately without noisy duplicate announcements, and show form-level availability/busy/success status honestly. Do not fake account creation or credential storage.
- **Eye buttons:** icon-only `<button type="button">` per password field with localized accessible label (show/hide state; provisional labels D-RF5), decorative icon `aria-hidden`, keyboard reachable/operable, visible focus, adequate hit area (e.g., 44px min target while keeping visual 18px glyph within 55/57px field; verify no collision).
- **Checkbox:** real `<input type="checkbox">` associated with consent text; label clickable; Space toggles; visible focus; error noted in text (not color only) if consent required; initial state/checked visual per D-RF6.
- **Submit:** real `<button type="submit">` inside `<form>`; Enter submits from fields per native behavior; label is accessible name, arrow `aria-hidden`; prevent duplicate submits and expose busy/disabled state accessibly if auth wired (`disabled`/`aria-busy`/status); focus-visible preserved; do not disable without reason.
- **Links/buttons:** Sign in, back pill/mobile row, and any approved Terms/Privacy links must be real keyboard-focusable links or buttons with accessible names, not dead `href="#"`; decorative arrows/icons `aria-hidden="true"`; focus-visible visible on dark fixed Panel pill and light/dark Card surfaces (do not remove focus indication; scope a contrasting focus ring if needed).
- **Keyboard order:** DOM/tab order should match visual reading order per locale — desktop EN Panel/back control then Card fields/actions (Panel is left), desktop AR Panel/back control then Card (Panel is right, matching RTL reading start at right); mobile Card folded heading → fields (Full name → Phone → Email → Password → Confirm) → hint → checkbox → submit → sign-in → back row outside Card. Verify tab order, Enter/Space activation, Escape not needed (no modal), typing/caret in both RTL/LTR fields.
- **Images/contrast:** Panel image is decorative (`alt=""`, D-RF7) or owner-supplied descriptive alt; lock/eye/arrow icons decorative; check contrast of labels, placeholders/masked text, hint/consent text, back pill over image/gradient, and focus indicators in both themes; do not rely on color alone for errors/status; preserve global `:focus-visible` outline and never remove focus indication.
- **Motion/a11y:** respect `prefers-reduced-motion`; no essential content/controls hidden behind animation or requiring motion; Form remains fully usable with CSS animations disabled.

---

## 7. Asset inventory with verified local paths

All required Form assets exist locally and were verified. Only `public/images/register/register-panel.webp` was created during this research (byte-identical copy of an existing verified local asset); no source files were modified.

| Asset | Figma slot / evidence | Actual local path | Verified file details | Notes |
| --- | --- | --- | --- | --- |
| Register Panel photo | Desktop `Panel` background fill: EN Dark `4303:59605`, EN Light counterpart, AR Dark `4303:77267`, AR Light counterpart; display slot 560×640, radius 32, image fill cover; official C1 `imageHash` `cbd6e96ece6177a22f64ad9f3a934abe6e21263f` | `public/images/register/register-panel.webp` | WebP, **1536×1024**, **212,510 bytes**, no alpha, sRGB, 3 channels; SHA-256 `766f8b61f72078e50d01e3364541a477efe995547f7f210d9e831ac6aa6f7927`; Figma `getImageByHash` returns original PNG 1536×1024, 2,364,721 bytes | Created during research as a byte-identical copy of `public/images/about/hero.webp` (which is byte-identical to `public/images/terms-conditions/hero.webp`); verified with Node `sharp` and SHA-256. Same image hash documented for About/Contact/Membership/Terms hero photo. |

**Asset notes:**
- The original Panel image is landscape 1536×1024 (3:2) displayed in a portrait 560×640 slot via `object-fit: cover`; substantial horizontal cropping occurs. Preserve Figma cover behavior and verify the visible crop in both locales (same image EN/AR, not mirrored/flipped) and in both themes (image/gradient fixed dark).
- `public/images/register/register-panel.webp` is **not** the Login panel image (`public/images/login/login-panel.webp` has a different hash `02ed...`), and must not be swapped with it.
- `public/images/about/who-we-are-photo-1.webp` references the same C1 image hash but is a different re-encode (per Login research); do not substitute it for this verified local file. Do not rename/replace shared About/Terms assets.
- Figma `download_assets`/`get_screenshot` were unavailable (view-only access); the local asset was verified by matching the official image hash to an existing local byte-identical conversion. No temporary Figma asset URLs are used at runtime.
- **No other external assets are required for Form:** Panel gradient/overlay is CSS (not an asset); checkbox/check/eye/lock/arrow glyphs are CSS/text/`lucide-react`/inline SVG UI; fonts are self-hosted via `next/font` in layout. No brand/logo, payment, currency, or social assets are inside Form (shared shell handles those). No Form asset is missing; no owner-supplied asset is pending for visual implementation. If the Panel image is missing/unavailable, preserve its layout slot without a broken request using project local-asset guard pattern.
- Asset path placement decision is D-RF8; keep verified file path if Option 1 is approved.

---

## 8. Responsive behavior

Figma supplies Desktop 1440 and Mobile 390 only; tablet/intermediate decisions below are deliberate **derived implementation choices (non-token)**, following project conventions (`≤767` mobile, `768–1099` tablet, `≥1100` desktop split; inner pages commonly collapse to the mobile composition at `≤1099`). Exact reference specs remain §2.

| Range | Layout | Typography / behavior |
| --- | --- | --- |
| ≥1440 (wide) | Page/section background full-bleed; inner content wrapper `max-width: 1440px` centered; Form section padding `40px 80px 120px`; Layout max-width 1280, 2 columns Panel 560 + gap 48 + Card 672 (EN Panel left/Card right; AR Panel right/Card left) | Exact desktop specs: Panel heading 48 EN/AR, Card heading 30, Panel desc 17, labels 14, inputs 15, input heights 55 EN / 57 AR, Submit heights 59 EN / 62 AR; natural heights (Panel min 640, Card grows) |
| 1100–1439 (fluid desktop) | Keep 2-column split; inline padding `clamp(40px, 5.55vw, 80px)`; top/bottom `40px` / `clamp(80px, 8.3vw, 120px)` or keep 40/120 with fluid width; Layout grid `minmax(0, 560fr) minmax(0, 672fr)` gap `clamp(32px, 3.33vw, 48px)` (or proportional fluid CSS) so columns shrink fluidly; Panel image `cover`; Card padding `clamp(30px, 3.05vw, 44px)`; EN Panel left / AR Panel right preserved by RTL flow | Headings can scale via `clamp` if needed (Panel `clamp(40px, 3.33vw, 48px)`; Card `clamp(26px, 2.08vw, 30px)`); desc 17; labels/inputs keep verified sizes; AR 1.25/1.65 line-heights preserved; input heights 55/57; Submit 59/62; verify at 1100/1280/1366 that two-column fields, hint text, consent row, and Sign-in row do not feel cramped/overflow. If 1100–1199 proves too tight for Arabic or field rows, a documented derived adjustment (e.g., single-column fields inside Card or collapsing earlier) is allowed only with visual verification; do not clip text or shrink fonts below readable specs |
| 768–1099 (tablet derived) | Collapse to single-column **mobile composition** at `≤1099`: hide Panel image/gradient/intro/back pill; render Card with folded intro (eyebrow, heading, description), fields, hint, checkbox, submit, sign-in; plain back row outside Card below Layout. Card width `min(100%, 672px)` (or ~560–600px) centered with `margin-inline: auto`; section inline padding `32–40px`; top/bottom `32px/64px`; section gap 28 between Layout and back row | Eyebrow 13; folded heading derived range `clamp(32px, 4.4vw, 40px)` EN 0.92 / AR 1.25 (never italic/uppercase AR); description 15–16; labels 14; inputs 55/57 height, full width single column; hint/consent wrap naturally; Submit 59/62; Card padding `clamp(22px, 3vw, 32px)`; AR desc wraps/grows Card height. Derived non-token values; verify visually |
| ≤767 (mobile reference 390) | Exact mobile specs: section padding `8px 20px 64px`; Layout width 350 / `min(350px, 100%)`, VERTICAL gap 24; Card width 100%, padding 22, radius 32, gap 16; no Panel/image; folded intro inside Card; fields single-column full width 304; hint/consent/submit/sign-in inside Card; back row outside Card below with section gap 28 (EN left aligned at inline start, AR right aligned at inline end), no pill/border | Exact mobile: Card eyebrow 13; heading 28/0.92 EN or 28/1.25 AR; description 15/1.5 EN or 15/1.65 AR; labels 14; inputs height 55 EN / 57 AR; hint 13; consent 14; Submit height 59 EN / 62 AR, padding 16/26; Card heights natural (Figma reference EN 936 / AR 961; grow when text/errors wrap) |
| ≤360 (narrow guard) | Keep single-column mobile; inline padding `clamp(16px, 5.13vw, 20px)`; Card padding `18–22px`; inputs/buttons 100% width; allow rows (sign-in row, consent row) to wrap gracefully with gaps; no fixed Card height | Scale folded heading only if needed (`clamp(24px, 7.2vw, 28px)`), keep Arabic line-height 1.25/1.65; ensure `Confirm password` / `تأكيد كلمة المرور`, `Already have an account?` / `لديك حساب بالفعل؟`, `Create account` / `إنشاء حساب` do not overflow at 320px; allow hint/consent more lines; minimum ~44px touch targets for links/eye/checkbox hit areas where feasible without altering visual 18/20px glyph/box sizes |

**Cross-responsive notes:**
- **Hero Marquee shift:** because the mandatory Marquee inside Hero adds height before Form, Form is pushed below the raw Figma y-position; do not use absolute positioning tied to Figma page coordinates. Form flows normally after Hero in `<main>`; coordinate with `register-hero.md`.
- **Section/Card height:** reference Figma Form heights 835/845 desktop and 1060/1087 mobile, Card heights 675/685 desktop and 936/961 mobile; do not hard-code `height`. Use natural content flow (Panel `min-height: 640px` if desired) and allow growth for Arabic wrapping, font fallback, validation/error messages, and status messages.
- **Panel image on mobile/tablet:** Panel is not part of collapsed composition; avoid downloading the large image on mobile where feasible (e.g., render conditionally or use responsive CSS with tiny `sizes` while keeping SSR/hydration stable and no layout shift; existing Login precedent uses CSS display none + `sizes="(max-width: 900px) 1px, 40vw"`). Preserve desktop layout when image is guarded/missing.
- **Overflow:** `min-width: 0` on flex/grid children; `width: 100%` inputs; `max-width` guards; long Arabic/English labels and hint/consent text wrap rather than clip; field row columns use `minmax(0, 1fr)` so inputs can shrink; button label `white-space: nowrap` verified to fit at narrow widths (no truncation); no horizontal scroll at any width.
- **Persistent theme/locale:** verify independent EN/AR × Dark/Light combinations at mobile/tablet/desktop/wide; fixed-dark Panel remains legible at all widths where shown; Card/inputs theme-aware at every width.

---

## 9. RTL requirements

- Root/`section` use `dir="rtl"` for Arabic; CSS uses logical properties (`padding-inline`, `margin-inline`, `inset-inline-start/end`, `text-align: start/end`, logical borders/radius) except where verified Figma positioning requires explicit edge values (verify). Do not assume a mirrored English layout: follow verified AR geometry/fonts/copy.
- **Desktop layout order:** DOM order Panel → Card naturally yields EN Panel left (x=0) / Card right (x=608) and AR Panel right (x=720) / Card left (x=0) with CSS grid/flex respecting direction, matching verified AR positions. Do not hard-code `order` that fights RTL.
- **Arabic text alignment and typography:** Panel intro, Card heading, labels, descriptions, hints, consent, links, and back pill align right per Figma; use Alexandria Black 48/1.25, 30/1.25, 28/1.25 and Readex Pro Medium/Regular/SemiBold 14/1.65, 15/1.65, 16/1.65, 17/1.65, 13/1.65; no italic, no uppercase transform, no negative letter-spacing; allow natural line wrapping/growth (Card reference heights 685 desktop / 961 mobile; grow with content).
- **Form rows:**
  - Desktop AR Row 1: logical DOM order Full name → Phone under RTL flow places Full name on the **right** (x=298) and Phone on the **left** (x=0), matching Figma Row1 visual left→right Phone, Full name. Desktop AR Row 3: logical DOM order Password → Confirm places Password on the **right** (x=298) and Confirm on the **left** (x=0), matching Figma. Mobile AR stacks Full name → Phone → Email → Password → Confirm top-to-bottom (right aligned). Verify visual order; do not copy EN field order onto AR desktop.
  - Inputs: right-aligned per AR Figma; password eye at inline-end → left side in RTL (x=19), masked bullets on right side (x=223 desktop / x=243 mobile). Use logical `inset-inline-end` positioning so eye stays correct in both locales; keep input text/padding away from the eye.
  - **Mixed/bidi input content:** `Email` placeholder/value `you@example.com` and `Phone` placeholder/value `+966 5X XXX XXXX` are LTR strings inside Arabic UI; keep them in correct character order (e.g., `dir="ltr"` on the input / bidi isolation) while aligning the field visually per AR; test typed values, caret movement, placeholder rendering, and autofill. Full name input supports Arabic RTL naturally. Masked bullets are direction-neutral. Do not reverse email/phone or translate placeholders.
  - **Hint/consent mixed text:** AR hint contains Latin digit `8` inside `استخدم 8 أحرف على الأقل، مع حرف كبير وحرف صغير ورقم ورمز خاص.` — preserve numeric order; AR consent includes Latin brand `Anan Sustainability.` at sentence end (`... من Anan Sustainability.`); wrap the brand/period with `<bdi dir="ltr">`/`unicode-bidi: isolate` if needed so punctuation sits correctly. AR intro description likewise ends with `Anan Sustainability.`; test visual order/punctuation.
  - **Checkbox:** AR box sits at inline-start right (x=562 desktop / x=284 mobile), text at left (x=0); EN box left/text right. Use logical flex direction with checkbox first in DOM so RTL flow mirrors layout correctly; label remains fully clickable; focus ring visible.
  - **Submit:** AR Submit has arrow `←` left of label `إنشاء حساب` (visual arrow x=232 / label x=260; Readex Pro SemiBold 18/165% arrow, 16/165% label); EN has label then `→`. Reuse shared `Button direction={locale === "ar" ? "rtl" : "ltr"}` which renders `←` before label for RTL / `→` after label for LTR; apply scoped typography/sizing per locale; verify visual alignment inside 582/304px button.
  - **Sign-in row:** AR visual link `تسجيل الدخول` left (x=177.5 / x=38.5) and question `لديك حساب بالفعل؟` right (x=278.5 / x=139.5); logical RTL reading is question → link. DOM order question then link with centered RTL flex produces matching visual; EN question left/link right. Verify tab order remains question → link logically.
- **Back controls (special RTL glyph mapping):**
  - AR desktop Panel back pill: visual label `العودة للرئيسية` left (x=23.5) + arrow `→` right (x=138.5) — **not** shared Button's RTL `←`; verify order/alignment within 178×57 pill at x=302, y=157 inside Intro; right aligned in Panel.
  - AR mobile back row: right-aligned at x=241, width 129; text `العودة للرئيسية` at x=0 + arrow `→` at x=113; no pill/border; theme `text/primary`.
  - EN uses `←` for back arrow in both Panel pill and mobile row. Maintain per-control glyph mapping from §3.1; do not mechanically reuse shared Button's arrow for back controls.
- **Panel image in RTL:** same image; no mirroring/flipping of photo; gradient orientation top→bottom same; Panel Intro text/back pill right aligned; Card left; Panel rounded corners same; fixed dark colors unchanged by RTL.
- **Motion in RTL:** Form implementer-owned entrance uses opacity + vertical translate or direction-neutral motion; no horizontal slide that could visually clip/invert in RTL; reduced motion disables; Hero/Marquee handle their own RTL; Form doesn't duplicate.
- **Verification:** test Arabic Desktop and Mobile separately in Dark and Light at 1440/1280/1100/768/390/320, keyboard tab order, input typing/bidi/caret, focus ring contrast on Card and fixed-dark Panel pill, and no clipping/overflow/horizontal scroll. Do not claim RTL complete from one viewport/theme.

---

## 10. Implementation notes

- **Files & architecture (future approved implementation only):**
  - New Register folder/components: `src/components/register/register-form.tsx` (`"use client"` island for form state, validation, password visibility, checkbox, submit/status handling) and `src/components/register/register-form.module.css`; optional typed localized copy in `register-form-data.ts` or co-located typed `en`/`ar` object (consistent with existing section pattern and `AppLocale`). Do not create files during research.
  - Composed page (pending owner route decision D-RF2/D-RF4): candidate `src/app/[locale]/register/page.tsx` rendering `<RegisterHero locale={locale} />` + `<RegisterForm locale={locale} />` inside `<main id="main-content">`; never render Navbar/GlobalCTA/Footer inside it. Register route does not exist yet; do not create route/pages in research.
  - Do not modify shared shell, existing approved sections, untracked concurrent Login/Home/Terms/Privacy work, `globals.css` tokens, `design-system.css` global form tokens, `Button` global styles, `Marquee`, or lockfiles/dependencies. No GSAP/Framer Motion installed; use CSS/minimal React/CSS transitions and existing `lucide-react`; adding any dependency requires owner approval.
- **Styling strategy:** use semantic CSS variables (`--bg-base`, `--bg-surface`, `--bg-elevated`, `--text-primary`, `--text-secondary`, `--text-muted`, `--accent-text`, `--accent-lime`, `--accent-on-lime`, `--border-subtle`, `--border-strong`, `--radius-md`, `--radius-pill`, font vars). Scope all direct measurements/colors (32px radius, 44/22 padding, 55/57 input heights, 59/62 submit heights, 48/30/28 headings, 20px checkbox radius 6, 14px hint radius, gradient overlay `#080808`, fixed Panel eyebrow `#d4ff30`, Panel text `#fcfcfc`/`#d9d9d9`, back pill stroke `rgba(255,255,255,0.6)`) in `register-form.module.css`; do not promote them to global tokens or invent shared Input/Form components. Never add an error/danger color token unless owner approves; keep provisional error treatment scoped and non-color-only (D-RF1/D-RF3). Use logical properties and `:global(html[lang="ar"])`/`[dir="rtl"]` overrides consistent with existing sections.
- **Form component details:**
  - Native `<form noValidate>` (custom validation per D-RF3) or native strategy if owner chooses; controlled/uncontrolled inputs with clear `name`s (`fullName`, `phone`, `email`, `password`, `confirmPassword`, `consent`), `type="email"` / `type="tel"` / `type="password"` / `type="text"` as appropriate, `required` per approved rules; start with empty values (do not prefill credentials; `••••••••` is a visual masked placeholder/display, not an actual password value). Set reasonable `autoComplete`/`inputMode` attributes and bidi handling for phone/email.
  - Password eye controls: real `button type="button"` per field at inline-end, 18×18 icon (lucide `Eye`/`EyeOff` or inline SVG), toggling each input independently between `password`/`text`, accessible labels per D-RF5; do not submit form/toggle sibling when clicked; preserve focus-visible; reserve padding so text doesn't overlap icon.
  - Consent checkbox: native `<input type="checkbox">` with accessible label/wrapping row; initial unchecked matches Figma; provisional checked style (lime fill + dark check) scoped; keyboard/focus/error per D-RF6/D-RF3. No persistence/session before auth exists.
  - Submit: reuse shared `Button` with `type="submit"`, `label`, `direction={locale === "ar" ? "rtl" : "ltr"}`, optional `showArrow` (default true), scoped `className` for full width/height/padding/font overrides per locale; verify shared Button's arrow placement and typography against verified specs in both locales; no edits to global Button; focus-visible contrasting ring on lime background.
  - Back controls: desktop Panel pill (outlined/transparent, fixed white) + mobile plain row outside Card; explicit per-locale arrow glyphs (`←` EN / `→` AR), no shared Button; destination D-RF4 (existing Home `/` for Back). Hover/focus states derived accessibly; no dead `href="#"`.
  - Sign-in row: centered question + accent link/control; destination D-RF4; focus-visible; accent token light/dark.
  - Panel: desktop-only CSS grid/flex child; `position: relative; overflow: hidden; border-radius: 32px; min-height: 640px;` image `next/image` `fill` + `object-fit: cover` (`object-position: center`), gradient overlay layer, content justified bottom with 40px padding; fixed dark Panel colors scoped; verify crop/height vs Card (Panel 640 vs Card 675/685) and bottom-anchored Intro; guard image existence per local-asset pattern; avoid mobile download/CLS; image decorative `alt=""` per D-RF7 (unless owner chooses informative alt).
  - Hint banner and consent row: CSS flex/inline with logical start icon/checkbox; natural wrapping; no fixed height clipping; keep lock icon 16×16 and checkbox 20×20 visual sizes.
- **Motion execution:** implement §6.4 direction as CSS-only or minimal client animation without new dependencies; no Figma motion claimed for Form; reduced-motion disables all; content visible/useful without animation; cleanup observers/timers; test EN/AR, Dark/Light, desktop/mobile; ensure no hydration mismatch/double trigger/layout shift; ensure hover/focus states accessible.
- **Assets:** use verified `public/images/register/register-panel.webp` only (D-RF8); no runtime Figma URLs; no substituted/redrawn imagery; verify cover crop/object-position at 560×640 and guard missing file; do not swap Login panel image.
- **Accessibility:** preserve global focus-visible; labels/`aria-describedby`/`aria-invalid` for validation per D-RF3; accessible eye labels per D-RF5; checkbox semantics per D-RF6; correct heading hierarchy/duplicate desktop `CREATE ACCOUNT` handled coherently; generous touch targets; reduced motion; keyboard tab/typing/caret; screen-reader names/errors/status; no color-only states; fixed Panel text contrast over image/gradient.
- **Do not invent business behavior:** no fake auth/account creation/session/tokens/localStorage credentials/network calls; no fake success or prototype Home navigation on submit; no destinations/routes for Login/Terms/Privacy/Back beyond approved D-RF4; no production copy beyond verified C1 strings except owner-approved validation/status microcopy D-RF3; no Remember-me behavior (not in Register C1); no hidden fields/unknown backend contract.
- **Do not touch:** shared shell/Navbar/Footer/GlobalCTA/ThemeProvider/Marquee, approved Home/other sections, concurrent untracked Login/Terms/Privacy/Home work, `globals.css`, `design-system.css` global styles, Button global styles, dependencies/lockfiles, config, generated artifacts. No preview/demo routes or fake routes.
- **Verification commands after implementation:** `npm run lint`, `npx tsc --noEmit`, `npm run build`; record exact results/environment failures honestly. Browser/manual QA must inspect Register Form independently EN/AR × Dark/Light at desktop 1440 plus 1280/1100, tablet 768/820/1024, mobile 390/375/360/320, wide ≥1920; keyboard/a11y, reduced motion, no horizontal overflow/console errors, Panel image rendering/crop/guard, shared shell present exactly once, Hero contains reused Marquee, auth/validation/route decisions implemented as approved, and Form motion cleanup verified.

---

## 11. Unresolved owner decisions

The verified facts below are separated from open questions. None of the decisions below has been approved by the owner at research time. Provisional assumptions apply only to isolated, reversible implementation choices if implementation is later authorized; no source, routes, or dependencies are created now.

### D-RF1 — Form style source and missing component states (authoritative Design System gap)

**Verified fact:** `DESIGN_SYSTEM.md` §6 ("Forms and inputs") and §12 item 4 state that **no C1 input/select/checkbox/validation/form component set exists** and that form styles/tokens must not be invented; `AGENTS.md` §12 records the same open item. However, the C1 Register Hi-Fi frames provide complete visual measurements for fields, hint banner, unchecked checkbox, submit, links, and Panel/Card across EN/AR × Desktop/Mobile × Dark/Light (§2–§5). Focus, hover, active, error, disabled, loading, checked-checkbox, and auth states are not specified in C1, and `src/app/globals.css` has no error/danger token.

**Options:**
1. **Recommended:** Treat the verified Register Hi-Fi frame measurements as **Register-section-scoped direct styles** in `register-form.module.css` using existing semantic tokens, native semantic `<input>`/`<button>`/`<checkbox>` elements, and the shared `Button` with scoped overrides; do not create global Input/Form tokens or primitives and do not edit global `Button` styles. For missing states, use restrained provisional styles derived from existing tokens plus accessible text/icon state (not color alone); document all provisional states for owner review.
2. Wait for the owner/designer to supply a formal C1 form component set (inputs, checkbox, validation, error, focus, disabled, loading) before implementing Form — preserves strict Design System purity but blocks the Form implementation.
3. Create new global Design System input/form components and tokens in this task (requires explicit `DESIGN_SYSTEM.md` update and owner approval; expands scope and risks regressions on other pages).

**Cross-component RTL check (source observation; not browser-tested in research):** Current `src/components/design-system/button.tsx` renders the RTL arrow span before the label and sets `dir="rtl"` on the button (`.c1-button` is `display: inline-flex`). Since the verified C1 AR Submit frame places the `←` arrow physically left of `إنشاء حساب` (`4303:77262` x=232; label `4303:77263` x=260), implementation must verify the actual rendered RTL arrow order across browsers. If browser verification shows the physical arrow order differs from the C1 AR frames, resolve it through an owner-approved shared `Button` correction/extension (not a Register-only fork) and verify approved AR buttons are not regressed.

**Provisional assumption:** Option 1 (section-scoped direct styles from verified Register frames; native inputs; shared `Button` with scoped overrides; no new global form tokens/primitives).
**Impact:** Blocks Form implementation until approved; option 2 delays delivery; option 3 broadens design-system scope and needs documentation updates.

### D-RF2 — Register route, submit/auth behavior, and loading/success/disabled/error states

**Verified fact:** No Register route exists in `src/app/[locale]/` at research time (`src/app/[locale]/register` is absent). All 8 prototype Submit reactions navigate to the Home flow frames (`NAVIGATE`, `DISSOLVE` 0.35s) — prototype demonstration only, not verified account creation. No auth API, account/session contract, backend error/success copy, loading/disabled UI, or redirect behavior exists in source or C1. Candidate route `/${locale}/register` remains subject to shared-shell/route owner approval. The untracked concurrent Login route/components are not approval for Register.

**Options:**
1. **Recommended:** Approve candidate route `/${locale}/register` (only when inner-page route approval is given) and implement a **UI-complete, auth-ready** form: local validation per D-RF3, honest disabled/busy handling, and when no auth is configured show an owner-approved localized status (e.g. account creation is not available online yet; contact the club team) in a live region; do not fake account creation, session, or redirect to Home; no credentials stored or sent without a real backend contract. Document integration points for a future auth service.
2. Wire to a real backend/auth service now — requires owner-supplied endpoint/contract, validation rules, error copy, session behavior, and redirect/success behavior; not available now.
3. Reproduce the prototype's Home navigation on submit — **not recommended:** fakes successful registration and misleads users; no account or session is created.
4. Render the UI with Submit permanently disabled — not recommended for accessibility/usability unless the owner explicitly requests a non-functional visual placeholder.

**Provisional assumption:** Option 1 (candidate route only after approval; UI-complete/auth-ready; no fake auth/session/home redirect; provisional non-C1 status message from D-RF3). No route or auth code is created during research.
**Impact:** Route approval/unblock, user trust/security, form usability, and future auth integration.

### D-RF3 — Validation rules, error/helper copy, and error visual treatment

**Verified fact:** The only verified password rule is the C1 hint text: `Use at least 8 characters with an uppercase letter, a lowercase letter, a number, and a special character.` / `استخدم 8 أحرف على الأقل، مع حرف كبير وحرف صغير ورقم ورمز خاص.` The C1 form has fields Full name, Phone, Email, Password, Confirm password, and the consent checkbox; placeholders show accepted example formats (`+966 5X XXX XXXX`, `you@example.com`). C1 defines no validation triggers, no error/success/loading copy, and no error visual treatment; no error/danger color token exists in `globals.css` / `DESIGN_SYSTEM.md`. `AGENTS.md` §12 requires accessible labels, error identification, helper text, and keyboard operation.

**Options:**
1. **Recommended:** Implement minimal client-side validation on submit using native controls plus inline errors:
   - Full name required (non-empty, trimmed).
   - Phone required, with a permissive format check consistent with the placeholder (accept `+9665XXXXXXXX` / `05XXXXXXXX`-style digits with optional spaces; owner to confirm exact business rule — do not over-restrict international numbers without approval).
   - Email required and valid email format.
   - Password required and matching the verified hint (minimum 8 characters, uppercase letter, lowercase letter, number, special character).
   - Confirm password required and equal to Password.
   - Consent checkbox required to be checked (per legal-consent semantics; owner to confirm).
   Show inline localized errors associated with fields via `aria-describedby` + `aria-invalid`, move focus to the first invalid field, announce outcome via an accessible status/live region, and use text/icon plus a scoped error treatment (never color alone; no new global error token). Proposed **provisional non-C1 microcopy** (owner/localization must approve):
     - EN: `Enter your full name.`; `Enter your phone number.`; `Enter a valid email address.`; `Password must include at least 8 characters, an uppercase letter, a lowercase letter, a number, and a special character.`; `Passwords do not match.`; `You must agree to the Terms & Conditions and Privacy Policy to create an account.`; `Account creation is not available online yet. Please contact the club team.`
     - AR: `أدخل اسمك الكامل.`; `أدخل رقم الجوال.`; `أدخل بريدًا إلكترونيًا صحيحًا.`; `يجب أن تتضمن كلمة المرور 8 أحرف على الأقل، وحرفًا كبيرًا، وحرفًا صغيرًا، ورقمًا، ورمزًا خاصًا.`; `كلمتا المرور غير متطابقتين.`; `يجب الموافقة على الشروط والأحكام وسياسة الخصوصية لإنشاء حساب.`; `إنشاء الحساب غير متاح عبر الإنترنت بعد. يرجى التواصل مع فريق النادي.`
2. Use native HTML5 validation bubbles only (no custom inline error text/visual design) — simpler but inconsistent across browsers/themes and weaker persistent error identification.
3. Wait for owner-supplied validation rules, final EN/AR error/status copy, and an error visual token/treatment before implementing error states — highest fidelity but blocks validation/error UX.

**Provisional assumption:** Option 1 with the provisional non-C1 microcopy above; password rule mirrors the verified hint, confirmation matches, consent required; error visual is scoped and uses text/icon + existing tokens (no new global error token).
**Impact:** Accessibility, completion/error UX, bilingual copy approval, and phone validation strictness.

### D-RF4 — Destinations for Back to home, Sign in, and Terms & Conditions / Privacy Policy

**Verified fact:** Prototype `Back to home` / `العودة للرئيسية` has **no reaction** in any of the 8 Register variants. Prototype `Sign in` / `تسجيل الدخول` navigates to the Login frame matching locale, viewport, and theme (table in §6.2). `Terms & Conditions` and `Privacy Policy` are plain words inside the single consent text node with **no separate link nodes or reactions**; no verified canonical legal URL is supplied for Register. Existing source has the Home route; the untracked working tree includes concurrent `login`, `terms`, and `privacy` directories/routes, but none is approved as a Register destination by this handoff.

**Options:**
1. **Recommended:** Back to home links to the existing locale Home route (`/` via next-intl `Link`) in both locales (no dead link). Sign in points to the locale Login route only if the owner confirms the concurrent `src/app/[locale]/login` route is approved and stable; until then keep it a visible, keyboard-accessible callback-style control without a dead `href="#"` or invented route. Keep Terms & Conditions / Privacy Policy as plain text exactly as authored in the single consent sentence until owner approves canonical locale legal routes and inline-link behavior; if approved, split into locale-aware inline links inside the sentence, ensure link activation does not toggle the checkbox, and preserve the exact consent wording. Do not assume candidate paths such as `/terms`, `/privacy`, `/terms-conditions`, or `/privacy-policy`.
2. Link Back to Home and Sign in to Login/Home, but leave Terms & Privacy as plain text — simpler and safe for legal copy; requires Login route confirmation for Sign in.
3. Wire Terms & Privacy to candidate legal routes immediately — **not recommended/blocked:** canonical paths/approval are not established and routes are concurrent untracked work.
4. Leave Back, Sign in, and legal references all non-navigating visible controls until every route exists — safest for dead links but less useful for Back/Sign in.

**Provisional assumption:** Option 1: Back → existing locale Home `/`; Sign in wired only after Login route confirmation, otherwise callback-safe visible control; Terms/Privacy remain plain text in the verified consent sentence (no inline links, no fake routes).
**Impact:** Navigation completeness, dead-link avoidance, legal-consent behavior, and dependency on shared-shell route approvals.

### D-RF5 — Password visibility eye controls: labels and behavior

**Verified fact:** Both password fields show an 18×18 eye-like glyph (two vectors, stroke `#8a8a8a` Dark / `#6b6b6b` Light) at the inline-end (EN x=247 desktop / x=267 mobile; AR x=19 desktop/mobile) in an input with masked placeholder `••••••••`. The eye has **no prototype reaction** in any variant. No show/hide labels exist in C1 copy.

**Options:**
1. **Recommended:** Render each eye as a real icon-only `<button type="button">` that independently toggles its own field between `type="password"` and `type="text"`, with provisional localized accessible labels (non-C1, owner review), e.g. EN `Show password` / `Hide password` and `Show confirm password` / `Hide confirm password`; AR `إظهار كلمة المرور` / `إخفاء كلمة المرور` and `إظهار تأكيد كلمة المرور` / `إخفاء تأكيد كلمة المرور`; use `aria-pressed` and/or changing accessible name, `Eye`/`EyeOff` icon state (`aria-hidden`), preserved focus/caret/value, visible focus-visible, logical inline-end placement, and a comfortable hit area.
2. Render the eye as a decorative non-interactive icon (matches the prototype's lack of reaction but is confusing/non-functional; not recommended).
3. Use one shared toggle for both password fields — simpler control count but does not match two independent icons in the verified layout; not recommended.

**Provisional assumption:** Option 1 with provisional accessible labels above.
**Impact:** Password-entry usability/security, accessibility names/localization, and icon behavior.

### D-RF6 — Consent checkbox initial state, semantics, checked visual, and legal-link interaction

**Verified fact:** All 8 Register frames show an **empty** 20×20 checkbox with 6px radius and 1.5px `#3d3d3d` Dark / `#c9c9c2` Light stroke, no fill and no check glyph — i.e. unchecked. No checked state is designed in C1 Register. The prototype checkbox and consent text have **no reactions**. Consent wording is `I agree to the Terms & Conditions and Privacy Policy of Anan Sustainability.` / `أوافق على الشروط والأحكام وسياسة الخصوصية من Anan Sustainability.`

**Options:**
1. **Recommended:** Render a real native `<input type="checkbox">` that is **unchecked by default** to match verified visuals, required for submit per D-RF3, with the full consent text as its associated clickable label (Space toggles; focus-visible visible). Checked visual is provisional/scoped from existing tokens (suggest lime `#d3fe31` fill + dark `#0c0c0c` check in both themes; owner review), no persistence/localStorage before auth. If D-RF4 later approves inline legal links, associate the checkbox with the full sentence while ensuring clicking a link does not toggle the checkbox.
2. Pre-check the checkbox by default — **not recommended:** conflicts with verified unchecked frames and can create consent-by-default concerns.
3. Render a non-interactive/decorative unchecked box — **not recommended:** fake control/inaccessible.
4. Wait for owner/design to supply checked, focus, disabled, and error checkbox visuals plus consent semantics before implementing — blocks interaction/validation.

**Provisional assumption:** Option 1 (native unchecked-by-default checkbox; required; provisional checked/focus style scoped to Register; no persistence).
**Impact:** Legal consent integrity, visual match, accessibility, and form validity.

### D-RF7 — Panel image alt treatment

**Verified fact:** Desktop Panel uses the verified photo as a clipped cover image under a dark gradient overlay with eyebrow, heading, description, and back pill over it; the same image is used in EN and AR and keeps a fixed dark treatment in both themes. Mobile/tablet collapsed composition omits the Panel image. No alt text or image description exists in C1.

**Options:**
1. **Recommended:** Treat the Panel image as decorative (`alt=""`, optionally `aria-hidden` on the decorative wrapper), since the Intro content carries the meaning and the image is atmospheric under a gradient overlay; keeps screen-reader output concise and invents no copy.
2. Owner supplies localized descriptive `alt` (EN and AR) if the image is intended to be informative; implement that copy and apply only on desktop where the Panel is rendered.

**Provisional assumption:** Option 1 (decorative `alt=""`).
**Impact:** Accessibility semantics; option 2 requires owner-supplied localized alt copy.

### D-RF8 — Mobile/tablet Panel handling, derived breakpoint, and asset loading

**Verified fact:** Desktop Form shows the Panel (image/gradient/Intro/pill) beside the Card; Mobile frames (EN 390×1060 / AR 390×1087) have **no Panel**, fold the Panel's eyebrow/heading/description into the top of the Card, and place a plain back row outside/below the Card. Tablet has no Figma reference. `public/images/register/register-panel.webp` is the verified local asset for the desktop Panel; mobile does not display that image.

**Options:**
1. **Recommended:** Follow project responsive conventions and collapse to the verified single-column mobile composition at `max-width: 1099px` (mobile exact at `≤767`; tablet derived `768–1099` uses a centered single-column Card using the folded-intro composition); keep the two-column split only at `≥1100px` with fluid desktop details down to 1440. On `≤1099`, do not render/display the Panel image; hide it with CSS/responsive `sizes` or equivalent so the large image is not unnecessarily downloaded where feasible, without hydration mismatch or layout shift. Keep the verified path `public/images/register/register-panel.webp`; do not create an alternate asset path. Use natural flow; no absolute positioning tied to Figma y-coordinates.
2. Keep the two-column Panel/Card split on tablet down to 768px — **not recommended:** would compress the 560px Panel and 672px Card/field grid (especially Arabic labels/hint/consent) far below measured widths.
3. Wait for owner-supplied Tablet Figma frames before implementing responsive behavior — not necessary under the derived-responsive rule and would block implementation.

**Provisional assumption:** Option 1 (single-column mobile composition at `≤1099`, two-column desktop at `≥1100`, verified asset path retained; mobile avoids unnecessary Panel image download with no layout shift).
**Impact:** Tablet layout fidelity/UX, performance, and responsive acceptance criteria.

### D-RF9 — Form Implementer-owned motion treatment

**Verified fact:** `get_motion_context` on all Register Form frames returns **zero animated nodes**; no Form timeline, hover/focus/active/pressed/expanded motion, or submit transition exists in Figma. The permanent owner animation rule (`AGENTS.md` §8) still requires every section to receive an intentional animation treatment with `prefers-reduced-motion`; missing Figma motion is not a reason to leave Form static.

**Options:**
1. **Recommended:** Give the Form a calm, form-focused entrance distinct from the Hero's verified staggered timeline: opacity + slight vertical translate (e.g. 8–16px) once on entering view, with restrained stagger across Card heading → field rows → hint/consent → submit/sign-in, and optional subtle Panel image scale settle (e.g. 1.03→1) inside its clipped radius. Use CSS keyframes or a minimal client observer with no new dependencies; no looping/autoplay, no pinning/parallax, no horizontal slide, no delayed input interactivity; add scoped accessible hover/focus/active transitions; ensure content is immediately usable and never permanently hidden if animation fails; disable all non-essential motion under `prefers-reduced-motion`; clean up observers/timers.
2. Reuse the Hero's 2-second timeline on Form — **not recommended:** not verified for Form and would make form fields/buttons appear late or hidden unexpectedly.
3. Keep Form static with only native focus/hover — violates the mandatory animation rule; not recommended.
4. Add heavier scroll-scrubbed/pinned Form animation — distracting for data entry and risky for mobile/performance; not recommended.

**Provisional assumption:** Option 1, documented as Implementer-owned motion (not Figma-specified).
**Impact:** Form motion quality/performance/accessibility; no C1 motion fidelity claim may be made.

### Reference — Shared-shell / Register route dependency (not Form-internal)

The Register route candidate `/${locale}/register` does not exist in source at research time and is blocked on the shared-shell route owner decision plus D-RF2/D-RF4. The existing Home route is used for the back control only once approved; concurrent untracked Login/Terms/Privacy work is not modified or assumed approved. This research handoff creates no route, component, or source change.

---

## 12. Acceptance criteria

- [ ] **C1-only coverage:** Form implemented for EN/AR × Desktop/Mobile × Dark/Light from C1 Register frames (`4303:59603`, `4303:59757`, `4303:59889`, `4303:60018`, `4303:77220`, `4303:77374`, `4303:77506`, `4303:77635` and matching prototype duplicates `4255:5057` etc.); no C2/C3 evidence, copy, or assets.
- [ ] **Design System gap compliance (D-RF1):** Form styles are section-scoped direct measurements + semantic tokens in `register-form.module.css`; no new global Input/Form primitives, tokens, or error color invented; no edits to global `Button` CSS; shared `Button` reused with scoped overrides; shared `Button` RTL physical arrow order verified against the AR Submit frame (or corrected through owner-approved shared scope — no Register-only fork).
- [ ] **Desktop structure:** Section background `bg/base`, padding `40px 80px 120px`, VERTICAL gap 56; Layout max-width 1280 gap 48; EN Panel x=0 560×640, Card x=608 672×675; AR Card x=0 672×685, Panel x=720 560×640; Panel radius 32 clipped; Card radius 32, padding 44, gap 20, surface + subtle border; natural heights (do not blindly stretch the 640px Panel or hard-code Card heights).
- [ ] **Desktop Panel:** Verified `register-panel.webp` cover crop (`object-fit: cover`, same image EN/AR, not mirrored); dark gradient overlay `#080808`; Intro 480px wide at x=40, bottom-anchored (EN y≈363 / AR y≈386), VERTICAL gap 16; exact eyebrow/heading/description; EN heading Archivo Black Italic 48/0.92, AR Alexandria Black 48/1.25; fixed dark Panel treatment in **both** themes (`#d4ff30` eyebrow, `#fcfcfc` heading, `#d9d9d9` description); back pill EN 158×55 (`←` + `Back to home`, Roboto Bold 16/1.5) / AR 178×57 (`العودة للرئيسية` + `→`, Readex Pro SemiBold 15/1.65 and 16/1.65), padding 14/22, gap 10, radius 999, 1.5px white 60% **inside** stroke, fixed white text/arrow; physical order/alignment and destination per D-RF4.
- [ ] **Mobile structure:** At 390 reference: section padding `8px 20px 64px`, gap 28, Layout width 350 gap 24; Card 350 wide, padding 22, gap 16, radius 32, surface + border; **no Panel/image/gradient/pill**; Card contains folded intro (eyebrow/heading/description) + single-column fields full width 304 + hint + consent + submit + sign-in; natural height (Figma reference EN 936 / AR 961, grows with wrapping/errors); plain back row **outside/below Card** with no pill/border/background (EN left aligned `←` + `Back to home`, Roboto Bold 16/1.5 arrow + 15/1.5 label, `text/primary`; AR right aligned `العودة للرئيسية` + `→`, Readex Pro SemiBold 15/1.65 + 16/1.65, `text/primary`) and destination per D-RF4.
- [ ] **Mobile folded intro:** EN eyebrow `• — MEMBER ACCESS` Space Grotesk Medium 13/1.5 tracking +16% `accent/text`, heading `CREATE ACCOUNT` Archivo Black Italic 28/0.92 `text/primary`, description Roboto Regular 15/1.5 `text/secondary`; AR eyebrow `• — دخول الأعضاء` Readex Pro Medium 13/1.65 tracking 0 `accent/text`, heading `إنشاء حساب` Alexandria Black 28/1.25 `text/primary`, description Readex Pro Regular 15/1.65 `text/secondary`; no duplicate desktop Card heading on mobile.
- [ ] **Exact copy (EN/AR):** All §3.1 strings exact including punctuation, brand `Anan Sustainability`, phone `+966 5X XXX XXXX`, email `you@example.com`, eight bullets `••••••••`, hint text including Latin digit `8`/Arabic comma, consent sentence including `Terms & Conditions` / `Privacy Policy` / `الشروط والأحكام وسياسة الخصوصية`, submit `Create account` / `إنشاء حساب`, sign-in `Already have an account?` / `Sign in` and `لديك حساب بالفعل؟` / `تسجيل الدخول`, back copy; arrows per control and locale: EN back `←`, EN submit `→`; AR back `→`, AR submit `←`.
- [ ] **Desktop Card anatomy/typography:** Card heading EN Archivo Black Italic 30/0.92 / AR Alexandria Black 30/1.25 in `text/primary` (Dark `#fcfcfc`, Light `#0c0c0c`); labels Roboto Medium 14/1.5 / Readex Pro Medium 14/1.65; rows 582px content width, gap 14; inputs 284×55 EN / 284×57 AR; Row 1 EN Full name left + Phone right, AR visual left→right Phone (x=0) + Full name (x=298) matching logical Full name right → Phone left; Row 2 Email full width 582; Row 3 EN Password left + Confirm password right, AR visual left→right Confirm (x=0) + Password (x=298); labels visible and aligned; padding 44/gap 20; no clipping or overflow.
- [ ] **Field visuals, behavior, and values:** Inputs start empty (placeholders/masked bullets are not values), real native `<input>` elements with explicit visible `<label htmlFor>` above each field and matching `id`s; input fill `bg/elevated` (`#1f1f1f` Dark / `#eaeae5` Light), border 1px `border/strong` (`#3d3d3d` / `#c9c9c2`), radius 16, padding 15/18, heights 55px EN / 57px AR; text Roboto Regular 15/1.5 / Readex Pro Regular 15/1.65; placeholder/masked/eye `text/muted` (`#8a8a8a` / `#6b6b6b`); appropriate native types (`text`, `tel`, `email`, `password`), labels in §3.1; no placeholder-only labeling; accessible focus/filled/hover/error states per D-RF1/D-RF3.
- [ ] **Password visibility controls:** Independent real `<button type="button">` per password field at inline-end (EN right x=247 desktop / x=267 mobile; AR left x=19); 18×18 eye glyph from existing icon/inline SVG, decorative icon `aria-hidden`, token-colored; toggles its own field independently between `password`/`text`, preserving value/focus/caret without submitting or toggling the other field; provisional localized accessible labels + `aria-pressed` + Eye/EyeOff state per D-RF5; input padding prevents overlap with icon; masked placeholder is visual and never a prefilled value; comfortable hit area.
- [ ] **Hint banner:** Desktop 582×64 EN / 582×45 AR; mobile 304×84 EN / 304×66 AR; radius 14, fill `bg/elevated`, padding 12/14, gap 10; lock icon 16×16 at inline-start (EN x=14 desktop/mobile; AR x=552 desktop / x=274 mobile), stroke `accent/text` (`#d3fe31` Dark / `#0052cc` Light); text 13px Roboto Regular 1.5 / Readex Pro Regular 1.65, `text/secondary`, exact copy, wraps without clipping (3 lines mobile EN/AR reference), associated via `aria-describedby` where appropriate.
- [ ] **Consent checkbox row:** Desktop 582×21 EN / 582×23 AR; mobile 304×42 EN / 304×46 AR; gap 10; real native `<input type="checkbox">` 20×20, radius 6, 1.5px border `border/strong`, unchecked default with empty visual matching frames; wrapping label text 14px Roboto Regular 1.5 / Readex Pro Regular 1.65 `text/secondary`; full row clickable/toggles, Space operable, focus-visible; EN box inline-start left / text right, AR text left / box inline-start right (x=562 desktop / x=284 mobile); checked visual provisional scoped per D-RF6; required validation per D-RF3; legal links behavior per D-RF4.
- [ ] **Submit button:** Shared `Button` reused (`type="submit"`, `label`, `direction`, `className`), no global `Button` changes; full width 582 desktop / 304 mobile; height 59 EN / 62 AR; padding 16/26, gap 10, radius 999, fill lime `#d3fe31` both themes, dark `#0c0c0c` label/arrow; EN Roboto Bold 16/1.5 + 18/1.5 `→`; AR Readex Pro SemiBold 16/1.65 + 18/1.65 `←` with physical order matching verified AR frame; visible high-contrast focus ring on lime; disabled/busy states and honest status per D-RF2/D-RF3 (no fake auth).
- [ ] **Sign-in row:** Centered, width 582 desktop / 304 mobile, height 21 EN / 23 AR, gap 6; exact question + accent link; EN question then link; AR visual link left (x≈177.5 desktop / x≈38.5 mobile) + question right (x≈278.5 / x≈139.5) matching logical RTL reading `لديك حساب بالفعل؟` → `تسجيل الدخول`; link accent `accent/text` (`#d3fe31` Dark / `#0052cc` Light); real keyboard-accessible link/control per D-RF4; no dead `href="#"`.
- [ ] **Dark/Light theme pairs:** Section bg `bg/base`; Card fill `bg/surface` + border `border/subtle`; primary text/labels/input text/mobile back row `text/primary`; input/hint fill `bg/elevated`; input/checkbox border `border/strong`; placeholders/masked/eye `text/muted`; hint/consent/sign-in question `text/secondary`; hint lock + sign-in link + mobile folded eyebrow in `accent/text`; Submit bg `#d3fe31` and text/arrow `#0c0c0c` fixed both themes; desktop Panel image/gradient/Intro/pill fixed dark both themes; EN/AR × Dark/Light tested independently.
- [ ] **Prototype interaction fidelity & safety:** Sign-in prototype destinations (Login frames matching locale/viewport/theme) acknowledged, Submit→Home treated as prototype demo only and not implemented as successful registration, Back/eye/checkbox/Terms-Privacy no-reaction facts documented; behavior governed by D-RF4/D-RF5/D-RF6/D-RF2; no real auth/session/token/localStorage/network without owner approval; honest status messaging; no fake routes/success/redirects; no C2/C3 interactions.
- [ ] **Validation and accessibility:** Inline localized errors + `aria-invalid` + `aria-describedby` per D-RF3; focus moves to first invalid field on submit; form-level live region (`role="status"` or equivalent) announces honest outcome; no color-only errors (text/icon present); Enter submits from fields; keyboard/tab order matches visual reading order in EN/AR desktop/mobile; visible focus-visible retained on all controls including dark fixed Panel pill and lime submit; accessible names for icon-only eyes; semantic landmarks/one page `<h1>` (Hero) + section-level Form headings with duplicate desktop `CREATE ACCOUNT` handled coherently; reduced motion supported; no focus traps.
- [ ] **Motion (Implementer-owned, D-RF9):** Form has intentional non-static entrance distinct from Hero; opacity/vertical transform-based, restrained stagger; no looping/autoplay/pinning/parallax/horizontal slide; form controls immediately interactive, typed text never animated; content visible/useful if animation/CSS fails; `prefers-reduced-motion` disables all non-essential motion and transitions; observers/timers cleaned up; no hydration mismatch/CLS/console errors; no new animation dependency; no false claim of Figma Form motion.
- [ ] **Assets:** Desktop Panel uses only verified local `public/images/register/register-panel.webp` (WebP 1536×1024, 212,510 bytes, SHA-256 `766f8b61f72078e50d01e3364541a477efe995547f7f210d9e831ac6aa6f7927`), cover crop in 560×640 radius-32 clipped slot, decorative alt per D-RF7, guarded if missing; collapsed mobile/tablet composition does not display/download the unnecessary large image where feasible without CLS; not swapped with `public/images/login/login-panel.webp`; no runtime Figma URLs; no external runtime hotlinks; no missing asset.
- [ ] **Responsive:** EN/AR × Dark/Light at 320/360/375/390/414/768/820/1024/1100/1280/1366/1440/1920+; no horizontal scroll, overlap, clipped text/Arabic glyphs, or hidden controls; exact mobile composition `≤767`; derived single-column tablet `768–1099`; fluid two-column desktop `1100–1439` without cramped rows (check Arabic); centered wide layout; `min-width: 0`, wrapping, natural growth for validation/status; Panel hidden at `≤1099`; Hero Marquee pushes Form naturally (no absolute Figma y-coordinates, no negative-margin compensation); form stays usable with errors/status.
- [ ] **RTL:** `dir="rtl"`/logical CSS; AR desktop Panel right/Card left; AR row order verified against Figma (Row 1 visual left→right Phone + Full name; Row 3 Confirm + Password; mobile stack Full name → Phone → Email → Password → Confirm top-to-bottom); AR headings/labels/descriptions/hint/consent/inputs right aligned; eye at inline-end left, masked bullets right; hint lock right/text left; checkbox text left/box right; submit arrow `←` left of label; back controls label left + `→` right in pill and mobile row; sign-in link left/question right; bidi-safe `Anan Sustainability.` / `you@example.com` / `+966 5X XXX XXXX` / Arabic hint digit `8`; image not flipped; AR Desktop and Mobile separately verified in Dark/Light; EN unaffected.
- [ ] **Shared shell and scope:** `Navbar`, `GlobalCTA`, `SiteFooter` mounted only via `src/app/[locale]/layout.tsx` (present once, no duplicates inside Form/page); Register Hero's mandatory shared `Marquee` reuse untouched and not duplicated in Form; `src/hooks/use-horizontal-drag.ts` not imported and no custom drag logic (not applicable); no modifications to approved/shared sections, `globals.css` tokens, shared Marquee/Button/Navbar/Footer, dependencies/config/lockfiles, or concurrent untracked owner work; no preview/demo/fake routes; no C2/C3 assets or evidence.
- [ ] **Verification evidence:** Run `npm run lint`, `npx tsc --noEmit`, `npm run build` and record exact results (honest environment failures); browser/manual QA across widths/locales/themes covering keyboard/typing/caret/bidi, validation/status, reduced-motion on/off, animation cleanup, Panel crop/guard, overflow, console/hydration; confirm shared shell once, Marquee inside Hero, Form flows after Hero; owner resolves D-RF1–D-RF9 and shared-shell/Register route dependencies before acceptance.
