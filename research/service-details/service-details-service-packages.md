# C1 Service Details — 03 Service Packages Research Handoff

**Task mode:** RESEARCH ONLY (Figma read-only; no source, page, layout, or dependency changes).
**Figma file:** `ey0NSc6JhioBxCabm4aXux` (ANAN Gym — Landing Concepts — After changes) — **Concept 1 (C1) only**.
**Date:** 2026-12-24.
**Handoff status:** Complete for research and assets. Implementation is blocked only by owner decisions in §11 (Enquire destination/Contact route D-K1; Riyal icon asset/blur handling D-K2).

**Authoritative rules:** `AGENTS.md`, `DESIGN_SYSTEM.md`. Global shell (`Navbar`, `GlobalCTA`, `SiteFooter`) is mounted once by `src/app/[locale]/layout.tsx` and must not be duplicated here. Every section requires intentional animation with reduced-motion support. No Concept 2/3 evidence, copy, or assets were inspected or used.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- C1 **Service Details** page, **`03 Service packages`** section only (header with title + explanation, two pricing/package cards: Single Session 80 and 8-Session Pack 560, each with feature row and Enquire button).
- Coverage: EN (LTR) / AR (RTL) × Desktop (1440) / Mobile (390) × Dark / Light.
- Layout, typography, copy, theme behavior, price / Riyal glyph usage, prototype interactions, motion evidence, responsive/RTL plan, and assets.

### 1.2 Out of scope

- All other Service Details sections (`01 Hero`, `Marquee`, `02 Intro`, `04 More services`, `09 Final CTA`, `10 Footer`) — separate handoffs.
- No horizontal dragging/carousel in this section; `use-horizontal-drag.ts` not applicable.
- No forms; Enquire buttons navigate (in Figma) to Contact page; no purchase/checkout behavior is exposed.
- No Concept 2/3 nodes/copy/assets/interactions. No Figma mutation, no source/config/dependency changes.

### 1.3 Evidence method

- Figma MCP `get_design_context`, `get_metadata`, `get_interaction_context` (detail), `get_motion_context` (recursive); read-only Plugin API for bounds/card sizes/fills/text nodes (including check `✓` and arrow nodes).
- Duplicate Hi-Fi Service Details frames on page `2:11` (`4303:50395`) match flow frames.
- Assets audited (no new image asset for this section; two Figma Riyal SVG variants extracted for evidence only — see §7).
- Working tree: pre-existing uncommitted About/services research/implementation preserved; this task added the four Service Details handoffs + assets under `public/images/service-details/`.

### 1.4 Frame / section node table

