# C1 About Us — 02 Who We Are Research Handoff

**Task mode:** RESEARCH ONLY. No source, asset, documentation, dependency, configuration, or Figma changes were made for this handoff.
**Figma file:** `ey0NSc6JhioBxCabm4aXux` — official **Concept 1 (C1)** only.
**Date:** 2026-12-24.
**Handoff status:** Complete for research. No blocking design/business decision prevents implementation; animation is Implementer-owned because Figma contains no motion data for this section.

**Authoritative rules:** `AGENTS.md` and `DESIGN_SYSTEM.md`. The shared shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must not be recreated inside About. The existing shared Marquee belongs to the Hero handoff (`research/about/about-hero.md`), not this section. No Concept 2/3 evidence, copy, or assets were used.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 About Us section **02 Who we are**: structure, collage, images, lime duotone, Certified badge, title/body copy, stat cards, typography, spacing, EN/AR, Desktop/Mobile, Dark/Light themes, responsive behavior, RTL requirements, accessibility, and implementation animation guidance.
- Read-only Prototype interaction/motion verification for all eight section variants.

### 1.2 Out of scope

- Hero + Marquee (`research/about/about-hero.md`), Core Values (`research/about/about-core-values.md`), later About sections, shared shell, Home sections, shared design-system primitives.
- Any route creation or navigation wiring; shared shell mounting is owned by layout.
- Any C2/C3 nodes, copy, assets, or interactions; any Figma mutation.

### 1.3 Official C1 node map

Pages: **Hi-Fi EN `2:11`**, **Hi-Fi AR `2:12`**, **Prototype `48:2`**.

| Locale / viewport / theme | Section frame | Row | Collage | Col |
| --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:48500` | `4303:48501` | `4303:48502` | `4303:48509` |
| EN Desktop Light | `4303:48752` | — | — | — |
| EN Mobile Dark | `4303:48982` | `4303:48983` | `4303:48984` | `4303:48991` |
| EN Mobile Light | `4303:49210` | — | — | — |
| AR Desktop Dark | `4303:66120` | — | — | — |
| AR Desktop Light | `4303:66372` | — | — | — |
| AR Mobile Dark | `4303:66602` | — | — | — |
| AR Mobile Light | `4303:66830` | — | — | — |

Verified EN Desktop Dark child nodes: Photo 1 `4303:48503`, Photo 2 `4303:48504`, Lime duotone `4303:48505`, Certified badge `4303:48506`, check `4303:48507`, badge label `4303:48508`, Eyebrow `4303:48510`, Title `4303:48511`, title lines `4303:48512` / `4303:48513`, body `4303:48514`. Verified EN Mobile Dark child nodes: Photo 1 `4303:48985`, Photo 2 `4303:48986`, Lime duotone `4303:48987`, Certified badge `4303:48988`, check `4303:48989`, label `4303:48990`, Eyebrow `4303:48992`, Title `4303:48993`, title lines `4303:48994` / `4303:48995`, body `4303:48996`. AR Desktop Dark badge `4303:66142` (label `4303:66143`, check `4303:66144`); AR Mobile Dark Photo 2 `4303:66606`, badge `4303:66608` (label `4303:66609`, check `4303:66610`). Do not infer IDs for unlisted light nodes; inspect the confirmed frames if needed.

**Prototype/interaction evidence:** All eight section frames (`4303:48500`, `4303:48752`, `4303:48982`, `4303:49210`, `4303:66120`, `4303:66372`, `4303:66602`, `4303:66830`) returned **0 interactions** and **0 motion nodes** in read-only queries. No hover/click states, carousels, or Figma timelines exist for this section.

---

## 2. Desktop and Mobile specifications

`padding` values are `[top, right, bottom, left]`; measurements are direct Figma layer values and token mappings are called out where verified.

### 2.1 Desktop — EN 1440×820 (AR frame also 1440×820)

- Section frame: **1440×820**, vertical auto layout, gap `56`, padding `[120, 80, 120, 80]`, background `bg/base` (`#0c0c0c` Dark / `#f4f4f1` Light).
- Row: **1280×580**, horizontal auto layout, gap `96`, vertically centered items.
- **EN row order:** Collage (x `0`, 540×580) → Col (x `636` within Row / `80` global, 644×444), with 96px gap. **AR row order visually left→right:** Collage (x `820` global, 540×580) → Col (x `80` global, 644×463), right-aligned text. This is achieved by semantic DOM Col→Collage with RTL flex/horizontal order, or equivalent logical layout; the AR composition places Collage on the left and Col on the right.
- **Collage EN (540×580):**
  - Photo 1: 400×480 at `(0, 0)`, radius `28`, `object-fit: cover; object-position: center top`, image path below.
  - Photo 2: 250×280 at `(290, 300)`, radius `28`, same image treatment, **6px INSIDE stroke** in `bg/base` (`#0c0c0c` Dark / `#f4f4f1` Light) creating the visible separation from Photo 1 and background. The stroke is drawn inside the 250×280 frame.
  - Lime duotone overlay on Photo 2: 250×280, fill `#d3fe31`, blend mode `MULTIPLY`, clipped to Photo 2's radius; fixed lime in both themes.
  - Certified badge: **179×44** at `(24, 400)` relative to Collage, fill `accent/lime` `#d3fe31`, radius `999`, padding `[14, 18, 14, 18]`, gap `10`, horizontal layout centered vertically. Contents: `✓` 14×16 box rendered in Roboto Bold `16px`, line-height `100%`, color `#0c0c0c`; label `Certified coaches` Roboto Bold `15px`, line-height `100%`, color `#0c0c0c`. Because it is wide enough for the text, the 44px height equals 14+16+14.
