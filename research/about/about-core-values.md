# C1 About Us — 03 Core Values Research Handoff

**Task mode:** RESEARCH ONLY. No source, asset, documentation, dependency, configuration, or Figma changes were made for this handoff.
**Figma file:** `ey0NSc6JhioBxCabm4aXux` — official **Concept 1 (C1)** only.
**Date:** 2026-12-24.
**Handoff status:** Complete for research. Implementation depends on the owner decisions in §11 for the mobile horizontal-rail behavior, RTL initial position, Card 04 dark-theme icon contrast, and motion choice.

**Authoritative rules:** `AGENTS.md` and `DESIGN_SYSTEM.md`. Permanent owner rules: shared shell mounted once in layout (never recreated here); every section needs intentional animation with reduced-motion support; all horizontal drag must reuse the single existing `src/hooks/use-horizontal-drag.ts` hook. No Concept 2/3 evidence, copy, or assets were used. No Figma mutation occurred.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 About Us section **03 Core values**: header row, four value cards, icons/glyphs, number treatment, typography, exact EN/AR copy, spacing, Desktop/Mobile, Dark/Light, responsive behavior including horizontal overflow on mobile, RTL layout and drag/scroll direction, accessibility, and animation guidance.
- Read-only Prototype interaction/motion verification for all eight variants.

### 1.2 Out of scope

- Hero + Marquee (`research/about/about-hero.md`), Who We Are (`research/about/about-who-we-are.md`), later About sections, shared shell, Home sections, shared design-system components.
- Route/page creation and shared-shell mounting (layout owns shell).
- Any C2/C3 nodes, copy, assets, or interactions; any Figma mutation.

### 1.3 Official C1 node map

Pages: **Hi-Fi EN `2:11`**, **Hi-Fi AR `2:12`**, **Prototype `48:2`**.

| Locale / viewport / theme | Section frame | Values grid | Card node IDs (semantic value order 01→04) |
| --- | --- | --- | --- |
| EN Desktop Dark | `4303:48525` | `4303:48533` | `4303:48534` (01), `4303:48544` (02), `4303:48552` (03), `4303:48560` (04) |
| EN Desktop Light | `4303:48777` | `4303:48785` | `4303:48786` (01), `4303:48796` (02), `4303:48804` (03), `4303:48812` (04) |
| EN Mobile Dark | `4303:49007` | `4303:49015` | `4303:49016` (01), `4303:49025` (02), `4303:49032` (03), `4303:49039` (04) |
| EN Mobile Light | `4303:49235` | `4303:49243` | `4303:49244` (01), `4303:49253` (02), `4303:49260` (03), `4303:49267` (04) |
| AR Desktop Dark | `4303:66145` | `4303:66153` | `4303:66181` (01), `4303:66173` (02), `4303:66165` (03), `4303:66154` (04); Figma physical tree left→right is 04,03,02,01 |
| AR Desktop Light | `4303:66397` | `4303:66405` | `4303:66433` (01), `4303:66425` (02), `4303:66417` (03), `4303:66406` (04) |
| AR Mobile Dark | `4303:66627` | `4303:66635` | `4303:66636` (01), `4303:66645` (02), `4303:66652` (03), `4303:66659` (04); physical left→right 04,03,02,01 |
| AR Mobile Light | `4303:66855` | `4303:66863` | `4303:66864` (01), `4303:66873` (02), `4303:66880` (03), `4303:66887` (04) |

Verified title/body IDs for reference: EN Desktop Dark titles `4303:48542/48550/48558/48569`, bodies `4303:48543/48551/48559/48570`; EN Desktop Light titles `4303:48794/48802/48810/48821`, bodies `4303:48795/48803/48811/48822`; EN Mobile Dark titles `4303:49023/49030/49037/49047`, bodies `4303:49024/49031/49038/49048`; EN Mobile Light titles `4303:49251/49258/49265/49275`, bodies `4303:49252/49259/49266/49276`; AR Desktop Dark titles `4303:66189/66179/66171/66163` for cards 01→04 (bodies `4303:66190/66180/66172/66164`); AR Desktop Light titles `4303:66441/66431/66423/66415` (bodies `4303:66442/66432/66424/66416`); AR Mobile Dark titles `4303:66643/66650/66657/66667` (bodies `4303:66644/66651/66658/66668`); AR Mobile Light titles `4303:66871/66878/66885/66895` (bodies `4303:66872/66879/66886/66896`). Icon tile: Card 01 `4303:48536` with eye vectors `4303:48538/48539` and 18×18 `icon/eye` child `4303:48537`; Card 02 glyph `◐` `4303:48547`; Card 04 Instagram vectors `4303:48564–48566` (light equivalents include `4303:48799`).

**Prototype verification:** All eight section frames (`4303:48525`, `4303:48777`, `4303:49007`, `4303:49235`, `4303:66145`, `4303:66397`, `4303:66627`, `4303:66855`) returned **0 interactions** and **0 motion nodes** in read-only queries. Mobile horizontal overflow is visible in the Figma geometry (§2.2) and requires the shared drag hook (§6).

---

## 2. Desktop and Mobile specifications

`padding` is `[top, right, bottom, left]`. Measurements are direct Figma layer values; colors map to C1 variables per §4.

### 2.1 Desktop — EN 1440×766, AR 1440×801

- **Section frame:** 1440 wide, vertical auto layout, gap `56`, padding `[120, 80, 120, 80]`, background `bg/surface` (`#161616` Dark / `#ffffff` Light), clips content. EN height 766; AR height 801 because the AR header row is 165px tall vs EN 130px.
- **EN header Row `4303:48526`:** 1280×130, horizontal auto layout, gap `24`, `SPACE_BETWEEN`, items aligned to max/bottom; full width 1280 at x 80.
  - Left Col `4303:48527`: 640×130, vertical gap `14`, start-aligned: Eyebrow `03 — VALUES` Space Grotesk Medium 13px / line-height 150% / tracking 16% in `accent/text` (`#d3fe31` Dark / `#0052cc` Light); Title `4303:48529` 640×96, two lines `OUR CORE` / `VALUES.` Archivo Black Italic 52px / line-height 92%, first line `text/primary` (`#fcfcfc` / `#0c0c0c`), second line `accent/text` (`#d3fe31` / `#0052cc`).
  - Right subtext `4303:48532`: 174×26 at x `1106`, y `104` relative Row (bottom-aligned to the row), text `guide everything we do` Roboto Regular 17px / line-height 150%, `text/secondary` (`#b5b5b5` / `#4a4a4a`). Preserve lowercase as authored.