| Locale / viewport / theme | Service Details page frame | `03 Service packages` section | Section size | Header Row | Col (title) | Frame (description) | Packages / Cards / Buttons |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4248:3023` | `4248:3123` | 1440×813 | `4248:3124` | `4248:3125` | `4248:3130` | Packages `4248:3132`; Single card `4248:3133`/button `4248:3143`; 8-pack card `4248:3146`/button `4248:3156` |
| EN Desktop Light | `4248:3269` | `4248:3359` | 1440×813 | — | — | — | Single card `4248:3369`/button `4248:3379`; 8-pack card `4248:3382`/button `4248:3392` |
| EN Mobile Dark | `4248:3495` | `4248:3573` | 390×957 | `4248:3574` | `4248:3575` | `4248:3580` | Packages `4248:3582`; Single card `4248:3583`/button `4248:3593`; 8-pack card `4248:3596`/button `4248:3606` |
| EN Mobile Light | `4248:3721` | `4248:3789` | 390×957 | — | — | — | Cards/buttons same structure as dark; light fills verified (§4) |
| AR Desktop Dark | `4248:6400` | `4248:6500` | 1440×831 | `4248:6501` | `4248:6502` | `4248:6507` | Packages `4248:6509`; Single card `4248:6510`/button `4248:6520`; 8-pack card `4248:6523`/button `4248:6533` |
| AR Desktop Light | `4248:6646` | `4248:6736` | 1440×831 | — | — | — | Single card `4248:6759`/button `4248:6769`; 8-pack card `4248:6746`/button `4248:6756` |
| AR Mobile Dark | `4248:6872` | `4248:6950` | 390×975 | `4248:6951` | `4248:6952` | `4248:6957` | Packages `4248:6959`; Single card `4248:6960`/button `4248:6970`; 8-pack card `4248:6973`/button `4248:6983` |
| AR Mobile Light | `4248:7110` | `4248:7178` | 390×975 | — | — | — | Cards/buttons same structure as dark |

Page context: Intro ends at y=1608 (EN/AR desktop) / 1460 EN mobile / 1499 AR mobile; **`03 Service packages`** follows; `04 More services` starts at 2421 desktop EN, 2441 AR desktop, 2417 EN mobile, 2474 AR mobile. Section eyebrow reads `04 — PACKAGES` / `04 — الباقات` (authored numbering; Intro is `03 — OVERVIEW`).

Verified text IDs (EN Desktop Dark / AR Desktop Dark): eyebrow `4248:3126` / `4248:6503`; title `4248:3127` lines `4248:3128`/`4248:3129` / `4248:6504` lines `4248:6505`/`4248:6506`; description `4248:3131` / `4248:6508`; Single card title `4248:3134` / `4248:6511`; price `4248:3137` / `4248:6513`; suffix `4248:3138` / `4248:6515`; check `4248:3141` / `4248:6518`; feature `4248:3142` / `4248:6519`; label `4248:3144` / `4248:6521`; arrow `4248:3145` / `4248:6522`; 8-pack title `4248:3147` / `4248:6524`; price `4248:3150` / `4248:6526`; suffix `4248:3151` / `4248:6528`; check `4248:3154` / `4248:6531`; feature `4248:3155` / `4248:6532`; label `4248:3157` / `4248:6534`; arrow `4248:3158` / `4248:6535` (desktop) and mobile equivalents per card/button IDs above.

---

## 2. Desktop and Mobile specifications

All values are **direct Figma measurements** unless marked Variable.

### 2.1 Desktop (1440px)

| Property | Verified Figma specification |
| --- | --- |
| Section frame | EN/AR 1440×**813** (EN) / **831** (AR); background `bg/surface` (Variable); `padding: 120px 80px`; vertical flex gap **56px**; `items-start` EN / `items-end` AR. |
| Header Row | 1280 wide; height **130px EN / 165px AR**; horizontal flex `justify-content: space-between`, `align-items: flex-end`. EN: title Col left (640px) + description Frame right (440px). AR: title Col right (640px, right aligned) + description Frame left (440px, right aligned). |
| Eyebrow | EN `04 — PACKAGES`: Space Grotesk Medium **13px / 150%**, tracking **16%**, authored uppercase, `accent/text`. AR `04 — الباقات`: Readex Pro Medium **13px / 165%**, tracking 0, `accent/text`. |
| Title | Two block lines, Col gap 14px. EN Archivo Black Italic **52px / 92%**, weight 900, uppercase: `SERVICE` in `text/primary`, `PACKAGES.` in `accent/text`. AR Alexandria Black **52px / 125%**, weight 900: `باقات` in `text/primary`, `الخدمة.` in `accent/text`; right aligned. |
| Description | Frame width 440px, 17px text, `text/secondary`. EN Roboto Regular 17px / 1.5: `Strength Training packages. These packages are separate from gym membership plans.` AR Readex Pro Regular 17px / 1.65: `باقات تدريب القوة. هذه الباقات مستقلة عن خطط عضوية النادي.`; right aligned. |
| Packages container | 1280 wide, horizontal flex, gap **24px**, `align-items: flex-start`; two equal-width (`flex:1 1 0; min-width:0`) cards → ~628px each (EN card measured 629 / 627px; AR 629 / 627px). |
| Card 1 — Single Session | Background `bg/elevated` (Variable), 1px border `border/subtle`, radius **28px**, `padding: 40px`, flex column gap **24px**, `align-items: flex-start`, overflow hidden. Measured desktop height **387px EN / 370px AR** (content-driven). |
| Card 2 — 8-Session Pack | Background `accent/lime`, **no border**, radius **28px**, `padding: 40px`, flex column gap **24px**, `align-items: flex-start`, overflow hidden. Measured desktop height **363px EN / 368px AR** (content-driven; heights are not forced equal). |
| Card title | EN Archivo Black Italic **30px / 105%**, weight 900, uppercase; AR Alexandria Black **30px / 105%**, right aligned. Card 1 color `text/primary`; Card 2 color `accent/on-lime` `#0c0c0c`. |
| Price row | Horizontal flex, gap **8px**, `align-items: baseline`, no wrap. Desktop Riyal icon **23×23**; price number Archivo Black Italic (EN) / Alexandria Black (AR) **72px / 100%**, weight 900, no wrap; suffix EN Roboto Regular / AR Readex Pro Regular **15px** (lh 150% EN / 165% AR), no wrap. Card 1: number `text/primary`, suffix `text/muted`, icon `text/primary` (white SVG in Dark / black SVG in Light). Card 2: number/suffix/icon `accent/on-lime` `#0c0c0c`. EN visual order left→right: icon, number, suffix (`80 / session`; `560 / 8 sessions`). AR visual order right→left: number, icon, suffix (`80` then icon then `/ للحصة`; `560` then icon then `/ لـ 8 حصص`). |
| Divider | 1px full-width line under price. Card 1: `border/subtle`. Card 2: **`#0d0d0d33`** (black 20%, direct). |
| Feature row | Horizontal flex gap **12px**, align start. Check glyph `✓` 16px EN Roboto Bold / AR Readex Pro SemiBold (Card 1 color `accent/text`; Card 2 `accent/on-lime`). Feature text EN Roboto Regular / AR Readex Pro Regular **15px** (lh 150% EN / 165% AR), flex-1. Card 1 text `text/secondary`; Card 2 text `accent/on-lime`. EN/AR logical DOM [check, text] → check at inline-start (left EN / right AR). Note: Figma source nodes have check visible=true; Figma preview screenshots omitted the `✓` glyph (renderer artifact) — implement it per node properties. |
| Enquire button | Full-width anchor (`w-full`) at bottom of card; flex center; gap **10px**; padding **16px 26px**; radius 999px; label EN Roboto Bold **16px / 150%**, AR Readex Pro SemiBold **16px / 165%**; arrow `→` EN / `←` AR **18px** bold/semibold; label+arrow same color. Card 1: bg `accent/lime`, text `accent/on-lime`; Card 2: bg `bg/inverse` (Variable), text `text/inverse` (Variable). EN visual order: label then arrow `→`; AR visual: `←` left of label `استفسار` (logical DOM label then arrow at inline-end). Both buttons measured ~55px high. |

