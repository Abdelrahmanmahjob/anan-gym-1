# C1 Login — 02 Form Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, dependency, or Figma changes).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-27.
**Handoff status:** Complete for research and verified asset. Implementation remains blocked on the owner decisions in §11 because C1 has **no form component set** and does not specify validation, error, loading, disabled, unchecked, or auth behavior. The verified visual specification from the Login Hi-Fi frames is complete below.

**Authoritative rules:** `AGENTS.md` and `DESIGN_SYSTEM.md`. The global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must never be re-created inside Login. Login Form has **no horizontal drag** interaction; `src/hooks/use-horizontal-drag.ts` is not applicable and no custom drag logic may be added. Every section requires intentional animation with reduced-motion support; Figma provides no Form motion timeline, so Form motion is Implementer-owned (§6.4). No Concept 2/3 evidence, copy, or assets were inspected or used.

**Authoritative Design System gap:** `DESIGN_SYSTEM.md` §6 ("Forms and inputs") and §12 item 4 state that **no C1 input/select/checkbox/validation/form component set exists** and no form styles/tokens should be invented. `AGENTS.md` §12 records the same open item. The Login Form specs below are verified **direct page-level Hi-Fi frame measurements**, not a Design System component set or global tokens; see D-LF1.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **Login** page, **`02 Form`** section only, across all 8 variants: EN/AR × Desktop (1440) / Mobile (390) × Dark / Light. Hi-Fi pages `2:11` (EN) and `2:12` (AR); prototype page `48:2`.
- Desktop two-column composition (image/intro Panel + form Card), mobile single Card composition with folded intro and below-card back row, fields, password eye icon, checked checkbox, submit button, signup row, panel gradient, exact EN/AR copy, Dark/Light token mapping, prototype interactions, absence of Form motion data, responsive/RTL plan, accessibility requirements, asset verification, and owner decisions.
- Verified local Panel image asset `public/images/login/login-panel.webp`.

### 1.2 Out of scope

- Login `01 Hero` — separate handoff `research/login/login-hero.md` (including mandatory shared Marquee integration and verified Hero motion). Note: Hero's mandatory Marquee extension increases Hero section height and therefore shifts Form's vertical start position relative to the raw Figma frame; Form flows naturally after Hero and must not compensate with negative margins.
- Shared `00 Header`, `GlobalCTA`, `Footer` — layout-managed. The C1 Login frame shows Form directly followed by Footer with no separate GlobalCTA band, but the permanent shared-layout rule still mounts GlobalCTA once before Footer on every page; do not add/remove shell elements inside Form.
- Auth backend/session implementation, account creation, password reset pages, real credential handling, and Forgot Password / Register page designs — Login Form links/controls may target those flows only after owner decisions; do not create or design those pages here.
- Shared `Marquee` or Navbar/Footer changes; no horizontal drag hook; no preview/demo routes; no source implementation or route creation in this research task; no Figma mutations; no Concept 2/3.

### 1.3 Evidence method and constraints

- Figma MCP `use_figma` read-only queries for exact node trees, bounds, fills/strokes, typography, variable bindings, radii, prototype reactions, and Light-theme node verification.
- All 8 prototype frames were checked for reactions; all Form sections were checked with `get_motion_context` — Form returns **zero animated nodes** / no timeline.
- Figma `download_assets` / `get_screenshot` were unavailable with view-only access ("Looks like you don't have edit access to this file"). The Panel image fill's official C1 `imageHash` `02ed2b1002160d4352ca5e20f51496052ba201c1` was mapped to an existing verified byte-identical local WebP copied byte-for-byte to `public/images/login/login-panel.webp`; metadata/hash verified (see §7).
- Light/Dark geometry and copy parity verified; only theme color bindings differ, except the Panel which keeps a fixed dark treatment in both themes.

### 1.4 Hi-Fi page and Form frame table (all 8 variants)