- **Values grid `4303:48533`:** 1280×340 at y `306` (EN), horizontal auto layout, gap `20`, clips, 4 equal-ish columns (measured card widths ~303.5–305.5; use `grid-template-columns: repeat(4, minmax(0, 1fr))` / flex 1 with gap 20 rather than hardcoding 304). Each card 340px high, radius `28`, vertical auto layout, gap `20`, padding `30`, clips.
- **Desktop card internal structure (verified):**
  - Top row height `56`, horizontal `SPACE_BETWEEN`, centered vertically. Icon tile 52×52 at inline-start; number at inline-end. EN: icon left, number right. AR: number left, icon right physically (icon is inline-start/right, number inline-end/left).
  - Flexible spacer (empty frame ~87–110px tall depending on locale/text) between top row and title, so title/body sit near the bottom of the 340px card. Implement as flex column gap 20 with a flex-grow spacer / bottom content group; body ends ~30px above card bottom (verified body y≈264 on EN, 284–285 on AR).
  - Title: 26px display, line-height 110%; EN Archivo Black Italic / AR Alexandria Black 26px / 110%; card 01 `#0c0c0c`, cards 02–04 `text/primary` (`#fcfcfc` / `#0c0c0c`). EN title y≈214–215; AR title y≈235–236 (body wrapping/natural).
  - Body: 15px, EN Roboto Regular / line-height 150%; AR Readex Pro Regular / line-height 165%; card 01 `#0c0c0c`; cards 02–04 `text/secondary` (`#b5b5b5` / `#4a4a4a`). EN body y≈264, height 46; AR body y≈284–285, wrapping varies (e.g. card 01 body frame height 25px, card 02/03 taller ~50px; allow natural wrapping).
- **Card 01 — Community (highlight):** fill `accent/lime` `#d3fe31` both themes. Icon tile 52×52 fill `#0c0c0c` (`accent/on-lime`/direct dark), radius `14`, centered 18×18 eye icon in `text/muted` (`#8a8a8a` Dark / `#6b6b6b` Light). Number `01` Archivo Black Italic 56px / line-height 100% / fill `#0c0c0c` (EN width ~75, AR width ~64). Title/body `#0c0c0c`.
- **Cards 02–04 (Inclusivity, Innovation, Personalization):** fill `bg/elevated` (`#1f1f1f` Dark / `#eaeae5` Light), 1px INSIDE stroke `border/subtle` (`#2a2a2a` Dark / `#e0e0da` Light), radius `28`. Icon tile 52×52 fill `accent/lime` `#d3fe31`, radius `14`, centered glyph in `#0c0c0c`:
  - Card 02: `◐` Roboto Bold 21.84px / line-height 100%.
  - Card 03: `✦` Roboto Bold 21.84px / line-height 100%.
  - Card 04: Instagram icon, official 18×18 vector strokes rendered via CSS mask/currentColor: `#fcfcfc` Dark / `#0c0c0c` Light (verified; see §4/§11 D3).
  - Number `02` / `03` / `04`: Archivo Black Italic 56px / line-height 100%, **outlined only** (transparent fill, 1px OUTSIDE stroke in `border/strong` `#3d3d3d` Dark / `#c9c9c2` Light).
  - Title 26px Archivo Black Italic / line-height 110% `text/primary`; body Roboto Regular 15px / line-height 150% `text/secondary`.
- **AR Desktop:** Section `4303:66145` 1440×801, same padding/gap/background. Header Row 1280×165: left side shows subtext first visually `توجّه كل ما نقوم به` (Readex Pro Regular 17px / line-height 165% `text/secondary`); right Col 640×165 gap `14`, right-aligned: Eyebrow `03 — القيم` Readex Pro Medium 13px / line-height 165% / no tracking, `accent/text`; Title `قيمنا` / `الأساسية.` Alexandria Black 52px / line-height 125%, first line `text/primary`, second `accent/text`. Values grid `4303:66153` at y `341`, 1280×340 gap `20`; physical left→right cards 04, 03, 02, 01 (widths ~306/306/306/304), with card 01 lime at far right. Card content right-aligned (`counterAxisAlignItems: MAX`): title/body right-aligned; top row space-between with number at left and icon at right. Card 01 icon tile `#0c0c0c` with eye `#8a8a8a`/`#6b6b6b`; cards 02–04 same elevated fill/stroke; icon tile lime with glyphs `◐` / `✦` rendered in Readex Pro SemiBold 21.84px / line-height 100% `#0c0c0c`; Card 04 Instagram strokes `#fcfcfc` Dark / `#0c0c0c` Light. Numbers 02–04 outlined in `#3d3d3d`/`#c9c9c2`; card 01 `01` filled `#0c0c0c`; titles 26px Alexandria Black / line-height 110%; bodies Readex Pro Regular 15px / line-height 165%; body wrapping must be allowed (varies per card). Cards are 340px tall with the same bottom-anchored title/body treatment.

### 2.2 Mobile — EN 390×471, AR 390×500

- **Section frame:** 390 wide, vertical auto layout, gap `28`, padding `[64, 20, 64, 20]`, background `bg/surface` (`#161616` Dark / `#ffffff` Light). EN 471, AR 500.
- **Mobile header Row:** EN 350×115 at x20 y64, vertical auto layout gap `24`; AR 350×140 gap `24` (right-aligned). Contains:
  - Eyebrow EN `03 — VALUES` / AR `03 — القيم`, 13px, EN Space Grotesk Medium 150% tracking 16%, AR Readex Pro Medium 165% no tracking, `accent/text`.
  - Title EN `OUR CORE` / `VALUES.` Archivo Black Italic 32px / line-height 92%, first `text/primary`, second `accent/text`. AR `قيمنا` / `الأساسية.` Alexandria Black 32px / line-height 125%, first primary, second accent; no italic/uppercase/tracking.
  - Subtext EN `guide everything we do` Roboto Regular 15px / line-height 150%, `text/secondary`; AR `توجّه كل ما نقوم به` Readex Pro Regular 15px / line-height 165%, `text/secondary`.