### 2.2 Mobile (390px)

| Property | Verified Figma specification |
| --- | --- |
| Section frame | EN 390×**957**, AR 390×**975**; bg `bg/surface`; `padding: 64px 20px`; vertical flex gap **28px**; items-start EN / items-end AR. |
| Header Row | Full width 350; vertical flex, `justify-content: space-between`, items-start/end; Col and Frame stacked with no gap class between them. Col full width, gap 14px; Frame full width. EN header total ~138px; AR ~165px. |
| Eyebrow | Same 13px styles/colors as desktop; EN lh 150%, AR lh 165%. |
| Title | EN Archivo Black Italic **32px / 92%** (`SERVICE` / `PACKAGES.`); AR Alexandria Black **32px / 125%** (`باقات` / `الخدمة.`); line 1 `text/primary`, line 2 `accent/text`; AR right aligned. |
| Description | EN Roboto Regular **15px / 1.5**; AR Readex Pro Regular **15px / 1.65**; `text/secondary`; full width; AR right aligned. |
| Packages container | Full width 350; **vertical flex** (stacked), gap **16px**; items-start (EN) / items-end (AR). |
| Cards | Full width **350px**; radius **28px**; `padding: 26px`; flex column gap **18px**; items-start (EN) / items-end (AR). Card 1 bg `bg/elevated` + 1px `border/subtle`; Card 2 bg `accent/lime` no border. Measured heights: EN card1 **336px**, card2 **311px**; AR card1 **320px**, card2 **318px** (content-driven). Vertical order: Single Session first (top), 8-Session Pack second (bottom) in both locales. |
| Card title | EN Archivo Black Italic **24px / 1.05**; AR Alexandria Black **24px / 1.05**; colors per card as desktop. |
| Price row | Gap 8, items-baseline; Riyal icon **19×19**; number **56px / 1.0** Archivo Black Italic / Alexandria Black; suffix 15px Roboto/Readex; same colors/order as desktop (EN icon→number→suffix; AR number→icon→suffix right→left); no wrap. |
| Divider / features | Divider 1px as desktop. Feature row gap 12; check 16px; feature text EN 15px / 1.5, AR 15px / 1.65; same colors per card; check at inline-start (left EN / right AR). |
| Buttons | Full width; same padding 16px 26px, radius 999, label 16px bold/semibold, arrow 18px; Card 1 lime bg/on-lime; Card 2 bg-inverse/text-inverse. AR arrow `←` visually left of `استفسار`. |

- Hidden/visible differences: none in copy/content; all cards/buttons visible on mobile. Desktop card heights are content-driven with subtle asymmetry; mobile card heights also intrinsic. Keep vertical stacking order 1 → 2. Check glyphs and arrows exist in Figma nodes even if preview screenshot omitted `✓`.

---

## 3. EN and AR differences (exact copy, independently transcribed)

### 3.1 Exact copy

| Element | English | Arabic |
| --- | --- | --- |
| Eyebrow | `04 — PACKAGES` | `04 — الباقات` |
| Title line 1 | `SERVICE` | `باقات` |
| Title line 2 | `PACKAGES.` | `الخدمة.` |
| Description | `Strength Training packages. These packages are separate from gym membership plans.` | `باقات تدريب القوة. هذه الباقات مستقلة عن خطط عضوية النادي.` |
| Card 1 title | `SINGLE SESSION` | `حصة واحدة` |
| Card 1 price / suffix | `80` / `/ session` | `80` / `/ للحصة` |
| Card 1 feature | `✓` + `Join a coached strength session. Includes form guidance and gym floor access.` | `✓` + `انضم إلى حصة قوة مع مدرب. تشمل توجيه الأداء والدخول إلى صالة التدريب.` |
| Card 1 button | `Enquire` + `→` | `←` + `استفسار` |
| Card 2 title | `8-SESSION PACK` | `باقة 8 حصص` |
| Card 2 price / suffix | `560` / `/ 8 sessions` | `560` / `/ لـ 8 حصص` |
| Card 2 feature | `✓` + `Save with a bundle of strength sessions. Use within 60 days of purchase.` | `✓` + `وفّر مع مجموعة حصص قوة. استخدمها خلال 60 يوماً من الشراء.` |
| Card 2 button | `Enquire` + `→` | `←` + `استفسار` |