| Locale / viewport / theme | Hi-Fi page frame | `02 Form` frame | Form size | Form y in page | Layout / Panel / Card |
| --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:58940` | `4303:58982` | 1440×800 | y=480 | Layout `4303:58983`; Panel `4303:58984` (left, x=0); Card `4303:58993` (right, x=608) |
| EN Desktop Light | `4303:59076` | `4303:59118` | 1440×800 | y=480 | Panel `4303:59120`; Card `4303:59129`; same geometry |
| EN Mobile Dark | `4303:59212` | `4303:59232` | 390×643 | y=343 | Layout `4303:59233`; Card `4303:59234` only; back row `4303:59263` |
| EN Mobile Light | `4303:59323` | `4303:59343` | 390×643 | y=343 | Same structure; Card contains folded intro; no Panel |
| AR Desktop Dark | `4303:76557` | `4303:76599` | 1440×800 | y=537 | Layout `4303:76600`; Card `4303:76601` (left, x=0); Panel `4303:76628` (right, x=720) |
| AR Desktop Light | `4303:76693` | `4303:76735` | 1440×800 | y=537 | Card/Panel geometry same; Light tokens |
| AR Mobile Dark | `4303:76829` | `4303:76849` | 390×674 | y=376 | Layout `4303:76850`; Card `4303:76851` only; back row `4303:76880` |
| AR Mobile Light | `4303:76940` | `4303:76960` | 390×674 | y=376 | Same structure; Card contains folded intro; no Panel |

**Prototype duplicate frames (page `48:2`):** dark Form sections verified as EN Desktop `4255:4497`, AR Desktop `4255:11026`, EN Mobile `4255:4779`, AR Mobile `4255:11308`; Light prototype frames mirror Light Hi-Fi geometry/copy. Prototype roots are the same as listed in `login-hero.md` §1.4.

### 1.5 Internal Form node structure (Dark frames)

**EN Desktop Dark `4303:58982`**
- Layout `4303:58983` (1280×640, x=80, y=40, HORIZONTAL gap 48)
  - Panel `4303:58984` (560×640, x=0): gradient rect `4303:58985`; Intro `4303:58986` (480×219 at x=40, y=381): eyebrow `4303:58987`; heading `4303:58988`; desc `4303:58989`; back pill `4303:58990` (arrow `4303:58991`, label `4303:58992`)
  - Card `4303:58993` (672×640, x=608): heading `4303:58994`; Email block `4303:58995` (label `4303:58997`, input `4303:58998`, placeholder `4303:58999`); Password block `4303:59000` (label `4303:59002`, input `4303:59003`, masked text `4303:59004`, eye group `4303:59005`); Remember/Forgot row `4303:59008` (Check `4303:59009`: checkbox `4303:59010`, check `4303:59011`, label `4303:59012`; Forgot `4303:59013`); Button `4303:59014` (label `4303:59015`, arrow `4303:59016`); Signup row `4303:59017` (`New member?` `4303:59018`, `Create an account` `4303:59019`)

**AR Desktop Dark `4303:76599`**
- Layout `4303:76600` (1280×640, HORIZONTAL gap 48)
  - Card `4303:76601` (672×640, x=0): heading `4303:76602`; Email block `4303:76603` (Field `4303:76604`: label `4303:76605`, input `4303:76606`, placeholder `4303:76607`); Password block `4303:76608` (Field `4303:76609`: label `4303:76610`, input `4303:76611`, eye `4303:76612`, masked `4303:76615`); Remember/Forgot row `4303:76616` (Forgot `4303:76617`; Check `4303:76618`: label `4303:76619`, checkbox `4303:76620`, check `4303:76621`); Button `4303:76622` (arrow `4303:76623`, label `4303:76624`); Signup row `4303:76625` (`إنشاء حساب` `4303:76626`, `عضو جديد؟` `4303:76627`)
  - Panel `4303:76628` (560×640, x=720): gradient `4303:76629`; Intro `4303:76630` (480×214 at x=40, y=386): eyebrow `4303:76631`; heading `4303:76632`; desc `4303:76633`; back pill `4303:76634` (label `4303:76635`, arrow `4303:76636`)

**EN Mobile Dark `4303:59232`**
- Layout `4303:59233` (350×519, x=20, y=8, VERTICAL gap 24)
  - Card `4303:59234` (350×519): eyebrow `4303:59235`; heading `4303:59236`; desc `4303:59237`; Email block `4303:59238` (label `4303:59240`, input `4303:59241`, placeholder `4303:59242`); Password block `4303:59243` (label `4303:59245`, input `4303:59246`, masked `4303:59247`); Remember/Forgot row `4303:59251` (checked checkbox, `Remember me` `4303:59255`, `Forgot password?` `4303:59256`); Button `4303:59257` (label `4303:59258`, arrow `4303:59259`); Signup row `4303:59260` (`New member?` `4303:59261`, `Create an account` `4303:59262`)
- Back row `4303:59263` (109×24 at x=20, y=555; **outside Card**): arrow `4303:59264`, label `4303:59265`

**AR Mobile Dark `4303:76849`**
- Layout `4303:76850` (350×548, x=20, y=8, VERTICAL gap 24)
  - Card `4303:76851` (350×548): eyebrow `4303:76852`; heading `4303:76853`; desc `4303:76854`; Email block `4303:76855` (Field `4303:76856`: label `4303:76857`, input `4303:76858`, placeholder `4303:76859`); Password block `4303:76860` (Field `4303:76861`: label `4303:76862`, input `4303:76863`, eye `4303:76864`, masked `4303:76867`); Remember/Forgot row `4303:76868` (Forgot `4303:76869`; Check `4303:76870`: label `4303:76871`, checkbox `4303:76872`, check `4303:76873`); Button `4303:76874` (arrow `4303:76875`, label `4303:76876`); Signup row `4303:76877` (`إنشاء حساب` `4303:76878`, `عضو جديد؟` `4303:76879`)
- Back row `4303:76880` (129×26 at x=241, y=584; **outside Card**, right aligned): label `4303:76881`, arrow `4303:76882`

**Verified Light nodes (key):** EN Desktop Light Form `4303:59118`, Panel `4303:59120`, gradient `4303:59121`, Intro/heading/desc `4303:59122`/`4303:59124`/`4303:59125`, Card `4303:59129`. EN Mobile Light Form `4303:59343`; AR Desktop Light Form `4303:76735`; AR Mobile Light Form `4303:76960`.

---

## 2. Desktop and Mobile specifications

All values are **direct Figma measurements** unless marked Figma Variable/token. Exact copy is in §3.1.

### 2.1 Desktop (1440px)

| Property | EN Desktop (`4303:58982`/`59118`) | AR Desktop (`4303:76599`/`76735`) |
| --- | --- | --- |
| Section frame | 1440×800; background `bg/base` (Dark `#0c0c0c` / Light `#f4f4f1`); VERTICAL auto-layout, padding `40px 80px 120px`, gap 56 | 1440×800; same background/padding/gap; primary MIN / counter MAX layout (right aligned) |
| Layout row | 1280×640 at (80, 40); HORIZONTAL gap 48 | 1280×640 at (80, 40); HORIZONTAL gap 48 |
| Column order | Panel left x=0 (560×640), Card right x=608 (672×640) | Card left x=0 (672×640), Panel right x=720 (560×640) — verified RTL order: intro Panel right, form Card left |
| Panel container | 560×640; radius 32; `clipsContent: true`; IMAGE fill (cover) + gradient overlay + Intro overlay | 560×640 at x=720; same radius/overflow/image/gradient |
| Panel image | `public/images/login/login-panel.webp`; fill/cover; same image EN/AR & both themes | Same image |
| Panel gradient overlay | Rectangle `4303:58985` 560×640; linear gradient `#080808` at opacity 0.2 (stop 0) → `#080808` at opacity 0.95 (stop 1); `gradientTransform [[0,1,0],[-1,0,1]]` ≈ top→bottom darkening toward Intro. CSS: `linear-gradient(180deg, rgba(8,8,8,0.2), rgba(8,8,8,0.95))` | Same overlay geometry/stops; fixed in both themes |
| Panel Intro position | 480×219 at (40, 381); width 480; VERTICAL gap 16; fixed bottom-ish inset (40px side/bottom to panel edge) | 480×214 at (40, 386); VERTICAL gap 16; right aligned |
| Panel eyebrow | `• — MEMBER ACCESS`; Space Grotesk Medium 13px / 150%; tracking +16%; `#d4ff30` (fixed lime both themes) | `• — دخول الأعضاء`; Readex Pro Medium 13px / 165%; tracking 0; `#d4ff30` fixed; right aligned |
| Panel heading | `WELCOME BACK`; Archivo Black Italic 48px / 92%; `#fcfcfc` (fixed white both themes) | `أهلًا بعودتك`; Alexandria Black 48px / 125%; `#fcfcfc`; right aligned |
| Panel description | `Access your membership, classes, and account with Anan Sustainability.`; Roboto Regular 17px / 150%; `#d9d9d9` fixed | `ادخل إلى عضويتك وحصصك وحسابك مع Anan Sustainability.`; Readex Pro Regular 17px / 165%; `#d9d9d9` fixed; right aligned; isolate Latin brand text |
| Panel back pill | 158×55 at y=164; radius 999; padding 14px 22px; gap 10; inside stroke 1.5px `#ffffff` at 60% opacity; transparent bg; arrow `←` Roboto Bold 16px/150% white + `Back to home` Roboto Bold 15px/150% white; left aligned (x=0 in Intro) | 178×57 at (302, 157); radius 999; 1.5px white/60% stroke; `العودة للرئيسية` Readex Pro SemiBold 15px / 165% white + arrow `→` Readex Pro SemiBold 16px / 165% white; right aligned (x=302 in 480 Intro) |
| Card container | 672×640 at x=608; radius 32; background `bg/surface` (Dark `#161616` / Light `#ffffff`); inside border 1px `border/subtle` (Dark `#2a2a2a` / Light `#e0e0da`); VERTICAL gap 20; padding 44; clipsContent true | 672×640 at x=0; same surface/border/radius/padding/gap |
| Card heading | `WELCOME BACK`; Archivo Black Italic 30px / 92%; `text/primary`; 582×28 at y≈45 | `أهلًا بعودتك`; Alexandria Black 30px / 125%; `text/primary`; 582×38 at y≈45; right aligned |
| Email block | y≈93; 582×84; label `Email` Roboto Medium 14px / 150% `text/primary`; input 582×55 (see field specs) at y≈31 | y≈103; 582×88; label `البريد الإلكتروني` Readex Pro Medium 14px / 165% `text/primary`, right aligned at x≈484; input 582×57 |
| Password block | y≈197; 582×84; label `Password` Roboto Medium 14px / 150% `text/primary`; input 582×55; eye group 18×18 at x=545 y≈18.5 | y≈211; 582×88; label `كلمة المرور` Readex Pro Medium 14px / 165% `text/primary`, right aligned at x≈511; input 582×57; eye group 18×18 at x=19 (left/inline-end) |
| Input field visual | Background `bg/elevated` (Dark `#1f1f1f` / Light `#eaeae5`); border 1px `border/strong` (Dark `#3d3d3d` / Light `#c9c9c2`); radius 16; padding 15px 18px; HORIZONTAL SPACE_BETWEEN / CENTER; placeholder/masked text 15px Roboto Regular / Readex Pro Regular, `text/muted` (Dark `#8a8a8a` / Light `#6b6b6b`); eye 18×18 two vector stroke shapes, strokeWeight 2, `text/muted` | Same tokens/radius/padding; input height 57px; content/placeholder right aligned; eye at left (inline-end) |
| Placeholder text | Email `you@example.com`; Password masked `••••••••` (8 bullets; visual placeholder/bullet display, not a prefilled credential) | Email `you@example.com`; Password `••••••••` |
| Remember/Forgot row | y≈301; 582×21; HORIZONTAL SPACE_BETWEEN/CENTER: left Check 122×21 (checkbox 20×20 + `Remember me` Roboto Regular 14px/150% `text/secondary` `#b5b5b5`); right `Forgot password?` Roboto Bold 14px/150% `accent/text` at x=469 | y≈319; 582×23; SPACE_BETWEEN/CENTER: left `نسيت كلمة المرور؟` Readex Pro SemiBold 14px/165% `accent/text` at x=0; right Check 73×23 (`تذكرني` Readex Pro Regular 14px/165% `text/secondary` at x=0 + checkbox 20×20 at x=53) |
| Checkbox visual | 20×20, radius 6; **checked state shown only:** background `accent/lime` `#d3fe31` in both themes; check `✓` Roboto Bold 13px / 100% `#0c0c0c` positioned ~x=4,y=2 inside | 20×20, radius 6, lime fill; check `✓` Readex Pro SemiBold 13px / 100% `#0c0c0c`; label/checkbox order in AR: label right, box left (visual reading start at right) |
| Submit button | y≈342; 582×59; HORIZONTAL center; gap 10; padding 16px 26px; radius 999; background `accent/lime` `#d3fe31` both themes; color `#0c0c0c`; label `Sign in` Roboto Bold 16px / 150% + arrow `→` Roboto Bold 18px / 150%; visual order label then arrow at right | y≈362; 582×62; same pill/fill; arrow `←` Readex Pro SemiBold 18px/165% at x≈223 + label `تسجيل الدخول` Readex Pro SemiBold 16px/165% at x≈251; arrow left/leading, label right |
| Signup row | y≈421; 582×21; horizontal centered gap 6; `New member?` Roboto Regular 14px/150% `text/secondary` + `Create an account` Roboto Bold 14px/150% `accent/text` | y≈444; 582×23; visual right→left: `عضو جديد؟` Readex Pro Regular 14px/165% `text/secondary` (right) + `إنشاء حساب` Readex Pro SemiBold 14px/165% `accent/text` (left); gap 6 |
| Content end / height | Content ends around y≈442 inside 640px Card; approx 198px empty space at bottom. Panel/Intro fixed 640 frame. Do not force card content to fill; use `min-height: 640px` only if needed at exact desktop and allow natural growth if text wraps | Content ends around y≈467 inside 640 Card; similar bottom space; Panel/Intro y≈386–600 within 640 |

**Desktop behavior notes:** the Panel Intro is the only place desktop shows the eyebrow and description; the desktop Card does not repeat them. Panel image + gradient is a fixed dark treatment in both page themes (white overlay text remains fixed). Card, inputs, text, links, and borders are theme-aware (§4).

### 2.2 Mobile (390px)

| Property | EN Mobile (`4303:59232`/`59343`) | AR Mobile (`4303:76849`/`76960`) |
| --- | --- | --- |
| Section frame | 390×643; `bg/base`; VERTICAL gap 28; padding `8px 20px 64px` | 390×674; `bg/base`; VERTICAL gap 28; padding `8px 20px 64px`; right aligned layout |
| Layout | 350×519 at (20, 8); VERTICAL gap 24 | 350×548 at (20, 8); VERTICAL gap 24 |
| Panel | **None** — mobile hides the Panel photo/gradient/back pill; no image loaded/displayed in section | **None** |
| Card | 350×519; radius 32; background `bg/surface`; border 1px `border/subtle`; VERTICAL gap 16; padding 22px | 350×548; same container specs/tokens; right aligned |
| Folded intro in Card | Eyebrow `• — MEMBER ACCESS` (Space Grotesk Medium 13/1.5, +16%, `accent/text`); heading `WELCOME BACK` Archivo Black Italic 28px / 92% `text/primary`; description same copy as desktop Panel, Roboto Regular 15px/150% `text/secondary` (`#b5b5b5` Dark / `#4a4a4a` Light) | Eyebrow `• — دخول الأعضاء` Readex Pro Medium 13px/1.65 `accent/text`; heading `أهلًا بعودتك` Alexandria Black 28px / 125% `text/primary` (304×35 at y=60); desc same Arabic copy Readex Pro Regular 15px/165% `text/secondary` (304×50 at y=111); right aligned |
| Email block | y≈163; 304×84; label `Email`; input 304×55; placeholder `you@example.com` | y≈177; 304×88; label `البريد الإلكتروني`; input 304×57; placeholder right aligned |
| Password block | y≈263; 304×84; label `Password`; input 304×55; masked bullets; eye at x=267 (inline-end right) | y≈281; 304×88; label `كلمة المرور`; input 304×57; eye at x=19 (inline-end left); masked bullets |
| Remember/Forgot row | y≈363; 304×21; Remember left, Forgot right | y≈385; 304×23; Forgot left, Remember right |
| Submit button | y≈400; 304×59; `Sign in` + `→`; same fill/radius/padding/gap as desktop | y≈424; 304×62; `←` + `تسجيل الدخول`; same fill/radius |
| Signup row | y≈475; 304×21; `New member?` + `Create an account` | y≈502; 304×23; `عضو جديد؟` + `إنشاء حساب` |
| Back to home row | **Outside Card**, 109×24 at x=20, y=555; gap 8; arrow `←` Roboto Bold 16/150% `text/primary` + label `Back to home` Roboto Bold 15/150% `text/primary`; no pill/border/background; left aligned | **Outside Card**, 129×26 at x=241, y=584; gap 8; label `العودة للرئيسية` Readex Pro SemiBold 15/165% `text/primary` + arrow `→` Readex Pro SemiBold 16/165% `text/primary`; no pill/border; right aligned |
| Card internal positions | Eyebrow/heading/desc occupy top of Card; Email y=163, Password y=263, Row y=363, Button y=400, Signup y=475; Card height 519 | Email y=177, Password y=281, Row y=385, Button y=424, Signup y=502; Card height 548 |