- **Collage AR Desktop (540×580, logical mirror of EN positions):**
  - Photo 1: 400×480, radius `28`, at x `140` within Collage / global `960`, y `120` global (logical inline-start edge flush); same verified image.
  - Photo 2: 250×280, radius `28`, at x `0` / global `820`, y `300` relative Collage / global `420`; 6px inside `bg/base` stroke + lime multiply overlay.
  - Certified badge: `4303:66142`, **176×44** at x `340`, y `400` relative Collage / global x `1160`, global y `520`; fill `#d3fe31`, radius `999`, padding `[14, 18, 14, 18]`, gap `10`. Contents (physical left→right verified): label `مدربون معتمدون` Readex Pro SemiBold `15px`, line-height `100%`, color `#0c0c0c`, then `✓` 14×16 box in Readex Pro SemiBold `16px`, line-height `100%`, color `#0c0c0c`. Use DOM order check→label in a horizontal flex under `dir="rtl"` to reproduce this mirror automatically (check moves to the right of the label in RTL).
- **EN Col contents (644×444, gap 28, start-aligned):**
  - Eyebrow: `02 — WHO WE ARE`, Space Grotesk Medium 13px, line-height 150%, letter-spacing 16%, `accent/text` (`#d3fe31` Dark / `#0052cc` Light).
  - Title frame: vertical lines with no internal gap; `EMPOWERING YOUR` (`4303:48512`) Archivo Black Italic 52px, line-height 92%, fill `text/primary` (`#fcfcfc` Dark / `#0c0c0c` Light); `FITNESS JOURNEY.` (`4303:48513`) Archivo Black Italic 52px, line-height 92%, fill `accent/text` (`#d3fe31` / `#0052cc`). Each line 48px high (644×96 total).
  - Body: exact copy in §3; Roboto Regular 17px, line-height 150%, `text/secondary` (`#b5b5b5` Dark / `#4a4a4a` Light), width 644.
  - Stats row: three cards, each **204×114**, gap `16` (3×204 + 2×16 = 644), fill `bg/surface` (`#161616` Dark / `#ffffff` Light), 1px INSIDE stroke `border/subtle` (`#2a2a2a` Dark / `#e0e0da` Light), radius `20`, padding `22`, vertical auto layout gap `6`. Value: Archivo Black Italic 44px, line-height 100%, `accent/text` (`#d3fe31` / `#0052cc`). Label: Space Grotesk Medium 12px, line-height 150%, letter-spacing 8%, `text/muted` (`#8a8a8a` Dark / `#6b6b6b` Light), wrapping allowed. Order EN left→right: `10+ / YEARS OF EXPERIENCE`, `50+ / EXPERT COACHES`, `98% / MEMBER SATISFACTION`.
- **AR Col contents (644×463, gap 28, right-aligned):**
  - Eyebrow `02 — من نحن`, Readex Pro Medium 13px, line-height 165%, no letter-spacing, `accent/text`.
  - Title: `ندعم رحلتك` / `الرياضية.`, Alexandria Black 52px, line-height 125% (each line ~65px), first line `text/primary`, second line `accent/text`; frame 644×130. No italic, no uppercase transform, no tracking.
  - Body: exact Arabic copy in §3; Readex Pro Regular 17px, line-height 165%, `text/secondary`, width 644.
  - Stats row: three cards **204×116**, gap `16`, padding `22`, radius `20`, fill `bg/surface`, stroke `border/subtle`. Values: Alexandria Black 44px, line-height 100%, `accent/text`. Labels: Readex Pro Medium 12px, line-height 165%, `text/muted`. Semantic reading order (RTL, right→left) is `10+ / سنوات من الخبرة`, `50+ / مدربًا خبيرًا`, `98% / رضا الأعضاء`; physical left→right Figma order is `98%`, `50+`, `10+`. Use semantic DOM `[10+,50+,98%]` and RTL flex/grid so 10+ sits at inline-start (right).

### 2.2 Mobile — EN 390×974 (AR 390×959)

- Frame: vertical auto layout, gap `28`, padding `[64, 20, 64, 20]`, background `bg/base` (`#0c0c0c` Dark / `#f4f4f1` Light).
- Row: width `350`, vertical auto layout, gap `40`, containing Collage then Col.
- **Collage EN Mobile (350×380):**
  - Photo 1: 250×300 at `(0, 0)`, radius `20`.
  - Photo 2: 170×190 at `(180, 190)`, radius `20`, 6px INSIDE stroke in `bg/base` + 170×190 lime multiply overlay.
  - Certified badge: 179×44 at `(12, 318)` relative Collage; same padding `[14,18,14,18]`, gap `10`, radius `999`, fill `#d3fe31`, check 16px Roboto Bold and label 15px Roboto Bold `#0c0c0c`.