Notes:
- Keep Arabic exact wording/diacritics: `وفّر` (shadda), `يوماً`, `باقة 8 حصص` / `/ لـ 8 حصص`, `حصة واحدة` / `/ للحصة`, `باقات تدريب القوة. هذه الباقات مستقلة عن خطط عضوية النادي.`
- Prices are authored as Western digits `80` / `560` in both locales; no currency code text — the Riyal glyph carries currency.
- Check glyph `✓` and arrows `→`/`←` are text nodes (no SVG assets).

### 3.2 Typography / layout differences

| Aspect | English | Arabic |
| --- | --- | --- |
| Header layout | Title Col left (640), description right (440); left aligned. | Title Col right (640), description left (440); right aligned. Logical DOM [Col, Frame] with `dir=rtl` gives title right, description left. |
| Eyebrow / title | Space Grotesk Medium 13/1.5 tracking 16%; Archivo Black Italic 52/0.92 desktop, 32/0.92 mobile; uppercase. | Readex Pro Medium 13/1.65 tracking 0; Alexandria Black 52/1.25, 32/1.25; no uppercase. |
| Description | Roboto Regular 17/1.5 desktop, 15/1.5 mobile. | Readex Pro Regular 17/1.65, 15/1.65; right aligned. |
| Cards order | Left→right: Single Session (dark), 8-Session Pack (lime). | Right→left: Single Session (dark) on the right, 8-Session Pack (lime) on the left (mirrors EN; Figma physical code has reverse DOM but AR screenshot confirms single right / lime left). |
| Card typography | Archivo Black Italic 30/1.05 desktop, 24/1.05 mobile; Roboto Bold check 16; Roboto Regular 15 feature/suffix; Roboto Bold 16 button + 18 arrow. | Alexandria Black 30/1.05, 24/1.05; Readex Pro SemiBold 16 check/button; Readex Pro Regular 15 feature/suffix lh 1.65; arrow 18 Readex Pro SemiBold. |
| Price row order | icon → number → suffix left→right. | number → icon → suffix right→left (visual right-to-left; Figma physical code suffix→icon→number). Implement locale-aware child order so number sits at inline-start. |
| Feature row | check left, text right (logical [check, text]). | check right, text left (logical DOM [check, text] with RTL renders check at right). |
| Button arrow | `Enquire` then `→` at inline-end (right). | `←` at inline-end (left) of `استفسار`. |
| Section height | 813 desktop / 957 mobile. | 831 desktop / 975 mobile. |

---

## 4. Dark and Light differences

Section background, card 1 surface/border/text, and inverse button follow global tokens; card 2 (lime) stays lime with dark text in both themes.

| Element | Dark | Light | Token / type |
| --- | --- | --- | --- |
| Section bg | `#161616` | `#ffffff` | `bg/surface` Variable |
| Eyebrow / title line 2 | `#d3fe31` | `#0052cc` | `accent/text` |
| Title line 1 / description | `#fcfcfc` / `#b5b5b5` | `#0c0c0c` / `#4a4a4a` | `text/primary` / `text/secondary` |
| Card 1 bg / border | `#1f1f1f` / `#2a2a2a` | `#eaeae5` / `#e0e0da` | `bg/elevated` / `border/subtle` |
| Card 1 title / price number | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Card 1 suffix | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Card 1 check | `#d3fe31` | `#0052cc` | `accent/text` |
| Card 1 feature text | `#b5b5b5` | `#4a4a4a` | `text/secondary` |
| Card 1 button | lime bg `#d3fe31`, text `#0c0c0c` | same | `accent/lime`, `accent/on-lime` |
| Card 2 bg / all text / check | lime `#d3fe31` / `#0c0c0c` | same | `accent/lime` / `accent/on-lime` |
| Card 2 divider | `#0d0d0d33` | same | direct |
| Card 2 button | bg `#fcfcfc`, text `#0c0c0c` | bg `#0c0c0c`, text `#fcfcfc` | `bg/inverse` / `text/inverse` |
| Riyal icon | Card 1 white; Card 2 black | Card 1 black; Card 2 black | icons must follow card text color (see §7 D-K2) |

- Verified via EN/AR Light node fills: section `#ffffff`, card1 `#eaeae5` + border `#e0e0da`, card2 `#d3fe31`, card1 check `#0052cc`, card2 inverse button `#0c0c0c`; dark mirrors with tokens above. Geometry/copy identical.

---

## 5. Layout and typography

### 5.1 Token vs direct measurements