**Key responsive content rule:** the mobile Card is not just the desktop Card narrowed — it folds the desktop Panel Intro (eyebrow, heading, description) into the top of the Card and replaces the desktop Panel back pill with a plain back row outside/below the Card. Panel image/gradient/pill are not shown on mobile.

---

## 3. EN and AR differences

### 3.1 Exact copy (authored independently per C1 frame — not mechanically translated)

| Element | English | Arabic |
| --- | --- | --- |
| Panel eyebrow (desktop) / Card eyebrow (mobile) | `• — MEMBER ACCESS` | `• — دخول الأعضاء` |
| Panel heading (desktop) & Card heading (desktop/mobile) | `WELCOME BACK` | `أهلًا بعودتك` |
| Panel description (desktop) / Card desc (mobile) | `Access your membership, classes, and account with Anan Sustainability.` | `ادخل إلى عضويتك وحصصك وحسابك مع Anan Sustainability.` |
| Back control label | `Back to home` | `العودة للرئيسية` |
| Email label | `Email` | `البريد الإلكتروني` |
| Password label | `Password` | `كلمة المرور` |
| Email placeholder | `you@example.com` | `you@example.com` |
| Password masked placeholder/display | `••••••••` (8 bullets) | `••••••••` (8 bullets) |
| Remember checkbox label | `Remember me` | `تذكرني` |
| Forgot password link | `Forgot password?` | `نسيت كلمة المرور؟` |
| Submit button label | `Sign in` | `تسجيل الدخول` |
| New-member prompt | `New member?` | `عضو جديد؟` |
| Create-account link | `Create an account` | `إنشاء حساب` |
| Submit arrow glyph | `→` (label left, arrow right) | `←` (arrow left, label right) |
| Back arrow glyph | `←` (desktop pill and mobile row) | `→` (desktop pill and mobile row; **not** `←`) |

Notes:
- Keep exact punctuation and glyphs: `Forgot password?` / `نسيت كلمة المرور؟`; `New member?` / `عضو جديد؟`; `you@example.com` lowercase; 8 bullet characters for masked password; em dash in eyebrow with leading bullet `• — ...`.
- In EN, `Back to home` pill uses `←` before label (or leading) and Sign in uses label then `→`; in AR, the panel back pill/mobile row uses `→` (right-pointing) while Sign in uses `←` leading before label. Do not reuse a generic mirrored arrow blindly; follow verified per-control glyphs.
- `Anan Sustainability` stays Latin in the Arabic description; keep `you@example.com` LTR. Wrap/isolate these mixed-content strings with `bdi`/`dir`/appropriate CSS so bidi does not reorder punctuation/brand or email.

### 3.2 Typography, alignment, and ordering differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Panel/card eyebrow | Space Grotesk Medium 13/1.5, tracking +16% | Readex Pro Medium 13/1.65, tracking 0 |
| Display headings | Archivo Black Italic; Panel 48/0.92, Card desktop 30/0.92, mobile 28/0.92 | Alexandria Black; 48/1.25, 30/1.25, 28/1.25; no italic/uppercase/negative tracking |
| Panel description | Roboto Regular 17/1.5 desktop, 15/1.5 mobile | Readex Pro Regular 17/1.65 desktop, 15/1.65 mobile |
| Labels | Roboto Medium 14/1.5 | Readex Pro Medium 14/1.65 |
| Inputs/placeholder/masked | Roboto Regular 15/1.5, height 55px | Readex Pro Regular 15/1.65, height 57px; right aligned |
| Links | Roboto Bold 14/1.5 or SemiBold equivalent for action links; accent color | Readex Pro SemiBold 14/1.65; `نسيت كلمة المرور؟` and `إنشاء حساب`; accent color |
| Submit button | Roboto Bold 16/1.5 label; arrow 18; height 59px; label then arrow `→` | Readex Pro SemiBold 16/1.65 label; arrow 18/1.65; height 62px; arrow `←` left, label right |
| Back control | Roboto Bold 15/1.5 label, arrow 16; EN pill 158×55 desktop, plain row mobile | Readex Pro SemiBold 15/1.65 label, arrow 16/1.65; AR pill 178×57 desktop, plain row mobile; arrow `→` |
| Desktop layout order | Panel intro on left (lead), form Card on right | Intro Panel on right (lead in RTL), form Card on left — verified Figma positions x=720 Panel, x=0 Card |
| Panel Intro alignment | Left aligned; back pill at x=0 within Intro | Right aligned; back pill at x=302 within 480 width |
| Form labels/inputs | Left aligned; eye icon at right end of password input (x=545 desktop, x=267 mobile) | Right aligned labels/content; eye at left end (x=19 desktop/mobile) |
| Remember/Forgot row | Remember (checkbox+label) left, Forgot link right | Forgot link left, Remember (label right, checkbox left) right; logical row appears mirrored per RTL |
| Signup row | Centered: `New member?` then `Create an account` | Centered reading order: `عضو جديد؟` (right) then `إنشاء حساب` (left); visual right→left |
| Desktop duplicate heading | Both Panel Intro and Card display `WELCOME BACK` (same string at 48px and 30px) | Both Panel and Card display `أهلًا بعودتك` (48px and 30px) |

---

## 4. Dark and Light differences

Card, fields, links, labels, and section background are **theme-aware**; Panel image, gradient, white overlay text, and Panel eyebrow/back pill remain a **fixed dark treatment** in both themes.

| Element | Dark | Light | Token / evidence |
| --- | --- | --- | --- |
| Form section background | `#0c0c0c` | `#f4f4f1` | `bg/base` |
| Card surface | `#161616` | `#ffffff` | `bg/surface` (verified Light `4303:59129` white card) |
| Card border (inside 1px) | `#2a2a2a` | `#e0e0da` | `border/subtle` (verified Light stroke) |
| Card heading / field labels | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Card eyebrow (mobile) | `#d3fe31` | `#0052cc` | `accent/text` |
| Card description (mobile) | `#b5b5b5` | `#4a4a4a` | `text/secondary` |
| Input background | `#1f1f1f` | `#eaeae5` | `bg/elevated` |
| Input border (inside 1px) | `#3d3d3d` | `#c9c9c2` | `border/strong` |
| Placeholder / masked text / eye icon | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| `Remember me` / `New member?` labels | `#b5b5b5` | `#4a4a4a` | `text/secondary` |
| `Forgot password?` / `Create an account` links | `#d3fe31` | `#0052cc` | `accent/text` (verified Light `#0052cc`) |
| Checkbox checked fill | `#d3fe31` | `#d3fe31` | `accent/lime` fixed (Lime stays lime both themes) |
| Checkbox check `✓` | `#0c0c0c` | `#0c0c0c` | fixed on-lime dark ink |
| Submit button background | `#d3fe31` | `#d3fe31` | `accent/lime` fixed |
| Submit button label/arrow | `#0c0c0c` | `#0c0c0c` | `accent/on-lime` / fixed dark ink |
| Mobile back row text/arrow | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Panel image / gradient | Image fixed; gradient `#080808` 0.2→0.95 fixed | Same fixed dark panel treatment | direct fixed panel treatment |
| Panel eyebrow | `#d4ff30` | `#d4ff30` | direct fixed lime (not `accent/text`; stays lime in Light) |
| Panel heading / back pill text | `#fcfcfc` / `#ffffff` | `#fcfcfc` / `#ffffff` | direct fixed light text; white/60% pill stroke fixed |
| Panel description | `#d9d9d9` | `#d9d9d9` | direct fixed light gray |

- Verified Light values include Form background `#f4f4f1`, Card `#ffffff` with `#e0e0da` border, headings/labels dark, links/accent `#0052cc`, panel `WELCOME BACK`/description remain white/`#d9d9d9` on the image.
- Geometry and copy are identical Dark vs Light; no hidden elements differ by theme.
- The fixed-dark Panel is a deliberate section-specific treatment; keep it fixed inside its rounded 32px container while the section/page behind it switches with theme.

---

## 5. Layout and typography

### 5.1 Token vs direct measurement — and Design System gap

**Verified tokens/variables:** `bg/base`, `bg/surface`, `bg/elevated`, `text/primary`, `text/secondary` (conditionally verified via values; `#b5b5b5`/`#4a4a4a` and `#d9d9d9` fixed panel), `text/muted`, `accent/text`, `accent/lime`, `accent/on-lime`, `border/subtle`, `border/strong`, radii `radius/md` (16px) and `radius/pill` (999px), typography families loaded by `next/font`.

**Direct page-level measurements (NOT global tokens):**

| Item | Value | Classification / note |
| --- | --- | --- |
| Section height reference | 800 desktop; 643 EN mobile; 674 AR mobile | Direct reference; do not hard-code fixed height; flow naturally |
| Section padding | `40px 80px 120px` desktop; `8px 20px 64px` mobile | Direct |
| Layout gap | 48px desktop; 24px mobile Layout; Section vertical gap 56px desktop / 28px mobile | Direct |
| Panel size | 560×640 desktop | Direct; hidden mobile |
| Card size | 672×640 desktop; 350×519 EN mobile / 350×548 AR mobile | Direct minimum/reference; grow naturally with wrapped copy |
| Panel/Card radius | 32px | **Direct** (not a verified 32px token; scoped locally, do not promote) |
| Card padding | 44px desktop; 22px mobile | Direct |
| Card internal gaps | 20px desktop; 16px mobile | Direct |
| Input height | 55px EN / 57px AR | Direct |
| Input padding | 15px 18px | Direct |
| Input radius | 16px | `radius/md` token |
| Input border | 1px inside | Direct/token color `border/strong` |
| Checkbox | 20×20, radius 6px | Direct (6px not a global radius token) |
| Eye icon | 18×18, strokeWeight 2 | Direct vector spec |
| Checkmark | 13px / 100% | Direct |
| Submit button | height 59px EN / 62px AR; radius 999; padding 16px 26px; gap 10px | Radius token; sizes direct |
| Back pill (desktop) | EN 158×55, AR 178×57; radius 999; padding 14px 22px; gap 10px; stroke 1.5px white/60% | Direct |
| Mobile back row | EN 109×24 at x=20,y=555; AR 129×26 at x=241,y=584 | Direct; outside Card, no pill |
| Panel gradient | `#080808` 0.2 → 0.95 | Direct fixed overlay |
| Typography sizes/line-heights/tracking | see §5.2 | Direct; families from `next/font` |
| Form input/checkbox/validation components | **No C1 component set** | `DESIGN_SYSTEM.md` §6/§12 #4; **do not invent global tokens/components**; Login frame values remain section-scoped pending D-LF1 |