- **Mobile Values grid — horizontal overflow rail:** EN grid `4303:49015` at global `(20, 207)`, 350×200, horizontal auto layout gap `14`, clips content. Four cards each **276×200** (radius `28`, padding `24`, gap `14`). EN positions: x `20` (01), `310` (02), `600` (03), `890` (04) → only card 01 is visible at scroll start; cards extend horizontally approximately 1,146px total. AR grid `4303:66635` at `(20, 232)`, 350×204, gap `14`, clips; cards each **276×204** (radius `28`, padding `24`, gap `14`). Figma physical left→right child positions are x `20` (04), `310` (03), `600` (02), `890` (01) → static frame visibly starts with 04 at the left and puts 01 off-canvas to the right; see §9 and §11 D2 for the RTL initial-scroll decision.
- **Mobile card internal structure (no big spacer):** vertical auto layout gap `14`, padding `24`. Top row 228×52 (`SPACE_BETWEEN`, centered): icon 52×52 inline-start (EN left / AR right), number 40px display / line-height 100% inline-end (EN right / AR left). Title 22px display / line-height 110% at y≈90 (EN y90, AR y91); body 15px at y≈128–129 (EN Roboto Regular 150%, AR Readex Pro Regular 165%). EN Card 01: icon x24, number `01` x174 width54. AR Card 01: number `01` x0 width46, icon x176; AR cards 02–04: number x0 width~53–54, icon x174. Cards 01/02/03 heights 200 EN; AR cards 204 with wrapped body; align cards to equal height (stretch) or allow natural height while keeping the rail visually even; never clip Arabic descenders. Do not enforce fixed heights that clip content on narrow widths.
- **Mobile card styling:** identical color/type roles to Desktop but scaled: Card 01 lime `#d3fe31`, icon tile 52×52 `#0c0c0c` radius `14` with 18×18 eye in `#8a8a8a` (Dark) / `#6b6b6b` (Light), number `01` 40px Archivo Black Italic (EN) / Alexandria Black (AR) filled `#0c0c0c`; title 22px, body 15px `#0c0c0c`. Cards 02–04: fill `bg/elevated` `#1f1f1f`/`#eaeae5`, 1px inside `border/subtle` `#2a2a2a`/`#e0e0da`, lime icon tile with glyph (`◐`, `✦` Roboto Bold EN / Readex Pro SemiBold AR 21.84px / 100% `#0c0c0c`; Card 04 Instagram icon via mask `#fcfcfc` Dark / `#0c0c0c` Light), number outlined 40px with 1px `#3d3d3d`/`#c9c9c2` stroke, title 22px `#fcfcfc`/`#0c0c0c`, body 15px `#b5b5b5`/`#4a4a4a`.
- **Mobile rail behavior requirement:** The 4×276px cards inside a 350px viewport necessarily overflow horizontally. This is an interactive horizontal rail; it must reuse `src/hooks/use-horizontal-drag.ts` (never custom pointer/touch logic). Provide focusable region/keyboard behavior and reduced-motion-safe scrolling; no autoplay unless separately approved. The exact presentation (rail with dot controls vs plain draggable rail) is §11 D1.

---

## 3. EN and AR differences — exact copy and typography

### 3.1 Verbatim copy

| Slot | EN | AR |
| --- | --- | --- |
| Eyebrow | `03 — VALUES` | `03 — القيم` |
| Title line 1 | `OUR CORE` | `قيمنا` |
| Title line 2 | `VALUES.` | `الأساسية.` |
| Subtext | `guide everything we do` | `توجّه كل ما نقوم به` |
| Card 01 number/title/body | `01` / `Community` / `Building a culture of belonging and encouragement.` | `01` / `المجتمع` / `نبني ثقافة الانتماء والتشجيع.` |
| Card 02 number/title/body | `02` / `Inclusivity` / `Welcoming every body type, ability, and fitness level.` | `02` / `الشمول` / `نرحب بكل أنواع الأجسام والقدرات ومستويات اللياقة.` |
| Card 03 number/title/body | `03` / `Innovation` / `Delivering modern training methods and technology.` | `03` / `الابتكار` / `نقدّم أساليب تدريب وتقنيات حديثة.` |
| Card 04 number/title/body | `04` / `Personalization` / `Shaping programs around each member’s goals.` | `04` / `التخصيص` / `نصمّم البرامج حول أهداف كل عضو.` |

Preserve exact punctuation/casing: EN Card 04 body uses the curly apostrophe `’` (`member’s`); all other EN copy is sentence case except display uppercase; AR copy includes `،` and the shadda/diacritics in `نقدّم` and `نصمّم` exactly as above. `guide everything we do` is intentionally lowercase. Do not translate mechanically across locales.

### 3.2 EN/AR differences

| Aspect | EN | AR |
| --- | --- | --- |
| Header alignment/order | Eyebrow/title left, subtext bottom-right | Subtext left, Col right; all Col text right-aligned |
| Display font/line-height | Archivo Black Italic; title 52px desktop / 32px mobile at 92% lh | Alexandria Black; title 52px desktop / 32px mobile at 125% lh |
| Body font/line-height | Roboto Regular 15px / 150%; header subtext 17px desktop / 15px mobile / 150% | Readex Pro Regular 15px / 165%; header subtext 17px desktop / 15px mobile / 165% |
| Eyebrow/label | Space Grotesk Medium 13px / 150% / tracking 16% | Readex Pro Medium 13px / 165% / no tracking |
| Card order in DOM/layout | DOM 01→04, left→right; mobile rail starts with 01 visible | DOM semantic order 01→04; desktop RTL grid puts 01 at right; physical Figma tree left→right 04,03,02,01; mobile initial scroll requires D2 decision |
| Card top row | Icon inline-start (left), number inline-end (right) | Icon inline-start (right), number inline-end (left) |
| Card text alignment | Left/start | Right/end |
| Card number glyphs | Archivo Black Italic 56px desktop / 40px mobile, 100% lh | Alexandria Black 56px desktop / 40px mobile, 100% lh |
| Card glyph icons | `◐`, `✦` Roboto Bold 21.84px/100%; eye/Instagram official SVGs 18×18 | `◐`, `✦` Readex Pro SemiBold 21.84px/100%; same SVGs |
| Card body wrapping | Shorter lines; card 01 EN body 2 lines at desktop | Longer/wider metrics; body frame heights vary; allow natural wrap and card growth, never clip |
| Section height | Desktop 766 / Mobile 471 | Desktop 801 / Mobile 500 |
| Mobile rail overflow | Fixed cards 276×200, gap14, x20/310/600/890 | Fixed cards 276×204, gap14, x20/310/600/890 (01 off right in Figma static frame) |