- **Collage AR Mobile (350×380):**
  - Photo 1: 250×300 at `(100, 0)`, radius `20` (flush to inline-start/right when mirrored logically).
  - Photo 2: 170×190 at `(0, 190)`, radius `20`, 6px inside `bg/base` stroke + lime multiply.
  - Certified badge `4303:66608`: **176×44** at `(162, 318)` relative Collage, padding `[14,18,14,18]`, gap `10`, radius `999`, fill `#d3fe31`; label `مدربون معتمدون` Readex Pro SemiBold 15px/100% then `✓` 14×16 box Readex Pro SemiBold 16px/100% in `#0c0c0c`.
- **EN Mobile Col (350×426, gap 20, start-aligned):**
  - Eyebrow same 13px/150%/16% Space Grotesk Medium `accent/text`.
  - Title: `EMPOWERING YOUR` / `FITNESS JOURNEY.`, Archivo Black Italic 32px, line-height 92%, same two-color treatment. Figma renders the first phrase area at **350×58** (two wrapped lines) and the second phrase at **350×29** (one line), total frame **350×87** — a deliberate three-line mobile headline. Do not force a fixed height that clips; verify the exact wrap in browser at 350px content width (e.g. using an approved wrap/nowrap technique consistent with Figma) rather than shrinking type ad hoc.
  - Body: Roboto Regular 15px, line-height 150%, `text/secondary`, width 350.
  - Stats row: three cards **110×98**, gap `10` (3×110 + 2×10 = 350), radius `20`, padding `14`, fill `bg/surface`, 1px inside `border/subtle`; values Archivo Black Italic 28px, line-height 100%, `accent/text`; labels Space Grotesk Medium 11px, line-height 150%, letter-spacing 3%, `text/muted` (labels wrap within 82px inner width, e.g. two lines). Note stats row is inside the Col, which is 350 wide; no horizontal overflow.
- **AR Mobile Col (350×411, gap 20, right-aligned):**
  - Eyebrow `02 — من نحن`; Readex Pro Medium 13px/165%, `accent/text`.
  - Title `ندعم رحلتك` / `الرياضية.`, Alexandria Black 32px, line-height 125%, two lines roughly 40px each (title frame ~350×80); first line primary, second accent.
  - Body: Readex Pro Regular 15px, line-height 165%, `text/secondary`, width 350; `Anan Sustainability` appears inside the Arabic sentence and needs bidi-safe handling (see §3/§9).
  - Stats row: three cards 110 wide, gap `10`, fill/stroke/radius/padding as EN; values Alexandria Black 28px/100% `accent/text`; labels Readex Pro Medium 11px/165% `text/muted`. Figma card heights differ because labels wrap (`82`, `82`, `100` heights observed); use natural wrapping/at-least min-height per card and make the row align safely without clipping. Reading order RTL: `10+ / سنوات من الخبرة`, `50+ / مدربًا خبيرًا`, `98% / رضا الأعضاء` (left→right physical: 98%, 50+, 10+).
- Total frame heights: EN 974, AR 959 (differences follow text/line-height wrapping and AR title/body metrics; allow natural content height + specified section padding rather than locking to exact height).

---

## 3. EN and AR differences — exact copy and typography

### 3.1 Copy transcription (verbatim, both locales)

| Slot | EN | AR |
| --- | --- | --- |
| Eyebrow | `02 — WHO WE ARE` | `02 — من نحن` |
| Title line 1 | `EMPOWERING YOUR` | `ندعم رحلتك` |
| Title line 2 | `FITNESS JOURNEY.` | `الرياضية.` |
| Body | `Welcome to Anan Sustainability, where a healthier, happier you starts with personalized training and a supportive community. Our studio is a space for transformation, where people of every fitness level come together to reach their goals. With a focus on innovation and inclusivity, training here is more than a workout — it's a lifestyle.` | `مرحباً بك في Anan Sustainability، حيث تبدأ نسخة أصح وأسعد منك بتدريب مخصص ومجتمع داعم. الاستوديو مساحة للتحول، يجتمع فيها الجميع مهما كان مستواهم للوصول إلى أهدافهم. ومع التركيز على الابتكار والشمول، التدريب هنا أسلوب حياة وليس مجرد تمرين.` |
| Certified badge | `✓` + `Certified coaches` | `مدربون معتمدون` + `✓` (physical order in Figma: label left, check right; see §2.1/§9) |
| Stat 1 value / label | `10+` / `YEARS OF EXPERIENCE` | `10+` / `سنوات من الخبرة` |
| Stat 2 value / label | `50+` / `EXPERT COACHES` | `50+` / `مدربًا خبيرًا` |
| Stat 3 value / label | `98%` / `MEMBER SATISFACTION` | `98%` / `رضا الأعضاء` |

