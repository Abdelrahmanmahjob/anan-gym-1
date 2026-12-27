# C1 Forgot Password — 02 Form Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, dependency, or Figma mutations; only the verified research asset listed in §7 was added under `public/images/forgot-password/` plus the two handoff files under `research/forgot-password/`).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-27.
**Handoff status:** Complete for research and verified asset. Implementation remains blocked on the owner decisions in §11 because C1 has **no form component set** and does not specify Forgot Password validation, error, loading, disabled, success, or password-reset/auth behavior; the route and shared `GlobalCTA` integration are also open. The verified visual specification from the Forgot Password Hi-Fi frames is complete below.

**Authoritative rules:** `AGENTS.md` and `DESIGN_SYSTEM.md`. The global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must never be re-created inside Forgot Password. Forgot Password Form has **no horizontal drag** interaction; `src/hooks/use-horizontal-drag.ts` is not applicable and no custom drag logic may be added. Every section requires intentional animation with reduced-motion support; Figma provides no Form motion timeline, so Form motion is Implementer-owned (§6.4). No Concept 2/3 evidence, copy, or assets were inspected or used.

**Authoritative Design System gap:** `DESIGN_SYSTEM.md` §6 ("Forms and inputs") and §12 item 4 state that **no C1 input/select/checkbox/validation/form component set exists** and no form styles/tokens should be invented. `AGENTS.md` §12 records the same open item; `src/app/globals.css` has no error/danger color token. The Form specs below are verified **direct page-level Hi-Fi frame measurements**, not a Design System component set or global tokens; see D-RFF1.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **Forgot Password** page, **`02 Form`** section only, across all 8 variants: EN/AR × Desktop (1440) / Mobile (390) × Dark / Light. Hi-Fi pages `2:11` (EN) and `2:12` (AR); prototype page `48:2`.
- Desktop two-column composition (image/intro Panel + form Card; AR order Card left / Panel right), mobile single Card composition with folded intro and below-Card back row; single Email field; placeholder; submit button; footer prompt/link; Panel gradient and back pill; mobile plain back row; exact EN/AR copy; Dark/Light token mapping plus fixed-dark Panel treatment; prototype reactions; absence of Form motion data; responsive/RTL plan; accessibility requirements; asset verification; and owner decisions.
- Verified local Panel image asset `public/images/forgot-password/forgot-password-panel.webp`.

### 1.2 Out of scope

- Forgot Password `01 Hero` — separate handoff `research/forgot-password/forgot-password-hero.md` (including mandatory shared Marquee integration inside Hero and verified Hero motion timeline). Note: Hero's mandatory Marquee extension increases Hero section height and therefore shifts Form's vertical start position relative to the raw Figma frame; Form flows naturally after Hero and must not compensate with negative margins.
- Shared `00 Header`, `GlobalCTA`, and `Footer` — layout-managed. The C1 Forgot Password frame shows `Header → Hero → Form → Footer` with no separate GlobalCTA band, but the permanent shared-layout rule still mounts `RouteGlobalCTA` around `GlobalCTA` once before Footer on every page; do not add or remove shell elements inside Form. Current `src/components/layout/route-global-cta.tsx` suppresses `GlobalCTA` only for `/login` and `/register`; see D-RFF5.
- Actual password-reset backend/email delivery/auth/session implementation, credential handling, new credentials, real email sending, and Login/Home pages — Form controls may target those flows only after owner decisions; do not create or design those pages here.
- Shared `Button`/design-system changes, shared Marquee or Navbar/Footer changes; no horizontal drag hook; no preview/demo routes; no source implementation or route creation in this research task; no Figma mutations; no Concept 2/3.

### 1.3 Evidence method and constraints

- Figma MCP `use_figma` read-only queries for exact node trees, bounds, fills/strokes, typography, variable bindings, radii, prototype reactions, and Light-theme node verification.
- All 8 prototype frames were checked for reactions; all Form sections were checked with `get_motion_context` — every Form frame returns **zero animated nodes** / no timeline.
- Figma `download_assets` / `get_screenshot` were unavailable with view-only access ("Looks like you don't have edit access to this file"). The Panel image fill's official C1 `imageHash` `97b984e7f8958deecedaf47c1fe3627dec0292d1` was verified through `getImageByHash` (PNG 1024×1024, 8-bit RGB, 1,595,237 bytes) and matched to the verified byte-identical local WebP `public/images/blog/blog-post/recent-post-workout.webp`; it was copied byte-for-byte to `public/images/forgot-password/forgot-password-panel.webp`; metadata/hash verified with Node `sharp` and SHA-256 (see §7).
- Dark/Light geometry and copy parity verified for all 4 locale/viewport pairs; theme differences are color bindings only (see §4), except the desktop Panel which keeps a fixed dark treatment in both themes. Light Form internal node IDs were not individually captured; structure mirrors Dark and bound variables were verified.
- Prototype vs Hi-Fi parity verified: all 16 Hero/Form comparisons showed zero geometry/copy differences ignoring root x/y and node IDs. Prototype duplicates use their own node IDs (listed in §1.4).

### 1.4 Hi-Fi page and Form frame table (all 8 variants)

| Locale / viewport / theme | Hi-Fi root frame (size) | `02 Form` frame | Form size | Form y in root | Layout / Panel / Card |
| --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:60254` (1440×1846) | `4303:60296` | 1440×800 | y=480 | Layout `4303:60297`; Panel `4303:60298` (left, x=0); Card `4303:60307` (right, x=608) |
| EN Desktop Light | `4303:60378` (1440×1846) | `4303:60420` | 1440×800 | y=480 | Same structure/Light tokens; Panel fixed dark |
| EN Mobile Dark | `4303:60502` (390×1876.8) | `4303:60522` | 390×590 | y=343 | Layout `4303:60523`; Card `4303:60524` only; back row `4303:60541` |
| EN Mobile Light | `4303:60601` (390×1876.8) | `4303:60621` | 390×590 | y=343 | Same structure/Light tokens; Card contains folded intro; no Panel |
| AR Desktop Dark | `4303:77871` (1440×1919) | `4303:77913` | 1440×800 | y=537 | Layout `4303:77914`; Card `4303:77915` (left, x=0); Panel `4303:77930` (right, x=720) |
| AR Desktop Light | `4303:77995` (1440×1919) | `4303:78037` | 1440×800 | y=537 | Same structure/Light tokens; Panel fixed dark |
| AR Mobile Dark | `4303:78119` (390×1970.8) | `4303:78139` | 390×593 | y=376 | Layout `4303:78140`; Card `4303:78141` only; back row `4303:78158` |
| AR Mobile Light | `4303:78218` (390×1970.8) | `4303:78238` | 390×593 | y=376 | Same structure/Light tokens; Card contains folded intro; no Panel |

**Hi-Fi section wrapper frames:** EN `4303:60253`; AR `4303:77870`.

**Prototype duplicates matching these variants (page `48:2`):**

| Locale / viewport / theme | Prototype root | Hero frame | Form frame |
| --- | --- | --- | --- |
| EN Desktop Dark | `4255:5637` | `4255:5677` | `4255:5689` |
| EN Desktop Light | `4255:5787` | `4255:5817` | `4255:5829` |
| EN Mobile Dark | `4255:5917` | `4255:5936` | `4255:5947` |
| EN Mobile Light | `4255:6043` | `4255:6052` | `4255:6063` |
| AR Desktop Dark | `4255:12190` | `4255:12230` | `4255:12242` |
| AR Desktop Light | `4255:12340` | `4255:12370` | `4255:12382` |
| AR Mobile Dark | `4255:12470` | `4255:12489` | `4255:12500` |
| AR Mobile Light | `4255:12608` | `4255:12617` | `4255:12628` |

**Prototype section wrappers:** EN `4255:5636`; AR `4255:12189`. Prototype form geometry/copy matches the Hi-Fi forms.

### 1.5 Internal Form node structure (Dark frames; Light mirrors structure)

All positions below are direct Figma measurements at the specified reference width. Child x/y coordinates are relative to the named parent unless stated as root y.

#### EN Desktop Dark `4303:60296` (1440×800 at root y=480)

- Frame `4303:60296`: VERTICAL auto-layout, gap 56, padding 40 top / 80 inline / 120 bottom, fill `bg/base`; Layout `4303:60297` is its only child.
- Layout `4303:60297` (1280×640 at x=80, y=40): HORIZONTAL auto-layout, gap 48.
  - **Panel `4303:60298`** (x=0, 560×640, radius 32, image fill `97b984e7...`, clipped): gradient overlay Rectangle `4303:60299`; Intro `4303:60300` (x=40, y=337, 480×263, VERTICAL gap 16):
    - Eyebrow `4303:60301` (161×20): `• — MEMBER ACCESS`; fixed `#d4ff30`.
    - Heading `4303:60302` (480×88 at y=48): `FORGOT PASSWORD`; Archivo Black Italic 48/92%, fixed `#fcfcfc`.
    - Description `4303:60303` (0,140,480×52): `Enter your email and we will send a link to choose a new password.`; Roboto Regular 17/150%, fixed `#d9d9d9`.
    - Back pill frame `4303:60304` (0,208,158×55, HORIZONTAL gap 10, padding 14/22, radius 999, 1.5px inside stroke white 60%, transparent fill): arrow `4303:60305` (24,16,8×24) `←` + label `4303:60306` (42,16,93×23) `Back to home` Roboto Bold 15/150%, fixed `#ffffff`.
  - **Card `4303:60307`** (x=608, 672×640, radius 32, padding 44, VERTICAL gap 20, fill `bg/surface`, border 1px `border/subtle`):
    - Title `4303:60308` (45,45,582×28): `FORGOT PASSWORD`; Archivo Black Italic 30/92%, `text/primary`.
    - Description frame `4303:60309` (45,93,582×21): text `4303:60310`: `Enter the email address for your account and we will send a password reset link.`; Roboto Regular 14/150%, `text/secondary`.
    - Fields `4303:60311` (45,134,582×84) → Field `4303:60312` (0,0,582×84): label `Email` `4303:60313` (0,0,35×21), Roboto Medium 14/150% `text/primary`; Input `4303:60314` (0,29,582×55), radius 16, fill `bg/elevated`, border 1px `border/strong`, padding 15/18, HORIZONTAL SPACE_BETWEEN/CENTER; placeholder `you@example.com` `4303:60315` (19,16,128×23), Roboto Regular 15/150% `text/muted`, LEFT.
    - Submit Button `4303:60316` (45,238,582×59, radius 999, fill `accent/lime`, padding 16/26, gap 10, HORIZONTAL CENTER/CENTER): label `Send reset link` `4303:60317` (228,18,108×24), Roboto Bold 16/150% `accent/on-lime`; arrow `4303:60318` (346,16,8×27) `→`, Roboto Bold 18/150% `#0c0c0c`.
    - Footer frame `4303:60319` (45,317,582×21, HORIZONTAL CENTER/CENTER gap 6): prompt `Remember it?` `4303:60320` (204,0,87×21), Roboto Regular 14/150% `text/secondary`; link `Back to login` `4303:60321` (297,0,82×21), Roboto Bold 14/150% `accent/text`.

#### EN Mobile Dark `4303:60522` (390×590 at root y=343)

- Frame `4303:60522`: VERTICAL auto-layout, gap 28, padding 8 top / 20 inline / 64 bottom, fill `bg/base`; children are Layout `4303:60523` and back row `4303:60541` (no Panel).
- Layout `4303:60523` (350×466 at x=20, y=8): VERTICAL auto-layout, gap 24.
  - **Card `4303:60524`** (0,0,350×466, radius 32, padding 22, VERTICAL gap 16, fill `bg/surface`, border 1px `border/subtle`):
    - Eyebrow `4303:60525` (23,23,161×20): `• — MEMBER ACCESS`; Space Grotesk Medium 13/150%, tracking +16%, **token `accent/text`** (Dark `#d3fe31` / Light `#0052cc`).
    - Folded heading `4303:60526` (23,59,304×52): `FORGOT PASSWORD`; Archivo Black Italic 28/92%, `text/primary`.
    - Folded description `4303:60527` (23,127,304×46): `Enter your email and we will send a link to choose a new password.`; Roboto Regular 15/150%, `text/secondary`.
    - Instruction frame `4303:60528` (23,189,304×42): text `4303:60529`: `Enter the email address for your account and we will send a password reset link.`; Roboto Regular 14/150%, `text/secondary`.
    - Fields `4303:60530` (23,247,304×84) → Field `4303:60531`: label `Email` `4303:60532` (0,0,35×21); Input `4303:60533` (0,29,304×55) matching desktop styling; placeholder `you@example.com` `4303:60534` (19,16), Roboto Regular 15/150% `text/muted`.
    - Submit Button `4303:60535` (23,347,304×59): label `Send reset link` `4303:60536` (89,18) + arrow `→` `4303:60537` (207,16); same button styles as desktop.
    - Footer frame `4303:60538` (23,422,304×21, centered gap 6): `Remember it?` `4303:60539` (65,0) + `Back to login` `4303:60540` (158,0); same fonts/tokens as desktop.