### 5.2 Typography summary

| Element | EN desktop | EN mobile | AR desktop | AR mobile |
| --- | --- | --- | --- | --- |
| Eyebrow | Space Grotesk Medium 13px / 1.5, tracking +0.16em | Same | Readex Pro Medium 13px / 1.65, tracking 0 | Same |
| Panel/Intro heading | Archivo Black Italic 48px / 0.92 | — (folded into Card) | Alexandria Black 48px / 1.25 | — |
| Card heading | Archivo Black Italic 30px / 0.92 | 28px / 0.92 | Alexandria Black 30px / 1.25 | 28px / 1.25 |
| Panel/Card description | Roboto Regular 17px / 1.5 | 15px / 1.5 | Readex Pro Regular 17px / 1.65 | 15px / 1.65 |
| Field labels | Roboto Medium 14px / 1.5 | Same | Readex Pro Medium 14px / 1.65 | Same |
| Inputs/placeholders/masked | Roboto Regular 15px / 1.5 | Same | Readex Pro Regular 15px / 1.65 | Same |
| Checkbox label | Roboto Regular 14px / 1.5 | Same | Readex Pro Regular 14px / 1.65 | Same |
| Checkmark | Roboto Bold 13px / 1.0 | Same | Readex Pro SemiBold 13px / 1.0 | Same |
| Forgot / Create account links | Roboto Bold 14px / 1.5 | Same | Readex Pro SemiBold 14px / 1.65 | Same |
| Submit label | Roboto Bold 16px / 1.5 | Same | Readex Pro SemiBold 16px / 1.65 | Same |
| Submit arrow | Roboto Bold 18px / 1.5 | Same | Readex Pro SemiBold 18px / 1.65 | Same |
| Back label / arrow | Roboto Bold 15px / 1.5 & 16px / 1.5 | Same (plain row) | Readex Pro SemiBold 15px / 1.65 & 16px / 1.65 | Same (plain row) |

- English display headings use Archivo Black Italic (font loaded italic 900); Arabic uses Alexandria Black regular style at 1.25 line-height per verified Login frames (not italic, no uppercase transform, no negative tracking). No fixed heights that clip Arabic glyphs; allow card/rows to grow naturally.
- On desktop both Panel Intro and Card visually display the same heading string (`WELCOME BACK` / `أهلًا بعودتك`) at different sizes; see §6.5 for recommended heading semantics (avoid duplicate same-name headings/landmarks for screen readers where feasible).
- Desktop Panel Intro/back pill and Card are not vertically identical in content height; content is positioned per Figma (Intro at bottom of Panel) using flex column with `margin-top:auto` or equivalent positioning, while Card uses normal vertical flow.

---

## 6. Components and interactions

### 6.1 Reuse, architecture, and component shape

- **Global shell:** `Navbar`, `GlobalCTA`, `SiteFooter` are mounted once by `src/app/[locale]/layout.tsx`. Never recreate them inside Form. The shared layout includes GlobalCTA even though the C1 Login frame shows Form followed directly by Footer; keep layout behavior intact.
- **Existing shared components that may be reused:**
  - `Button` (`src/components/design-system/button.tsx`) supports `variant="primary"`, `direction="ltr" | "rtl"`, `showArrow` (arrow after label LTR `→`; arrow before label RTL `←`), `label`, `href`, `type`, `className`. It already matches the primary lime pill + arrow direction convention (EN label + `→`, AR `←` + label). Login needs full-width `582px` desktop / `304px` mobile with heights `59px` EN / `62px` AR and padding `16px 26px`, label/arrow typography line-height 1.5/1.65; these can be applied via a Login-scoped `className` override to existing `Button` (`type="submit"`, `variant="primary"`, `showArrow`, `direction={locale === "ar" ? "rtl" : "ltr"}`) rather than forking a button. Avoid global Button style changes; verify the rendered arrow size/position/font weight (EN 18px bold, AR 18px semibold) matches C1. If shared Button cannot safely express required states/typography without invasive changes, extend it genuinely or keep a scoped Login button only with owner approval under D-LF1 (do not fork casually).
  - Icons: `lucide-react` is installed and current project convention uses it for UI icons. Password eye glyph is a verified 18×18, strokeWeight 2, muted-color two-stroke eye shape (`4303:59005`, `76612`, `76864` etc.); use `Eye`/`EyeOff` at 18px, `strokeWidth={2}` or equivalent, with hover/focus/toggle states per D-LF5. `Check`/checkmark can be a real checkbox visual or glyph `✓` styled per spec; arrows are literal glyphs (`→`, `←`) as verified.
  - `next/image` for the Panel image with `fill`, `sizes`, `alt`; guard asset existence with `existsSync`/`hasPublicAsset` pattern as existing components do so a missing file cannot cause a broken request; preserve the 560×640 rounded slot if missing. `priority={false}` (below Hero) / appropriate loading; image is desktop-only and should not be fetched on mobile (render conditionally/CSS `display:none` alone may still fetch; use responsive markup or `sizes`/media guard to avoid wasted mobile load if feasible without hydration mismatch).
- **No shared Input/Checkbox/Form component exists:** do not invent a global `Input` primitive or tokens in this scope. Build Login-scoped accessible controls in a new Login folder, pending D-LF1:
  - Suggested files: `src/components/login/login-form.tsx` (`"use client"` for controlled state, validation, password toggle, checkbox, submit handling) and `src/components/login/login-form.module.css`. If copy/data needs separation, optional `src/components/login/login-form-data.ts` typed `AppLocale`; keep the client island minimal (form only, not Hero/Marquee/shell).
  - Use native `<form>`, `<label htmlFor>`, `<input id name type autoComplete required>`, native `<input type="checkbox">` visually styled, real `<button>`/`Link`; no div-only controls.
- **Suggested page composition (future implementation, pending route approval):** `src/app/[locale]/login/page.tsx` (not created in research) with `<main id="main-content"><LoginHero locale={locale} /><LoginForm locale={locale} /></main>`. Shared layout supplies Navbar/GlobalCTA/Footer. Do not create route/page without owner route approval (shared-shell D1).
- **Horizontal drag:** none in Form. Do not import/use `useHorizontalDrag` or add pointer/mouse/touch drag logic. The password visibility toggle is a click/keyboard button, not drag.
- **Existing reference:** `src/components/contact/contact-form.tsx` is the closest existing client-side form pattern (typed copy, local validation, `Button` submit, `styles` module) but its visual style/validation states are **not** C1 Login-verified. Reference only the client-island/accessibility structure; do not copy contact form styles or assume Login validation copy.

### 6.2 Verified prototype interactions (all 8 variants)

All reactions use `NAVIGATE`, transition `DISSOLVE` `0.35s`, easing `EASE_OUT`.

| Prototype frame root | Control (node) | Destination | Notes |
| --- | --- | --- | --- |
| EN Desktop Dark `4255:4445` | Forgot password? `4255:4528` | `4255:5637` — `Desktop · EN · Dark · Forgot Password` (1440×1846) | Full frame destination exists; page/route out of scope |
| EN Desktop Dark `4255:4445` | Submit Button `4255:4529` | `56:2916` — `▶ Desktop · EN · Dark` Home (1440×900) | Prototype only — implies successful sign-in; not real auth behavior |
| EN Desktop Light `4255:4607` | Forgot `4255:4680` | `4255:5787` — `Desktop · EN · Light · Forgot Password` | — |
| EN Desktop Light `4255:4607` | Submit `4255:4681` | `56:3428` — `▶ Desktop · EN · Light` Home | — |
| EN Mobile Dark `4255:4749` | Forgot `4255:4803` | `4255:5917` — `Mobile · EN · Dark · Forgot Password` (390×1876.8) | — |
| EN Mobile Dark `4255:4749` | Submit `4255:4804` | `61:6259` — `▶ Mobile · EN · Dark` Home | — |
| EN Mobile Light `4255:4887` | Forgot `4255:4931` | `4255:6043` — `Mobile · EN · Light · Forgot Password` | — |
| EN Mobile Light `4255:4887` | Submit `4255:4932` | `61:6479` — `▶ Mobile · EN · Light` Home | — |
| AR Desktop Dark `4255:10974` | Forgot `4255:11057` | `4255:12190` — `Desktop · AR · Dark · Forgot Password` | — |
| AR Desktop Dark `4255:10974` | Submit `4255:11058` | `56:3940` — `▶ Desktop · AR · Dark` Home | — |
| AR Desktop Dark `4255:10974` | Create an account `4255:11063` | `4255:11546` — `Desktop · AR · Dark · Register` (1440×1964) | AR only has Create-account reaction |
| AR Desktop Light `4255:11136` | Forgot `4255:11196` | `4255:12340` — `Desktop · AR · Light · Forgot Password` | — |
| AR Desktop Light `4255:11136` | Submit `4255:11201` | `56:4452` — `▶ Desktop · AR · Light` Home | — |
| AR Desktop Light `4255:11136` | Create account `4255:11205` | `4255:11726` — `Desktop · AR · Light · Register` | — |
| AR Mobile Dark `4255:11278` | Forgot `4255:11332` | `4255:12470` — `Mobile · AR · Dark · Forgot Password` (390×1970.8) | — |
| AR Mobile Dark `4255:11278` | Submit `4255:11333` | `61:6699` — `▶ Mobile · AR · Dark` Home | — |
| AR Mobile Dark `4255:11278` | Create account `4255:11338` | `4255:11886` — `Mobile · AR · Dark · Register` (390×2464.8) | — |
| AR Mobile Light `4255:11428` | Forgot `4255:11468` | `4255:12608` — `Mobile · AR · Light · Forgot Password` | — |
| AR Mobile Light `4255:11428` | Submit `4255:11473` | `61:6919` — `▶ Mobile · AR · Light` Home | — |
| AR Mobile Light `4255:11428` | Create account `4255:11477` | `4255:12054` — `Mobile · AR · Light · Register` | — |

**No reactions in prototype for:**
- `Create an account` in any EN variant (EN recent prototype has no reaction on that link; AR has Register navigation).
- `Back to home` (desktop pill/mobile row) in any EN/AR variant.
- Password eye icon in any variant.
- Checkbox / `Remember me` in any variant.
- Panel image/intro text, fields, or labels.

**Important:** the prototype's Submit → Home reaction is prototype demonstration only, not verified authentication. No API/session/backend exists in this repository. Do not fake successful login or create dead routes; see D-LF2/D-LF4.

### 6.3 Verified Form motion evidence — none in Figma