---

## 4. Dark and Light theme differences

| Element | Dark | Light | Token mapping |
| --- | --- | --- | --- |
| Section background | `#161616` | `#ffffff` | `bg/surface` |
| Card 01 fill | `#d3fe31` | `#d3fe31` | `accent/lime` |
| Card 01 icon tile | `#0c0c0c` | `#0c0c0c` | `accent/on-lime`/direct |
| Card 01 eye icon | `#8a8a8a` | `#6b6b6b` | `text/muted` via CSS mask (`eye.svg` is stored `#8A8A8A`; do not edit asset) |
| Card 01 number/title/body | `#0c0c0c` | `#0c0c0c` | `accent/on-lime`/direct |
| Cards 02–04 fill | `#1f1f1f` | `#eaeae5` | `bg/elevated` |
| Cards 02–04 1px inside stroke | `#2a2a2a` | `#e0e0da` | `border/subtle` |
| Cards 02–04 icon tile fill | `#d3fe31` | `#d3fe31` | `accent/lime` |
| Icon glyph `◐` / `✦` | `#0c0c0c` | `#0c0c0c` | direct on lime |
| Card 04 Instagram icon | `#fcfcfc` | `#0c0c0c` | `bg/inverse`/`text/primary` via CSS mask (`instagram.svg` stored `#FCFCFC`; do not edit asset) |
| Cards 02–04 number outline | `#3d3d3d` | `#c9c9c2` | `border/strong` 1px outside |
| Cards 02–04 title | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Cards 02–04 body | `#b5b5b5` | `#4a4a4a` | `text/secondary` |
| Eyebrow + second title line | `#d3fe31` | `#0052cc` | `accent/text` |
| First title line + header subtext | `#fcfcfc` / `#b5b5b5` | `#0c0c0c` / `#4a4a4a` | `text/primary` / `text/secondary` |

All geometry, copy, and typography are theme-independent. The eye and Instagram SVGs must remain unmodified files; use CSS masks/currentColor so Light and Dark render the verified colors without destructive filters on the SVG source.

---

## 5. Layout and typography

- **Section spacing:** Desktop padding `120px 80px`, vertical gap `56`; AR desktop header row 165px (title 52px at 125% line-height + gap 14), EN header 130px; grid sits 56px below header (EN grid y306 = 120 + 130 + 56; AR grid y341 = 120 + 165 + 56). Mobile padding `64px 20px`, gap `28`; header Row 115 EN / 140 AR; grid follows after 28px gap (global y207 EN / 232 AR).
- **Header layout:** Desktop CSS Flex `justify-content: space-between; align-items: flex-end; gap: 24px`; Col `max-width: 640px`; subtext aligned to bottom/end. AR DOM should lead with the Col (or visually swap via grid order) so the Col sits at inline-start/right and subtext at inline-end/left; in EN Col left, subtext right. Mobile stack vertical gap 24, all start/right aligned.
- **Cards desktop:** 4-column CSS Grid `repeat(4, minmax(0, 1fr))`, gap `20px`, equal height/min-height `340px`; card padding `30`, radius `28`, vertical flex with gap `20`, top row 56px high; title + body anchored near the bottom via flexible spacer (`margin-top:auto` bottom grouping with gap 20 before title/body). Card 01 uses solid fill; 02–04 use elevated fill + inset `box-shadow: inset 0 0 0 1px var(--border-subtle)` (avoid layout-shifting border or account for box-sizing). Mobile cards: padding `24`, gap `14`, radius `28`, min-height `200px` EN / `204px` AR; no spacer, content top-aligned; equal heights in the rail via flex align stretch.
- **Typography summary:** display title 52px desktop / 32px mobile; card titles 26px desktop / 22px mobile; section eyebrow 13px; header subtext 17px desktop / 15px mobile; card body 15px; numbers 56px desktop / 40px mobile; glyphs 21.84px; card number outline uses transparent fill + `-webkit-text-stroke: 1px var(--border-strong)` (direct measurement); no text-transform or letter-spacing on Arabic.
- **Direct measurements vs tokens:** radii 28/14, padding 30/24/22, gap 20/16/14, line-heights 92/110/125/150/165%, outline 1px and glyph 21.84px are direct Figma values; colors map to tokens in §4. Do not add global tokens for these scoped measurements.

---

## 6. Components and interactions

### 6.1 Components/ownership

- **No new shared design-system component required.** Implement as `src/components/about/core-values.tsx` (server component), optional `core-values-data.ts` for typed locale copy, and `core-values.module.css`. Add a minimal interactive island (`core-values-rail.tsx`, `"use client"`) only for the mobile horizontal rail/drag handlers and any optional scroll/keyboard controls.
- **Shared shell:** Never render `Navbar`, `GlobalCTA`, or `SiteFooter` here; layout owns them once. Do not reuse Hero's Marquee here, and do not touch existing Home sections/primitives.
- **Icons:** Card 01 eye uses `public/icons/about/eye.svg` via CSS mask (`mask: url(...) center / contain no-repeat; background-color: var(--text-muted)`) or equivalent accessible SVG treatment; Card 04 Instagram uses `public/icons/about/instagram.svg` via mask with `background-color: var(--bg-inverse)`; do not modify/rewrite the official SVGs. Both tiles are decorative (`aria-hidden="true"`) because adjacent number/title carry the meaning.
- **Cards are not interactive:** Figma has 0 interactions and no links/buttons. Do not make cards clickable or add hover-only affordances. The mobile rail viewport itself is interactive via drag/scroll. Use semantic list (`<ul>`/`<li>`) or ordered grouping for values; each card title can be `<h3>` under section `h2`; body `<p>`. Number `01` etc. is visual/decorative (`aria-hidden` possible) if it duplicates order, or leave readable; ensure heading order is clean.