Do not use curly apostrophe in EN body (`it's` is ASCII apostrophe in the source), preserve the em dash with spaces (` — `), preserve Arabic punctuation (`،`, `أسلوب`, `مرحباً`, tanween in `مدربًا`), and preserve `Anan Sustainability` in Latin inside Arabic body copy. Copy is locale-authored, not translated mechanically.

### 3.2 EN/AR spec differences

| Aspect | EN | AR |
| --- | --- | --- |
| Row order | Collage left → Col right | Collage left → Col right visually; DOM Col first logically in RTL (Col is right, Collage left) |
| Collage geometry | Photo 1 at left `(0,0)`; Photo 2 lower-right `(290,300)`; badge lower-left `(24,400)` desktop / `(12,318)` mobile | Photo 1 at right/global x960 (desktop) or x100 (mobile); Photo 2 lower-left (`x0`); badge lower-right (desktop x340, global x1160; mobile x162) |
| Display font | Archivo Black Italic | Alexandria Black |
| Body/label font | Roboto Regular (body), Roboto Bold (badge), Space Grotesk Medium (eyebrow/stats labels) | Readex Pro Regular (body), Readex Pro SemiBold (badge/check), Readex Pro Medium (eyebrow/stats labels) |
| Display line-height | 92% (52px desktop, 32px mobile) | 125% (52px desktop, 32px mobile) |
| Body line-height | 150% (17px desktop, 15px mobile) | 165% (17px desktop, 15px mobile) |
| Stats label tracking | EN 8% desktop / 3% mobile | No tracking; line-height 165% |
| Stats alignment | Start/left; values `10+`, `50+`, `98%` left→right | End/right; values and labels right-aligned; semantic reading order 10+, 50+, 98% (right→left) |
| Badge width | 179 (both breakpoints) | 176 (both breakpoints) |
| Collage badge/check order | Check left, label right | Label left, check right physically; DOM check→label in RTL flex yields verified mirror; reading order is label then check |
| Mobile headline wrap | First phrase wraps to two lines (350×58), second line one (350×29); 3 lines total | Two display lines (`ندعم رحلتك` / `الرياضية.`), no forced Latin-style wrapping; line-height 125% |
| Mixed-content handling | — | Isolate digits/plus/percent (`10+`, `50+`, `98%`) and Latin `Anan Sustainability` with bidi isolation as needed; do not break `tel`/mailto strings or rewrite copy |

---

## 4. Dark and Light theme differences

Verified C1 variables used by this section:

| Element | Dark | Light | Token |
| --- | --- | --- | --- |
| Section background | `#0c0c0c` | `#f4f4f1` | `bg/base` |
| Photo 2 6px inset stroke | `#0c0c0c` | `#f4f4f1` | `bg/base` |
| Lime duotone on Photo 2 | `#d3fe31` multiply | `#d3fe31` multiply | fixed section treatment, same as `accent/lime` |
| Badge fill | `#d3fe31` | `#d3fe31` | `accent/lime` |
| Badge text/check | `#0c0c0c` | `#0c0c0c` | `accent/on-lime` |
| Eyebrow and second title line | `#d3fe31` | `#0052cc` | `accent/text` |
| First title line | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Body text | `#b5b5b5` | `#4a4a4a` | `text/secondary` |
| Stats card fill | `#161616` | `#ffffff` | `bg/surface` |
| Stats card 1px border | `#2a2a2a` | `#e0e0da` | `border/subtle` |
| Stats value | `#d3fe31` | `#0052cc` | `accent/text` |
| Stats label | `#8a8a8a` | `#6b6b6b` | `text/muted` |

Geometry, typography sizes, copy, and layout do not change between Dark and Light; only token values above change. The photo assets are the same in both themes with the fixed lime multiply overlay on Photo 2 (no separate light-theme image).

---

## 5. Layout and typography

- **Desktop frame:** 1440×820, section padding `120px 80px`, vertical gap `56`; inner Row max-width `1280px`, columns 540 + 96 gap + 644. Outer section background full-bleed; inner content centered with max-width 1440 and 80px gutters.
- **Mobile frame:** 390 wide, padding `64px 20px`, gap `28`; Row 350 wide, gap `40`; Collage 350×380 then Col 350 with gap 20.
- **Collage layering:** Photo 1 bottom layer; Photo 2 overlapping at lower inline-end (EN right / AR left) with `6px` inside border matching section background and lime multiply overlay on top; badge above collage near lower inline-start (EN left / AR right) positioned visually over/adjacent to photo 1/photo 2 intersection. Ensure z-index order photo1 < photo2+duotone < badge; badge text/√ centered vertically.
- **Type hierarchy:** section eyebrow 13px, display title 52px desktop / 32px mobile (EN 92%, AR 125%), body 17px desktop / 15px mobile (EN 150%, AR 165%), stat value 44px desktop / 28px mobile (100% line-height), stat label 12px desktop / 11px mobile (EN 150%, AR 165%; tracking 8% desktop / 3% mobile EN, 0 AR), badge label 15px/t16px check.
- **Direct measurements vs variables:** positions/sizes/radii/padding/line-heights/stroke widths/letter-spacing are direct Figma measurements. Colors map to the C1 variables in §4; the lime duotone multiply and `#0c0c0c` on-lime colors are fixed section treatments. Do not promote direct measurements to global tokens unless owner approves a reusable rule.
- **Do not fix section height** to 820/974/959 without verifying all content; use min-height/padding and natural wrapping so longer Arabic/English line boxes never clip. Desktop stats cards can use equal min-height (114/116) with content-safe growth; mobile cards can stretch to the tallest card in the row if needed.
- **Logical mirror of collage:** Use percentage or logical positions based on the Collage aspect ratio so RTL mirrors correctly without duplicated CSS: desktop 540×580, mobile 350×380. Verified logical anchors: Photo 1 at inline-start top; Photo 2 at inline-end lower; badge at inline-start lower (see §8 for responsive scaling).