`get_motion_context` on Form sections (EN Desktop Dark `4255:4497`, AR Desktop Dark `4255:11026`, EN Mobile Dark `4255:4779`, AR Mobile Dark `4255:11308`) returned **`nodes: []`** — zero animated nodes and no timeline. The verified 2-second looping timeline belongs only to Header + Login Hero (see `login-hero.md` §6.3); Form is not part of it. There are no verified hover/focus/pressed/validation/loading motion timelines in Figma.

### 6.4 Implementer-owned Form animation direction (required by §8 owner rule)

Because Figma has no Form motion evidence, the Implementer owns designing an intentional, section-appropriate animation treatment (never static), without claiming Figma-specified motion. Recommended direction using CSS-only / minimal client code and no new dependency:

- **Section entrance (desktop):** gentle coordinated settle when Form enters viewport: Panel image/gradient container fades/rises subtly (e.g., opacity 0→1, translateY ~12–16px, ~600–700ms ease-out) and Intro content staggers in (eyebrow → heading → desc → pill, short 60–90ms stagger); Card arrives slightly after Panel (e.g., opacity 0→1, translateY ~16–20px, ~550–650ms ease-out). Avoid heavy zoom/parallax over the form fields; keep form controls stable and readable.
- **Mobile:** simpler single reveal (Card opacity 0→1 + translateY ~12–16px, ~450–550ms ease-out; optional small stagger for eyebrow/heading before fields) and back row fade; no horizontal motion, no layout shift, no img/panel animation since Panel is hidden.
- **Interaction micro-states (implementer-owned):** subtle transitions for input focus/background/border, checkbox check mark, eye button hover/focus, link hover/focus underline/opacity, submit button `transform: translateY(-1px)`/brightness on hover/active where appropriate; visible focus styles must remain the global accessible outline and never be removed. Figma does not specify hover/active/focus/error/loading visuals; keep these restrained, token-based, and section-scoped pending D-LF1/D-LF3.
- **Visibility/fallback:** base render and no-JS/no-animation state must show all Form content fully visible; entrance initial `opacity: 0` must exist only inside animation keyframes/transition setup that still ends visible, never as a persistent base style hidden behind JS or an observer that may fail. Prefer CSS animations on load, or if using `IntersectionObserver` for scroll-triggered reveal (mobile Form may be below fold once Marquee is added), set visible fallback, disconnect/cleanup observer on unmount, and guard SSR/hydration (no hydration mismatch).
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables entrance transforms/animations and all non-essential micro-transitions; content shows immediately in final state. Marquee's own reduced-motion behavior remains owned by shared Marquee.
- **RTL / responsive:** use vertical translate + opacity only (direction-neutral) or logical translation; do not slide horizontally in a way that looks wrong in RTL; ensure Arabic glyphs/labels aren't clipped during animation; no layout shift/CLS; animations respect touch/keyboard.
- **Performance/cleanup:** GPU-friendly transform/opacity; avoid animating box-shadow/large filters continuously; keep browser motion in the minimal `"use client"` form island (or CSS); clean up observers/timers/listeners on unmount/dependency re-run; no duplicate triggers or memory leaks; no console errors; no new animation dependency without owner approval. Use `will-change` sparingly only if needed.

### 6.5 Accessibility and form semantics (mandatory; gaps flagged)

- **Landmarks/headings:** Form `<section aria-labelledby>`; page `<h1>` stays in Hero. Recommend one accessible heading for the form area (e.g., Card heading as `<h2>` with an id used by form/region label; Panel heading rendered as styled `<p>` or non-heading visual so screen readers do not encounter two identical headings "WELCOME BACK" / "أهلًا بعودتك" in the same section; if both are headings, they must be differentiated/ordered intentionally). Confirm in accessibility tree.
- **Labels and helpers:** every input has a persistent visible `<label htmlFor>` matching exact copy (`Email`/`Password` etc.); placeholders are never labels. Use `type="email"` (`inputMode="email"`, `autoComplete="email"`, `name="email"`), `type="password"` (`autoComplete="current-password"`, `name="password"`), `required`; `aria-describedby` for helper/error text; error states require `aria-invalid` and clear localized identification (no C1 error design exists; see D-LF3).
- **Password visibility:** eye icon is an icon-only button (`type="button"`) with localized accessible name; must not act as submit; toggling switches password input between `password` and `text` while preserving value/focus/caret; see D-LF5. Without functional toggle (not recommended), do not expose a non-working focusable button; owner must decide.
- **Checkbox:** real `<input type="checkbox">` (visually hidden but accessible or custom-styled native input), associated label `Remember me`/`تذكرني`; label click toggles; checked visual 20×20 radius 6 lime + check; keyboard Space works; focus-visible visible. Unchecked state/initial/semantics are open (D-LF6). Do not pre-check via disabled/noninteractive image; if default checked is adopted, use `defaultChecked`/state.
- **Links/actions:** `Forgot password?`/`نسيت كلمة المرور؟`, `Create an account`/`إنشاء حساب`, `Back to home`/`العودة للرئيسية` must be real keyboard-focusable controls (link/button) with accessible roles; no dead hrefs/routes until approved (D-LF4). Arrows/icons decorative `aria-hidden="true"`; visible labels carry meaning.
- **Submit:** real `<button type="submit">` inside `<form>`; Enter submits from fields per browser behavior; loading/disabled state is not in Figma (see D-LF2/D-LF3) but implementation must prevent duplicate submissions and expose busy state accessibly (`disabled` + `aria-busy`/status) if auth is wired. If no backend, do not fake success; show owner-approved status or non-destructive handling.
- **Focus & keyboard:** logical DOM order follows visual reading order in both LOCALES (desktop Panel intro then Card; within card heading→email→password→remember/forgot→submit→signup; mobile same with intro in card, then back row). Global `:focus-visible` 2px lime outline offset 4px must remain visible on every control, including dark Card and fixed-dark Panel back pill; test contrast of lime focus ring on lime submit button/surfaces where necessary (existing global rule may need a scoped alternate visible focus ring? Do not remove focus indication; verify contrast against `#d3fe31` button background — lime-on-lime outline could be low contrast on the submit button; consider `outline-color`/offset/shadow sufficient contrast while preserving visible focus).
- **Error/status announcements:** use inline text associated with fields + `aria-live`/`role="alert"` sparingly; move focus to first invalid field on submit; do not rely on color alone; validation behavior/copy beyond Figma requires owner decision D-LF3.
- **Grouping:** semantic `<form>` landmark accessible name; fields grouped naturally; remember/forgot row and signup row readable in DOM/reading order; screen-reader names include Arabic labels/links. `aria-label`/text for Panel back link; image decorative `alt=""` (see D-LF7).
- **Reduced motion:** all Form animations disabled/shortened under `prefers-reduced-motion`; content stays visible/usable; no mandatory motion to access controls.

---

## 7. Asset inventory with verified local paths

All required Form assets exist locally and were verified.

| Asset | Figma slot / evidence | Actual local path | Verified file details | Notes |
| --- | --- | --- | --- | --- |
| Login Panel photo | Desktop `Panel` background fill: EN Dark `4303:58984`, EN Light `4303:59120`, AR Dark `4303:76628`, AR Light counterpart; display slot 560×640, radius 32, image fill cover; official C1 `imageHash` `02ed2b1002160d4352ca5e20f51496052ba201c1` | `public/images/login/login-panel.webp` | WebP, **1536×1024**, **74,790 bytes**, no alpha, sRGB, 3 channels; SHA-256 `f05706c138c0bd70db7f10c4d6d414ab97aca40c0db68ba9e17a492d61e5a28b`; SHA-1 `2842a5968b53f0bcff3d8b2c3c07977be934aa63` | Verified byte-identical copy of `public/images/service-details/hero.webp` (and same hash/bytes as `public/images/blog/blog-post/recent-post-nutrition.webp`). Present locally; created at `public/images/login/login-panel.webp` during research asset handoff. |

**Asset notes:**
- The original Panel image is landscape 1536×1024 (3:2) and is displayed in a portrait 560×640 slot via `object-fit: cover`, so substantial horizontal cropping occurs; preserve Figma fill/cover behavior and verify crop in both locales (same image EN/AR).
- `public/images/about/who-we-are-photo-1.webp` references the same C1 Figma imageHash but is a different re-encode (93,400 bytes, SHA-256 prefix `632d27f06188b32e`), not byte-identical; do not substitute it for this verified local file. Do not rename/replace shared assets.
- Figma `download_assets`/`get_screenshot` were unavailable (view-only access); the local asset was verified by matching the official image hash to an existing local byte-identical conversion. No temporary Figma asset URLs are used at runtime.
- **No other external assets are required for Form:** Panel gradient is CSS (not an asset); checkbox/check/eye/arrow glyphs are CSS/text/`lucide-react`/inline SVG UI; fonts are self-hosted via `next/font` in layout. No brand/logo, payment, currency, or social assets are inside Form (shared shell handles those). No Form asset is missing; no owner-supplied asset is pending for visual implementation.

---

## 8. Responsive behavior

Figma supplies Desktop 1440 and Mobile 390 only; tablet/intermediate decisions below are deliberate **derived implementation choices (non-token)**, following existing project breakpoint conventions (`≤767` mobile, `768–1099` tablet, `≥1100` desktop split; existing inner-page sections frequently collapse at 1100). Exact reference specs remain §2.