| Item | Classification | Value |
| --- | --- | --- |
| Section bg, headers, card1 surface/border, buttons | Variables | `bg/surface`, `accent/text`, `text/primary`, `text/secondary`, `text/muted`, `bg/elevated`, `border/subtle`, `accent/lime`, `accent/on-lime`, `bg/inverse`, `text/inverse` |
| Card radius | Direct | 28px |
| Card padding / gaps | Direct | 40px desktop, 26px mobile; gap 24 desktop, 18 mobile; cards container gap 24 desktop, 16 mobile; section gap 56 desktop, 28 mobile |
| Header Col/Frame widths | Direct | Col 640, Frame 440 desktop; full width mobile |
| Price sizes | Direct | icon 23px desktop / 19px mobile; number 72px desktop / 56px mobile; suffix 15px; gap 8 items-baseline |
| Divider | Direct | 1px; card2 color `#0d0d0d33` |
| Feature/button | Direct | gap 12; check 16; button padding 16px 26px gap 10 label 16 arrow 18 radius 999 |
| Card measured heights | Direct | desktop EN 387/363, AR 370/368; mobile EN 336/311, AR 320/318 (content-driven) |

### 5.2 Typography summary

| Element | EN desktop | EN mobile | AR desktop | AR mobile |
| --- | --- | --- | --- | --- |
| Eyebrow | Space Grotesk Medium 13/1.5, .16em | same | Readex Pro Medium 13/1.65, 0 | same |
| Title | Archivo Black Italic 52/.92 | 32/.92 | Alexandria Black 52/1.25 | 32/1.25 |
| Description | Roboto Regular 17/1.5 | 15/1.5 | Readex Pro Regular 17/1.65 | 15/1.65 |
| Card title | Archivo Black Italic 30/1.05 | 24/1.05 | Alexandria Black 30/1.05 | 24/1.05 |
| Price number | Archivo Black Italic 72/1.0 | 56/1.0 | Alexandria Black 72/1.0 | 56/1.0 |
| Price suffix | Roboto Regular 15/1.5 | 15/1.5 | Readex Pro Regular 15/1.65 | 15/1.65 |
| Feature check / text | Roboto Bold 16 / Regular 15/1.5 | same | Readex Pro SemiBold 16 / Regular 15/1.65 | same |
| Button | Roboto Bold 16/1.5 + arrow 18 | same | Readex Pro SemiBold 16/1.65 + arrow 18 | same |

---

## 6. Components and interactions

### 6.1 Reuse / component shape

- **Global shell:** not recreated here; layout mounts once.
- **Section:** suggested `src/components/service-details/service-packages.tsx` (server) + `service-packages.module.css` + optional localized data; no client JS needed except optional reveal island.
- **Buttons:** reuse shared `Button` primitive (`variant="primary"` for card 1, `variant="inverse"` for card 2; `direction`, `label`, `showArrow`, no `href` provisional) with full-width scoped class; verify arrow placement/visual order in AR (`←` left of `استفسار`) and padding (Figma 16×26; shared 18×28; override scoped). Do not fork/dome duplicate button.
- **Cards:** build semantic `<article>`/`<li>` cards with `h3` card titles; price group (`aria-label` with currency spoken name, e.g., “80 Saudi riyals per session” / localized; visual uses official Riyal glyph); divider `<hr>`/border; feature row `<ul><li>` visually one item with check icon (check decorative `aria-hidden`, text accessible); button as shared Button control (pending D-K1 unbound/callback or Contact link).
- **Riyal icon:** use `public/icons/saudi-riyal.svg` only per owner rule; CSS-size to 23px desktop / 19px mobile; color via CSS filter matching card text color (white on dark card in Dark theme no filter; black via `brightness(0)` on lime card and on light-theme card 1; see existing Services/Plans pattern). See D-K2.
- **No icons/SVGs** for check/arrows (text glyphs); `✓` is meaningful (include `aria-hidden` decorative check + text, or keep as part of feature text; do not rely on color alone).

### 6.2 Verified interactions and motion

- **Enquire buttons (both cards):** `ON_CLICK` → `NAVIGATE_TO` Contact page flow frame, DISSOLVE, EASE_OUT, 0.35s, resetScrollPosition true. Destinations: EN desktop dark `4252:9768`, EN desktop light `4252:10000`, EN mobile dark `4252:10212`, EN mobile light `4252:10424`, AR desktop dark `4252:12515`, AR desktop light `4252:12747`, AR mobile dark `4252:12959`, AR mobile light `4252:13183`.
- No interaction distinguishes Single vs 8-Session Pack (both go to same Contact page; no package context encoded). No form/checkout behavior exposed.
- **Hover/focus/active states:** none defined in Figma for cards/buttons; implement accessible focus-visible + subtle hover.
- **Motion data:** `get_motion_context` returned `nodes: []` for all Packages variants → **no Figma motion**. Implementer-owned animation per owner rule: e.g., header reveal + two-card stagger (card 1 then card 2, slight translateY/opacity), subtle button hover/press states, optional highlight lift; keep content visible without JS, transform/opacity only, `prefers-reduced-motion` static, cleanup observers/listeners, no animation library added. Mark as implementation motion.
- **Accessibility:** section `<section aria-labelledby>`, `h2` for section title, `h3` card titles; prices readable with currency spoken names (visual SVG `alt=""`/aria-hidden); buttons keyboard reachable/focus-visible with localized names; check glyphs decorative (`aria-hidden`) with feature text; adequate contrast (card1 check accent-text on elevated; card2 black on lime; inverse button); reduced motion.