---

## 6. Components and interactions

### 6.1 Reusable components and ownership

- **No new design-system component is required.** This section uses native semantic elements + CSS Modules following the Home section pattern; reuse `next/image` for both local photos. Do not import or duplicate `Navbar`, `GlobalCTA`, `SiteFooter`; layout owns them. Do not use `Button`, `Marquee`, or `useHorizontalDrag` here (no horizontal drag/carousel in this section).
- **Suggested implementation shape:** `src/components/about/who-we-are.tsx` (server component), optional `who-we-are-data.ts` (typed EN/AR copy), `who-we-are.module.css`, and optionally a minimal `"use client"` motion island (`who-we-are-motion.tsx`) only if JS-driven reveal is used. Keep section content server-rendered and visible without JS.
- **Semantics:** section with an accessible heading (`h2` containing the display title; eyebrow can be a `<p>` or `<span>` above it); body `<p>`; stats as a list (`<ul>/<li>` or `<dl>`) so each value/label pair is associated; Certified badge is not interactive and can be a `<p>` or `<span>` group with decorative `✓` marked `aria-hidden="true"` and visible text read naturally. Images need localized alt per owner-approved description; Photo 2's decorative duotone overlay is `aria-hidden="true"`/CSS pseudo-element. No buttons/links are present in Figma.
- **No horizontal drag:** Nothing in this section requires `src/hooks/use-horizontal-drag.ts`; do not add custom drag logic.

### 6.2 Interactions

- Figma Prototype verification returned **0 interactions** for all eight frames. There are no buttons, links, tabs, accordions, hover/focus/active states, or carousels. Do not invent interactivity or destinations.

### 6.3 Motion — Figma evidence vs Implementer-owned animation

- **Figma evidence:** `get_motion_context` returned **0 motion nodes** for all eight Who We Are frames. There is no Figma timeline to reproduce.
- **Owner requirement (permanent):** every section must have an intentional animation treatment even without Figma motion evidence. The treatment below is an **Implementer recommendation**, not a Figma-specified animation:
  - A calm, editorial scroll reveal appropriate to a story/collage section: on first entering the viewport, eyebrow/title fade-up with a short stagger; body fades/slides subtly after title; Photo 1 reveals first, Photo 2 follows with a slight lift/scale settle (and its duotone overlay stays synchronized); badge pops/slides in slightly after Photo 2; three stat cards stagger in reading order (in RTL, stagger from right/inline-start to left).
  - Keep motion transform/opacity-based, subtle (roughly 16–24px translate, 0.97–1 scale, ~550–750ms ease-out, stagger ~70–110ms), once per enter; avoid continuous loops/parallax overload. No count-up animation is required; if considered, keep the final numbers in the DOM/accessible text and do not hide values behind JS.
  - **No new animation dependency** without §13 owner approval: implement with CSS keyframes/transitions plus a small IntersectionObserver client island if scroll triggering is needed, or CSS where viable. Clean up observers/listeners/timers on unmount and dependency changes. Never leave the section hidden if JS fails or observers never fire (default visible/CSS fallback or reveal class only after observer attaches).
  - **Reduced motion:** under `prefers-reduced-motion: reduce`, disable all reveals/transitions and show final static layout. **RTL:** stagger/order should follow reading direction; transforms must not cause overflow or clip Arabic glyphs. **Responsive:** verify at mobile/tablet/desktop; animations should not change layout metrics or cause cumulative layout shift.

---

## 7. Asset inventory with verified local paths

| Asset | Purpose / Figma slot | Local path | Verified metadata |
| --- | --- | --- | --- |
| Who We Are photo 1 | `Photo 1` desktop `4303:48503`, mobile `4303:48985`; 400×480 desktop / 250×300 mobile | `public/images/about/who-we-are-photo-1.webp` | WebP, 1536×1024, 93,400 bytes, no alpha; source Figma image hash `02ed2b1002160d4352ca5e20f51496052ba201c1`; SHA-256 prefix `632d27f06188b32e` |
| Who We Are photo 2 | `Photo 2` desktop `4303:48504`, mobile `4303:48986`; 250×280 desktop / 170×190 mobile; includes inset background stroke + lime multiply overlay in implementation | `public/images/about/who-we-are-photo-2.webp` | WebP, 1024×1024, 134,940 bytes, no alpha; source Figma image hash `97b984e7f8958deecedaf47c1fe3627dec0292d1`; SHA-256 prefix `f07e0bed44ca8df6` |
| Core Values icons | Out of scope here; prepared for next section | `public/icons/about/eye.svg`, `public/icons/about/instagram.svg` | See `research/about/about-core-values.md` |