### 6.2 Shared horizontal drag hook — mandatory reuse (mobile rail)

- Use **`src/hooks/use-horizontal-drag.ts` only** for horizontal dragging. Verified exports:
  - `useHorizontalDrag(isRtl: boolean)` → `{ dragHandlers, isDragging }`, where `dragHandlers` provides `onPointerDown`, `onPointerMove`, `onPointerUp`, `onPointerCancel`, `onLostPointerCapture`; it skips interactive descendants (`button, a, input, textarea, select, [data-no-drag]`), uses pointer capture, handles mouse primary/button filtering, normalizes browser RTL scrollLeft models, cleans up on pointerup/cancel/lostpointercapture and window blur, and advances to the next slide in RTL when the pointer moves left→right.
  - `scrollToInlineStart(viewport, target, isRtl, behavior)` for programmatic inline-start alignment; use it for keyboard navigation or any approved dots/controls instead of writing duplicate scroll math.
- **Rail implementation:** scrollable viewport `overflow-x: auto; overflow-y: hidden; overscroll-behavior-inline: contain; scrollbar-width: none` (maintain hidden scrollbar while preserving programmatic/keyboard scroll), cards in horizontal flex/grid track with gap `14` and `scroll-snap-type: inline mandatory` / `scroll-snap-align: start` if consistent with existing Home rails; pointer drag handlers spread onto the viewport; `touch-action: pan-y` (so vertical page swipe remains native while horizontal drag is handled; verify with touch/mouse and follow existing Home carousel CSS conventions); `data-dragging` cursor/state from `isDragging` (e.g. `cursor: grabbing; user-select: none`). Do not write custom pointer/mouse/touch drag handlers or duplicate RTL normalization.
- **Keyboard/accessibility for rail:** make the scroll viewport focusable (`tabIndex={0}`), labelled (`role="region"` / `aria-label` localized, e.g. Core values / القيم الأساسية), support Left/Right arrow keys (and Home/End if practical) advancing/retreating cards using the shared `scrollToInlineStart`; visible global focus outline preserved. Do not trap focus. If dots/pagination are approved (D1), use real buttons with descriptive localized labels/`aria-pressed`, and use `scrollToInlineStart` on activation. Reduced motion: set scroll behavior `auto`, disable animations/snap transitions as appropriate while retaining manual drag/scroll.
- **RTL drag behavior:** rely on `useHorizontalDrag(true)`: pointer moving left→right reveals the next inline-start sequence, with browser scrollLeft model normalized inside the hook. Never add section-specific inversion, custom scrollLeft math, or a second drag hook. Verify mouse + touch in both EN/AR. Pointer capture cleanup is already handled by the hook; do not duplicate listeners.
- **Mobile rail visibility:** At 390px, card 01 is fully visible (x20 width276), plus ~60px peek of the next card (gap14 + remaining 54) in EN; the container clips horizontally and must not cause page-level horizontal scroll. Ensure `min-width: 0` and width 350 within 20px gutters. At 320px, card width can remain 276 with peek ~24px or fluid clamp; verify no text clipping.

### 6.3 Figma interactions/motion evidence

- All eight section frames returned **0 interactions** and **0 motion nodes**. No hover/click/timeline exists for cards or header.
- Only required interactivity is the mobile horizontal overflow behavior inferred from the verified card geometry (4×276 cards inside 350 viewport). Desktop grid has no drag/overflow.

### 6.4 Implementer-owned animation recommendation

- **Owner requirement:** every section must have intentional animation even when Figma provides none. Suggested treatment tailored to Core Values:
  - Header eyebrow/title/subtext reveal with subtle opacity/translate-y stagger (~500–650ms, ease-out) once when scrolled into view.
  - Four cards enter in reading order (EN 01→04 left→right; AR 01→04 right→left) with slight opacity + y translation (~20px) and tiny scale (~0.98→1), stagger ~80–100ms; icon tile/glyph can arrive just after its card content for a crisp accent. On mobile, reveal the initially visible card(s) and animate additional cards as they enter via IntersectionObserver or on drag; do not hide offscreen cards from AT or permanently if JS fails.
  - Keep motion transform/opacity-based, CSS keyframes or Web Animations; optional minimal client island for IntersectionObserver. No new animation dependencies without owner approval. Do not add autoplay movement to the rail unless owner approves; motion should not conflict with pointer drag.
  - **Reduced motion:** `prefers-reduced-motion: reduce` disables all reveal/transition motion and autoplay-like behavior; content remains immediately visible/usable and drag still works.
  - **RTL:** staggering follows inline-start reading direction; avoid x-direction transforms that could overflow or feel mirrored incorrectly; verify Arabic cards/header reveal without clipping. Clean up observers/listeners on unmount/re-run; avoid duplicate triggers; keep SSR content visible.

---

## 7. Asset inventory with verified local paths

| Asset | Purpose / Figma slot | Local verified path | Metadata |
| --- | --- | --- | --- |
| Eye icon | Card 01 `icon/eye` (18×18 inside 52×52 black tile; desktop `4303:48537`, vectors `4303:48538/48539`) | `public/icons/about/eye.svg` | Official SVG copied verbatim from C1; 666 bytes; viewBox `0 0 18 18`; two stroke paths `#8A8A8A` stroke-width 2; SHA-256 prefix `566d94d39a478f5c`; render via CSS mask/currentColor to get verified Dark `#8a8a8a` / Light `#6b6b6b` |
| Instagram icon | Card 04 icon (18×18 inside 52×52 lime tile; desktop vectors `4303:48564–48566`) | `public/icons/about/instagram.svg` | Official SVG copied verbatim from C1; 978 bytes; viewBox `0 0 18 18`; three stroke paths `#FCFCFC` stroke-width 1.8; SHA-256 prefix `7fa112d21dece829`; render via CSS mask/currentColor to get verified Dark `#fcfcfc` / Light `#0c0c0c` |
| Who We Are photos | Out of scope here; prepared for previous section | `public/images/about/who-we-are-photo-1.webp`, `public/images/about/who-we-are-photo-2.webp` | See `research/about/about-who-we-are.md` |
| Hero photo | Out of scope here | `public/images/about/hero.webp` | See `research/about/about-hero.md` |