---

## 7. Asset inventory with verified local paths

| Item | Figma evidence | Local path / action | Verified details / notes |
| --- | --- | --- | --- |
| Riyal currency icon (Card 1/Card 2) | Figma `Icon / Saudi Riyal` instances: desktop 23×23 (`4341:11911`, `4341:11913` in EN dark; AR equivalents), mobile 19×19 (`4341:11919`, `4341:11921`; AR mobile equivalents). Extracted SVGs: viewBox `0 0 23 23`, stroke-width 2.10833, stroke-linecap/linejoin round; two color variants `#FCFCFC` (white) and `#0C0C0C` (black). | **Use `public/icons/saudi-riyal.svg` only** (project currency rule). No new Riyal SVG added to `public/` for this section; Figma exports kept only as evidence. | Existing official asset: viewBox `0 0 13 14`, 13×14, white stroke, 445 bytes. Implementation CSS-sizes it to 23px desktop / 19px mobile and applies non-destructive `brightness(0)` where dark glyph is needed (Card 2 always black; Card 1 black in Light theme; Card 1 white in Dark theme). See D-K2 and `DESIGN_SYSTEM.md` §10/§12 item 18. |
| Card payment/photo assets | None | none | Cards are flat color surfaces; no imagery. |
| Check `✓` / arrow `→` / `←` / divider | Text/CSS | none | No SVG assets needed. |

- No missing files for this section once D-K2 decision is applied; no generated/redrawn assets.

---

## 8. Responsive behavior

Figma 1440/390 only; derived recommendations (non-token); exact at reference widths.

| Range | Header | Cards | Type |
| --- | --- | --- | --- |
| ≥ 1440 (wrapper max 1440) | `padding: 120px 80px`; gap 56; Row 1280 wide justify-between align-end; Col 640, Frame 440; EN title left/desc right; AR mirrored | 2 equal cols gap 24; padding 40; gap 24; radius 28; intrinsic heights per content | Exact desktop sizes §2.1 |
| 1100–1439 (fluid desktop) | Inline padding `clamp(40px, 5.55vw, 80px)`; block 120; Row columns `minmax(0,640fr) minmax(0,440fr)` gap `clamp(24px, 5vw, 80px)` (or grid/space-between); Col/Frame widths auto; title `clamp(40px, 3.62vw, 52px)` | 2 cols gap 24; card padding `clamp(28px, 2.8vw, 40px)`; gap `clamp(18px, 1.7vw, 24px)`; price number `clamp(56px, 5vw, 72px)`; icon 23; button unchanged | Description 17; card title 30; feature/suffix 15 |
| 768–1099 (tablet, derived) | Stack header: `padding: 80px 40px`; Row column gap 20; Col full width (max 640), Frame full width (max 520), EN left / AR right; title `clamp(36px, 4.5vw, 44px)`; description 16 | Recommended **2-column cards** down to 768 (inner 688 → 334px each; padding 28–32; price `clamp(48px, 7vw, 60px)`, icon 23, suffix 15; check/feature 15; button full width). If 2-col feels tight at 768–820, stack cards full width max 560 centered (derived); do not shrink below readable sizes | Title 24–30; price 48–60; label 16; arrow 18 |
| ≤ 767 (mobile reference 390) | Exact: `padding: 64px 20px`; gap 28; Row stacked full width; Col gap 14; Eyebrow 13; title 32 (.92/1.25); desc 15 (1.5/1.65) | Stacked cards full width (350), gap 16; padding 26; gap 18; radius 28; price icon 19, number 56, suffix 15; buttons full width; intrinsic heights per content | Exact mobile sizes §2.2 |
| ≤ 360 (narrow guard) | Same mobile; padding 20; title `clamp(28px, 8.2vw, 32px)`; desc wraps | Cards full width (280 at 320); padding 22; price row biggest risk: number `clamp(48px, 14.3vw, 56px)`, icon 19, suffix 15, gap 8; keep nowrap if fits else reduce suffix/number slightly; `items-baseline` flexible; ensure `/ لـ 8 حصص` and `/ 8 sessions` fit inside inner width (320: card 280 − 44 padding = 236px; number ~100 + icon 19 + suffix ~75 + gaps 16 = 210 fits); buttons full width; title wraps naturally | Reduced price clamp; no horizontal overflow |

- Cards are top-aligned with intrinsic heights; do not force equal heights unless owner asks (Figma heights differ slightly by content). Keep `min-width: 0` on cards/flex children for wrapping. Avoid fixed heights clipping Arabic `وفّر`/`يوماً`/diacritics; use natural padding/heights.

---

## 9. RTL requirements