- No other images/SVGs are needed for this section. `✓` is a text glyph (Roboto Bold EN / Readex Pro SemiBold AR), not an asset; the lime duotone is CSS/overlay color, not a separate file.
- Use `next/image` with both local paths, appropriate `sizes` (desktop ~400px/250px, mobile ~250px/170px), `object-fit: cover; object-position: center top`, and no runtime Figma URLs. Both files are verified present locally. No missing assets for this section.

---

## 8. Responsive behavior

Figma provides only Desktop 1440 and Mobile 390. The following intermediate behavior is an **Implementer research derivation**; verify in browser at 320, 360/375/390/414/430, 768/820/1024, 1280/1366/1440, 1920, and 2560px.

- **Mobile boundary `≤767px`:** use the verified mobile layout; inline gutter 20px, section block padding `64px 20px`; Collage width 100% (max-width 350 at reference; at 320 content width 280), preserve 350/380 collage ratio with absolutely positioned photos using percentage anchors; Photo 1 ~71.43% width / ~78.95% height, Photo 2 ~48.57% width / 50% height at inline-end lower, badge inline-start lower with proportional offsets; radius 20; text sizes from mobile spec; stats 3 equal columns gap 10, min-height 98, cards `min-width: 0` so labels wrap without overflow. Title wraps naturally (EN 3 lines on 350; on narrower screens allow additional wrap and no fixed height; AR `clamp(28px, 8.2vw, 32px)`/125%). At 320 ensure collage badges (179/176 wide) fit inside 280 content: badge max-width fits (179+12=191 < 280); maintain 1 line; if needed scale spacing rather than text clip.
- **Tablet `768–1023px` (derived):** stack Collage above Col within centered max-width ~644px; inline padding 40px; block padding ~80px; Collage max-width 540px aspect 540/580 centered (or max-width 480px if space), radius 24–28; title fluid `clamp(40px, 5.2vw, 52px)` (EN 92%, AR 125%); body/stat typography scale from mobile to desktop; stats cards 3 equal columns gap 12–16, height auto/min ~104. This avoids cramming the 540px collage + gap96 + 644px text into <1024px.
- **Small desktop `1024–1199px` (derived):** two-column Row: Collage basis ~40–43% (min 360, max 440), gap `clamp(32px, 4vw, 48px)`, Col flexible; inner inline padding `clamp(40px, 5vw, 64px)`; Collage aspect 540/580 with percentage photo positions, radius 24; title `clamp(40px, 4.4vw, 50px)`; body 16px; stats cards flex 1 gap 12 with values ~36–40px and labels 11–12px. Verify Arabic title/body wrapping and stat card labels at 1024.
- **Desktop `1200–1439px`:** interpolate fluid desktop between ~1200 and 1440: inline padding `clamp(56px, 5.55vw, 80px)`, gap `clamp(48px, 6.67vw, 96px)`, Collage width fraction ~42.2% of row, Col remainder, radii 28, typography fluid toward 52/44/17/15; stats card heights 114/116 or auto with min-height. Row max-width 1280.
- **Wide `≥1440px`:** center 1440px section/max-width 1280 row with 80px gutters; background bleeds full width; do not enlarge type beyond 52px display / 44px stat values / 17px body.
- **Overflow prevention:** use `min-width: 0` on both columns and stat cards; let Arabic/English copy wrap; avoid fixed heights on text containers; hide no required content; test no horizontal scroll, no overlap between Photo 1/Photo 2/badge, and no clipped ascenders/descenders in both themes/locales.

---

## 9. RTL requirements

- **Direction/layout:** `html[lang="ar"][dir="rtl"]` inherited; use logical CSS properties. The AR row visually shows Collage on the left and Col on the right (semantically Col then Collage in RTL flex or equivalent), with all text right-aligned. The collage positions are an exact logical mirror of EN using inline-start/inline-end anchors:
  - Desktop: Photo 1 inline-start 0 top 0; Photo 2 inline-end 0, top 300/580 (51.72%); badge inline-start 24/540 (4.44%), top 400/580 (68.97%).
  - Mobile: Photo 1 inline-start 0 top 0; Photo 2 inline-end 0, top 190/380 (50%); badge inline-start 12/350 (3.43%), top 318/380 (83.68%).
  - This yields EN left/right placements and AR right/left placements matching verified coords without duplicate physical rules.