| Range | Layout | Typography / behavior |
| --- | --- | --- |
| ≥1440 (wide) | Page background full-bleed; inner content wrapper `max-width: 1440px` centered; Form section padding `40px 80px 120px`; Layout row max-width 1280, 2 columns Panel 560 + gap 48 + Card 672 (EN Panel left / AR Panel right). | Exact desktop specs: Panel heading 48 EN/AR, Card heading 30, desc 17, labels 14, inputs 15, input heights 55 EN/57 AR, button heights 59 EN/62 AR; Content flow natural (`min-height: 640px` optional, not fixed height). |
| 1100–1439 (fluid desktop) | Keep 2-column split; inline padding `clamp(40px, 5.55vw, 80px)`; top/bottom `40px`/`clamp(80px, 8.3vw, 120px)` or keep 40/120 with fluid width; Layout grid `minmax(0, 560fr) minmax(0, 672fr)` gap `clamp(32px, 3.33vw, 48px)` (or equivalent proportional CSS) so columns shrink fluidly, Panel image `cover`, Card padding `clamp(30px, 3.05vw, 44px)`; EN Panel left / AR Panel right preserved by RTL flow. | Headings can scale slightly via `clamp`: Panel heading `clamp(40px, 3.33vw, 48px)`; Card heading `clamp(26px, 2.08vw, 30px)`; desc 17 (wrap naturally); AR 1.25/1.65 line-heights preserved; inputs keep 55/57 height; button 59/62. Verify at 1100 no cramped/overflowing row (Remember/Forgot and signup row wrap gracefully if needed). |
| 768–1099 (tablet derived) | Collapse to single-column **mobile composition** at ≤1099: hide Panel image/gradient/intro/back pill; render the Card with folded intro (eyebrow, heading, desc) and fields/button/signup, followed by plain back row outside Card. Card width `min(100%, 672px)` or ~560px centered with `margin-inline:auto`; section inline padding `32px–40px`; top/bottom padding `32px/64px`. Use EN left / AR right alignment for back row relative to card width. This avoids a too-narrow two-column form and matches the verified mobile composition. | Eyebrow 13; heading `clamp(32px, 4.4vw, 40px)`? Use mobile/tablet-safe range (e.g., `clamp(32px, 4vw, 40px)` EN/AR) with EN 0.92 / AR 1.25; desc 15–16px; fields full width; input height 55/57; button 59/62; Card padding `clamp(22px, 3vw, 32px)`; ensure AR desc line wraps and grows Card height. (Derived non-token values; verify visually.) |
| ≤767 (mobile reference 390) | Exact mobile specs: section padding `8px 20px 64px`; Layout width 350 / `min(350px, 100%)`, VERTICAL gap 24; Card width 100%, padding 22, radius 32, gap 16; no Panel/image; folded intro inside Card; back row outside Card below (EN left aligned, AR right aligned), section gap 28. | Exact mobile: eyebrow 13; heading 28/0.92 EN or 28/1.25 AR; desc 15/1.5 EN / 15/1.65 AR; labels 14; inputs height 55 EN/57 AR; button height 59 EN/62 AR with 16/26 padding; Card heights natural (Figma EN 519 / AR 548 reference; grow if text wraps). |
| ≤360 (narrow guard) | Keep single-column mobile; inline padding `clamp(16px, 5.13vw, 20px)`; Card padding `18–22px`; inputs/buttons 100% width; allow rows (Remember/Forgot, signup, signup row) to wrap gracefully with `flex-wrap: wrap` and gaps; no fixed Card height. | Scale heading only if needed (`clamp(24px, 7.2vw, 28px)`), keep Arabic line-height 1.25/1.65; ensure `البريد الإلكتروني`/`نسيت كلمة المرور؟` and button label `تسجيل الدخول` don't overflow at 320px; minimum 44px touch targets for links/eye/checkbox area if feasible (visual checkbox 20px can sit inside adequate hit area without altering visual size). |

**Cross-responsive notes:**
- **Hero Marquee shift:** because the mandatory Marquee inside Hero adds height before Form, Form is pushed below the raw Figma y-position; do not use absolute positioning tied to Figma page coordinates. Form flows normally after Hero in `<main>`.
- **Section height:** reference Figma 800 desktop; do not hard-code `height: 800px` or `height: 519/548px`. Use `min-height` only if needed to reproduce desktop alignment, allowing growth for font fallback, validation/error messages, or Arabic wrapping.
- **Image fetch on mobile:** Panel image is not part of mobile composition; avoid downloading it as an unnecessarily large mobile resource (render conditionally by CSS display vs `picture`/client-aware container if needed; keep SSR/hydration correct and no layout shift). If conditionally rendered, guard with local existence and preserve desktop layout when missing.
- **Overflow:** `min-width: 0` on flex/grid children, inputs `width:100%`, max-width guards; no horizontal scrolling at any width; long Arabic/English labels wrap rather than clip; field text/eye button spacing safe.
- **Persistent theme/locale:** verify independent EN/AR × Dark/Light combinations at mobile/tablet/desktop/wide; Panel fixed-dark must remain legible at all widths where shown.

---

## 9. RTL requirements

- Root/section `dir="rtl"` for Arabic; use logical CSS (`padding-inline`, `margin-inline`, `inset-inline-start/end`, `text-align: start/end`, border/pill logical positioning) except where fixed Panel/back-pill placement requires explicit edge values (verify Figma). Do not assume a mirrored English layout: follow verified AR geometry/fonts/copy.
- **Desktop layout order:** DOM order Panel then Card naturally places Panel on the left in EN (LTR) and Panel on the **right** in AR (RTL) with Card on left, matching verified AR positions (Panel x=720, Card x=0). Verify CSS grid/flex respects direction; do not hard-code `order` that fights RTL.
- **Arabic text alignment and typography:** Panel Intro, Card heading, labels, descriptions, links, and back pill align right per Figma; use Alexandria Black 48/1.25, 30/1.25, 28/1.25 and Readex Pro Medium/Regular/SemiBold 14/1.65, 15/1.65, 16/1.65, 17/1.65; no italic, no uppercase transform, no negative letter-spacing; allow natural line wrapping/growth (Card height 548 mobile ref, 640 desktop ref).
- **Form rows:**
  - Remember/Forgot row in AR: `Check` group at right (box at left of label within group: label right, checkbox left) and `نسيت كلمة المرور؟` link at left; DOM order Check then Forgot with `justify-content: space-between` under RTL should reproduce Figma (or explicit logical layout). Verify focus/tab order remains sensible (remember → forgot in DOM reading order; visually right→left).
  - Signup row AR centered: prompt `عضو جديد؟` on right/read first, action `إنشاء حساب` on left; DOM order prompt then action under RTL flow; EN left-to-right prompt then action.
  - Submit AR: leading arrow `←` at left, label `تسجيل الدخول` at right; reuse shared `Button direction="rtl"` arrow-before-label behavior (verify exact AR text/label typography, semi-bold 16/1.65, arrow 18/1.65).
- **Inputs & icons:** AR fields right-aligned; password eye control at inline-end (left side in RTL, x=19) — use logical placement (`inset-inline-end`) so it stays on the correct side; EN eye at right (also inline-end) and AR at left; masked bullets right side; labels right aligned (`البريد الإلكتروني` at x≈484, `كلمة المرور` at x≈511). Ensure input text direction: email is Latin/LTR content (`you@example.com` placeholder; typed email addresses). Keep placeholder visually right-aligned per AR Figma while rendering Latin text/email in correct character order (e.g., CSS `text-align: end`/right on RTL, and isolate/LTR input value guidance as needed; test caret/typing/autofill in Arabic UI). `you@example.com` remains `you@example.com` not translated/reversed.
- **Mixed content/bidi:** Arabic Panel description ends with `Anan Sustainability.` — wrap brand in `<bdi>`/`dir="ltr"` with punctuation preserved (Arabic sentence period should visually follow sentence; test punctuation placement). `2026`/digits not in Form except none; email placeholder LTR; masked bullets neutral. Use `unicode-bidi: isolate` where mixed text could reorder. Do not render `SAR`/currency or invent translations.
- **Back controls (special RTL glyph):**
  - AR desktop Panel back pill: `العودة للرئيسية` + arrow `→` (right-pointing) — **not** the shared Button RTL glyph `←`; verify Figma order/alignment within pill (right-aligned at x=302 within 480 Intro width; pill 178×57).
  - AR mobile back row: right-aligned at x=241 width129, label `العودة للرئيسية` + arrow `→`, no pill; verify text/arrow visual order matches C1 AR frame; do not mechanically reuse shared Button's arrow glyph for back.
  - EN uses `←` for back. Maintain per-control arrow mapping from §3.1.
- **Panel image in RTL:** same image; no mirroring/flipping of photo; gradient overlay orientation top→bottom same; text/back pill right aligned; panel rounded corners same. Fixed dark panel colors unchanged by RTL.
- **Motion in RTL:** Form implementer-owned entrance uses opacity + vertical translate or logical direction-neutral motion; no animation that would visually slide from wrong side/clip Arabic; reduced-motion static. Shared Hero/Marquee handle their own RTL; Form doesn't duplicate.
- **Verification:** test Arabic Desktop and Mobile separately in Dark and Light at 1440/1280/1100/768/390/320, keyboard tab order, input typing/bidi, focus ring contrast, and no clipping/overflow. Do not claim RTL complete from one viewport/theme.

---

## 10. Implementation notes

- **Files & architecture (future approved implementation only):**
  - New Login folder/components: `src/components/login/login-form.tsx` (`"use client"` island for form state, validation, password visibility, checkbox, submit handling) and `src/components/login/login-form.module.css`. Optional typed data (`en`/`ar`) in `login-form-data.ts` or co-located typed copy, matching project section pattern and `AppLocale`. Do not create files during research.
  - Composed page (pending owner route decision): candidate `src/app/[locale]/login/page.tsx` rendering `<LoginHero locale={locale} />` + `<LoginForm locale={locale} />` inside `<main id="main-content">`; never render Navbar/GlobalCTA/Footer inside it. Route path is not approved/created by this handoff.
  - Do not modify shared shell, existing approved sections, `globals.css` tokens, `design-system.css` global form tokens, `Button` global styles, `Marquee`, or lockfiles/dependencies. No GSAP/Framer Motion installed; use CSS/minimal React/CSS transitions and existing `lucide-react`; adding any dependency requires owner approval.