- **Plain back row `4303:60541`** (20,502,109×24, HORIZONTAL gap 8, centered, outside Layout/Card): arrow `←` `4303:60542` (0,0,8×24) + label `Back to home` `4303:60543` (16,1,93×23); both Roboto Bold (`text/primary`); no pill, border, or background.

#### AR Desktop Dark `4303:77913` (1440×800 at root y=537)

- Frame `4303:77913`: VERTICAL auto-layout, gap 56, padding 40 top / 80 inline / 120 bottom, fill `bg/base`, counter-axis right (`MAX`).
- Layout `4303:77914` (1280×640 at x=80, y=40): HORIZONTAL auto-layout, gap 48; visual children left→right: Card first (`x=0`), Panel second (`x=720`).
  - **Card `4303:77915`** (x=0, 672×640, radius 32, padding 44, VERTICAL gap 20, fill `bg/surface`, border 1px `border/subtle`, counter-axis right):
    - Title `4303:77916` (45,45,582×38): `نسيت كلمة المرور`; Alexandria Black 30/125%, `text/primary`, RIGHT.
    - Description frame `4303:77917` (45,103,582×23): text `4303:77918`: `أدخل البريد الإلكتروني لحسابك وسنرسل رابط إعادة تعيين كلمة المرور.`; Readex Pro Regular 14/165%, `text/secondary`, RIGHT.
    - Fields `4303:77919` (45,146,582×88) → Field `4303:77920` (582×88, counter-axis right): label `البريد الإلكتروني` `4303:77921` (484,0,98×23), Readex Pro Medium 14/165% `text/primary`, RIGHT; Input `4303:77922` (0,31,582×57), radius 16, fill `bg/elevated`, border 1px `border/strong`, padding 15/18; placeholder `you@example.com` `4303:77923` (19,16,137×25), Readex Pro Regular 15/165% `text/muted` (metadata align RIGHT, but auto-width box begins at x=19 from the input's left edge — see §3/§9).
    - Submit Button `4303:77924` (45,254,582×62, radius 999, fill `accent/lime`, padding 16/26, gap 10, centered): arrow `←` `4303:77925` (231,16,18×30), Readex Pro SemiBold 18/165%, `accent/on-lime`; label `إرسال الرابط` `4303:77926` (259,18,92×26), Readex Pro SemiBold 16/165%, `accent/on-lime`. Visual order: arrow at x=231 left of label at x=259.
    - Footer frame `4303:77927` (45,336,582×23, centered gap 6): visual children left→right: link `العودة لتسجيل الدخول` `4303:77928` (192,0,143×23, Readex Pro SemiBold 14/165%, `accent/text`) at left, prompt `تذكرتها؟` `4303:77929` (341,0,50×23, Readex Pro Regular 14/165%, `text/secondary`) at right. Logical RTL order is prompt then link.
  - **Panel `4303:77930`** (x=720, 560×640, radius 32, image fill `97b984e7...`, clipped): gradient Rectangle `4303:77931`; Intro `4303:77932` (x=40, y=358, 480×242, VERTICAL gap 16, counter-axis right):
    - Eyebrow `4303:77933` (379,0,101×21): `• — دخول الأعضاء`; Readex Pro Medium 13/165%, tracking 0, fixed `#d4ff30`, RIGHT.
    - Heading `4303:77934` (0,37,480×60): `نسيت كلمة المرور`; Alexandria Black 48/125%, fixed `#fcfcfc`, RIGHT.
    - Description `4303:77935` (0,113,480×56): `أدخل بريدك الإلكتروني وسنرسل لك رابطًا لاختيار كلمة مرور جديدة.`; Readex Pro Regular 17/165%, fixed `#d9d9d9`, RIGHT.
    - Back pill frame `4303:77936` (302,185,178×57, HORIZONTAL gap 10, padding 14/22, radius 999, 1.5px inside stroke white 60%, transparent fill): label `العودة للرئيسية` `4303:77937` (23.5,16,105×25) Readex Pro SemiBold 15/165%, fixed `#ffffff`; arrow `→` `4303:77938` (138.5,16,16×26) Readex Pro SemiBold 16/165%, fixed `#ffffff`. Visual order: label left of arrow; arrow is on the right of the label.

#### AR Mobile Dark `4303:78139` (390×593 at root y=376)

- Frame `4303:78139`: VERTICAL auto-layout, gap 28, padding 8 top / 20 inline / 64 bottom, fill `bg/base`, counter-axis right (`MAX`); children are Layout `4303:78140` and back row `4303:78158` (no Panel).
- Layout `4303:78140` (350×467 at x=20, y=8): VERTICAL auto-layout, gap 24, counter-axis right.
  - **Card `4303:78141`** (0,0,350×467, radius 32, padding 22, VERTICAL gap 16, fill `bg/surface`, border 1px `border/subtle`, counter-axis right):
    - Eyebrow `4303:78142` (226,23,101×21): `• — دخول الأعضاء`; Readex Pro Medium 13/165%, tracking 0, **token `accent/text`**, RIGHT.
    - Folded heading `4303:78143` (23,60,304×35): `نسيت كلمة المرور`; Alexandria Black 28/125%, `text/primary`, RIGHT.
    - Folded description `4303:78144` (23,111,304×50): `أدخل بريدك الإلكتروني وسنرسل لك رابطًا لاختيار كلمة مرور جديدة.`; Readex Pro Regular 15/165%, `text/secondary`, RIGHT.
    - Instruction frame `4303:78145` (23,177,304×46): text `4303:78146`: `أدخل البريد الإلكتروني لحسابك وسنرسل رابط إعادة تعيين كلمة المرور.`; Readex Pro Regular 14/165%, `text/secondary`, RIGHT.
    - Fields `4303:78147` (23,239,304×88) → Field `4303:78148`: label `البريد الإلكتروني` `4303:78149` (206,0,98×23), Readex Pro Medium 14/165% `text/primary`; Input `4303:78150` (0,31,304×57) matching desktop styling; placeholder `you@example.com` `4303:78151` (19,16,137×25), Readex Pro Regular 15/165% `text/muted`.
    - Submit Button `4303:78152` (23,343,304×62): arrow `←` `4303:78153` (92,16,18×30) + label `إرسال الرابط` `4303:78154` (120,18,92×26); same AR button styling as desktop; arrow left of label.
    - Footer frame `4303:78155` (23,421,304×23, centered gap 6): visual children left→right: link `العودة لتسجيل الدخول` `4303:78156` (53,0,143×23) left, prompt `تذكرتها؟` `4303:78157` (202,0,50×23) right; logical RTL order prompt then link.
- **Plain back row `4303:78158`** (241,503,129×26, HORIZONTAL gap 8, right aligned, outside Layout/Card): label `العودة للرئيسية` `4303:78159` (0,1,105×25) Readex Pro SemiBold 15/165%, `text/primary`; arrow `→` `4303:78160` (113,0,16×26) Readex Pro SemiBold 16/165%, `text/primary`, right of label; no pill, border, or background.

**Known Light frames:** EN Desktop Light Form `4303:60420`; EN Mobile Light Form `4303:60621`; AR Desktop Light Form `4303:78037`; AR Mobile Light Form `4303:78238`. Light structure mirrors Dark; colors follow §4.

---

## 2. Desktop and Mobile specifications

All values are **direct Figma measurements** unless explicitly identified as a Figma Variable/token. Exact copy strings are in §3.1.

### 2.1 Desktop (1440px)

| Property | EN Desktop Dark `4303:60296` / Light `4303:60420` | AR Desktop Dark `4303:77913` / Light `4303:78037` |
| --- | --- | --- |
| Section frame | 1440×800 at root y=480; VERTICAL auto-layout, gap 56, padding 40 top / 80 inline / 120 bottom; background `bg/base`; counter-axis start/left | 1440×800 at root y=537; VERTICAL auto-layout, gap 56, padding 40 top / 80 inline / 120 bottom; background `bg/base`; counter-axis right |
| Layout | 1280×640 at (80, 40); HORIZONTAL auto-layout, gap 48; Panel left x=0 (560×640), Card right x=608 (672×640) | 1280×640 at (80, 40); HORIZONTAL auto-layout, gap 48; **Card left x=0 (672×640), Panel right x=720 (560×640)** |
| Panel | 560×640, radius 32, image fill cover `97b984e7f8958deecedaf47c1fe3627dec0292d1` clipped; gradient overlay `4303:60299` / AR `4303:77931`; fixed dark treatment in both themes; height equals Card 640 | Same 560×640 panel, radius 32, image/gradient, fixed dark in both themes; Intro content right aligned |
| Panel gradient | `GRADIENT_LINEAR`, visible, opacity 1, normal blend, transform `[[0,1,0],[-1,0,1]]`; stops `#080808` alpha 0.20 at position 0 → `#080808` alpha 0.95 at position 1. CSS derivation to verify visually: `linear-gradient(180deg, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.95) 100%)` | Same gradient stops/transform |
| Panel Intro | 480×263 at x=40, y=337; VERTICAL gap 16; 40px bottom inset (`337+263=600` within 640 Panel). Bottom-anchored within 40px Panel inset; natural height | 480×242 at x=40, y=358; VERTICAL gap 16; 40px bottom inset (`358+242=600`); right aligned; natural height |
| Panel eyebrow | `• — MEMBER ACCESS` `4303:60301` 161×20; Space Grotesk Medium 13px/150%, tracking +16%; fixed `#d4ff30` | `• — دخول الأعضاء` `4303:77933` 101×21; Readex Pro Medium 13px/165%, tracking 0; fixed `#d4ff30`; right aligned |
| Panel heading | `FORGOT PASSWORD` `4303:60302` 480×88 (wraps 2 lines at 48px); Archivo Black Italic 48px/92%; fixed `#fcfcfc` | `نسيت كلمة المرور` `4303:77934` 480×60; Alexandria Black 48px/125%; fixed `#fcfcfc`; right aligned |
| Panel description | `Enter your email and we will send a link to choose a new password.` `4303:60303` 480×52 (2 lines); Roboto Regular 17px/150%; fixed `#d9d9d9` | `أدخل بريدك الإلكتروني وسنرسل لك رابطًا لاختيار كلمة مرور جديدة.` `4303:77935` 480×56 (2 lines); Readex Pro Regular 17px/165%; fixed `#d9d9d9`; right aligned |
| Panel back pill | `4303:60304` 158×55 at Intro y=208; HORIZONTAL gap 10; padding 14/22; radius 999; transparent fill; 1.5px **inside** stroke `#ffffff` at 60% opacity; arrow `←` `4303:60305` (24,16,8×24) left + `Back to home` `4303:60306` (42,16,93×23) right; label Roboto Bold 15px/150%, arrow Roboto Bold 16px/150%; both fixed `#ffffff` | `4303:77936` 178×57 at Intro x=302, y=185; gap 10; padding 14/22; radius 999; transparent fill; 1.5px inside stroke white 60%; `العودة للرئيسية` `4303:77937` (23.5,16,105×25) Readex Pro SemiBold 15px/165% left of arrow `→` `4303:77938` (138.5,16,16×26) Readex Pro SemiBold 16px/165%; fixed `#ffffff` |
| Card | `4303:60307` 672×640 at x=608, radius 32, padding 44, VERTICAL gap 20, fill `bg/surface`, border 1px `border/subtle`; left aligned | `4303:77915` 672×640 at x=0, radius 32, padding 44, VERTICAL gap 20, fill `bg/surface`, border 1px `border/subtle`; right aligned |
| Card heading | `FORGOT PASSWORD` `4303:60308` 582×28 at (45,45); Archivo Black Italic 30px/92%; `text/primary` | `نسيت كلمة المرور` `4303:77916` 582×38 at (45,45); Alexandria Black 30px/125%; `text/primary`; right aligned |
| Card description | Frame `4303:60309` at (45,93) 582×21; `4303:60310`: `Enter the email address for your account and we will send a password reset link.`; Roboto Regular 14px/150%; `text/secondary` | Frame `4303:77917` at (45,103) 582×23; `4303:77918`: `أدخل البريد الإلكتروني لحسابك وسنرسل رابط إعادة تعيين كلمة المرور.`; Readex Pro Regular 14px/165%; `text/secondary`; right aligned |
| Email field | Fields `4303:60311` at (45,134) 582×84 → Field `4303:60312` 582×84; label `Email` `4303:60313` 35×21 at y=0; input `4303:60314` 582×55 at y=29; label→input visual gap 8px; placeholder `you@example.com` `4303:60315` (19,16,128×23) | Fields `4303:77919` at (45,146) 582×88 → Field `4303:77920` 582×88; label `البريد الإلكتروني` `4303:77921` at x=484,y=0, 98×23; input `4303:77922` 582×57 at y=31; label→input visual gap 8px; placeholder `you@example.com` `4303:77923` (19,16,137×25) |
| Labels | Roboto Medium 14px/150%, `text/primary`; LEFT | Readex Pro Medium 14px/165%, `text/primary`; RIGHT |
| Inputs | Height 55px; padding 15px 18px; radius 16; fill `bg/elevated`; border 1px `border/strong`; HORIZONTAL SPACE_BETWEEN / CENTER; placeholder Roboto Regular 15px/150%, `text/muted`, LEFT at x=19 | Height 57px; padding 15px 18px; radius 16; fill `bg/elevated`; border 1px `border/strong`; HORIZONTAL SPACE_BETWEEN / CENTER; placeholder Readex Pro Regular 15px/165%, `text/muted`; text node metadata RIGHT but auto-width box starts x=19 from input's left edge (see §3.2/§9) |
| Submit button | `4303:60316` 582×59 at (45,238); radius 999; fill `accent/lime`; padding 16/26; gap 10; HORIZONTAL CENTER/CENTER; label `Send reset link` `4303:60317` 108×24 at (228,18), Roboto Bold 16px/150%, `accent/on-lime`; arrow `→` `4303:60318` 8×27 at (346,16), Roboto Bold 18px/150%, `#0c0c0c`; arrow after label | `4303:77924` 582×62 at (45,254); radius 999; fill `accent/lime`; padding 16/26; gap 10; HORIZONTAL CENTER/CENTER; arrow `←` `4303:77925` 18×30 at (231,16), Readex Pro SemiBold 18px/165%, `accent/on-lime`; label `إرسال الرابط` `4303:77926` 92×26 at (259,18), Readex Pro SemiBold 16px/165%, `accent/on-lime`; arrow visually left of label |
| Card footer | `4303:60319` 582×21 at (45,317); HORIZONTAL centered, gap 6; `Remember it?` `4303:60320` (204,0,87×21) Roboto Regular 14px/150%, `text/secondary`; `Back to login` `4303:60321` (297,0,82×21) Roboto Bold 14px/150%, `accent/text` | `4303:77927` 582×23 at (45,336); centered, gap 6; visual left→right: link `العودة لتسجيل الدخول` `4303:77928` (192,0,143×23) Readex Pro SemiBold 14px/165%, `accent/text`; prompt `تذكرتها؟` `4303:77929` (341,0,50×23) Readex Pro Regular 14px/165%, `text/secondary`; logical RTL order prompt then link |

**No horizontal overflow:** Panel image/gradient is clipped by Panel radius; Card and Layout fit 1280 inside 1440 with 80px inline insets.

### 2.2 Mobile (390px)

| Property | EN Mobile Dark `4303:60522` / Light `4303:60621` | AR Mobile Dark `4303:78139` / Light `4303:78238` |
| --- | --- | --- |
| Section frame | 390×590 at root y=343; VERTICAL auto-layout, gap 28, padding 8 top / 20 inline / 64 bottom; `bg/base`; left aligned | 390×593 at root y=376; VERTICAL auto-layout, gap 28, padding 8 top / 20 inline / 64 bottom; `bg/base`; right aligned |
| Layout & children | Layout `4303:60523` 350×466 at (20,8), VERTICAL gap 24, Card only; plain back row `4303:60541` is the second Form child after Layout (20,502,109×24), below Card | Layout `4303:78140` 350×467 at (20,8), VERTICAL gap 24, Card only; plain back row `4303:78158` is second Form child after Layout (241,503,129×26), below Card, right aligned |
| Card | `4303:60524` 350×466 at (0,0); radius 32; padding 22; VERTICAL gap 16; fill `bg/surface`; border 1px `border/subtle`; **no Panel/image** | `4303:78141` 350×467 at (0,0); radius 32; padding 22; VERTICAL gap 16; fill `bg/surface`; border 1px `border/subtle`; **no Panel/image** |
| Folded intro — eyebrow | `4303:60525` at (23,23) 161×20; `• — MEMBER ACCESS`; Space Grotesk Medium 13px/150%, tracking +16%; **`accent/text` token** (Dark `#d3fe31` / Light `#0052cc`) | `4303:78142` at (226,23) 101×21; `• — دخول الأعضاء`; Readex Pro Medium 13px/165%, tracking 0; **`accent/text` token**; right aligned |
| Folded intro — heading | `4303:60526` at (23,59) 304×52; `FORGOT PASSWORD`; Archivo Black Italic 28px/92%; `text/primary`; **wraps to 2 lines** in 304px width (natural height) | `4303:78143` at (23,60) 304×35; `نسيت كلمة المرور`; Alexandria Black 28px/125%; `text/primary`; one line; right aligned |
| Folded intro — description | `4303:60527` at (23,127) 304×46; `Enter your email and we will send a link to choose a new password.`; Roboto Regular 15px/150%; `text/secondary`; 2 lines | `4303:78144` at (23,111) 304×50; `أدخل بريدك الإلكتروني وسنرسل لك رابطًا لاختيار كلمة مرور جديدة.`; Readex Pro Regular 15px/165%; `text/secondary`; 2 lines; right aligned |
| Card instruction | Frame `4303:60528` at (23,189) 304×42; `4303:60529`: `Enter the email address for your account and we will send a password reset link.`; Roboto Regular 14px/150%; `text/secondary`; 2 lines | Frame `4303:78145` at (23,177) 304×46; `4303:78146`: `أدخل البريد الإلكتروني لحسابك وسنرسل رابط إعادة تعيين كلمة المرور.`; Readex Pro Regular 14px/165%; `text/secondary`; 2 lines; right aligned |
| Email field | Fields `4303:60530` at (23,247) 304×84 → Field `4303:60531`; label `Email` `4303:60532` 35×21 at y=0; Input `4303:60533` 304×55 at y=29; placeholder `you@example.com` `4303:60534` at (19,16); same tokens/typography as desktop | Fields `4303:78147` at (23,239) 304×88 → Field `4303:78148`; label `البريد الإلكتروني` `4303:78149` at x=206,y=0, 98×23; Input `4303:78150` 304×57 at y=31; placeholder `you@example.com` `4303:78151` at (19,16); same tokens/typography as desktop; label right aligned |
| Submit button | `4303:60535` 304×59 at (23,347); label `Send reset link` `4303:60536` (89,18) + arrow `→` `4303:60537` (207,16); same styles as desktop | `4303:78152` 304×62 at (23,343); arrow `←` `4303:78153` (92,16) left of label `إرسال الرابط` `4303:78154` (120,18); same AR styles as desktop |
| Card footer | `4303:60538` 304×21 at (23,422); centered gap 6; `Remember it?` `4303:60539` (65,0) + `Back to login` `4303:60540` (158,0); same typography/tokens as desktop | `4303:78155` 304×23 at (23,421); centered gap 6; visual left→right link `العودة لتسجيل الدخول` `4303:78156` (53,0) left of prompt `تذكرتها؟` `4303:78157` (202,0); logical RTL order prompt then link |
| Below-Card back row | `4303:60541` at (20,502) 109×24; HORIZONTAL gap 8, centered; arrow `←` `4303:60542` (0,0,8×24) + `Back to home` `4303:60543` (16,1,93×23); both Roboto Bold, `text/primary`; **no pill/border/background** | `4303:78158` at (241,503) 129×26; HORIZONTAL gap 8, right aligned; label `العودة للرئيسية` `4303:78159` (0,1,105×25) + arrow `→` `4303:78160` (113,0,16×26); Readex Pro SemiBold, `text/primary`; **no pill/border/background** |

**Mobile composition notes:**
- Mobile has **both** description strings visible in sequence inside the Card: the folded Panel description (`Enter your email and we will send a link to choose a new password.` / `أدخل بريدك الإلكتروني…`) and the Card instruction (`Enter the email address for your account and we will send a password reset link.` / `أدخل البريد الإلكتروني لحسابك…`). They are distinct verified C1 copy blocks; do not merge, omit, or replace one with the other.
- Mobile Card eyebrow/heading/folded description use **theme tokens** (`accent/text`, `text/primary`, `text/secondary`), not the fixed-dark Panel colors. The fixed `#d4ff30` / `#fcfcfc` / `#d9d9d9` treatment applies only to the desktop Panel image overlay in both themes.
- Mobile back row is outside the Card and below the 24px Layout gap; it is not a pill and does not sit inside Card padding.

---

## 3. EN and AR differences

### 3.1 Exact copy (authored independently per C1 frame — not mechanically translated)

| Element | English | Arabic |
| --- | --- | --- |
| Panel / mobile folded eyebrow | `• — MEMBER ACCESS` | `• — دخول الأعضاء` |
| Panel / mobile folded heading | `FORGOT PASSWORD` | `نسيت كلمة المرور` |
| Panel / mobile folded description | `Enter your email and we will send a link to choose a new password.` | `أدخل بريدك الإلكتروني وسنرسل لك رابطًا لاختيار كلمة مرور جديدة.` |
| Desktop Panel back pill / mobile back row label | `Back to home` | `العودة للرئيسية` |
| Card heading | `FORGOT PASSWORD` | `نسيت كلمة المرور` |
| Card description / mobile Card instruction | `Enter the email address for your account and we will send a password reset link.` | `أدخل البريد الإلكتروني لحسابك وسنرسل رابط إعادة تعيين كلمة المرور.` |
| Email field label | `Email` | `البريد الإلكتروني` |
| Email placeholder | `you@example.com` | `you@example.com` |
| Submit button label | `Send reset link` | `إرسال الرابط` |
| Card footer prompt | `Remember it?` | `تذكرتها؟` |
| Card footer link | `Back to login` | `العودة لتسجيل الدخول` |

**Arrow/directional glyph placement (verified per control and locale):**

| Control | English | Arabic |
| --- | --- | --- |
| Desktop Panel back pill | `←` left of `Back to home` | `العودة للرئيسية` left of `→` (arrow at right of label) |
| Mobile below-Card back row | `←` left of `Back to home` | `العودة للرئيسية` left of `→` (arrow at right of label) |
| Submit button | `Send reset link` left of `→` | `←` left of `إرسال الرابط` (visual x=231 arrow, x=259 label) |

- Keep exact punctuation and characters: Panel eyebrow starts with bullet `•`, space, em dash `—`, space; `تذكرتها؟` uses Arabic question mark `؟`; Arabic/English sentences include the trailing period as authored (Arabic `.` / English `.`); `رابطًا` retains its tanween alif; `you@example.com` stays lowercase Latin.
- No hidden C1 copy exists for validation errors, loading/success/status messages, screen-reader labels, or image alt; those are owner/Implementer decisions in §11 (D-RFF3/D-RFF6), not verified C1 copy. Do not present invented strings as C1 copy.
- Light and Dark frames use the same copy for each locale; desktop and mobile share the same locale copy, with mobile additionally showing the folded intro description + Card instruction and the plain back row instead of the desktop Panel pill.

### 3.2 Typography and layout differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Eyebrow font | Space Grotesk Medium 13px / 150%, tracking +16% | Readex Pro Medium 13px / 165%, tracking 0 |
| Eyebrow color — desktop Panel | Fixed `#d4ff30` in both themes | Fixed `#d4ff30` in both themes |
| Eyebrow color — mobile Card | Token `accent/text` (Dark `#d3fe31` / Light `#0052cc`) | Token `accent/text` |
| Display/heading font | Archivo Black Italic; no CSS uppercase transform (copy authored uppercase); Panel 48px / 0.92, Card desktop 30px / 0.92, Card mobile 28px / 0.92 | Alexandria Black; no italic, no uppercase transform, no negative letter-spacing; Panel 48px / 1.25, Card desktop 30px / 1.25, Card mobile 28px / 1.25 |
| Panel heading wrapping | 480×88 = 2 lines at 48px in 480px | 480×60 = 1 line at 48px |
| Mobile Card heading wrapping | 304×52 = 2 lines at 28px in 304px | 304×35 = 1 line at 28px in 304px |
| Body description fonts | Panel/folded 17px or 15px Roboto Regular (1.5); Card/instruction 14px Roboto Regular (1.5) | Panel/folded Readex Pro Regular 17px or 15px (1.65); Card/instruction Readex Pro Regular 14px (1.65) |
| Label / input / placeholder fonts | Label Roboto Medium 14/1.5; placeholder Roboto Regular 15/1.5 | Label Readex Pro Medium 14/1.65; placeholder Readex Pro Regular 15/1.65 |
| Button fonts | Label Roboto Bold 16/1.5; arrow Roboto Bold 18/1.5 (`→` after label) | Label Readex Pro SemiBold 16/1.65; arrow Readex Pro SemiBold 18/1.65 (`←` left of label) |
| Footer fonts | Prompt Roboto Regular 14/1.5; link Roboto Bold 14/1.5 | Prompt Readex Pro Regular 14/1.65; link Readex Pro SemiBold 14/1.65 |
| Mobile back row fonts | Arrow Roboto Bold 16/1.5; label Roboto Bold 15/1.5 | Label Readex Pro SemiBold 15/1.65; arrow Readex Pro SemiBold 16/1.65 |
| Alignment | Panel Intro left; Card content/fields/footer group aligned start (left); footer prompt then link left→right; mobile back row at left | Panel Intro right; Card content/fields right; footer prompt at right then link at left (visual left is link); mobile back row at right; no mechanical mirroring of button/back-arrow glyphs |
| Input geometry | Height 55px; placeholder box at x=19 from left within 15px/18px padding | Height 57px; label right aligned (desktop x=484; mobile x=206); placeholder node at x=19 from left with auto-width 137px, metadata text-align RIGHT (visible Latin placeholder near left inset — verify bidi/caret during QA) |
| Desktop column order | Panel left / Card right | Panel right / Card left |
| Section/Layout alignment | counter-axis start (left) | counter-axis right (`MAX`) |
| Card/Form heights | Desktop Form 800, Card 640; mobile Form 590, Card 466 | Desktop Form 800, Card 640; mobile Form 593, Card 467 |

- Mixed Latin content in Arabic (email placeholder `you@example.com`, arrow glyphs, Latin email input value) must preserve character order. Use `dir`/`<bdi>`/bidi isolation where needed without changing visible copy or breaking caret behavior; do not reverse the email address.
- Do not globally force uppercase or italic; English copy is authored uppercase and styled with Archivo Black Italic, Arabic with Alexandria Black.
- Preserve the measured `1.25` line-height for Arabic display/headings in these C1 Forgot Password frames; do not substitute a generic `1.18` rule without owner approval. Allow natural wrapping/height growth so Arabic glyphs/ascenders are never clipped.

---

## 4. Dark and Light differences

The Forgot Password Form is **theme-aware** except for the desktop Panel image/gradient/Intro/pill, which keep a **fixed dark treatment** in both themes. Geometry and copy are identical between Dark and Light; verified token bindings differ by color only.

| Element | Dark | Light | Token / evidence |
| --- | --- | --- | --- |
| Section background | `#0c0c0c` | `#f4f4f1` | `bg/base` |
| Card background | `#161616` | `#ffffff` | `bg/surface` |
| Card border | `#2a2a2a` | `#e0e0da` | `border/subtle` (1px) |
| Input background | `#1f1f1f` | `#eaeae5` | `bg/elevated` |
| Input border | `#3d3d3d` | `#c9c9c2` | `border/strong` (1px) |
| Card title / panel-independent heading / labels / mobile folded heading / mobile back row | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Card description, Card instruction, footer prompt | `#b5b5b5` | `#4a4a4a` | `text/secondary` |
| Placeholder | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Mobile folded description | `#b5b5b5` | `#4a4a4a` | `text/secondary` |
| Eyebrow — mobile Card | `#d3fe31` | `#0052cc` | `accent/text` (theme-aware) |
| Card footer link | `#d3fe31` | `#0052cc` | `accent/text` |
| Panel eyebrow — desktop only | `#d4ff30` | `#d4ff30` | fixed Panel color (not a theme token) |
| Panel heading — desktop only | `#fcfcfc` | `#fcfcfc` | fixed Panel color |
| Panel description — desktop only | `#d9d9d9` | `#d9d9d9` | fixed Panel color |
| Panel pill stroke/text/arrow — desktop only | `rgba(255,255,255,0.6)` stroke; `#ffffff` text/arrow | `rgba(255,255,255,0.6)` stroke; `#ffffff` text/arrow | fixed Panel treatment; 1.5px inside stroke |
| Panel image/gradient — desktop only | Image hash `97b984e7...` + gradient `rgba(8,8,8,0.2→0.95)` | Same image/gradient | Fixed dark treatment in both themes |
| Submit button fill | `#d3fe31` | `#d3fe31` | `accent/lime` (unchanged across themes) |
| Submit button label/arrow | `#0c0c0c` | `#0c0c0c` | `accent/on-lime` (unchanged across themes) |

- Verified Light mobile Form text bindings confirm the mobile folded eyebrow uses `accent/text` (`#0052cc`), folded heading `text/primary` (`#0c0c0c`), folded description/instruction `text/secondary` (`#4a4a4a`), placeholder `text/muted` (`#6b6b6b`), footer link `accent/text`, and back row `text/primary`. Do not reuse the desktop Panel's fixed colors for the mobile Card.
- Theme switching must not change locale/direction/layout; locale switching must not change theme. Shared Navbar/Footer mounted by layout keep their approved theme behavior; do not restyle them for Forgot Password.
- Filled/typed input text, focus rings inside inputs, validation/error colors, disabled/loading styles, and success/status colors are **not represented** in the C1 Forgot Password frames; no C1 error/danger token exists. Provisional styling for those states is decision-dependent (§11, D-RFF1/D-RFF3/D-RFF8). Do not promote fixed Panel colors to global tokens.

---

## 5. Layout and typography

### 5.1 Token vs direct measurement

| Item | Classification | Value |
| --- | --- | --- |
| Section background | Figma Variable/token | `bg/base` |
| Card background / border | Figma Variable/token | `bg/surface`; 1px `border/subtle` |
| Input fill / border | Figma Variable/token | `bg/elevated`; 1px `border/strong` |
| Card title, labels, mobile folded heading, mobile back row | Figma Variable/token | `text/primary` |
| Card description, instruction, footer prompt, mobile folded description | Figma Variable/token | `text/secondary` |
| Placeholder | Figma Variable/token | `text/muted` |
| Mobile folded eyebrow, footer link | Figma Variable/token | `accent/text` |
| Submit button fill / label+arrow | Figma Variable/token | `accent/lime` / `accent/on-lime` |
| Desktop Panel image/gradient/eyebrow/heading/description/pill | Fixed values (no theme binding) | Image `97b984e7...`; gradient `#080808` 0.20→0.95; eyebrow `#d4ff30`; heading `#fcfcfc`; description `#d9d9d9`; pill white 60% stroke / `#ffffff` text+arrow |
| Section padding / gaps | Direct measurement | Desktop 40 top / 80 inline / 120 bottom, gap 56; Layout gap 48; Card padding 44, gap 20. Mobile 8 top / 20 inline / 64 bottom, gap 28; Layout gap 24; Card padding 22, gap 16 |
| Panel / Card dimensions and radii | Direct measurement | Panel 560×640 radius 32; Card 672×640 desktop radius 32; Card 350×466 EN / 350×467 AR mobile radius 32 |
| Field / input geometry | Direct measurement | Desktop EN 582×55 / AR 582×57; mobile EN 304×55 / AR 304×57; label→input visual gap 8; input radius 16; padding 15/18; border 1px |
| Button geometry | Direct measurement | Desktop EN 582×59 / AR 582×62; mobile EN 304×59 / AR 304×62; radius 999; padding 16/26; gap 10 |
| Font sizes / weights / line-heights / letter-spacing | Direct typography measurements (not global tokens) | §5.2 |
| Fixed Panel colors/gradient stops | Direct measurements (scoped locally) | §2.1/§4; do not promote to global tokens |

### 5.2 Typography summary

| Element | EN desktop | EN mobile | AR desktop | AR mobile |
| --- | --- | --- | --- | --- |
| Panel/mobile eyebrow | Space Grotesk Medium 13px / 1.5, tracking +0.16em, `#d4ff30` fixed (Panel) | Space Grotesk Medium 13px / 1.5, tracking +0.16em, `accent/text` token (Card) | Readex Pro Medium 13px / 1.65, tracking 0, `#d4ff30` fixed (Panel) | Readex Pro Medium 13px / 1.65, tracking 0, `accent/text` token (Card) |
| Panel heading | Archivo Black Italic 48px / 0.92, `#fcfcfc` fixed (2 lines) | — | Alexandria Black 48px / 1.25, `#fcfcfc` fixed | — |
| Panel/folded description | Roboto Regular 17px / 1.5, `#d9d9d9` fixed (Panel) | Roboto Regular 15px / 1.5, `text/secondary` (Card) | Readex Pro Regular 17px / 1.65, `#d9d9d9` fixed (Panel) | Readex Pro Regular 15px / 1.65, `text/secondary` (Card) |
| Card heading | Archivo Black Italic 30px / 0.92, `text/primary` | Archivo Black Italic 28px / 0.92, `text/primary` (2 lines) | Alexandria Black 30px / 1.25, `text/primary` | Alexandria Black 28px / 1.25, `text/primary` |
| Card description / mobile instruction | Roboto Regular 14px / 1.5, `text/secondary` | Roboto Regular 14px / 1.5, `text/secondary` | Readex Pro Regular 14px / 1.65, `text/secondary` | Readex Pro Regular 14px / 1.65, `text/secondary` |
| Field label | Roboto Medium 14px / 1.5, `text/primary` | Same | Readex Pro Medium 14px / 1.65, `text/primary` | Same |
| Input placeholder | Roboto Regular 15px / 1.5, `text/muted`, LEFT | Same | Readex Pro Regular 15px / 1.65, `text/muted`, box x=19 left (see §3.2) | Same |
| Submit label / arrow | Roboto Bold 16px / 1.5 / arrow 18px / 1.5, `accent/on-lime` | Same | Readex Pro SemiBold 16px / 1.65 / arrow 18px / 1.65, `accent/on-lime` | Same |
| Footer prompt / link | Roboto Regular 14px / 1.5 `text/secondary` / Roboto Bold 14px / 1.5 `accent/text` | Same | Readex Pro Regular 14px / 1.65 `text/secondary` / Readex Pro SemiBold 14px / 1.65 `accent/text` | Same |
| Mobile below-Card back row | — | Roboto Bold arrow 16px / 1.5 + label 15px / 1.5, `text/primary` | — | Readex Pro SemiBold label 15px / 1.65 + arrow 16px / 1.65, `text/primary` |
| Panel back pill | Roboto Bold arrow 16px / 1.5 + label 15px / 1.5, fixed `#ffffff` | — | Readex Pro SemiBold label 15px / 1.65 + arrow 16px / 1.65, fixed `#ffffff` | — |

- Use existing `next/font` families already loaded in `src/app/[locale]/layout.tsx` (`Archivo` incl. italic black, `Roboto`, `Space_Grotesk`, `Readex_Pro`, `Alexandria`); no raw `@font-face`/CDN additions.
- Do not hard-code fixed heights for text blocks; the reference heights above are outcomes of wrapping/line-height. Let English/Arabic text wrap naturally and grow, particularly `FORGOT PASSWORD` on mobile and Arabic panel intro copy.
- Section frame heights 800 desktop / 590–593 mobile are reference outcomes of padding + content; do not clamp them if fonts or Marquee/route integration require natural growth.
- Letter-spacing: only English eyebrow has +16% tracking (mobile/desktop), and English vertical/Hero has its own handoff rules; Arabic Form labels/headings use letter-spacing 0 and no italic/uppercase.

---

## 6. Components and interactions

### 6.1 Reuse, component shape, and shared shell

- **Global shell:** `Navbar`, `GlobalCTA`, and `SiteFooter` are mounted once in `src/app/[locale]/layout.tsx` for the composed page. Do not render them inside `ForgotPasswordForm` or the Forgot Password page. Preserve approved shell behavior and styling.
- **Observed shared-shell route behavior (integration gap):** `src/app/[locale]/layout.tsx` mounts `<RouteGlobalCTA><GlobalCTA locale={locale} /></RouteGlobalCTA>`. Current untracked `src/components/layout/route-global-cta.tsx` returns `null` only when `pathname === "/login" || pathname === "/register"`. It does not suppress any Forgot Password path. The C1 Forgot Password frame shows `Header → Hero → Form → Footer` with no GlobalCTA band. This is a shared-shell integration decision recorded as D-RFF5; do not edit the shared layout or route-global component in Form scope, and do not manually remove GlobalCTA in Form.
- **Shared primary Button:** existing `src/components/design-system/button.tsx` exposes `Button({ variant = "primary", direction = "ltr", label, showArrow = true, type = "button", className, href?, ...buttonProps })`; it is already reused by Login/Register. The C1 submit is a lime pill (`accent/lime`, `accent/on-lime`, radius 999, padding 16/26, gap 10, height 59/62, full width) with label + arrow. Reuse the existing Button as primary candidate rather than creating a new shared primitive; apply section-scoped overrides in `forgot-password-form.module.css` if its default padding/font/spacing differs from the measured C1 specs. Do not modify global `design-system.css` or fork Button. **Verify physical RTL order:** C1 AR submit places `←` at x=231 left of label at x=259; shared Button currently places its RTL arrow before the label in markup under `dir="rtl"`. Confirm the rendered physical order in browser QA and choose approved markup/API/usage that matches C1 without breaking shared components.
- **Section files (not created during research):** when implementation is approved, follow the auth-section precedent with `src/components/forgot-password/forgot-password-form.tsx` (client interactive component; typed `en`/`ar` copy keyed by `AppLocale`) and `src/components/forgot-password/forgot-password-form.module.css`. Do not modify existing Login/Register folders. Proposed page composition (only after route approval): shared locale layout supplies Navbar/RouteGlobalCTA/Footer; page renders Hero + Form within `<main id="main-content">`.
- **No reusable C1 form input/validation component set exists** (`DESIGN_SYSTEM.md` §6/§12 #4; `AGENTS.md` §12). Inputs, field wrappers, labels, focus/error/status treatments are section-scoped implementations, not new global design-system components or tokens. Do not invent global tokens.
- **Fields and controls:** only one field exists — `Email` / `البريد الإلكتروني` — plus the submit button and two back/login link controls (desktop Panel pill or mobile plain row; Card footer link). There is no password input, no password-visibility eye, no checkbox, no hint banner, no social/WhatsApp/payment/currency control in this Form.
- **Links:**
  - `Back to login` / `العودة لتسجيل الدخول` → existing locale Login route `/login` via next-intl `Link` (prototype confirms matching locale/theme/viewport Login frame). The current working tree contains an untracked `src/app/[locale]/login` page; treat as existing destination precedent and do not modify it.
  - `Back to home` / `العودة للرئيسية` (desktop Panel pill and mobile below-Card row) → candidate existing locale Home route `/`; prototype has no reaction on these controls, so destination is an owner decision D-RFF4. Do not invent a dead `href="#"`; keep visible and keyboard accessible, unbound/callback-driven only until destination approved.
  - Submit `Send reset link` / `إرسال الرابط` is a real `type="submit"` control; do **not** wire it to Login or fake completion because the prototype reaction is demo-only and backend behavior is unspecified (D-RFF2).
- **Horizontal drag:** not applicable — no carousel, slider, or draggable row in Forgot Password Form. Do not import `useHorizontalDrag`, write pointer/touch handlers, or add drag logic.
- **Shared Marquee:** belongs inside Hero, not Form; never mount it again in Form.

### 6.2 Verified prototype interactions and absence of control states

All prototype reactions use `NAVIGATE`, transition `DISSOLVE` 0.35s, easing `EASE_OUT`.

| Variant | Prototype Form frame | Submit Button node | Back to login node | Both navigate to Login frame |
| --- | --- | --- | --- | --- |
| EN Desktop Dark | `4255:5689` | `4255:5709` | `4255:5714` | `4255:4445` |
| EN Desktop Light | `4255:5829` | `4255:5849` | `4255:5854` | `4255:4607` |
| EN Mobile Dark | `4255:5947` | `4255:5960` | `4255:5965` | `4255:4749` |
| EN Mobile Light | `4255:6063` | `4255:6076` | `4255:6081` | `4255:4887` |
| AR Desktop Dark | `4255:12242` | `4255:12262` | `4255:12267` | `4255:10974` |
| AR Desktop Light | `4255:12382` | `4255:12393` | `4255:12397` | `4255:11136` |
| AR Mobile Dark | `4255:12500` | `4255:12513` | `4255:12518` | `4255:11278` |
| AR Mobile Light | `4255:12628` | `4255:12641` | `4255:12645` | `4255:11428` |

- The prototype submit button reaction to Login is documented as verification evidence only; it does not define real Forgot Password business behavior. The owner must choose real submit behavior (D-RFF2); do not navigate to Login on submit unless explicitly approved.
- **No prototype reactions exist on:** desktop Panel `Back to home` pill, mobile `Back to home` row, Email input, placeholder, Card container, or panel image. Destinations for Back to home remain D-RFF4; no other interactive elements exist.
- **No C1 hover, pressed, disabled, loading, focus, error, success, or filled-input states** were modeled in the Forgot Password Hi-Fi or prototype frames. Preserve global `:focus-visible` accessibility outline (2px lime, 4px offset) and never remove focus indication; use browser/global behavior until owner approves additional states. Do not fabricate error/success copy or disabled styling as C1 facts. Prototype navigation transition itself is not to be reimplemented in page code; standard Next.js navigation is sufficient.
- A hidden overlay `Classes dropdown · desktop` (180×106 at x=643, y=77, `visible: false`) was observed in prototype roots; it is not part of Hero/Form and must not be rendered.

### 6.3 Verified Figma motion evidence

- `get_motion_context` (recursive) run on all 8 Hi-Fi root frames and all 8 prototype frames: **Forgot Password Form nodes have zero animation data / no motion timelines**. The only exported looping timeline in each page belongs to `00 Header` and Hero nodes (Header, Hero eyebrow, title lines, breadcrumb, desktop vertical text) and is documented in `forgot-password-hero.md` §6.3; it is out of Form scope. No Form node has verified Figma motion; do not claim a Figma-specified Form animation.
- Under `AGENTS.md` §8, absence of Figma motion does not permit a static Form. The Form still requires an intentional animation treatment, marked below as Implementer-owned (§6.4), and must preserve visibility/usability/reduced-motion.

### 6.4 Implementer-owned Form motion direction (recommended, not Figma-specified)

- **Recommended treatment (D-RFF8):** a restrained, once-only auth-form entrance that reinforces Panel → Card hierarchy without distracting from credential entry:
  - Desktop (EN/AR, both themes): Panel image/gradient and its Intro settle in with a subtle opacity/translateY reveal, while Card follows with a small ~12px upward rise + opacity fade (roughly 450–500ms total, soft ease-out, short stagger ~80–120ms). Card fields remain stable and readable; no continuous looping or pulsing; no 3D/flip/parallax.
  - Mobile: single Card fades/rises subtly (~8–12px, ~400–450ms) once; no Panel animation; below-Card back row appears with the Card or a tiny stagger and remains immediately keyboard-focusable.
  - Keep the motion minimal, performant (opacity/transform only), and inside the Form component's own styles/minimal client island; CSS-only keyframes are preferred (existing Login/Register precedent uses CSS animation). GSAP/Framer Motion are not installed; do **not** add dependencies or animation libraries without owner approval (`AGENTS.md` §13).
  - Do not animate shared Navbar/Footer/GlobalCTA or shared Marquee; do not reuse the verified Hero/Header motion timeline on Form.
- **Reduced motion:** under `prefers-reduced-motion: reduce`, remove all Form entrance transforms/animations and render Panel, Card, fields, controls, and links immediately visible and usable. Base styling must not depend on animation success; a safe approach is to scope entrance animations inside `@media (prefers-reduced-motion: no-preference)` with base content fully visible.
- **RTL/responsive/cleanup:** use opacity + vertical translate only (no horizontal direction-sensitive slide), so EN/AR and RTL layout behave identically and do not clip Arabic glyphs or shift focus; animations must not cause layout shift or overflow at any width. CSS animations need no JS cleanup; if any JS timer/observer/class toggle is introduced for replay/visibility, clean it up on unmount and dependency changes. No scroll listeners or autoplay.
- Any future hover/focus/active motion for Button/link should respect `prefers-reduced-motion` and preserve visible focus; do not add unrequested state styling as if from Figma.

### 6.5 Accessibility requirements

- Use one page `<h1>` in Hero only; Form uses section-level headings (`h2`/`h3` as appropriate) and never another `<h1>`. Associate the Form section with a heading via `aria-labelledby`; avoid redundant screen-reader duplication of the identical desktop Panel/Card "FORGOT PASSWORD" headings where possible (Panel intro can be presentational while the Card heading labels the section), and keep mobile's folded heading as the section heading.
- Form semantics: `<form>` with real `<label htmlFor>` visible above the email input (`Email` / `البريد الإلكتروني`); placeholder `you@example.com` is not a label. Use native email semantics (`type="email"`, appropriate `inputMode`, `name`, `autoComplete` per owner-approved validation decision D-RFF3). Submit via `<button type="submit">`; Enter submits when valid. No fake control spans/divs.
- Validation/status states are not in C1: after D-RFF3/D-RFF2 approval provide localized error/success/status copy, `aria-invalid`, `aria-describedby` linking message to input, `role="alert"` or polite `role="status"` as appropriate, persistent visible text (not color alone), and focus management to the invalid field. Before approval, behavior must remain honest and safe (no success claim, no auth/network attempt); see D-RFF2.
- Keyboard/focus: all links and the button are reachable in logical order (EN and RTL alike); preserve global `:focus-visible` outline and verify it is visible against Card, images, and lime button; no keyboard trap. The email input must accept/AutoFill LTR email text correctly inside Arabic RTL layout (see §9).
- Images/icons: Panel photo is decorative background with no C1 alt copy — default `next/image` `alt=""` is recommended (D-RFF6); gradient, arrows, shapes are CSS/text/decorative. If owner wants informative alt, supply approved localized alt. No icon-only controls exist in this Form.
- Contrast: verify Card title/description/labels/placeholder/footer and links in both Dark/Light; verify fixed-dark Panel text and white pill over image/gradient; verify lime submit label/arrow on `accent/lime`; verify focus ring visibility in both themes. Do not lower contrast to mimic absent hover/disabled states.
- Links: `Back to login` and (when approved) `Back to home` use real `<a>`/next-intl `Link` with discernible localized text; no dead `href="#"`. Right-to-left link/prompt order follows §9.
- Touch targets: Submit height 59/62, pill 55/57, Back to login link text 21/23px tall with gap; ensure adequate clickable area/focus spacing per existing auth pattern; do not shrink control hit areas below comfortable touch access.

---

## 7. Asset inventory with verified local paths

| Item | Purpose / Figma display slot | Local path and verified status |
| --- | --- | --- |
| Forgot Password Panel photo | Desktop Form Panel background: `4303:60298` (EN) / `4303:77930` (AR), 560×640, radius 32, clipped, image scaleMode `FILL`, imageHash `97b984e7f8958deecedaf47c1fe3627dec0292d1`, identical across Dark/Light/EN/AR desktop | **`public/images/forgot-password/forgot-password-panel.webp`** — verified exists; WebP, **1024×1024**, sRGB, 3 channels, no alpha, 8-bit depth, **134,940 bytes**; SHA-256 `F07E0BED44CA8DF68E967E641700856A09163D30D075D9EAC39AF7B53A919CCF`. Copied byte-identically from verified project asset `public/images/blog/blog-post/recent-post-workout.webp` (same SHA-256; same asset also present at `public/images/about/who-are-photo-2.webp`). No missing Panel asset. |
| Panel gradient overlay | Desktop Panel Rectangle `4303:60299` (EN) / `4303:77931` (AR), 560×640 | CSS gradient; no image asset. Figma `GRADIENT_LINEAR`, stops `#080808` alpha 0.20 at 0 → alpha 0.95 at 1, transform `[[0,1,0],[-1,0,1]]`. Derived CSS `linear-gradient(180deg, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.95) 100%)` to verify visually. |
| Mobile Form imagery | Mobile Card `4303:60524` / `4303:78141` — no Panel, no image | No mobile image asset; do not render/crop Panel on mobile. |
| Icons / arrows / logo | Form controls use text glyphs only (`←`, `→`); no icon/SVG assets in Forgot Password Form | No `lucide-react` icon/asset required; no currency/payment/social asset. Do not add assets. |
| Fonts | All Form typography | Existing `next/font/google` families loaded in `src/app/[locale]/layout.tsx`; no new font files/assets. |

**Do not substitute:** the C1 Forgot Password Panel is a different official image from the Login panel (`public/images/login/login-panel.webp`, SHA-256 `F05706C138C0BD70DB7F10C4D6D414AB97ACA40C0DB68BA9E17A492D61E5A28B`, 74,790 bytes), Register panel (`public/images/register/register-panel.webp`, SHA-256 `766F8B61F72078E50D01E3364541A477EFE995547F7F210D9E831AC6AA6F7927`, 212,510 bytes), and `public/images/service-details/more-services/personal-coaching.webp` (107,620 bytes, different image). Keep the verified path `public/images/forgot-password/forgot-password-panel.webp`; no runtime Figma asset URLs or temporary URLs are used or recorded. If implementation uses `next/image`, use local path with appropriate `fill`/`sizes` or positioned cover styling and preserve `object-fit: cover`/clipping; load only on desktop breakpoint per D-RFF7.

- No Form asset is missing or owner-supplied. Alt-text wording is an owner decision (D-RFF6), not a missing file; no C1 hidden alt copy exists.

---

## 8. Responsive behavior

Figma supplies Desktop 1440 and Mobile 390 only; tablet/intermediate values below are deliberate **derived implementation decisions (non-token)**, following existing project breakpoint conventions and the two verified reference layouts. Reference dimensions are not fixed heights.

| Range | Layout | Typography / details |
| --- | --- | --- |
| ≥1440 (wide) | Section background full-bleed; inner Form container `max-width: 1440px` centered; padding `40px 80px 120px`; Layout `max-width: 1280px`, gap 48px; two columns Panel 560px / Card 672px; extra width remains outer margin, do not stretch Panel/Card beyond reference widths | Exact desktop specs: Panel Intro at 40px inset / 40px bottom inset; Card padding 44, gap 20; controls full Card inner width 582; heights 55/57 inputs, 59/62 button; text sizes per §5.2; natural height with reference Form 800px / Card 640px minimum |
| 1100–1439 (fluid desktop) | Two-column retained; inline padding `clamp(40px, 5.55vw, 80px)`; top/bottom `40px` / `120px`; Layout width 100% max 1280px; gap `clamp(24px, 3.33vw, 48px)`; columns proportional `minmax(0, 560fr) minmax(0, 672fr)` (5:6 ratio, min-width 0) | Keep Panel 32px radius, Card padding `clamp(32px, 3.05vw, 44px)` if needed to prevent inner crowding, same order and logical direction; allow Panel/Card height to grow beyond 640px (`min-height: 640px; height: auto`) when text wraps; preserve Panel bottom-anchored Intro with 40px inset; font sizes remain desktop/AR measured sizes; verify no overlap/overflow at 1280/1200/1100 |
| 768–1099 (tablet derived) | Single-column centered Card composition (`width: min(100%, 560px)`), no Panel; inline padding `40px` (or `clamp(24px, 4vw, 40px)`), top/bottom `48px` / `64px`; Card padding `clamp(28px, 4vw, 40px)`, gap 20px; below-Card plain back row (no pill) aligned start EN / end AR; **folded intro visible inside Card** because Panel is hidden | Show mobile/folded order: eyebrow → heading → description → Card instruction → email field → button → footer; heading `clamp(28px, 4vw, 34px)` (non-token fluid derivation; keep EN 0.92 / AR 1.25 line-height), body 15/14px as appropriate; field/button sizes stay 55/57 and 59/62; no Panel image loaded; natural Card height |
| ≤767 (mobile reference 390) | Exact mobile composition: Form padding `8px 20px 64px`, content width `min(350px, 100%)` (at 390 with 20px insets = 350px); Layout VERTICAL gap 24px; single Card, no Panel; Card padding 22, gap 16, radius 32; below-Card plain back row as second Form child after Layout | Eyebrow 13px; folded heading EN Archivo Black Italic 28/0.92 (wraps 2 lines) / AR Alexandria Black 28/1.25 (one line); folded description 15px; instruction 14px; label 14; placeholder 15; input height 55 EN / 57 AR; button height 59 EN / 62 AR; footer 14px; mobile back row plain text/arrow, EN left / AR right; natural height (reference EN 590 / AR 593) |
| ≤360 (narrow guard) | Keep single-column Card; inline padding `clamp(16px, 5.13vw, 20px)`; Card padding `clamp(18px, 5.5vw, 22px)`; allow wrapping for footer `prompt + link`, heading, and text; no fixed widths or heights; below-Card back row stays visible | Keep body/label sizes readable; EN heading may wrap naturally, AR heading must not clip; input/button stay full width; Card inner min-width 0; verify 320/360 widths, long email text in input scrolls internally without page overflow; no clipped Arabic glyphs |

**Fluid/overflow rules:**
- **Heights:** do not hard-code 800/590/593 or Card 640/466/467 as fixed heights; use them as reference minimum/expected sizes and let content/fonts dictate growth. Arabic line-height 1.25 and natural wrapping need vertical room.
- **Responsive visibility:** Desktop Panel is shown at ≥1100 (with Intro inside Panel); mobile/tablet (<1100) hides Panel and shows the folded intro inside Card. Never show both Panel and folded intro simultaneously, and never hide the intro copy on any width. Mobile-only plain back row replaces the desktop Panel back pill when Panel is hidden.
- **Hero/Marquee flow:** the mandatory shared Marquee inside Hero adds shared height before Form; Form must flow naturally after Hero. Do not apply negative margins or absolute positioning to compensate for the Figma y-values.
- **Overflow prevention:** Panel image/gradient clipped by Panel radius; Layout/Card/field/button `min-width: 0`; long email input value scrolls inside input, never expands page; footer row wraps if necessary; no horizontal page scroll from Panel, shadows, focus rings, or back pills. Keep focus rings visible/unclipped (avoid overflow hidden on ancestor that cuts focus ring; clip only the Panel media container).
- **Asset loading:** avoid eagerly loading the desktop Panel image on mobile/tablet where no Panel is shown (e.g., render/load only at desktop or use matched media loading); shared fonts already loaded at layout.
- **Test matrix (implementation QA):** EN/AR × Dark/Light at 1440, 1366, 1280, 1200, 1100, tablet 1024/820/768, mobile 430/414/390/375/360/320, wide 1920/2560; verify no horizontal overflow, text clipping, hidden controls, or overlapping Content.

---

## 9. RTL requirements

- **Direction source:** Arabic renders under `<html lang="ar" dir="rtl">` from the locale layout; Form inherits `dir="rtl"`. Never derive Arabic layout by scaling/mirroring English; follow the verified AR geometry and copy above. Use logical CSS (`padding-inline`, `margin-inline`, `inset-inline-start/end`, `text-align: start/end`, `border-inline-*`) except where a fixed Panel/edge value is specified. Locale and theme stay independent.
- **Desktop column order (AR is not a CSS accident):** EN visual left→right is Panel (x=0) then Card (x=608); AR visual left→right is Card (x=0) then Panel (x=720), i.e. in logical RTL reading order Panel is on the right followed by Card on the left. Preserve DOM order Panel → Card and make layout direction-aware (e.g., RTL grid where first child occupies the right column), or explicitly position columns to match C1 at all desktop widths. Verify AR Card stays left / Panel right at 1440 and fluid widths; mobile has Card only.
- **AR Panel Intro:** x=40 width 480, right aligned; eyebrow `• — دخول الأعضاء` right aligned (visual text box x=379 within Intro); bullet + em dash must read at the RTL start without bidi reordering. Heading `نسيت كلمة المرور` and description right aligned. Panel pill `العودة للرئيسية` sits at Intro right edge (x=302 within 480 wide), radius 999 / white stroke; label is left of arrow `→` (arrow at right, x=139 in pill), giving correct RTL backward arrow placement. Do not flip the AR arrow to `←` or move it left.
- **AR Card:** heading, description, label, instruction, footer all right aligned. Label `البريد الإلكتروني` right aligned (desktop x=484; mobile x=206). Card footer logical order is prompt `تذكرتها؟` then link `العودة لتسجيل الدخول`; with RTL flow prompt is on the right (desktop x=341; mobile x=202) and link on the left (desktop x=192; mobile x=53). Preserve DOM/logical order prompt then link; do not reorder to English left-to-right.
- **AR submit button:** visual x=231 arrow `←` left of x=259 label `إرسال الرابط` inside centered flex; reading order starts at right with label, arrow sits on the left pointing forward/left. Keep this physical order; verify shared `Button` usage as noted in §6.1. Button text is Readex Pro SemiBold 16/1.65, arrow 18/1.65; no uppercase/italic/negative tracking.
- **AR mobile back row:** row at x=241 right aligned in 350px content; label `العودة للرئيسية` at x=0, `→` arrow at x=113 to its right (inline logical end); plain `text/primary`, no pill/border. Do not place it left or reuse desktop pill.
- **Email input / mixed LTR content:** `you@example.com` and typed email addresses are Latin LTR content. C1 AR placeholder text node is at x=19 from the input's left edge in both desktop and mobile (metadata text-align RIGHT on an auto-width 137px box); labels remain right aligned. Implement email input with correct bidi behavior so typing, caret, selection, and placeholder maintain `local@domain` order in Arabic UI (e.g., `dir="ltr"` on the input and appropriate alignment matching C1 left-inset rendering, tested visually); never let bidi reverse `@`/`.` or scatter characters. Isolate the placeholder/value as needed without altering copy. Verify in browser at AR desktop/mobile.
- **Arabic typography:** Alexandria Black for display/headings (Panel 48/1.25; desktop Card 30/1.25; mobile 28/1.25), Readex Pro for body/labels/buttons (13/1.65, 14/1.65, 15/1.65, 16/1.65, 17/1.65), no italic, no forced uppercase, no negative letter-spacing; allow natural block heights so ascenders/descenders/tanween are not clipped. `تذكرتها؟` keeps Arabic question mark. `رابطًا` retains tanween alif.
- **AR copy punctuation/bidi:** `• — دخول الأعضاء` starts with bullet/em dash; the description ends with authored period; keep exact spaces around bullet/em dash. `you@example.com` not translated/reversed. No currency/phone/email address strings beyond placeholder; no Arabic/Latin brand mix in Form copy. Where mixed content is needed use `<bdi>`/`dir`/isolation carefully.
- **Focus/keyboard:** all controls reachable in logical RTL order (Panel pill first on desktop when present, then Card input/button/footer; mobile Card then back row); focus outline visible and not clipped by Panel overflow; no keyboard trap; Enter submits. Test AR desktop/mobile separately in Dark and Light.
- **Motion RTL:** recommended Form entrance uses vertical translate/opacity only (no horizontal slide), so it is direction-neutral and works in RTL without mirroring. Reduced-motion disables it and leaves all content visible. Shared Marquee RTL behavior is handled inside the shared component; Form does not reverse it or add transforms.
- **Shared shell:** approved Navbar/GlobalCTA/Footer RTL order remains owned by layout/shared components; never adjust them inside Forgot Password Form.

---

## 10. Implementation notes

- **Approved implementation only; research made no source/page changes.** When implementation is explicitly approved, create only the scoped Forgot Password section files: `src/components/forgot-password/forgot-password-form.tsx` (`"use client"` interactive island for input/validation/status/submit, typed locale copy keyed by `AppLocale`) and `src/components/forgot-password/forgot-password-form.module.css`; follow existing `login`/`register` folder conventions. The page route (`src/app/[locale]/forgot-password/page.tsx` vs `/forget-password`) does not exist and is blocked on D-RFF2; only after route approval compose Hero + Form inside `<main id="main-content">`; shared layout supplies Navbar/GlobalCTA/Footer once. Do not touch existing Login/Register code during Forgot Password scope.
- **Route naming conflict observed in current working tree:** `src/components/login/login-form.tsx` renders its `Forgot password?` link with `href="/forget-password"` (path omits the `t` in Forgot), while this task/research namespace and page name are Forgot Password (`forgot-password`). Neither `src/app/[locale]/forget-password` nor `src/app/[locale]/forgot-password` exists. Do not silently edit the existing Login form or create a redirect during research; D-RFF2 must choose the canonical URL, then update the existing link in a coordinated approved change and keep shared docs/code consistent.
- **Shared GlobalCTA/RouteGlobalCTA:** C1 Forgot Password frame has no visible GlobalCTA band; current `src/components/layout/route-global-cta.tsx` exempts only `/login` and `/register`. Pending D-RFF5, the recommended coordinated implementation extends that existing shared exemption to the approved Forgot Password path; do not recreate `GlobalCTA` locally or remove it globally in Form scope. Verify shared layout renders once and other pages unaffected.
- **Styling:** use semantic CSS variables: `--bg-base`, `--bg-surface`, `--bg-elevated`, `--text-primary`, `--text-secondary`, `--text-muted`, `--accent-text`, `--accent-lime`, `--accent-on-lime`, `--border-subtle`, `--border-strong`, `--radius-md` (16px), `--radius-pill` (999px), and existing font vars. Scope non-token measurements locally in the Form module: desktop/mobile padding, gaps, Panel 560×640/r32, Card sizes/r32/padding, input heights 55/57/r16 padding 15/18, button heights 59/62/padding 16/26, typography sizes/line-heights/tracking, gradient stops, fixed Panel colors `#d4ff30`/`#fcfcfc`/`#d9d9d9`/white 60%. Do not promote these to `globals.css` tokens or alter `design-system.css`. Use logical properties and scoped `:global(html[lang="ar"])` overrides matching existing auth/section patterns; preserve exact C1 AR ordering/glyphs.
- **Panel media:** use verified `public/images/forgot-password/forgot-password-panel.webp` via local asset only (e.g., `next/image` with fill/sizes or scoped background) inside clipped radius-32 Panel; apply gradient overlay per §2.1 with Intro bottom-anchored (40px inset, 40px bottom); fixed dark Intro/pill in both themes. Render/load Panel only for desktop ≥1100 per D-RFF7; hide below 1100 and do not fetch unnecessarily on mobile where feasible. Preserve asset path; never hotlink Figma URLs or swap Login/Register panels. If using `next/image`, give appropriate sizes (`(min-width: 1440px) 560px, ...` desktop only) and `alt=""` provisional (D-RFF6).
- **Form semantics/interaction:** render real `<form>`; label `Email`/`البريد الإلكتروني` associated to single input; placeholder `you@example.com`; `required`/email semantics per D-RFF3; empty initial value (no prefill, no fake masked value). Use native input with `dir="ltr"` for email value/placeholder handling in Arabic while label stays RTL right aligned; verify caret/bidi. Submit uses reusably styled primary Button (`type="submit"`) with label/arrow per locale; verify physical arrow order per §6.1. On submit, do not fake success, do not redirect to Login, and do not call an unspecified network endpoint. Pending D-RFF2/D-RFF3, isolate provisional behavior (client validation errors + honest non-success localized status using existing auth-style guidance pattern) behind clearly marked copy/logic so it is reversible. Preserve accessible error/status semantics, focus invalid input, and visible copy not reliant on color. No dead links: wire `Back to login` → `/login` (existing locale route, next-intl `Link`); `Back to home` → `/` provisionally per D-RFF4 only when approved, otherwise keep a visible accessible control without `href="#"`.
- **Motion:** implement Form-owned subtle entrance per §6.4/D-RFF8 using CSS animations in the module (or minimal cleanup-safe client logic if required), opacity/translateY only, once; wrap in `@media (prefers-reduced-motion: no-preference)` so reduced-motion shows final visible layout; no new animation dependency; clean up any JS timers/listeners; do not touch shared Navbar/Footer/Marquee or replicate Hero timeline. Ensure no layout shift/hydration mismatch (prefer CSS-only; base styles fully visible).
- **Accessibility:** one `<h1>` only in Hero; Form headings section-level (`h2` etc) and aria-labelledby section; avoid duplicate identical desktop heading announcements where possible while preserving visual text; keyboard/focus-visible; input label; error/status associations; decorative media hidden; color contrast verified both themes; no color-only indicators; touch targets retained.
- **Do not touch:** shared `Navbar`, `GlobalCTA`, `SiteFooter`, `RouteGlobalCTA` (except the separately approved coordinated D-RFF5 change), `Marquee` implementation/CSS, shared Button/Design System global CSS or tokens, `globals.css`, Hero/Home/other approved pages, existing Login/Register components except coordinated link decision, dependencies/lockfiles, config, `.next`/generated files; no preview/demo routes; no Figma writes; no temporary Figma assets.
- **Post-implementation verification commands:** `npm run lint`, `npx tsc --noEmit`, `npm run build`; record exact results/environment failures honestly (e.g., font DNS/sandbox). Browser QA only after route/page exists and implementation approved: EN/AR × Dark/Light at desktop 1440/1366/1280/1200/1100, tablet 1024/820/768, mobile 430/414/390/375/360/320, wide 1920/2560; verify Panel/image/gradient, forms, copy, wrapping, focus/keyboard, validation/status, destinations, reduced-motion/no-motion, no overflow/console errors, shared shell exactly once, Hero Marquee reused inside Hero, no drag hook. Owner performs final acceptance.

---

## 11. Unresolved owner decisions

### D-RFF1 — Form style source and missing component states (authoritative Design System gap)

**Verified fact:** C1 has no reusable input/select/checkbox/validation/form component set and no error/danger token (`DESIGN_SYSTEM.md` §6/§12 #4, `AGENTS.md` §12). The C1 frames show only default/empty/resting states; direct frame measurements are the only visual source. Existing `Button` is available separately.

**Options:**
1. **Recommended:** implement Forgot Password fields/Form as section-scoped CSS using verified measurements and existing semantic tokens; reuse existing shared `Button` with section-scoped overrides only if needed; do not add global form components or tokens. Treat absent validation/error/loading states as owner-approved additions documented in the Form handoff.
2. Define a general reusable C1 form component/token set globally first — requires a broader design-system decision/update to `DESIGN_SYSTEM.md` and affects other forms; not recommended for this single section.
3. Use unstyled browser inputs or another design system — breaks C1 visual fidelity; not recommended.

**Provisional assumption:** Option 1. Form uses semantic existing tokens and locally scoped direct measurements; no invented global tokens; missing states stay conservative/accessible pending D-RFF3.
**Impact:** visual fidelity now, future form reuse, design-system scope, consistency with future owner-supplied form specs.

### D-RFF2 — Canonical route path, submit/auth behavior, and loading/success/disabled/error states

**Verified fact:** this research namespace/page name is Forgot Password (`forgot-password`), but the existing `src/components/login/login-form.tsx` renders a `Forgot password?` link with `href="/forget-password"` (path omits the `t` in Forgot). Neither `src/app/[locale]/forgot-password` nor `src/app/[locale]/forget-password` exists. Prototype shows submit Button navigating to the Login frame, and no loading/success/disabled/error backend states exist in C1.

**Options:**
1. **Recommended:** canonical route `/forgot-password`; coordinate updating the existing Login `forgot-password` link to `/forgot-password` in an approved related change. Build the C1 Form; submit performs accessible email validation and, while no reset service exists, shows an honest localized guidance/not-configured status (no fake success, no Login redirect, no network call). Add loading/sent/error states only when a real reset provider/API is approved.
2. Choose `/forget-password` to match the current Login link; update the Forgot Password research/docs/canonical path accordingly and use the same honest submit plan. (Inconsistent with natural page naming but avoids touching the existing Login link.)
3. Create route + Form and wire real password-reset/auth backend now — blocked until owner supplies service/provider, API/security requirements, email sender, and approved loading/success/error copy.
4. Leave Form unbuilt/static until backend exists — conflicts with approved-section owner rules; not recommended.

**Provisional assumption:** Option 1 with `/forgot-password`; no route/page/source is created during research; submit is non-networked validation + honest non-success guidance after copy approval.
**Impact:** permanent URL and locale routing, existing Login link update, `route-global-cta.tsx` exemption path, auth flow, user trust/security, QA scope.

### D-RFF3 — Email validation rules, error/status copy, and visual treatment

**Verified fact:** C1 only shows an empty email field with placeholder `you@example.com`; no required/rules/error/status/success copy or error token exists. Existing Login/Register use client-side validation and unavailability/error guidance as precedent.

**Options:**
1. **Recommended:** on submit require non-empty email in valid email syntax (trim; use native email semantics plus custom localized message if invalid); focus and mark invalid field with `aria-invalid`/`aria-describedby`/alert semantics; explicit visible text message, not color alone. For a valid submit with no backend, show a separate honest localized status message in a live region. Owner approves final EN/AR error and status wording; provisional wording may follow existing Login/Register authoritative auth guidance. Error treatment uses existing tokens (no new global error/danger token); spacing grows naturally without fixed Card height.
2. Browser-native validation only — simple but browser-dependent/inconsistent localization and visual alignment; not recommended for C1 auth polish.
3. Defer all validation until backend spec — leaves poor UX/accessibility and allows empty submit; not recommended.
4. Invent stricter email rules beyond native email syntax — not justified by C1; not recommended.

**Provisional assumption:** Option 1; required + email format; inline localized error and non-success status using existing auth wording/tokens, isolated/reversible until owner approves final copy and any error styling.
**Impact:** UX, accessibility, localization wording, Card natural height, need for owner authorization before production copy ships.

### D-RFF4 — Destinations for Back to home, Back to login, and link behavior

**Verified fact:** `Back to login` prototype reaction navigates to matching locale/theme/viewport Login flow frame; implicit route `/login` exists in current working tree. Desktop Panel `Back to home` pill and mobile `Back to home` row have no prototype reactions, though copy and existing Home route `/` suggest Home destination.

**Options:**
1. **Recommended:** `Back to login` / `العودة لتسجيل الدخول` → existing locale `/login` via next-intl `Link`; `Back to home` / `العودة للرئيسية` (desktop pill and mobile row) → existing locale Home `/` via next-intl `Link`; no new routes, no `href="#"`.
2. Keep `Back to home` unbound/callback-driven (visible accessible control) if owner wants a different campaign/navigation destination later.
3. Link `Back to home` to a different owner-specified route/URL (requires owner supply and external-link handling if applicable).

**Provisional assumption:** Option 1; Back to login is fixed to existing `/login`; Back to home awaits approval before wiring.
**Impact:** navigation flow, active/external link semantics, accessibility, route dependencies.

### D-RFF5 — GlobalCTA visibility on Forgot Password route (shared-shell integration)

**Owner decision:** Hide the GlobalCTA on Forgot Password, using the existing shared route exemption. The implemented path is `/forget-password`, matching the requested Login link.

**Verified fact:** `src/app/[locale]/layout.tsx` mounts `RouteGlobalCTA` around `GlobalCTA` once for every page; current `route-global-cta.tsx` returns `null` only for `/login` and `/register`. C1 Forgot Password frame shows `Header → Hero → Form → Footer` with no GlobalCTA band. Permanent rule forbids recreating/duplicating shell components inside pages.

**Options:**
1. **Recommended:** in a separately approved coordinated change, extend the existing shared `RouteGlobalCTA` exemption to the canonical Forgot Password path so layout still owns shared shell mounting/suppression exactly like auth Login/Register and the C1 page matches the frame (no GlobalCTA band). Verify no other page affected and shared rule/decision is recorded.
2. Keep `GlobalCTA` visible on Forgot Password to literally enforce every-page visibility — adds a band not present in C1 Forgot Password frame, increases page height, and diverges from Login/Register auth precedent.
3. Remove or conditionally omit `GlobalCTA` globally — breaks other approved pages; not recommended.

**Provisional assumption:** Option 1; no changes made during research; Form never suppresses/renders shell locally.
**Impact:** shared-shell behavior, route integration, page composition/height, cross-page consistency; depends on D-RFF2 canonical path.

### D-RFF6 — Panel image alt treatment

**Verified fact:** Panel is a background photo with gradient and overlaid intro copy; C1 supplies no alt text. The image is absent on mobile. Existing shared/approved patterns use decorative empty alt for non-informative backgrounds.

**Options:**
1. **Recommended:** decorative image (`alt=""`, hidden from AT/gradient CSS) because all informational Panel copy is real HTML text overlaying it.
2. Owner provides/approves localized EN/AR descriptive alt if the photo is considered meaningful content; use that alt consistently in both themes.
3. Omit Panel image/retain gradient only — loses verified C1 visual; not recommended.

**Provisional assumption:** Option 1 (`alt=""`); no extra alt copy invented.
**Impact:** screen-reader experience, authoring requirements, C1 visual fidelity.

### D-RFF7 — Mobile/tablet Panel handling, derived breakpoint, and asset loading

**Verified fact:** C1 has only 1440 desktop (Panel + Card) and 390 mobile (single Card with folded intro + below-Card back row). No tablet/intermediate frames exist. Panel is hidden on mobile; folded intro is shown inside mobile Card.

**Options:**
1. **Recommended:** show two-column Panel + Card at ≥1100px; below 1100px hide Panel and use single centered Card with folded intro, no Panel image loading on mobile/tablet; derived fluid rules in §8 (tablet single Card max ~560px, transitions 1100–1439, narrow guard ≤360).
2. Use single folded-Card composition at all widths including desktop — loses C1 desktop Panel composition; not recommended.
3. Keep two-column down to 768px or show Panel on mobile — cramps type/copy or deviates from C1 mobile; requires more owner direction, not recommended.

**Provisional assumption:** Option 1; derived breakpoint 1100 (non-token) consistent with project desktop/mobile conventions; Panel only loaded/shown at desktop; folded intro must always be available when Panel hidden.
**Impact:** tablet appearance, responsive complexity/height, image performance, copy duplication control.

### D-RFF8 — Form Implementer-owned motion treatment

**Verified fact:** Figma `get_motion_context` reports zero Form animation nodes/timelines; Hero/Header timeline is out of Form scope. `AGENTS.md` §8 mandates intentional animation for every section and forbids static treatment solely due to missing Figma motion.

**Options:**
1. **Recommended:** subtle once-only CSS entrance following §6.4 — slight opacity/translateY reveal with Panel/Card hierarchy/stagger on desktop and gentle Card reveal on mobile (~400–500ms, soft ease-out); opacity/transform only; reduced-motion renders static fully visible; no new dependency; no looping/distraction on credential entry.
2. More expressive scroll-driven/choreographed motion with GSAP/Framer Motion — adds dependency/client JS and needs owner approval; disproportionate for a single-field auth Form; not recommended.
3. No Form animation — violates mandatory intentional-motion rule; not recommended.
4. Reuse Hero's exported looping timeline on Form — would make Form controls/content loop/flicker and is not verified Form evidence; not recommended.

**Provisional assumption:** Option 1 as detailed in §6.4; motion is Implementer-owned (not Figma-specified), isolated in Form module, reversible.
**Impact:** brand motion polish, performance/reduced-motion accessibility, potential rework if owner wants a different animation style.

**Cross-reference:** Hero-specific owner decisions are recorded separately as D-RFH1–D-RFH3 in `research/forgot-password/forgot-password-hero.md` §11 (looping Hero timeline, mandatory Marquee placement, vertical-text placement). D-RFF2/D-RFF5 are needed before Forgot Password route integration can begin.

---

## 12. Acceptance criteria

- [ ] **C1-only coverage:** Form implemented for EN/AR × Desktop/Mobile × Dark/Light from C1 Forgot Password frames (`4303:60296`, `4303:60420`, `4303:60522`, `4303:60621`, `4303:77913`, `4303:78037`, `4303:78139`, `4303:78238` and matching prototype duplicates `4255:5689`, `4255:5829`, `4255:5947`, `4255:6063`, `4255:12242`, `4255:12382`, `4255:12500`, `4255:12628`); no Concept 2/3 evidence, copy, or assets.
- [ ] **Shared shell:** `Navbar`, `GlobalCTA` (per approved D-RFF5 shared RouteGlobalCTA behavior), and `SiteFooter` remain owned/mounted once by `src/app/[locale]/layout.tsx`; never recreated/duplicated inside Forgot Password Form/page; approved shell design/behavior preserved. Route/GlobalCTA decision applied consistently only after approval.
- [ ] **Section files/route discipline:** only approved Forgot Password section files and assets touched in implementation; no preview/demo routes; existing approved Login/Register/Home pages not modified except approved coordinated link/route update from D-RFF2; existing owner uncommitted work preserved.
- [ ] **Desktop layout:** ≤1440 reference reproduces Form height/padding (`40 top/80 inline/120 bottom`, Layout 1280 gap 48, 560px Panel + 672px Card at x=608 EN); AR mirrors composition by verified order (Card x=0 left, Panel x=720 right); no horizontal overflow; fluid 1100–1439 preserves hierarchy without clipping/overlap; both columns natural height/min-height 640, no fixed clipping.
- [ ] **Mobile/tablet layout:** ≤767 reference reproduces Form padding `8px 20px 64px`, content width 350 at 390, single Card padding 22/gap 16/radius 32, no Panel; mobile folded intro + Card instruction both visible; below-Card plain back row present; tablet 768–1099 uses derived single centered Card with folded intro and no Panel; ≤360 layouts wrap safely with no overflow/clipping at 320/360.
- [ ] **Exact copy:** every string in §3.1 matches C1 exactly for EN and AR, including `• — MEMBER ACCESS` / `• — دخول الأعضاء`, `FORGOT PASSWORD` / `نسيت كلمة المرور`, both descriptions per locale, `Back to home` / `العودة للرئيسية`, `Email` / `البريد الإلكتروني`, `you@example.com`, `Send reset link` / `إرسال الرابط`, `Remember it?` / `تذكرتها؟`, `Back to login` / `العودة لتسجيل الدخول`; no merged/omitted mobile description; no invented copy presented as C1 (validation/status/alt copy only per owner decisions).
- [ ] **Arrow/glyph direction:** desktop Panel back pill EN `←` left of label / AR label left of `→` right; mobile back row EN `←` left / AR label left of `→` right; submit EN label left of `→` / AR `←` left of label; rendered physical order verified in browser after shared Button implementation and matches C1 node coordinates.
- [ ] **Desktop Panel visual:** verified local Panel image `public/images/forgot-password/forgot-password-panel.webp` with cover/clipped radius 32 and gradient `rgba(8,8,8,0.2)→rgba(8,8,8,0.95)`; fixed intro eyebrow `#d4ff30`, heading `#fcfcfc` (Archivo Black Italic 48/0.92 EN, Alexandria Black 48/1.25 AR), description `#d9d9d9` (Roboto 17/1.5 EN, Readex Pro 17/1.65 AR), bottom-anchored with 40px insets; back pill radius 999, padding 14/22, gap 10, 1.5px inside rgba(255,255,255,0.6) stroke, white text/arrow; Panel treated fixed dark in both themes, no Login/Register image substituted.
- [ ] **Card/Field/Button/Footer visuals:** Card bg `bg/surface`, border 1px `border/subtle`, radius 32, padding 44 desktop / 22 mobile, gap 20/16; headings 30px desktop / 28px mobile with EN 0.92/AR 1.25 line-height and correct fonts/colors; description/instruction 14px tokens; visible label above input (Roboto Medium 14/1.5 EN, Readex Pro Medium 14/1.65 AR), label→input 8px; input height 55 EN/57 AR, radius 16, bg elevated, border strong, padding 15/18; placeholder correct size/color; Button full width height 59 EN/62 AR, radius 999, lime `accent/lime`, label/arrow `accent/on-lime`, padding 16/26, gap 10, correct Roboto/Readex Pro fonts; footer prompt/link centered gap 6 with correct styles/logical order; no invented hover/loading/disabled states.
- [ ] **Dark/Light mapping:** section `bg/base` (`#0c0c0c`/`#f4f4f1`), card `bg/surface` (`#161616`/`#ffffff`) + `border/subtle` (`#2a2a2a`/`#e0e0da`), input `bg/elevated` (`#1f1f1f`/`#eaeae5`) + `border/strong` (`#3d3d3d`/`#c9c9c2`), text/primary/secondary/muted and accent/text (`#d3fe31`/`#0052cc`) applied per §4; desktop Panel remains fixed dark in both themes; mobile folded eyebrow uses theme-aware `accent/text` (not fixed `#d4ff30`); lime submit/label/arrow unchanged across themes; verified visually EN/AR × Dark/Light; theme switching does not alter locale/direction.
- [ ] **RTL behavior:** Arabic renders RTL with Card left/Panel right desktop, right-aligned Card/Panel copy, AR footer logical prompt then link with prompt right/link left, AR mobile back row right aligned; AR mobile folded eyebrow/heading/instruction/field tokens correct; email input preserves LTR `you@example.com`/typed address bidi/caret without reversal; focus rings visible/unclipped in RTL; Arabic fonts/line-heights (1.25 display, 1.65 body/labels, Readex Pro/Alexandria) and no italic/uppercase/negative tracking; mixed-content glyph order correct; tested EN vs AR separately both viewports/themes.
- [ ] **Asset integrity:** only verified `public/images/forgot-password/forgot-password-panel.webp` used for Panel; path exists, WebP 1024×1024/134,940 bytes/SHA-256 matches §7; no runtime Figma URLs/temp URLs; no new icon/font/asset required; missing alt text handled per D-RFF6; image not loaded/used on mobile when Panel hidden where practical.
- [ ] **Interactions/destinations:** `Back to login` navigates to existing locale `/login` and Back to home wiring matches approved D-RFF4 (existing locale Home `/` or approved alternative); controls are real semantic links/buttons, no `href="#"`, no fake routes; submit does not fake success or redirect Login; prototype DISSOLVE transition not reimplemented; prototype demo reaction documented by D-RFF2.
- [ ] **Accessibility:** one page `<h1>` in Hero; Form section labelled with section-level heading(s), no second `<h1>`; visible associated email label; keyboard reachable controls and logical order in EN/AR; global focus-visible preserved; Enter submits; decorative Panel image hidden from AT per D-RFF6; any approved validation/status uses `aria-invalid`/`aria-describedby`/live alert/status + focus invalid field and explicit text not color alone; contrast verified in both themes; touch/focus targets usable; no keyboard trap.
- [ ] **Form motion/reduced motion:** Form receives intentional once-only motion per approved D-RFF8 (not a static section; not Figma-claimed); recommended subtle opacity/translateY entrance implemented without new dependencies; `prefers-reduced-motion: reduce` disables animations and all content/controls are immediately visible; no content permanently hidden if animation fails/unavailable; RTL-safe/vertical-only motion; no layout shift; any JS timers/listeners cleaned up; no console/hydration errors.
- [ ] **No horizontal drag / shell/marquee compliance:** `src/hooks/use-horizontal-drag.ts` is not imported and no custom pointer/touch drag logic exists in Form; shared Navbar/Footer/GlobalCTA not recreated; shared Marquee remains only in Hero and not duplicated in Form; Hero Marquee's added height causes no overlap/negative-margin hack with Form.
- [ ] **Verification commands & browser QA:** after implementation approval, run `npm run lint`, `npx tsc --noEmit`, `npm run build` and record exact results/environment failures honestly; complete browser/manual QA across EN/AR × Dark/Light at 1440, 1366, 1280, 1200, 1100, 1024, 820, 768, 430, 414, 390, 375, 360, 320, 1920/2560 (reasonable representative set as approved); verify image/gradient, form states per approved decisions, RTL, typing/placeholder, focus/keyboard, responsive overflow, reduced-motion, no console errors, shared shell once, Hero Marquee reuse; owner performs final manual acceptance.