- **Typography/RTL:** AR uses Alexandria Black for title/stat values, Readex Pro for eyebrow/body/labels/badge; Arabic title line-height 125% (not 92%), AR body/labels 165%; no negative letter-spacing, no `text-transform: uppercase`, no italic display. Ensure line boxes don't clip Arabic ascenders/descenders at all widths; allow natural wrapping.
- **Badge order:** DOM check→label with flex under `dir=rtl` produces verified physical order label left / check right in AR and check left / label right in EN. `✓` is decorative (aria-hidden) with label text announced; ensure gap 10 and 176px width fit.
- **Stats:** semantic DOM order 10+, 50+, 98% (reading order) with RTL layout means 10+ appears at right/inline-start; use flex/grid logical order, not physical `flex-direction: row-reverse` per locale. Isolate `10+`, `50+`, `98%` with `dir="ltr"`/`<bdi>` so plus signs/percent don't reorder under bidi; labels are separate RTL text nodes. Right-align values/labels in AR.
- **Mixed content in body:** `مرحباً بك في Anan Sustainability، ...` — keep `Anan Sustainability` as an isolated LTR bidi run (e.g. `<bdi dir="ltr">Anan Sustainability</bdi>` or equivalent span/bdi) so it stays readable and does not reorder surrounding Arabic punctuation; preserve exact text. Do not insert additional Latin words.
- **Motion RTL:** stagger reveals from right to left following reading order; transforms must be direction-safe (e.g. small y/scale/opacity rather than horizontal x that could overflow); verify no clipping and reduced-motion works in AR.
- **Focus/keyboard:** no interactive elements are specified; if none added, no focus order changes. If future scope adds links, use global focus style and logical order. No horizontal drag hook needed here.

---

## 10. Implementation notes

- **Preserve approved areas:** read `AGENTS.md`, `DESIGN_SYSTEM.md`, and this handoff; do not modify `Navbar`, `GlobalCTA`, `SiteFooter`, shared Marquee, existing Home sections, or `use-horizontal-drag.ts`. Keep the shared shell mounted once via layout; do not copy it into the About page. Do not add demo/preview routes or temporary pages.
- **Suggested files:** `src/components/about/who-we-are.tsx`, `who-we-are-data.ts`, `who-we-are.module.css` (and an optional minimal client motion island if needed). Use typed `AppLocale`/data structures; keep server rendering by default. No new dependencies (including animation libraries) without owner approval.
- **Images:** use `next/image` with verified paths; explicitly size/sizes; apply `object-fit: cover; object-position: center top`; render Photo 2's `6px` inset border with `box-shadow: inset`/pseudo-element or border that doesn't alter geometry, and overlay a lime `#d3fe31` `mix-blend-mode: multiply` clipped layer. Hide duotone/decorative layers from AT. Lazy-load offscreen media (Hero image is above fold; Who We Are is below fold, so do not mark priority unless page inspection proves it matters).
- **Theme CSS:** use semantic variables from `globals.css` (`--bg-base`, `--bg-surface`, `--text-primary`, `--text-secondary`, `--text-muted`, `--accent-lime`, `--accent-text`, `--border-subtle`, etc.) and scope AR/theme overrides with `:global(html[lang="ar"])` / `:global(html[data-theme="light"])` only where needed, following existing Home section conventions. Direct radii/positions remain local measurements.
- **Layout approach:** CSS Grid/Flex with inner max-width 1280 and logical properties; collage as `position: relative; aspect-ratio` container with absolutized children percentages; stats as 3-column grid (desktop/tablet/mobile) with gap tokens/measurements; copy exact strings in dedicated data file; apply `dir="rtl"` behavior globally from html and logical flex. Avoid fixed pixel heights around text; use min-heights only where Figma card alignment requires equal heights.
- **Accessibility:** semantic section labelled by display heading, one `h2`; body `<p>`; stats list/dictionary semantics; decorative duotone/check mark hidden; localized descriptive alt text for photos subject to owner approval (Figma has no alt copy). Ensure contrast from C1 tokens; test focus not applicable unless future interaction added.
- **Animation notes:** see §6.3; implement subtle scroll-triggered reveal only if it does not hide content. CSS keyframes + optional minimal client wrapper; clean up observers. Avoid using the Hero's verified 2s loop here—it is not provided for this section and would be inappropriate.
- **Verification after implementation:** run `npm run lint`, `npx tsc --noEmit`, `npm run build`; inspect in browser at widths 320, 360, 375, 390, 414, 430, 768, 820, 1024, 1280, 1366, 1440, 1920, 2560 in EN/AR × Dark/Light; verify collage percentages/mirroring, badge order, stats wrapping/order, title wrap EN mobile 3 lines, Arabic line-height/no clipping, animations/reduced-motion, no overflow, local assets loaded, shared shell exactly once.

---

## 11. Unresolved owner decisions

### D1 — Animation treatment and motion dependency (no Figma motion)

**Verified facts:** All eight Who We Are variants return 0 interactions and 0 motion nodes. Owner rule requires intentional animation for every section; no new dependency may be added without approval.