- **Styling strategy:** use semantic CSS variables (`--bg-base`, `--bg-surface`, `--bg-elevated`, `--text-primary`, `--text-secondary`, `--text-muted`, `--accent-text`, `--accent-lime`, `--accent-on-lime`, `--border-subtle`, `--border-strong`, `--radius-md`, `--radius-pill`, font vars). Scope all direct measurements/colors (32px radius, 44/22 padding, 55/57 heights, 59/62 buttons, 48/30/28 headings, gradient rgba(8,8,8,.2/.95), fixed Panel lime `#d4ff30`, panel text `#fcfcfc`/`#d9d9d9`) in `login-form.module.css`; do not promote them to global tokens or invent shared input components. Use logical properties; scope AR overrides with `:global(html[lang="ar"])`/`[dir="rtl"]` consistent with existing sections. Never use physical left/right where logical works; fixed Panel/RTL back-pill may need verified explicit alignment.
- **Form component details:**
  - Use native `<form noValidate>` or browser validation strategy per D-LF3; inputs controlled/uncontrolled with clear names (`email`, `password`, `remember`), `type="email"`, `type="password"`, `autoComplete="email"` / `"current-password"`, `required`. Placeholder only visual; label always rendered. Start with empty values (do not prefill email; masked bullets are visual placeholder/display, not actual password value).
  - Password visibility button type=`button`, positioned at inline-end inside input wrapper/absolute; icon 18×18 muted; toggles input `type` between `password`/`text`; accessible label/aria state per D-LF5; keep 55/57px input height and avoid text colliding with eye (reserve trailing/leading padding ~48px as needed without altering visual field height/radius; verify EN/AR).
  - Checkbox: real input; visually hidden native control or custom styled; visual 20×20 radius 6; checked lime fill `#d3fe31` both themes + check `#0c0c0c`; unchecked state per D-LF6 (provisional elevated surface + border). Full row label clickable; focus-visible on input; align AR label/checkbox per Figma.
  - Submit: reuse `Button` with `type="submit"`, `label`, `variant="primary"`, `showArrow`, `direction={locale === "ar" ? "rtl" : "ltr"}`, `className` for full width/height/padding/font overrides; confirm shared `Button` arrow glyph/size: EN label + `→`, AR `←` + label. Set `white-space: nowrap`, height 59/62; on narrow mobile verify `تسجيل الدخول` fits 304px button with arrow/padding (if not, owner-approved responsive padding/typography adjustment; do not truncate). Pressed/hover/focus/disabled/loading styling per decisions, no global edits.
  - Back controls: desktop Panel pill is a link/control styled as outlined pill (`1.5px solid rgba(255,255,255,0.6)`, radius 999, padding 14/22, gap 10, fixed white text/arrow, transparent bg) — on mobile, render plain back row outside Card (no border/pill; theme text primary). Use locale-wise glyph mapping (`←` EN, `→` AR). Destination per D-LF4; if unbound, still style as visible control per AGENTS placeholder rule (avoid dead `<a href="#">`; use button/callback or approved span pattern).
  - Forgot/Create account: styled as accent links/buttons per D-LF4; no dead hrefs/routes; localized labels; focus-visible; hover/focus modest; don't add fake Register/Forgot pages.
  - Panel: desktop-only CSS grid/flex child; `position: relative; overflow: hidden; border-radius: 32px; min-height: 640px`; `next/image fill` cover + gradient overlay absolutely covering; Intro positioned at bottom with `padding: 40px`; ensure text contrast and gradient overlays image; fixed dark theme tokens scoped inside Panel; guard image with existence check; no Panel on mobile (conditionally render or hide without fetching on mobile ideally). Panel image same EN/AR, no flip.
  - Intro/back-pill placement desktop: Intro 480 wide within 560 panel at x=40, bottom inset ~40; Panel height 640; use flex column justify-end/padding 40; back pill width auto (min-size EN 158×55 / AR 178×57), not forced fixed width on RTL if text metrics differ; allow wrapping/growth if translated copy longer.
  - Card: `min-height: 640px` desktop (reference 672×640; allow growth), VERTICAL gap 20, padding 44, radius 32, surface/border tokens; Card heading 30 desktop, 28 mobile; desktop Card has no eyebrow/description; mobile Card prepends eyebrow/heading/desc (gap 16) before fields. Section uses natural flow after Hero; reference Form padding `40px 80px 120px` desktop and `8px 20px 64px` mobile; don't hard-code 800px height. If validation messages/helper text appear, allow card/section height to expand without moving/overlapping unrelated elements.
- **Motion execution:** implement §6.4 as CSS-only or minimal client animation without new dependencies; no Figma motion claimed for Form; respect reduced motion; no permanent hidden base style; cleanup observers/timers on unmount; keep entrance subtle and different from Hero's verified staggered title timeline; verify no hydration mismatch/double triggers and no layout shift.
- **Assets:** reuse verified `public/images/login/login-panel.webp` only; no runtime Figma URLs; no substituted/redrawn imagery; verify crop/object-position at 560×640 (center cover) and that missing file guard prevents broken request. Keep `public/images/login/login-panel.webp` path; report if asset is ever replaced.
- **Accessibility:** preserve global focus-visible; verify contrast of focus ring around lime submit button/checkbox (may need scoped visible focus treatment that does not remove focus indication); `aria-describedby`/`aria-invalid` for validation; accessible button/link names; correct heading hierarchy (avoid duplicate same-name h2 read twice if possible); reduced motion; keyboard Enter/Escape? (no modal; Tab through fields, eye, checkbox, links, submit; Space checkbox; Enter submit from inputs); test screen-reader lane labels/errors/status; no color-only states.
- **Do not invent business behavior:** no fake auth/session/localStorage credentials; no destinations/routes for Forgot/Register/Back beyond approved D-LF4; no production copy beyond C1 strings except owner-approved validation/status microcopy D-LF3; no fake authentication success; no fake remember-me persistence until auth exists; no hidden field variables or unknown backend calls.
- **Verification commands after implementation:** `npm run lint`, `npx tsc --noEmit`, `npm run build`; record exact results/environment failures. Browser QA must inspect Form independently in EN/AR × Dark/Light at desktop 1440 (plus 1280/1100), tablet 768/820/1024, mobile 390/375/360/320, wide ≥1920; keyboard/a11y, reduced motion, no overflow, no console errors, Panel image rendering, shared shell once, Hero Marquee inside Hero, auth/validation/route decisions implemented as approved.

---

## 11. Unresolved owner decisions

### D-LF1 — Form style source & missing form component states (Design System gap)

**Verified fact:** `DESIGN_SYSTEM.md` §6 and §12 item 4 state no C1 input/select/checkbox/validation/form component set exists and direct form styles/tokens must not be invented without explicit owner decision; `AGENTS.md` §12 records this open item. However, C1 Login Hi-Fi desktop/mobile frames give complete visual specs for two fields, checkbox checked state, submit button, links, and Panel/Card. Focus, hover, active, error, disabled, loading, and unchecked states are not specified, and there is no error color token.

**Options:**
1. **Recommended:** Treat the verified Login Hi-Fi frame measurements (widths, 32px radius, padding, input heights 55/57, colors, typography) as **Login-section-scoped direct styles** in `login-form.module.css`, reusing existing `Button` with scoped overrides and native accessible inputs/checkbox; do not create global Input/Form tokens or primitives. For missing states, use restrained provisional styles derived from existing semantic tokens (e.g., focus uses global focus-visible; error state uses accessible text/icon plus owner-approved color/treatment; disabled/loading per D-LF2/D-LF3) and document them for owner review.
2. Wait for owner/design to supply a formal C1 form component set (input, checkbox, validation, error, focus, disabled, loading states) before implementing Form — preserves strict Design System purity but blocks Login Form implementation.
3. Create new global Design System input/form components and tokens in this task (requires explicit DESIGN_SYSTEM update/owner approval; expands scope and risks other pages).

**Provisional assumption:** Option 1 (section-scoped direct styles from verified Login frames; native inputs; `Button` reuse with scoped overrides; no global form tokens/primitives).
**Impact:** blocks visual form implementation until approved; choosing option 2 delays delivery; option 3 broadens design-system scope.

### D-LF2 — Login route, real auth submission behavior, and loading/disabled/auth-error states

**Verified fact:** no `/[locale]/login` route or auth API/session exists. Prototype Submit navigates to Home frames on all variants (`NAVIGATE`, `DISSOLVE` 0.35s) — prototype demonstration, not verified auth. No loading, disabled, success, or backend error UI/copy exists in Figma. Route candidate `/${locale}/login` is BLOCKED under shared-shell D1 pending owner approval.

**Options:**
1. **Recommended:** Approve candidate route `/${locale}/login` (only when shared-shell route decision approves inner slugs) and implement a **UI-complete, auth-ready** form: validate locally, expose honest disabled/loading-safe states, but do not fake login; on submit without configured auth, show an owner-approved localized "online sign-in is not configured yet; contact the club team" style status (non-destructive, no navigation to Home, no credentials stored/sent) while leaving integration points documented. When real auth API is supplied, wire submit/loading/error/success normally.
2. Wire to a real backend/auth service now — requires owner-supplied endpoint, fields/session contract, error copy, redirect behavior; not currently available.
3. Reproduce prototype navigation to Home on submit (as if signed in) — not recommended: fakes authentication, misleads users, no session.
4. Render UI but make Submit non-functional/disabled — not recommended for accessibility/usability unless owner explicitly requests a visual-only placeholder.

**Provisional assumption:** Option 1; auth-not-configured message copy is provisional and requires owner approval (see D-LF3). No real auth/session or credential storage.
**Impact:** route existence/unblock, user trust/security, form usability, success/loading/error states.

### D-LF3 — Validation rules, error/helper copy, and error visual treatment

**Verified fact:** no validation rules, helper text, or error messages/colors exist in C1; no error/danger token exists in `globals.css`/`DESIGN_SYSTEM.md`. Accessibility requirements (`AGENTS.md` §12) require labels, error identification, helper text, keyboard operation, and accessible grouping.

**Options:**
1. **Recommended:** Implement minimal client-side validation on submit (email required + valid email format + password required; no invented password complexity rules), show inline localized error messages associated via `aria-describedby` + `aria-invalid`, move focus to first invalid field, plus a form-level status region for auth outcome/busy. Use clear text/icon (not color alone) and a scoped accessible error treatment (e.g., high-contrast lime/neutral? owner may supply an approved error color/token). Proposed provisional messages (NOT C1 copy; owner must approve): EN `Enter a valid email address.` / `Enter your password.` / `Online sign-in is not configured yet. Please contact the club team.`; AR `أدخل بريدًا إلكترونيًا صحيحًا.` / `أدخل كلمة المرور.` / `لم يتم إعداد تسجيل الدخول عبر الإنترنت بعد. يرجى التواصل مع فريق النادي.`
2. Use native browser HTML5 validation bubbles only (no custom error text/visual design) — simpler and accessible-ish, but inconsistent cross-browser/themes and does not provide persistent inline identification.
3. Owner supplies exact validation rules, final EN/AR error/helper/status copy, and error visual treatment (including color/token) before implementation — highest fidelity but blocks error-state implementation.

**Provisional assumption:** Option 1 with the proposed provisional microcopy above (clearly marked non-C1 until owner approves; no password-complexity rules invented).
**Impact:** accessibility, form completion/error UX, copy approval/localization.

### D-LF4 — Destinations for Forgot password, Create an account, and Back to home

**Verified fact:** prototype Forgot navigates to Forgot Password frames in all 8 variants; Create an account navigates to Register frames in AR only (EN has no reaction); Back to home has no prototype reaction in any variant. No Forgot Password/Register/Login route exists in source; shared-shell D1 blocks candidate inner slugs. Home route `/${locale}` exists.

**Options:**
1. **Recommended:** Back to home links to existing locale Home (`/`) in both locales (logical, no dead link). Keep Forgot password? and Create an account visible and keyboard-accessible as button/callback-style controls (no dead `href="#"`) until owner approves/create the Forgot Password and Register routes (`/${locale}/forgot-password`, `/${locale}/register` candidate); once approved, convert to locale-aware next-intl links to those pages. Document that EN prototype doesn't show Create-account reaction and do not create pages/routes in this scope.
2. Leave all three as non-navigating visible controls with accessible names until all routes exist (even Back to home) — safe but less useful than Home link for Back.
3. Create temporary placeholder routes for Forgot/Register now — not recommended/violates no fake routes and route approval rule.
4. Change labels/controls (e.g., hide links) — not recommended; loses verified C1 content.