- Card 02 `◐`, Card 03 `✦`, and their AR glyph equivalents are **text glyphs** (not asset files), rendered in Roboto Bold / Readex Pro SemiBold 21.84px inside 52×52 lime tiles. No other assets are required. Both required local icon paths exist and are verified; no missing assets for Core Values.

---

## 8. Responsive behavior

Figma supplies only Desktop 1440 and Mobile 390; intermediate behavior below is Implementer research derivation (not tokens). Test 320, 360/375/390/414/430, 768/820/1024, 1280/1366/1440, 1920, 2560px, EN/AR × Dark/Light.

- **Mobile `≤767px`:** use the verified horizontal rail (cards 276px wide, height 200/204 min, gap 14, inline padding 20, section block padding 64). Section header stacks naturally, AR right-aligned. Title clamps cleanly around 28–32px on very narrow 320px widths; no fixed heights around Arabic line boxes. Ensure rail viewport width 350 at 390 and fluid `calc(100vw - 40px)` generally; card width can remain 276px (or min 260–276 at 320) with scroll snap and ~54px peek; no page horizontal overflow. At 320, maintain 20px gutters and allow cards to fit/peek without clipping copy.
- **Tablet `768–1023px` (derived recommendation):** use a 2×2 grid to avoid unreadably narrow 4-across cards: inner max-width ~760–840px, inline padding 40px, block padding ~80px, gap 16–20px, cards min-height ~260–300 (auto content) with padding ~26–30, radius 28; header stacks or splits title/subtext using desktop-like flex if space allows; font sizes interpolate (title ~40–46px, card title ~24–26px). The mobile drag rail is not needed here; verify no orphan/broken row.
- **Small desktop / laptop `1024–1279px` (derived):** 4-column fluid grid with gap `16–20px`, inline padding `clamp(40px, 5vw, 64px)`, cards min-width 0, padding `clamp(20px, 2vw, 26px)`, titles/bodies fluid (`clamp(21px, 2vw, 24px)` / 14–15px), cards auto/min-height (let content grow rather than fixed 340 clipping). Title `clamp(40px, 4.4vw, 48px)`; header subtext stays bottom-right (EN) / left (AR). Keep icon/number row space-between and allow labels to wrap.
- **Desktop `1280–1439px`:** scale toward exact desktop: inner max-width 1280, inline padding `clamp(56px, 5.55vw, 80px)`, gap 20, 4 equal columns, card padding `clamp(24px, 2.1vw, 30px)`, section title `clamp(44px, 3.62vw, 52px)`, card title 26px, body 15px. Grid/card heights auto min 340; ensure long AR bodies fit.
- **Wide `≥1440px`:** center 1440px section/max-width 1280 row with 80px gutters; background bleeds full width; do not enlarge type beyond 52px display / 56px numbers.
- **Overflow prevention:** Desktop grid `minmax(0, 1fr)`, `min-width: 0` on cards/text; AR long words must wrap; mobile rail overflow must stay inside viewport (not body scroll); no clipped Arabic ascenders/descenders; verify badge/icon tiles don't shift with text wrapping. `guide everything we do` must not wrap awkwardly into the title; give subtext appropriate max/white-space handling so it stays legible at desktop widths.

---

## 9. RTL requirements

- **Direction/semantics:** `html[lang="ar"][dir="rtl"]` from layout. Use logical properties; DOM card order is always semantic `01, 02, 03, 04`. With CSS Grid/Flex in RTL, card 01 naturally lands at inline-start (right), matching AR Desktop's physical left→right order `04, 03, 02, 01` without reordering DOM or using `flex-direction: row-reverse` per locale.
- **Header:** AR header shows subtext at left/inline-end and the title Col at right/inline-start, all Col text right-aligned; Eyebrow `03 — القيم`, Title `قيمنا` / `الأساسية.` 52px desktop / 32px mobile at 125% line-height, Alexandria Black; no italic/uppercase/tracking. Subtext `توجّه كل ما نقوم به` Readex Pro Regular.
- **Cards:** Right-align titles/bodies in AR; top row uses logical space-between so icon sits at inline-start (right) and number at inline-end (left), matching verified AR positions (icon x192 desktop / x176 mobile; numbers left). Card 01 number/title/body all `#0c0c0c`; cards 02–04 use outlined numbers (`border/strong`), primary title, secondary body. AR glyph fonts Readex Pro SemiBold for `◐`/`✦`; numbers Alexandria Black 56/40px; titles Alexandria Black 26/22px; bodies Readex Pro 15px/165%. Allow natural wrapping of longer AR bodies within fixed desktop card height/min-height and mobile min-height; do not clip.
- **Mobile rail and RTL scroll/drag:** use `useHorizontalDrag(true)` and browser-native RTL scroll normalization from the shared hook. Pointer moving left→right advances to the next card (per hook behavior). The verified Figma static frame places AR cards left→right at x20 (04), x310 (03), x600 (02), x890 (01), leaving 01 off-canvas; do not infer initial scroll from this static clipping. **Recommended behavior:** initial view at inline-start/right shows card 01 first (semantic reading order 01→04), and dragging left→right advances through 02, 03, 04; do not reverse DOM for RTL. This is owner decision D2; verify with mouse and touch. No custom scrollLeft inversion; no custom pointer handlers.
- **Mixed content/numbers:** Card numbers `01`–`04`, section eyebrow `03` are digits; keep isolated where needed (`bdi`/`dir="ltr"`) so they don't merge/reorder with Arabic punctuation; preserve exact copy including `نقدّم`, `نصمّم`, `الانتماء`, `التشجيع`, `الرياضية` etc. No Latin text inside AR card copy, but the eyebrow prefix `03 — القيم` uses digits + em dash; isolate numeric prefix if needed to keep `03` visually intact.
- **Animation RTL:** stagger cards from right/inline-start to left; opacity/y/scale transforms direction-neutral; no x-axis overflow; reduced-motion static; verify no clipping of Arabic glyphs.
- **Accessibility:** rail viewport focusable + labelled in Arabic; if controls/dots approved use Arabic descriptive aria-labels; icons decorative hidden from AT; heading order correct; focus ring visible in both themes; no focus traps.

---

## 10. Implementation notes