- `dir="rtl"` on html; logical CSS. Header: title/desc logical DOM [Col, Frame] → title right, description left, both right aligned; eyebrow/title/description right aligned.
- **Card order RTL:** logical DOM order Single Session then 8-Session Pack; with `dir=rtl` two-column row/flex displays Single on the right and 8-Pack on the left (matches AR Figma screenshot). Mobile vertical stack keeps Single top, 8-pack bottom. Do not JS-reverse arrays.
- **Price row RTL:** AR visual right→left is number → Riyal icon → suffix (`80` / `560` then icon then `/ للحصة` or `/ لـ 8 حصص`). Implement locale-aware order/order CSS (Figma physical code lists suffix→icon→number); verify number at inline-start, suffix at inline-end. Mixed Arabic + Western digits: isolate digits with `<bdi>`/`dir="ltr"` where needed; suffix text Arabic with slash; test bidi ordering so `/ لـ 8 حصص` reads correctly.
- **Card typography:** AR title Alexandria Black 30/24 lh 1.05 right aligned; feature/suffix Readex Pro Regular 15 lh 1.65 right aligned; button label Readex Pro SemiBold 16 lh 1.65; arrow `←` 18px at inline-end (left of label); logical DOM [label, arrow] with RTL flex places arrow left; verify against shared Button RTL behavior (currently arrow element before label in DOM for rtl; test visual side and fix shared/scoped if needed — do not fork).
- **Feature row:** logical DOM [check, text] → check right, text left; check color and text color per card; right-aligned description.
- **Riyal glyph:** non-directional; never mirror; keep at inline-start of price (right side in AR before suffix) per order above; color via filter per card/theme.
- **Heading/eyebrow:** `04 — الباقات` keeps Latin digits `04` and dash at start; Arabic title `باقات` / `الخدمة.` keep period; line-height 1.25; no uppercase/negative tracking; natural wrapping; no clipping of `وفّر`/`يوماً` descenders.
- **Motion in RTL:** implementer-owned reveal stagger should follow logical card order (Single card first/right in AR) and direction-neutral transforms; verify no clipping.
- Verify EN/AR independently at 390, 768, 1024, 1440, 1920+ in Dark and Light.

---

## 10. Implementation notes

- **Suggested files:** `src/components/service-details/service-packages.tsx` (server + typed localized data) + `service-packages.module.css`. Compose after Intro and before More services. No client JS required except optional reveal wrapper/hover states.
- **Tokens/CSS:** use `--bg-surface`, `--accent-text`, `--text-primary`, `--text-secondary`, `--text-muted`, `--bg-elevated`, `--border-subtle`, `--accent-lime`, `--accent-on-lime`, `--bg-inverse`, `--text-inverse`; scope direct measurements (radius 28, padding 40/26, gaps 56/28/24/16/18, divider `#0d0d0d33`, icon sizes 23/19, type sizes, card heights content-driven) in CSS module. Use `:global(html[lang="ar"])` for AR fonts/line-heights/alignment; logical properties.
- **Buttons:** reuse shared `Button` (`variant="primary"` and `variant="inverse"`, `direction`, localized `label`, `showArrow`, optional `href` pending D-K1) with scoped full-width/padding override; ensure AR arrow visual order matches Figma (`←` left of label). If shared Button arrow placement is wrong in RTL, fix shared primitive/scoped style and report; no duplicate button component.
- **Riyal icon:** use `<Image src="/icons/saudi-riyal.svg" ...>`/CSS sizing with `aria-hidden` and localized price accessible label; apply `filter: brightness(0)` for black glyph contexts (Card 2 always; Card 1 in Light) per existing Home Packages pattern; do not recolor multicolor assets or add alternate Riyal SVGs without owner approval (D-K2).
- **Cards content:** semantic `article`/list; `h3`; feature `<ul><li>` with decorative `aria-hidden` check `✓` or plain text; price `aria-label` localized currency name (e.g., “80 Saudi riyals per session” / Arabic equivalent; prices are digits 80/560, do not convert).
- **Motion:** implementer-owned reveal/stagger/hover; CSS keyframes + optional IntersectionObserver island; reduced-motion disables all transforms/smooth; cleanup; no dependency.
- **Do not touch:** shared shell/Navbar/Footer/GlobalCTA/Marquee, other pages/sections, concurrent work; no fake routes/preview; no runtime Figma URLs; no new dependencies.
- **Verification:** lint/tsc/build; browser 320–1920+ × EN/AR × Dark/Light; verify card order/price order/arrow sides/check visible/Riyal color; forms none; focus/keyboard; reduced motion; no overflow; shell once on composed page.

---

## 11. Unresolved owner decisions

### D-K1 — Enquire button destination / Contact route

**Verified:** Both card buttons navigate in Figma to the Contact page flow frames (`4252:9768` etc, full list §6.2); current repo has no Contact route; both buttons share the same destination (no package-specific context encoded).
- **Options:** (a) **recommended** keep both buttons visible as accessible unbound/callback-driven controls (optional `onEnquire(packageId)` prop) until Contact route exists; (b) add Contact route now (out of scope); (c) link to placeholder/fake route (not allowed).
- **Recommendation:** (a).
- **Provisional assumption:** (a) no `href`/dead link.
- **Impact:** navigation/semantics only; visual unchanged; optional package context could be passed later.