**Provisional assumption:** Option 1 (Back to home links to locale Home; Forgot/Create controls visible/callback-safe pending route decision, no dead links).
**Impact:** navigation wiring/dead-link compliance, registration/password-reset flows; linked to shared-shell D1.

### D-LF5 — Password visibility toggle behavior and accessible labels

**Verified fact:** both desktop/mobile show an 18×18 eye glyph with stroke 2 in the password input; prototype eye has no reaction. No show/hide labels exist in C1 copy.

**Options:**
1. **Recommended:** Make the eye a working icon-only `<button type="button">` toggling password input between `password` and `text`, with provisional localized accessible labels `Show password` / `Hide password` (AR `إظهار كلمة المرور` / `إخفاء كلمة المرور`), `aria-pressed` or changing label, visible focus-visible, and icon state (Eye/EyeOff) indicating current state; keep icon placement at inline-end (EN right, AR left) and preserve cursor/focus/caret.
2. Render the eye as a decorative non-interactive icon (no toggle) — matches prototype's no reaction but is confusing/non-functional; not recommended.

**Provisional assumption:** Option 1 with proposed accessible labels (non-C1 microcopy, owner review).
**Impact:** usability/security of password entry; accessible names/localization; icon behavior.

### D-LF6 — Remember me: initial state, semantics, and checkbox unchecked visual

**Verified fact:** Figma only shows the **checked** checkbox visual (20×20 radius 6 lime fill `#d3fe31` + dark check `✓`); no unchecked state is designed. Prototype checkbox has no reaction. No auth/session exists, so remember-me semantics (persisting login vs remembering email) are undefined.

**Options:**
1. **Recommended:** Render a real interactive checkbox; default checked to match C1 initial visual; unchecked visual provisionally uses `bg/elevated` fill + 1px `border/strong` + radius 6 (scoped Login style, owner review); `Remember me` maps to a boolean passed to future auth integration only (no credential storage/localStorage before real auth); when auth provider is supplied, owner defines persistence semantics. Document that initial checked is a visual-match choice.
2. Default unchecked (common security/privacy pattern) — initial visual differs from C1 shown state, but avoids opt-in-by-default ambiguity.
3. Keep checkbox non-interactive/checked — not recommended: fake control/inaccessible.

**Provisional assumption:** Option 1 (visually checked initial state per C1; real toggle; unchecked style provisional from existing tokens; no persistence without auth).
**Impact:** visual fidelity vs privacy default, interaction semantics, future auth contract.

### D-LF7 — Panel image alt treatment

**Verified fact:** desktop Panel uses gym photo with gradient overlay and Intro text/repeated heading over it; no alt text/copy exists for this decorative background image. On mobile the image is not shown.

**Options:**
1. **Recommended:** Treat Panel image as decorative background (`alt=""`, optionally `aria-hidden`), since the accompanying Intro text and back pill carry the meaning and image is purely atmospheric behind a gradient overlay. Keeps screen-reader output concise and avoids invented descriptions.
2. Owner supplies localized descriptive `alt` (`en`/`ar`) if image is considered informative; provide final approved alt copy and apply only desktop (mobile absent).

**Provisional assumption:** Option 1 (`alt=""` decorative). **Impact:** accessibility semantics; requires owner-supplied localized alt only if option 2 chosen.

---

## 12. Acceptance criteria

- [ ] **C1-only coverage:** Form implemented for EN/AR × Desktop/Mobile × Dark/Light from C1 Login frames (`4303:58982`/`59118`/`59232`/`59343`/`76599`/`76735`/`76849`/`76960` etc.); no C2/C3 evidence/copy/assets.
- [ ] **Desktop structure:** 1440 reference content max 1280; Section padding `40px 80px 120px`; Layout gap 48; Panel 560×640 + Card 672×640; EN Panel left/Card right (x=0 / x=608), AR Panel right/Card left (x=720 / x=0); Card radius 32 surface/border tokens, padding 44, gap 20; natural/min-height not fixed clipping.
- [ ] **Desktop Panel:** verified `login-panel.webp` cover image with dark gradient overlay `#080808` 0.2→0.95; Panel radius 32/clipped; Intro at bottom (x=40, y≈381/386); fixed dark text/eyebrow/back pill in both page themes; EN/AR intro copy and arrow glyphs exact; back pill 158×55 EN / 178×57 AR, radius 999, 1.5px white/60% stroke, padding 14/22, gap 10.
- [ ] **Mobile structure:** 390 reference Section padding `8px 20px 64px`, Layout width 350, gap 24; no Panel image/gradient/pill; Card 350 wide with folded intro (eyebrow+heading+desc), padding 22, gap 16, radius 32; EN Card 519 ref / AR 548 ref grows naturally; back row outside Card below (EN 109×24 left at x=20; AR 129×26 right-aligned x=241) with theme `text/primary`, no pill/border; exact mobile arrow glyphs.
- [ ] **Exact copy:** all strings in §3.1 match exactly: `• — MEMBER ACCESS` / `• — دخول الأعضاء`; `WELCOME BACK` / `أهلًا بعودتك`; descriptions including `Anan Sustainability`; `Back to home` / `العودة للرئيسية`; `Email` / `البريد الإلكتروني`; `Password` / `كلمة المرور`; `you@example.com`; `••••••••`; `Remember me` / `تذكرني`; `Forgot password?` / `نسيت كلمة المرور؟`; `Sign in` / `تسجيل الدخول`; `New member?` / `عضو جديد؟`; `Create an account` / `إنشاء حساب`; arrows `→`/`←`/`→` per control and locale.
- [ ] **Typography:** Panel heading EN Archivo Black Italic 48/0.92, Card desktop 30/0.92, mobile 28/0.92; AR Alexandria Black 48/1.25, 30/1.25, 28/1.25; description 17/1.5 & 15/1.5 EN vs 17/1.65 & 15/1.65 AR; labels Roboto/Readex Medium 14/1.5 vs 14/1.65; inputs 15px; links/button/checkbox fonts per §5.2; Arabic no italic/uppercase/negative tracking; no clipped glyphs/descenders.
- [ ] **Field visuals:** labels visible above inputs; inputs bg elevated `#1f1f1f`/`#eaeae5`, border strong `#3d3d3d`/`#c9c9c2`, radius 16, padding 15/18, heights 55px EN / 57px AR; placeholder/masked/eye muted `#8a8a8a`/`#6b6b6b`; eye 18×18 two-stroke at inline-end (EN right, AR left), functional or owner-decided behavior per D-LF5; no prefilled credentials.
- [ ] **Remember/Forgot & checkbox:** checked checkbox visual 20×20 radius 6 lime `#d3fe31` both themes + `#0c0c0c` ✓ at 13px; real accessible checkbox/label; unchecked/initial/semantics per D-LF6; row order EN remember left/forgot right, AR forgot left/remember right; Forgot link accent token.
- [ ] **Submit button:** primary lime `#d3fe31` both themes, dark `#0c0c0c` text/arrow, radius 999, padding 16/26, gap 10, height 59 EN / 62 AR desktop & mobile; EN label + `→`, AR `←` + label; reuse shared `Button` behavior (or owner-approved extension) without global style regressions; visible accessible focus on lime background.
- [ ] **Signup row:** centered text/link gap 6; EN `New member?` + `Create an account`; AR right-reading `عضو جديد؟` + `إنشاء حساب` visually matching frame; link accent token `#d3fe31` Dark / `#0052cc` Light; accessible control/link per D-LF4.
- [ ] **Theme:** section bg `bg/base`; Card surface/border/heading/labels/input/placeholders/side text/links per §4; accent links turn `#0052cc` in Light; lime submit/checkbox stay lime both themes; Panel fixed dark in Light and Dark; verified EN/AR Dark/Light independently.
- [ ] **Prototype interactions:** Forgot password and create-account/Back behavior verified or intentionally implemented per owner decisions D-LF4; Submit does not fake authentication (D-LF2); no prototype navigation/animation claimed as real auth; password toggle/checkbox interactions per D-LF5/D-LF6; keyboard/Enter/Space operate correctly.
- [ ] **Validation/accessibility:** labels (`htmlFor`), `aria-describedby`/`aria-invalid`, inline error identification + focus first invalid per D-LF3; accessible grouping/form landmark/heading hierarchy avoiding duplicate confusing headings; role/status announcements; no color-only errors; focus-visible preserved on all controls; reduced motion; real button/link semantics; no dead links or focus traps.
- [ ] **Motion:** implementer-owned Form animation present (not static), distinct from Hero, transform/opacity-based, content visible/no CLS/hydration mismatch, reduced-motion disables all non-essential motion, observers/timers cleaned up on unmount, no new dependencies, no console errors; no false claim of Figma Form motion.
- [ ] **Assets:** `public/images/login/login-panel.webp` used at verified path, WebP 1536×1024 74,790 bytes SHA-256 `f05706c138c0bd70db7f10c4d6d414ab97aca40c0db68ba9e17a492d61e5a28b`, cover crop/radius 32 on desktop, guarded if missing; no runtime Figma URLs; no substituted/redrawn assets; mobile doesn't render/download unnecessary Panel image where feasible.
- [ ] **Responsive:** verified EN/AR × Dark/Light at 320/360/375/390/414/768/820/1024/1100/1280/1366/1440/1920+; no horizontal scroll/overlap/clipped text; single-column composition ≤1099 and exact mobile layout ≤767; fluid desktop 1100–1439 without cramped rows; natural height growth; Hero Marquee shift handled in normal flow.
- [ ] **RTL:** dir RTL/logical CSS; AR Desktop Panel right/Card left; AR labels/headings/inputs right aligned; AR eye left, masked right; AR Remember/Forgot and signup order match frame; AR submit/back arrow glyphs exact (`←` submit, `→` back); bidi-safe `Anan Sustainability`/`you@example.com`; tested AR Desktop/Mobile Dark/Light separately; EN unaffected.
- [ ] **Shared shell & scope:** Navbar/GlobalCTA/Footer only via shared locale layout (present once, no duplicates in Login); Login Hero + mandatory Marquee reuse preserved; Form under main; no modifications to approved sections/shared shell/tokens/deps; no drag hook/custom drag added.
- [ ] **Verification evidence:** `npm run lint`, `npx tsc --noEmit`, `npm run build` exact results recorded (honest environment failures); browser/manual QA evidence across widths/locales/themes/keyboard/animation/reduced-motion; owner resolves D-LF1–D-LF7 and shared-shell route decision before implementation acceptance.