- **Read first:** `AGENTS.md`, `DESIGN_SYSTEM.md`, this handoff. Preserve approved Hero, Marquee, Who We Are, shared shell, Home sections, design-system primitives, and shared hook. Do not recreate shell in About page; do not touch Figma or add preview/demo routes.
- **Suggested files:** `src/components/about/core-values.tsx` (server), `core-values-data.ts`, `core-values.module.css`, and (for mobile rail) `core-values-rail.tsx` / a small `"use client"` wrapper using `useHorizontalDrag` and `scrollToInlineStart` only. Keep desktop cards server-rendered; hydrate the rail island around the card track or make the section a client boundary only where required for pointer handlers. If making the whole rail client, pass pre-rendered card children/serialized localized labels; keep bundle minimal.
- **Imports:** `import { useHorizontalDrag, scrollToInlineStart } from "@/hooks/use-horizontal-drag";` and typed `AppLocale`; no new dependencies. Shared shell is not imported here. `next/image` is not needed (no photos in this section).
- **CSS architecture:** CSS Modules with semantic custom properties (`--bg-surface`, `--bg-elevated`, `--text-primary`, `--text-secondary`, `--text-muted`, `--accent-lime`, `--accent-text`, `--border-subtle`, `--border-strong`) and scoped `:global(html[lang="ar"])`/`:global(html[data-theme="light"])` where helpful; logical properties throughout. Use CSS Grid for desktop/tablet cards and flex horizontal track for mobile rail; separate breakpoints `≤767`, `768–1023`, `1024–1279`, `1280+`, `≥1440`.
- **Icons via CSS mask:** define `.iconEye` with `background-color: var(--text-muted); mask: url('/icons/about/eye.svg') center / 18px 18px no-repeat;` and `.iconInstagram` with `background-color: var(--bg-inverse)` (or token matching `#fcfcfc` Dark / `#0c0c0c` Light) so file strokes remain untouched. Mark decorative tile `aria-hidden="true"`; accessible card title carries meaning. Check masks render in Chromium cross-browser (`-webkit-mask` fallback).
- **Text/glyph styling:** outlined numbers via transparent fill + 1px text stroke (`-webkit-text-stroke: 1px var(--border-strong)`); verify crisp outline at 56/40px and both themes. Glyphs `◐`/`✦` use exact fonts; confirm font fallback doesn't break glyph shape. On AR mobile card 01 number width differs (46px) naturally from font rendering; do not hardcode widths; use flex space-between.
- **Scroll/drag details:** attach pointer handlers from hook to viewport; use `scroll-snap-type: inline mandatory`, `scroll-snap-align: start`, `scroll-padding-inline: 0`; hide scrollbar visually but retain keyboard/wheel/touch scroll; set `overscroll-behavior-inline: contain`; avoid `draggable` image issues (no images). Ensure pointer drag doesn't select text (`user-select: none` while dragging or on rail) and doesn't block vertical page scroll (`touch-action: pan-y` per existing patterns; test). Use `aria-live`? Not necessary; cards are static content, not auto-rotating.
- **Accessibility/keyboard:** region role + localized aria-label, `tabIndex={0}`, Left/Right arrow handling with `scrollToInlineStart` (respect RTL: logical "next" advances toward inline-end; use hook's `scrollToInlineStart` with targets; for next/previous in RTL map keys logically so ArrowLeft/Right intuitive—test) and visible focus. If dots added per D1 use buttons labelled e.g. “Show value 1: Community” localized; `aria-pressed` state.
- **Animation:** implement CSS/IntersectionObserver reveal per §6.4; keep SSR markup visible; no layout shift; clean up observers in client island. Respect reduced motion. Avoid new animation package.
- **Verification commands after implementation:** `npm run lint`, `npx tsc --noEmit`, `npm run build`; browser inspect all widths/locales/themes, mouse drag + touch drag EN/AR, keyboard arrow navigation, reduced-motion mode, no page horizontal overflow, card body wrapping/clipping, icon masks colors in both themes, shared shell once.

---

## 11. Unresolved owner decisions

### D1 — Mobile horizontal rail presentation and controls

**Verified facts:** Mobile Figma grid is 350 wide clipping four 276px cards with gap 14; only card 01 is visible at EN start, later cards overflow horizontally. Figma shows no dots, arrows, scrollbar, or interaction nodes. Owner rules require reusing the shared drag hook for any horizontal drag and accessible slider/keyboard behavior.

**Options:**
- **A (recommended):** Implement a horizontally scrollable/draggable rail with `overflow-x: auto` + snap, shared `useHorizontalDrag` + `scrollToInlineStart`, labelled focusable region, keyboard Left/Right support, hidden scrollbar, no visible dots/autoplay (closest to Figma, minimal UI; accessibility provided via region label and keyboard/drag).
- **B:** Add visible accessible pagination dots/buttons below the rail using descriptive labels and `aria-pressed`, calling `scrollToInlineStart`; improves discoverability/current-position feedback but adds UI not in Figma (may require spacing/height change).
- **C:** Replace mobile rail with a 2-column/stacked grid (deviates from verified mobile horizontal overflow design; not recommended unless owner rejects horizontal interaction).

**Recommendation:** A; if owner or accessibility review requires visible pagination, B.
**Provisional assumption:** Implement A with shared hook and keyboard support; keep rail styles isolated so B controls can be added without changing card structure.
**Impact of changing:** B adds vertical height/controls and localized labels; C changes mobile composition and removes the horizontal-drag interaction required by the Figma layout.

### D2 — Arabic mobile initial scroll position / visible first card

**Verified facts:** AR Desktop grid visual order is 04,03,02,01 left→right (01 rightmost/inline-start). AR Mobile static Figma frame places cards x20=04, x310=03, x600=02, x890=01, so the clipped 350px frame shows 04 at the left and puts 01 off-canvas to the right. Figma supplies no prototype interaction/scroll state. Semantic reading order is 01 Community → 02 Inclusivity → 03 Innovation → 04 Personalization.

**Options:**
- **A (recommended):** DOM order 01→04; initialize/allow RTL scroll at inline-start/right so card 01 (Community) is the first visible card in AR, matching semantic reading order; dragging rightward advances to 02, 03, 04 via shared hook. (EN start shows 01 first as verified.)
- **B:** Reproduce the static Figma clipped view literally on load in AR (04/Personalization visible first, 01 off right), then drag to reveal 01; matches the static frame screenshot but presents the last value first to Arabic readers.
- **C:** Reverse DOM order for AR so 01 appears at left; not recommended—breaks shared semantic order/accessibility and desktop RTL behavior.

**Recommendation:** A.
**Provisional assumption:** A, using shared hook RTL behavior and logical DOM order; verify exact browser RTL initial scroll in Chromium and adjust CSS scrolling only, never custom RTL math.
**Impact of changing:** B would deliberately show last value first on Arabic mobile, affecting first impression/reading order and likely failing semantic expectations; A may differ from the raw static Figma clipped frame (which appears to be an un-scrolled frame).

### D3 — Card 04 dark-theme Instagram icon contrast

**Verified facts:** Card 04 has lime icon tile `#d3fe31` in both themes; official Instagram SVG strokes are `#fcfcfc` in Dark and `#0c0c0c` in Light. White strokes on lime in Dark are low contrast (~1.4:1) but are the verified Figma frame; icon is decorative beside the card title "Personalization".

**Options:**
- **A (recommended for Figma fidelity):** Preserve verified rendering via CSS mask: Dark `#fcfcfc`, Light `#0c0c0c`; mark icon decorative (`aria-hidden`) because title conveys meaning.
- **B:** Use `#0c0c0c` stroke on lime in both themes for stronger non-text contrast (deviates from verified Dark frame; requires owner approval).
- **C:** Change the Dark Card 04 icon tile background to `#0c0c0c` with white glyph (deviates from the shared icon-tile system across cards 02–04; not recommended).

**Recommendation:** A if faithful C1 visual parity is primary given the decorative role; choose B if owner applies WCAG non-text contrast to decorative icons in dark mode.
**Provisional assumption:** A (preserve verified Figma colors, decorative aria-hidden); isolate icon color via CSS mask so switching to B is one color declaration.
**Impact of changing:** B/C improve contrast but alter the approved dark card visual system; A preserves exact Figma but may be flagged in contrast review.

### D4 — Motion treatment and animation dependency

**Verified facts:** All Core Values variants return 0 interactions and 0 motion nodes. Owner rule requires intentional section animation; no new dependency allowed without approval.

**Options:**
- **A (recommended):** Subtle once-on-view header + staggered card reveal (opacity/translate/scale, reading-direction order) using CSS and a minimal IntersectionObserver client island if needed; no autoplay; reduced-motion static; no new package.
- **B:** Add GSAP/ScrollTrigger or Framer Motion if owner approves a dependency for richer coordinated card/scroll motion.
- **C:** CSS-only simple load/reveal without IntersectionObserver (lighter code, less scroll-aware).

**Recommendation:** A.
**Provisional assumption:** A with clean SSR-visible fallback and reduced-motion disabling everything.
**Impact of changing:** B adds bundle/dependency/maintenance; C may animate before cards are in view; all must preserve drag rail behavior and accessibility.

---

## 12. Acceptance criteria

- [ ] Section matches verified C1 specs for all 8 variants: EN desktop 1440×766, AR desktop 1440×801, EN mobile 390×471, AR mobile 390×500 reference proportions with specified paddings/gaps (natural content height acceptable if padding/gaps preserved and nothing clips).
- [ ] Header exact copy/layout: eyebrow/title/subtext, colors, fonts, 52/32px display at 92% EN / 125% AR, subtext bottom-right EN / left AR, right-aligned Arabic; no invented copy/casing/punctuation changes.
- [ ] Four cards exact copy/order **01 Community, 02 Inclusivity, 03 Innovation, 04 Personalization** with exact EN/AR bodies preserved (including curly apostrophe, Arabic punctuation/diacritics); numbers/card titles/bodies typography correct at desktop/mobile.
- [ ] Card styling: Card 01 lime fill with black icon tile, black-filled number/title/body, eye icon in muted color per theme via CSS mask; Cards 02–04 elevated fill + subtle 1px inside border, lime icon tile with `◐`, `✦`, Instagram icon correctly themed via CSS mask, outlined numbers using `border/strong`, primary titles, secondary bodies; radii/padding/gaps match.
- [ ] Card 01 uses `/icons/about/eye.svg` and Card 04 uses `/icons/about/instagram.svg`; local files unmodified; icon rendering colors correct in Dark/Light; decorative icons hidden from AT; no missing asset requests.
- [ ] Mobile rail reuses `src/hooks/use-horizontal-drag.ts` (`useHorizontalDrag(isRtl)` + `scrollToInlineStart` where programmatic); no custom drag/scrollLeft logic; mouse drag works EN/AR according to verified gesture direction; touch drag works; pointer capture cleanup has no stuck dragging; scrollable viewport has accessible label/focus/keyboard support; no page-level horizontal overflow; mobile cards show correct peek layout.
- [ ] Desktop/tablet grids: 4 equal columns at desktop with bottom-anchored title/body and flexible spacer; intermediate widths 768–1279 handled without overlap/clipping; AR desktop physically displays 04,03,02,01 left→right with 01 at right; mobile initial scroll behaves per approved D2 choice and never reverses DOM.
- [ ] RTL: Arabic cards right-aligned; icon at inline-start/right and number at inline-end/left; AR fonts/glyphs correct; numbers/eyebrow digits isolated; no Arabic glyph clipping/wrapping issues; no custom RTL logic outside shared hook.
- [ ] Intentional animation implemented per approved D4 choice; uses transform/opacity, once-on-view stagger; respects `prefers-reduced-motion` (final content visible/static); cleanup observers/listeners; no hydration/layout-shift issues; no autoplay unless explicitly approved; verify animation in EN/AR and RTL reading order.
- [ ] Shared shell (`Navbar`, `GlobalCTA`, `SiteFooter`) remains mounted exactly once via locale layout; no shell duplication; no Home/design-system regressions; no new dependencies/preview routes/edits to authoritative docs.
- [ ] Browser verification across 320, 360/375/390/414/430, 768/820/1024, 1280/1366/1440, 1920, 2560px in EN/AR × Dark/Light; no overlap/clipped text/horizontal page scroll/broken proportions; `npm run lint`, `npx tsc --noEmit`, `npm run build` results recorded honestly; remaining owner decisions reported.