**Options:**
- **A (recommended):** Implement subtle once-on-view stagger reveals (copy, photos/duotone, badge, stats) using CSS transforms/opacity + minimal IntersectionObserver in a tiny client island if needed, with no new dependency, SSR-visible fallback, and full reduced-motion support.
- **B:** Use a scroll-driven library (GSAP/ScrollTrigger or Framer Motion) if owner approves installing it and accepts bundle/complexity; still follow reduced-motion/cleanup/performance rules.
- **C:** Use a simpler one-time CSS-only load entrance (no intersection observation), still respecting reduced motion.

**Recommendation:** A.
**Provisional assumption:** None required for static implementation; if motion proceeds before owner answer, use A.
**Impact of changing:** B adds dependencies and maintenance; C may animate before the section is visible on scroll (less intentional). All options must keep content visible and reduced-motion friendly.

### D2 — Image alt text (not supplied in Figma)

**Verified facts:** Figma contains image fills but no alt text. Both photos are meaningful content of the story/collage.

**Options:**
- **A (recommended):** Owner/content team approves concise localized alt descriptions for Photo 1 and Photo 2; duotone/badge decorative overlays are hidden from AT.
- **B:** Mark both photos decorative (`alt=""`) and let surrounding copy carry meaning (simpler but reduces accessibility for the imagery).
- **C:** Use one combined descriptive caption/alt for the collage group.

**Recommendation:** A.
**Provisional assumption:** Use neutral localized descriptions based only on visible photo content once owner confirms; do not invent business claims in alt text.
**Impact of changing:** Affects screen-reader experience and content approval; visual layout unaffected.

### D3 — Tablet/intermediate collage layout and EN mobile headline wrap

**Verified facts:** Figma supplies only 1440 Desktop and 390 Mobile. EN mobile title frame heights confirm the first phrase wraps to two lines at 350px content width (3 lines total); no tablet frame exists. Exact intermediate composition is derived by the Implementer, not a token.

**Options:**
- **A (recommended):** Stack Collage above Col at 768–1023px (centered max ~644px), switch to two columns at ≥1024px with fluid sizing; preserve EN mobile three-line wrap at reference width and allow natural wrapping below 390.
- **B:** Keep two columns starting at 768px with a smaller collage/text ratio (more compact but cramped at 768–900, risk of title wrap/clipping).
- **C:** Keep stacked layout until 1199px (safer spacing but delays desktop-like composition).

**Recommendation:** A.
**Provisional assumption:** A, with fluid clamps and verification at 320–2560px; no fixed heights around EN title.
**Impact of changing:** Changes vertical rhythm/height at tablet widths; does not affect 390/1440 reference visuals if implemented carefully.

---

## 12. Acceptance criteria

- [ ] Section matches all verified C1 node specs for EN/AR, Desktop/Mobile, Dark/Light: 1440×820 desktop / 390×974 EN mobile / 390×959 AR mobile reference proportions (or natural content height preserving specified padding/gaps), exact copy in §3, all token mappings in §4.
- [ ] Collage layers render correctly with verified local images `/images/about/who-we-are-photo-1.webp` and `/images/about/who-we-are-photo-2.webp`; dimensions/aspect ratios, radii, 6px inset stroke using section background, lime multiply overlay on Photo 2, z-order, and badge/pill styling match.
- [ ] Badge copy/order `✓ Certified coaches` (EN) and `مدربون معتمدون ✓` physically in AR matches Figma; 179/176×44 pill with correct check/label typography and colors.
- [ ] Title/eyebrow/body/stat copy matches §3 verbatim in both locales; EN title 52/32px Archivo Black Italic with 92% line-height and two-color treatment; AR Alexandria Black 52/32px with 125% line-height right-aligned; body fonts/line-heights 17/15px and 150%/165%; no invented copy.
- [ ] Stats cards match card fill/border/radius/padding/gap and typography; EN order 10+, 50+, 98%; AR logical reading order 10+, 50+, 98% (right-to-left) with correct `dir`/bidi isolation and labels wrapping without clipping at 110px mobile width.
- [ ] Shared shell (`Navbar`, `GlobalCTA`, `SiteFooter`) remains mounted exactly once via locale layout; no shared-shell duplication in About page; no edits to approved Home/design-system components.
- [ ] No new Marquee/horizontal drag logic added to this section; no new dependencies without approval; no route/demo additions.
- [ ] Intentional section animation implemented (per approved D1 choice), uses transform/opacity, triggers appropriately, cleans up observers/listeners, works in EN/AR and RTL reading order, and under `prefers-reduced-motion: reduce` leaves final content static/visible without clipping or layout shift.
- [ ] Responsive checks pass at 320, 360/375/390/414/430, 768/820/1024, 1280/1366/1440, 1920, 2560px across EN/AR × Dark/Light: no horizontal scroll, overlap, clipped Arabic glyphs, hidden text, or broken proportions; logical collage mirroring works in AR.
- [ ] Accessibility: semantic heading/section, stats list association, decorative overlays/check hidden from AT, localized alt per D2, sufficient contrast, no keyboard traps (no interactive elements added unless Figma-scoped).
- [ ] Verification evidence recorded: exact results of `npm run lint`, `npx tsc --noEmit`, `npm run build` (report environment failures honestly) and browser inspection widths/locales/themes/motion results.