### D-K2 — Riyal icon asset geometry/color handling

**Verified:** Figma frames use `Icon / Saudi Riyal` 23×23 (19×19 mobile) with two stroke colors: white `#FCFCFC` and black `#0C0C0C`; viewBox `0 0 23 23`, stroke-width 2.10833. Project rule (`AGENTS.md` §9, `DESIGN_SYSTEM.md` §10/§12 #18) mandates `public/icons/saudi-riyal.svg` only; that supplied official asset is viewBox `0 0 13 14`, 13×14, white stroke (445 bytes).
- **Options:** (a) **recommended** keep using `public/icons/saudi-riyal.svg` at CSS size 23px desktop / 19px mobile, apply non-destructive `brightness(0)` where black glyph is required (Card 2 + Card 1 in Light), matching existing Home Packages pattern; (b) owner approves replacing the global official Riyal asset with this 23×23 icon/family (update DESIGN_SYSTEM/§10 path contract and Home sections together) — out of this section scope; (c) add extra Riyal SVGs under new paths and use them here (conflicts with "use public/icons/saudi-riyal.svg only" — not recommended without owner change).
- **Recommendation:** (a) until owner decides global currency asset geometry update.
- **Provisional assumption:** (a) existing official SVG + CSS sizing/filter.
- **Impact:** slight glyph geometry difference vs Figma 23×23 export; project rule compliance preserved. Changing later requires updating shared asset + all price usages.

### Evidence notes (not decisions)

- **Check glyph / arrows in preview:** `✓`, `→`, `←` nodes are visible in Figma data (`visible:true`, fills per card) though Figma preview screenshots omitted the check glyph; implement according to node specs. Arrow positions verified in node bounds.
- **Card heights:** intrinsic/content-driven in Figma (desktop EN 387/363, AR 370/368; mobile EN 336/311, AR 320/318) — do not force equal heights unless owner requests.
- **Arabic title line-height:** verified 1.25 for 52/32px title vs generic 1.18; implement section-specific verified values, leave global token unchanged.
- **Section numbering:** eyebrow reads `04 — PACKAGES` even though it follows Intro `03 — OVERVIEW`; keep as authored.

---

## 12. Acceptance criteria

- [ ] Packages section matches C1 at 1440/390 EN/AR Dark/Light: `bg/surface`, padding 120/80 & 64/20, gap 56/28, header Row 1280/350 with title Col 640 + description 440 desktop, title 52/32px primary+accent lines, exact copy (§3.1), EN/AR header alignment/order.
- [ ] Cards: 2 equal-column desktop (~628px) / stacked full-width mobile, gap 24/16, padding 40/26, card gap 24/18, radius 28; Card 1 bg-elevated + 1px border-subtle; Card 2 lime no border; title 30/24px; price icon 23/19, number 72/56, suffix 15 with correct per-card colors; divider 1px (card1 border-subtle, card2 `#0d0d0d33`); feature row 12px gap check 16 + text 15; buttons full-width primary/inverse padding 16 26 label 16 arrow 18; content-driven card heights; exact prices/copy (`80`, `560`, `/ session`, `/ 8 sessions`, Arabic equivalents, `8-SESSION PACK`/`باقة 8 حصص`, diacritics).
- [ ] Riyal glyph visible at 23/19 using supplied `public/icons/saudi-riyal.svg` with correct white/black appearance per card/theme (D-K2); never replaced by text `SAR`/`ر.س`; accessible price labels include currency name.
- [ ] AR: header right/left correct, Single Session right / 8-Pack left on desktop, stack order top/bottom on mobile, price order number→icon→suffix right→left, check right, button label right + arrow `←` left, text right aligned/typography per §3, no glyph clipping; EN visuals match.
- [ ] Dark/Light tokens per §4 (`#ffffff` surface, `#eaeae5`/`#e0e0da` card1, `#0052cc` accent/check, inverse button flips to black/fcfcfc in Light); card2 lime fixed; both locales/themes checked.
- [ ] Interactions: Enquire controls per D-K1 (no dead link/fake route); keyboard reachable/focus-visible; card content semantic (`h3`, feature list); no interaction on cards themselves.
- [ ] Motion: intentional Implementer-owned reveal/stagger/hover present (not static), reduced-motion static visible, cleanup/console clean, no dependency added, no Figma motion claimed.
- [ ] Responsive: no horizontal scroll/overlap/clipped text at 320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1440, 1920+; tablet/fluid layouts intentional; long Arabic/English strings fit; no fixed heights clipping.
- [ ] Global shell mounted once via shared layout when page composed; no duplication in section.
- [ ] `npm run lint`, `npx tsc --noEmit`, `npm run build` recorded; owner resolves D-K1/D-K2 and performs final manual acceptance.
