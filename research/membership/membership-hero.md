# Membership — Section 1: Hero (+ composed Marquee)

- **Page:** Membership (C1 only — never C2/C3)
- **Figma file key:** `ey0NSc6JhioBxCabm4aXux` (C1 Prototype page `48:2`; membership frames are not on `2:11`/`2:12`)
- **Status:** Research handoff READY for implementation (all 8 variants inspected: EN/AR × Desktop 1440 / Mobile 390 × Dark/Light; no assets to download, no Figma motion gaps beyond the documented verified timelines)
- **Scope owner note:** per the owner rule in `AGENTS.md` §8 and `DESIGN_SYSTEM.md` §6, the adjacent `Marquee` frame is **composed inside the Hero section** in code (same section markup, after the hero content row), reusing the existing shared `src/components/design-system/marquee.tsx` with `variant="about"`. It is NOT rendered as a separate page-level sibling.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- Membership page `01 Hero` section and the adjacent `Marquee` band (all 8 variants, Desktop + Mobile, EN + AR, Dark + Light).
- Layout, typography, colors/tokens, copy, photo + lime duotone, float tag, breadcrumb, vertical desktop text, prototype interaction, verified Figma motion timelines, responsive/RTL plan, asset verification, and owner decisions.

### 1.2 Out of scope

- `02 Plans` (separate handoff: `research/membership/membership-plans.md`).
- Shared global shell shown in the page frames: `Navbar/Header`, `09 Final CTA` (`GlobalCTA`), `10 Footer` (`SiteFooter`) — mounted once by `src/app/[locale]/layout.tsx`; never recreate in the Membership page.
- Overlay `Classes dropdown · desktop` (`4321:12047`) and any other overlay/route.
- Any C2/C3 node, copy, or asset.

### 1.3 Page frames and page order (verified)

Page order in every frame: Header → `01 Hero` → `Marquee` → `02 Plans` → `09 Final CTA` → `10 Footer`.

| Variant | Page frame | `01 Hero` | Hero size / y | `Marquee` (band) | Marquee y |
|---|---|---|---|---|---|
| EN Desktop Dark | `4251:4533` (1440×3127) | `4251:4573` | 1440×584 / y 99 | `4251:4594` (`4251:4595`) | 683 |
| EN Desktop Light | `4251:4822` | `4251:4852` | 1440×584 / y 99 | `4251:4873` (`4251:4874`) | 683 |
| EN Mobile Dark | `4251:5091` (390×2910.8) | `4251:5110` | 390×493 / y 118 | `4251:5130` (`4251:5131`) | 611 |
| EN Mobile Light | `4251:5357` | `4251:5366` | 390×493 / y 118 | `4251:5386` (`4251:5387`) | 611 |
| AR Desktop Dark | `4252:4266` (1440×3258) | `4252:4306` | 1440×584 / y 101 | `4252:4327` (`4252:4328`) | 685 |
| AR Desktop Light | `4252:4555` | `4252:4585` | 1440×584 / y 101 | `4252:4606` (`4252:4607`) | 685 |
| AR Mobile Dark | `4252:4824` (390×3066.8) | `4252:4843` | 390×526 / y 118 | `4252:4863` (`4252:4864`) | 644 |
| AR Mobile Light | `4252:5102` | `4252:5111` | 390×526 / y 118 | `4252:5131` (`4252:5132`) | 644 |

Header heights (shared shell, out of scope): EN desktop 99, AR desktop 101, mobile 71 (below a 47 status bar in the mobile page frames).

### 1.4 Key inner node IDs

| Element | EN Desk Dark | EN Desk Light | AR Desk Dark | AR Desk Light |
|---|---|---|---|---|
| Row | `4251:4574` | `4251:4853` | `4252:4307` | `4252:4586` |
| Content Col | `4251:4575` | `4251:4854` | `4252:4308` | `4252:4596` |
| Eyebrow | `4251:4576` | `4251:4855` | `4252:4309` | `4252:4597` |
| Title | `4251:4577` | `4251:4856` | `4252:4310` | `4252:4598` |
| Title line 1 (outline) | `4251:4578` | `4251:4857` | `4252:4311` | `4252:4599` |
| Title line 2 (filled) | `4251:4579` | `4251:4858` | `4252:4312` | `4252:4600` |
| Breadcrumb | `4251:4580` | `4251:4859` | `4252:4313` | `4252:4601` |
| Home link | `4251:4581` | `4251:4860` | `4252:4314` | `4252:4604` |
| `/` | `4251:4582` | `4251:4861` | `4252:4315` | `4252:4603` |
| Current crumb | `4251:4583` | `4251:4862` | `4252:4316` | `4252:4602` |
| Visual | `4251:4584` | `4251:4863` | `4252:4317` | `4252:4587` |
| Photo | `4251:4585` | `4251:4864` | `4252:4318` | `4252:4588` |
| Lime duotone | `4251:4586` | `4251:4865` | `4252:4319` | `4252:4589` |
| Float tag | `4251:4587` | `4251:4866` | `4252:4320` | `4252:4590` |
| Tag icon / bullet | `4251:4588` / `4251:4589` | `4251:4867` / `4251:4868` | `4252:4321` / `4252:4322` | `4252:4594` / `4252:4595` |
| Tag text frame | `4251:4590` | `4251:4869` | `4252:4323` | `4252:4591` |
| Tag value `03` | `4251:4591` | `4251:4870` | `4252:4324` | `4252:4592` |
| Tag label | `4251:4592` | `4251:4871` | `4252:4325` | `4252:4593` |
| Vertical text | `4251:4593` | `4251:4872` | `4252:4326` | `4252:4605` |

| Element | EN Mob Dark | EN Mob Light | AR Mob Dark | AR Mob Light |
|---|---|---|---|---|
| Row | `4251:5111` | `4251:5367` | `4252:4844` | `4252:5112` |
| Content Col | `4251:5112` | `4251:5368` | `4252:4845` | `4252:5113` |
| Eyebrow | `4251:5113` | `4251:5369` | `4252:4846` | `4252:5114` |
| Title | `4251:5114` | `4251:5370` | `4252:4847` | `4252:5115` |
| Title line 1 / line 2 | `4251:5115` / `4251:5116` | `4251:5371` / `4251:5372` | `4252:4848` / `4252:4849` | `4252:5116` / `4252:5117` |
| Breadcrumb | `4251:5117` | `4251:5373` | `4252:4850` | `4252:5118` |
| Home / `/` / current | `4251:5118` / `4251:5119` / `4251:5120` | `4251:5374` / `4251:5375` / `4251:5376` | `4252:4851` / `4252:4852` / `4252:4853` | `4252:5119` / `4252:5120` / `4252:5121` |
| Visual | `4251:5121` | `4251:5377` | `4252:4854` | `4252:5122` |
| Photo / duotone | `4251:5122` / `4251:5123` | `4251:5378` / `4251:5379` | `4252:4855` / `4252:4856` | `4252:5123` / `4252:5124` |
| Float tag | `4251:5124` | `4251:5380` | `4252:4857` | `4252:5125` |
| Icon / bullet | `4251:5125` / `4251:5126` | `4251:5381` / `4251:5382` | `4252:4858` / `4252:4859` | `4252:5129` / `4252:5130` |
| Tag text frame | `4251:5127` | `4251:5383` | `4252:4860` | `4252:5126` |
| Tag value / label | `4251:5128` / `4251:5129` | `4251:5384` / `4251:5385` | `4252:4861` / `4252:4862` | `4252:5127` / `4252:5128` |

Bound variables verified on hero nodes `4251:4576`, `4251:4578`, `4251:4579`, `4251:4587` (eyebrow, title lines, float tag).

---

## 2. Desktop and Mobile specifications

### 2.1 Desktop (1440px reference)

**EN Desktop Dark `4251:4573` / Light `4251:4852`** — frame 1440×584, `clipsContent=true`, vertical flex, gap 0, padding `64px 80px 80px 80px`, align MIN,MIN, bg `bg/base` (`#0c0c0c` / `#f4f4f1`).

| Element | Verified spec |
|---|---|
| Row | 1280×440 at (80,64); horizontal, gap **56px**, align MIN,CENTER. |
| Content Col | 664×237 at row (0, 101.5) (vertically centered); vertical, gap **24px**. EN left aligned. |
| Eyebrow | 123×20: `06 — PACKAGES`, Space Grotesk Medium 13px / 150%, tracking 16%, uppercase, `accent/text` (`#d3fe31` / `#0052cc`). |
| Title | 664×148, two block lines, Archivo Black Italic (900) **80px / 92%**: `MEMBERSHIP` = **no fill + 1.5px OUTSIDE stroke** `text/primary` (`#fcfcfc` / `#0c0c0c`); `PACKAGES.` = fill `accent/text`. |
| Breadcrumb | 126×21 at (0, 216) inside Col; horizontal gap **10px**: `Home` (Roboto Medium 14 / 150%, `text/muted`) · `/` (Roboto Regular 14, `text/muted`) · `Packages` (Roboto Medium 14, `text/primary`, current page). |
| Visual | 560×440 at row (720, 0), `clipsContent=false`; photo + duotone 560×440; photo radius **28px**; duotone = lime `#d3fe31` fill, `mix-blend-mode: multiply`. |
| Float tag | **175×65** at Visual-relative **(−36, 344)** (overhangs the Visual's inline-start edge by 36px toward the Col; bottom 31px); horizontal, gap 10, padding `12px 16px`, align MIN,CENTER; bg `bg/surface` (`#161616` / `#ffffff`), stroke 1px INSIDE `border/strong` (`#3d3d3d` / `#c9c9c2`), radius **18px**. DOM/visual order: Icon then text. |
| Tag icon | 32×32, fill `accent/lime` (`#d3fe31` both themes), radius 10, centered `•` Roboto Bold 13.44px / 100% `accent/on-lime` (`#0c0c0c`). |
| Tag text | Frame 99×39 (vertical, gap 0): `03` Archivo Black Italic 20px / 110% `text/primary`; `MONTHLY PLANS` Space Grotesk Medium 11px / 150%, tracking 10%, `text/muted`. |
| Vertical text | 331×18, rotated 90° CW (`relativeTransform [0,-1,1396 | 1,0,420]`), origin at (1396, 420) → rotated bounds ≈ x 1378–1396, y 420–751 (44px from page right edge). Text `EST. 2026 · RIYADH · ANAN SUSTAINABILITY`, Space Grotesk Medium 12px / 150%, tracking 20%, `text/muted`. **EN desktop only.** |

**AR Desktop Dark `4252:4306` / Light `4252:4585`** — frame 1440×584, clip, vertical flex, gap 0, padding `64px 80px 80px 80px`, align MIN,MAX, bg `bg/base`.

| Element | Verified spec |
|---|---|
| Row | 1280×440 at (80,64); horizontal gap **56px**; **visual geometry left→right: Visual (left) · Col (right)** (mirrors inline flow: copy at inline-start = right, visual at inline-end = left). Figma layer order is [Visual, Col]; implement with copy-first DOM + logical grid so RTL places copy right / visual left. |
| Content Col | 664×292 at row (616, 74) — vertically centered (440−292)/2 = 74; vertical gap **24px**, align MIN,MAX (right aligned). |
| Eyebrow | 75×21, x=589 inside Col (right aligned): `06 — الباقات`, Readex Pro Medium 13px / 165%, tracking 0, `accent/text`. Right aligned. |
| Title | 664×200 (two lines): `باقات` = no fill + **1.5px OUTSIDE stroke** `text/primary`; `العضوية.` = fill `accent/text`. Alexandria Black (900) **80px / 125%**, right aligned. |
| Breadcrumb | 125×23 at Col (539, 269), right aligned; gap 10px. Visual left→right: `الباقات` (current, left, `text/primary`) · `/` (`text/muted`) · `الرئيسية` (Home link, right, `text/muted`). RTL reading order is **الرئيسية / الباقات** (Home at inline-start/right; current at inline-end/left). Readex Pro Medium 14 / 165% (Regular for `/`). |
| Visual | 560×440 at row (0, 0); photo radius 28, lime multiply duotone; Float tag **139×66** at Visual-relative **(457, 344)** (overhangs the Visual's inline-start/right edge by 36px toward the Col; 139 + 457 = 596 = 560 + 36; bottom = 440−344−66 = 30). |
| Float tag | Same bg/stroke/radius/padding/gap as EN; visual left→right inside tag: text frame (63×40, at x17) · Icon 32×32 (at x90). In RTL this is Icon at inline-start (right), text at inline-end (left) — logical order [Icon, text] works in both locales. Text frame 63×40, vertical gap 0: `03` **Alexandria Black** 20px / 110% `text/primary`; `خطط شهرية` Readex Pro Medium 11px / 165%, tracking 0, `text/muted`; both right aligned (`text-align: start` under RTL). Icon bullet `•` Readex Pro SemiBold 13.44px / 100% `accent/on-lime`. |
| Vertical text | 203×20, same 90° CW rotation (`[0,-1,44 | 1,0,420]`), origin (44, 420) → rotated bounds ≈ x 44–64, y 420–623. Text `تأسس 2026 · الرياض · عنان للاستدامة`, Readex Pro Medium 12px / 165%, tracking 0, `text/muted`, right aligned. **AR desktop only.** |

### 2.2 Mobile (390px reference)

**EN Mobile Dark `4251:5110` / Light `4251:5366`** — frame 390×493, clip, vertical flex, gap 0, padding `28px 20px 40px 20px`, align MIN,MIN, bg `bg/base`.

| Element | Verified spec |
|---|---|
| Row | 350×425 at (20,28); vertical flex, gap **28px**. |
| Content Col | 350×157 at (20,28); vertical, gap **18px**. |
| Eyebrow | 13px, same styles/colors as desktop. |
| Title | 350×80 at y=38; 2 lines, Archivo Black Italic **44px / 92%**: `MEMBERSHIP` no fill + **1px OUTSIDE stroke** `text/primary`; `PACKAGES.` fill `accent/text`. |
| Breadcrumb | 126×21 at Col (0,136); 14px, same styling/order as desktop. |
| Visual | 350×240 at Row (0,185) (abs y 213); photo radius **20px**, lime multiply duotone. |
| Float tag | **175×65** at Visual-relative **(16, 164)** → inside Visual 16px from the inline-start edge, bottom `240−164−65 = 11px`. Same styling/content as desktop. |
| Vertical text | Not present on mobile. |

**AR Mobile Dark `4252:4843` / Light `4252:5111`** — frame 390×526, clip, vertical flex, gap 0, padding `28px 20px 40px 20px`, align MIN,MAX, bg `bg/base`.

| Element | Verified spec |
|---|---|
| Row | 350×458 at (20,28); vertical flex, gap **28px**. |
| Content Col | 350×190 at (20,28); vertical, gap **18px**, align MIN,MAX (right aligned). |
| Eyebrow | 75×21 at x=275 (right aligned); `06 — الباقات`, Readex Pro Medium 13 / 165%, tracking 0, `accent/text`. |
| Title | 350×110 at y=39; 2 lines, Alexandria Black **44px / 125%**: `باقات` no fill + **1px OUTSIDE stroke** `text/primary`; `العضوية.` fill `accent/text`; right aligned. |
| Breadcrumb | 125×23 at Col (225,167), right aligned; same RTL order as desktop (`الرئيسية` right, `الباقات` left). |
| Visual | 350×240 at Row (0,218) (abs y 246); photo radius 20, duotone multiply. |
| Float tag | **139×66** at Visual-relative **(195, 164)** → 195+139 = 334 = 350−16 (16px from inline-start/right edge), bottom `240−164−66 = 10px`. Same styling/content as AR desktop. |
| Vertical text | Not present on mobile. |

Hidden/visible differences: vertical text is desktop-only; everything else visible in both. AR mobile is 33px taller than EN mobile (title lh 1.25 vs 0.92); do not force equal heights.

### 2.3 Adjacent Marquee (composed inside Hero)

Verified for all 8 variants; matches shared `src/components/design-system/marquee.tsx` `variant="about"` exactly (outer wrapper bg `bg/base`, single lime band, 4 lime cycles, shared EN/AR copy and reduced-motion rule).

| | Desktop 1440 | Mobile 390 |
|---|---|---|
| Frame | 1440×**145** (`clipsContent=true`), padding-block **36px**, bg `bg/base` | 390×**88**, padding-block **20px**, bg `bg/base` |
| Band | 1440×**73** at y 36, fill `accent/lime` (`#d3fe31` both themes); horizontal gap **36px**; padding `18px 24px` (Figma 18/0/18/24) | 390×**48** at y 20, fill lime; gap **22px**; padding `12px 24px` (12/0/12/24) |
| Words (EN) | `MOVE` `LIFT` `SWEAT` `BREATHE` `REPEAT` repeating with `✦`, Archivo Black Italic 34px / 110%, `accent/on-lime` (`#0c0c0c`) | same words, 22px / 110% |
| Words (AR) | `تحرّك` `ارفع` `اعرق` `تنفّس` `كرّر` repeating with `✦`, Alexandria Black 34px (non-italic), `accent/on-lime` | same words, 22px |
| Separator `✦` | EN Roboto Bold 20px / 150%; AR Readex Pro SemiBold 20px / 165% | EN Roboto Bold 14px; AR Readex Pro SemiBold 14px / 165% |

No Figma prototype/motion timeline exists for the Marquee; the shared component's existing CSS motion is used as-is (do not fork or duplicate it).

---

## 3. EN and AR differences

### 3.1 Copy (transcribed independently per locale)

| Element | EN | AR |
|---|---|---|
| Eyebrow | `06 — PACKAGES` | `06 — الباقات` |
| Title line 1 (outline) | `MEMBERSHIP` | `باقات` |
| Title line 2 (filled) | `PACKAGES.` | `العضوية.` |
| Breadcrumb | `Home` / `/` / `Packages` (current) | `الرئيسية` (link) / `/` / `الباقات` (current) — visual left→right is `الباقات / الرئيسية` |
| Float tag value | `03` | `03` |
| Float tag label | `MONTHLY PLANS` | `خطط شهرية` |
| Tag bullet | `•` | `•` |
| Vertical text | `EST. 2026 · RIYADH · ANAN SUSTAINABILITY` | `تأسس 2026 · الرياض · عنان للاستدامة` |
| Marquee words | `MOVE`, `LIFT`, `SWEAT`, `BREATHE`, `REPEAT` + `✦` | `تحرّك`, `ارفع`, `اعرق`, `تنفّس`, `كرّر` + `✦` |
| Marquee a11y label (shared) | `ANAN Gym highlights` | `أبرز مزايا أنان جيم` |

### 3.2 Typography / layout / ordering differences

| Item | EN | AR |
|---|---|---|
| Display font | Archivo Black Italic (no italic rule applies to Arabic) | Alexandria Black, non-italic |
| Title size / line-height | 80px / 92% desktop; 44px / 92% mobile | 80px / 125% desktop; 44px / 125% mobile |
| Title box | 664×148 desktop; 350×80 mobile | 664×200 desktop; 350×110 mobile |
| Title outline stroke | 1.5px OUTSIDE desktop / 1px OUTSIDE mobile, `text/primary` | same |
| Eyebrow type | Space Grotesk Medium 13/150%, tracking 16% | Readex Pro Medium 13/165%, tracking 0 |
| Breadcrumb font / lh | Roboto Medium/Regular 14/150% | Readex Pro Medium/Regular 14/165% |
| Breadcrumb alignment | left | right; `الرئيسية` sits at right (inline-start), `الباقات` at left (inline-end) |
| Tag size | 175×65 | 139×66 |
| Tag order | icon (left) → text (right) | text (left) … icon (right): equivalent to logical [icon, text] under RTL — icon at inline-start |
| Tag value / label type | `03` Archivo Black Italic 20/110%; label Space Grotesk Medium 11/150% ls 10% | `03` Alexandria Black 20/110%; label Readex Pro Medium 11/165% ls 0 |
| Vertical text | `EST. 2026 · RIYADH · ANAN SUSTAINABILITY`, Space Grotesk Medium 12/150% ls 20%, node origin (1396,420) | `تأسس 2026 · الرياض · عنان للاستدامة`, Readex Pro Medium 12/165% ls 0, node origin (44,420) |
| Hero height | 584 desktop / 493 mobile | 584 desktop / 526 mobile |
| Marquee type | Archivo Black Italic 34/22; `✦` Roboto Bold 20/14 | Alexandria Black 34/22; `✦` Readex Pro SemiBold 20/14 lh 1.65 |

### 3.3 Mixed-content / bidi notes

- Keep Latin year `2026` and middle dots `·` intact in the AR vertical string; isolate or wrap if bidi reorders them.
- Keep `03` as Latin digits in the AR tag; independent line from `خطط شهرية` (no inline mixing needed).
- AR tag label `خطط شهرية` has no tanween/diacritics; marquee words keep authored diacritics (`تحرّك`, `تنفّس`, `كرّر`).

---

## 4. Dark and Light differences

### 4.1 Token mapping (Hero, all verified fills/strokes)

| Element | Dark | Light | Token |
|---|---|---|---|
| Section bg | `#0c0c0c` | `#f4f4f1` | `bg/base` |
| Eyebrow | `#d3fe31` | `#0052cc` | `accent/text` |
| Title line 1 stroke | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Title line 2 fill | `#d3fe31` | `#0052cc` | `accent/text` |
| Breadcrumb Home + `/` | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Breadcrumb current | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Tag bg | `#161616` | `#ffffff` | `bg/surface` |
| Tag stroke (1px inside) | `#3d3d3d` | `#c9c9c2` | `border/strong` |
| Tag icon bg / bullet | `#d3fe31` / `#0c0c0c` | `#d3fe31` / `#0c0c0c` | `accent/lime` / `accent/on-lime` |
| Tag value `03` | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Tag label | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Vertical text | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Lime duotone | `#d3fe31` multiply | `#d3fe31` multiply | fixed `accent/lime` overlay (same both themes) |
| Marquee band / words | `#d3fe31` / `#0c0c0c` | `#d3fe31` / `#0c0c0c` | `accent/lime` / `accent/on-lime` (band fixed lime in both themes); outer bg `bg/base` |

No section-specific fixed treatment other than the lime duotone and lime Marquee band (identical in both themes). Geometry is identical between Dark and Light in all 4 locale/viewport pairs.

---

## 5. Layout and typography

### 5.1 Variables vs direct measurements

- **Figma variables confirmed bound on Hero nodes:** `4251:4576` (eyebrow), `4251:4578` (title line 1 stroke), `4251:4579` (title line 2 fill), `4251:4587` (tag bg/stroke).
- **Direct layer/frame measurements (non-token, scope locally):** padding `64/80/80/80` desktop and `28/20/40/20` mobile; row gap 56 desktop / 28 mobile; Col gap 24 desktop / 18 mobile; breadcrumb gap 10; title sizes 80/44 and line-heights 92%/125%; tag 175×65 / 139×66, padding 12/16, gap 10, radius 18, inset −36 desktop / +16 mobile, bottom 31/11 (EN) & 30/10 (AR); icon 32×32 radius 10; photo radius 28 desktop / 20 mobile; photo slots 560×440 / 350×240; vertical text origin (1396,420) / (44,420) with tracking 20%; outline stroke 1.5px / 1px OUTSIDE; Marquee heights 145/73 / 88/48, gaps 36/22, padding 18/12 × 24.
- Type families are loaded globally via `next/font` and exposed as CSS vars; use semantic `--font-*`, `--text-*`, `--accent-*`, `--bg-*`, `--border-*` tokens rather than raw hex.

### 5.2 Type scale

| Role | EN | AR |
|---|---|---|
| Eyebrow | Space Grotesk Medium 13 / 1.5, ls 16% | Readex Pro Medium 13 / 1.65, ls 0 |
| Display title | Archivo Black Italic 80 / 0.92 desktop, 44 / 0.92 mobile | Alexandria Black 80 / 1.25 desktop, 44 / 1.25 mobile |
| Breadcrumb | Roboto Medium/Regular 14 / 1.5 | Readex Pro Medium/Regular 14 / 1.65 |
| Tag value | Archivo Black Italic 20 / 1.1 | Alexandria Black 20 / 1.1 |
| Tag label | Space Grotesk Medium 11 / 1.5 ls 10% | Readex Pro Medium 11 / 1.65 ls 0 |
| Tag bullet | Roboto Bold 13.44 / 1 | Readex Pro SemiBold 13.44 / 1 |
| Vertical | Space Grotesk Medium 12 / 1.5 ls 20% | Readex Pro Medium 12 / 1.65 ls 0 |
| Marquee words | Archivo Black Italic 34 / 1.1 desktop, 22 / 1.1 mobile | Alexandria Black 34 / 1.1 desktop, 22 / 1.1 mobile |
| Marquee separator | Roboto Bold 20 desktop / 14 mobile, lh 1.5 | Readex Pro SemiBold 20 desktop / 14 mobile, lh 1.65 |

---

## 6. Components and interactions

### 6.1 Reusable components and required reuse

- **Global shared shell:** `Navbar`, `GlobalCTA`, `SiteFooter` stay mounted once in `src/app/[locale]/layout.tsx`; do NOT recreate or duplicate them in the Membership page/hero.
- **Marquee (mandatory reuse):** render the existing shared `Marquee` from `src/components/design-system/marquee.tsx` with `variant="about"` and the active `locale` inside the Hero `<section>` after the hero content row. Its rendered spec (verified above) matches the Membership Marquee frames exactly (`data-variant="about"` adds 4 lime cycles vs 2 in Home default; same 145/88, 73/48, paddings, gaps, fonts, RTL reversal, `role="group"`, localized label). Do not create a new marquee component or duplicate its keyframes.
- **No Button/Social/WhatsApp usage in Hero.** Bullet `•` and separator `✦` are text glyphs, not assets/components.
- **Shared horizontal drag hook:** NOT applicable in Hero (no horizontal-drag interaction in Hero/Marquee). Plans handoff documents its required reuse.
- **Breadcrumb:** plain flex row of `<Link href="/home">` (or consistent locale-aware link per approved pattern) + `/` + current `<span aria-current="page">`. No extra wrapper component exists; follow the approved Classes/About hero breadcrumb pattern but verify AR order against §3.2/§9.

### 6.2 Prototype interactions (verified all 8 variants)

- Only the breadcrumb Home link is interactive: `ON_CLICK → NAVIGATE_TO` to the matching Home frame with **DISSOLVE, EASE_OUT, 0.35s, resetScrollPosition: true**:
  - EN desk dark `4251:4581` → `56:2916`; EN desk light `4251:4860` → `56:3428`; EN mob dark `4251:5118` → `61:6259`; EN mob light `4251:5374` → `61:6479`; AR desk dark `4252:4314` → `56:3940`; AR desk light `4252:4604` → `56:4452`; AR mob dark `4252:4851` → `61:6699`; AR mob light `4252:5121` → `61:6919`.
- Current-page crumb (`Packages` / `الباقات`) has no reaction; render as non-interactive text with `aria-current="page"`.
- No other reactions in Hero: float tag, photo, title, vertical text are non-interactive; no hover/pressed/expanded states specified in Figma. Use the global `:focus-visible` treatment on the Home link and ensure it is keyboard reachable. Route target in the repo: `/home` (existing approved heroes link to `/home`; `/home` route exists under `src/app/[locale]/home/page.tsx`). With `next-intl` `Link`, `href="/home"` resolves to `/en/home` or `/ar/home`.

### 6.3 Motion (verified Figma timelines, all 8 variants)

Figma exported **infinite loop** timelines on every Hero frame: `durationMs: 2000`, `loopMode: "loop"`. Order and percentages below are verified per variant. TranslateY = 24px → 0. Easing: ease-out for opacity/transform settle, linear hold as extracted. No motion exists for Marquee or for the float tag internals.

**Standard order** — EN desktop, EN mobile, AR mobile:
1. Eyebrow — opacity 0→1 at 7.5%→37.5% (150–750ms); translateY 24→0 at 7.5%→42.5% (150–850ms).
2. Title line 1 — opacity 11.5%→41.5% (230–830ms); translateY 11.5%→46.5% (230–930ms).
3. Title line 2 — opacity 15.5%→45.5% (310–910ms); translateY 15.5%→50.5% (310–1010ms).
4. Breadcrumb — opacity 19.5%→49.5% (390–990ms); translateY 19.5%→54.5% (390–1090ms).
5. Visual — opacity 23.5%→53.5% (470–1070ms); scale 1.06→1 at 23.5%→68.5% (470–1370ms).
6. Vertical text (EN desktop only) — opacity 27.5%→57.5% (550–1150ms); no transform.

**AR desktop order** (verified different):
1. Visual — opacity 7.5%→37.5% (150–750ms); scale 1.06→1 at 7.5%→52.5% (150–1050ms).
2. Eyebrow — opacity 11.5%→41.5% (230–830ms); translateY 11.5%→46.5% (230–930ms).
3. Title line 1 — opacity 15.5%→45.5%; translateY 15.5%→50.5%.
4. Title line 2 — opacity 19.5%→49.5%; translateY 19.5%→54.5%.
5. Breadcrumb — opacity 23.5%→53.5%; translateY 23.5%→58.5%.
6. Vertical text — opacity 27.5%→57.5% (550–1150ms); no transform.

**Cohort members verified** (page cohorts also include Header as first member — Header motion out of scope):
- EN desk dark `4251:4576, 4578, 4579, 4580, 4584, 4593`; EN desk light `4251:4855, 4857, 4858, 4859, 4863, 4872`.
- AR desk dark `4252:4317, 4309, 4311, 4312, 4313, 4326`; AR desk light `4252:4587, 4597, 4599, 4600, 4601, 4605`.
- EN mob dark `4251:5113, 5115, 5116, 5117, 5121`; EN mob light `4251:5369, 5371, 5372, 5373, 5377`.
- AR mob dark `4252:4846, 4848, 4849, 4850, 4854`; AR mob light `4252:5114, 5116, 5117, 5118, 5122`.

**Implementation requirement (owner animation rule §8):**
- Implement this intentional entrance for every Hero variant; do NOT leave the Hero static. Keep it in minimal CSS/keyframe form (or a small `"use client"` island if JS sequencing is needed); no new animation dependency is installed or approved.
- Follow the verified order per locale/viewport (AR desktop starts with Visual), percentages converted to delays/durations for a 2000ms sequence (or a documented scaled total if D-MH1 chooses shorter — preserve relative order/stagger).
- Do not hide content permanently if animation fails: use `animation-fill-mode: both` with elements visible by default, or gate initial hidden state behind `@media (prefers-reduced-motion: no-preference)` as the approved Classes hero pattern does.
- `prefers-reduced-motion: reduce`: show all Hero elements immediately at final state (no translate/scale/opacity animation); Marquee already stops via shared CSS (`animation: none`); content remains fully readable.
- RTL: animations must not shift/clip Arabic text; translateY only, no horizontal direction dependency; AR desktop order starts with the Visual.
- Clean up any JS animation/observers on unmount; CSS animations need no listeners. Avoid duplicated triggers on dependency re-runs.
- The float tag and duotone are part of the Visual cohort (they fade/scale with it); do not animate them separately unless verified.

---

## 7. Asset inventory with verified local paths

| Asset | Purpose / Figma slot | Figma reference | Verified local path | Verified file facts | Status |
|---|---|---|---|---|---|
| Hero gym photo | Hero Visual background (`4251:4585`, `4251:4864`, `4252:4318`, `4252:4588`, `4251:5122`, `4251:5378`, `4252:4855`, `4252:5123`) | `imageHash cbd6e96ece6177a22f64ad9f3a934abe6e21263f`; FILL; 560×440 desktop / 350×240 mobile, radius 28/20 | `public/images/about/hero.webp` | Exists; WebP; **1536×1024**; **212,510 bytes**; same `imageHash` already used by the approved About hero | Verified — reuse local path; **no new asset download required** |
| Lime duotone overlay | Blend layer above photo (`4251:4586` etc.) | fill `#d3fe31`, `blend MULTIPLY`, 560×440/350×240 | CSS-only (`var(--accent-lime)` + `mix-blend-mode: multiply`) | n/a | No file needed |
| Saudi Riyal glyph | Not in Hero (Plans only) | — | `public/icons/saudi-riyal.svg` | Exists (445 bytes, viewBox `0 0 13 14`, stroke `#FCFCFC`) | Not consumed by Hero; see Plans handoff |
| Tag bullet / marquee separator | Glyphs `•` / `✦` | text layers | Text content (no SVG) | — | No file needed |
| Membership-specific photo folder | `public/images/membership/` | — | **Does not exist** | — | Only needed if owner chooses D-MH3 option B |

- No missing Hero/Marquee assets. Never use Figma MCP asset URLs at runtime or in docs.
- `public/images/about/hero.webp` is a real file verified in the repo. If a semantic membership path is preferred, it must be a byte-identical copy prepared/approved by the Researcher/owner (D-MH3); the Implementer must not create/download assets.
- Photo rendering: `next/image` with `fill`, `priority` (above-the-fold hero), `sizes="(max-width: 767px) 100vw, (max-width: 1023px) 560px, 40vw"` (or matching approved Classes/About usage), `object-fit: cover; object-position: center top`, parent with `border-radius: 28px` desktop / `20px` mobile and `overflow: hidden; isolation: isolate`; `::after` lime multiply overlay.

---

## 8. Responsive behavior

- **Reference widths:** Desktop 1440, Mobile 390. Support all widths 320–2560 with no horizontal scrolling, clipping, overlap, or hidden controls.
- **Container:** full-bleed `bg/base` Hero; inner frame `max-width: 1440px; margin-inline: auto; padding: 64px clamp(40px, 5.55vw, 80px) 80px;` (desktop-derived, matches approved Classes hero inner-page pattern); mobile ≤767px padding `28px 20px 40px`. Use `overflow: clip` on the Hero section (Figma `clipsContent=true`) so the lime band/overhanging tag can't cause page horizontal scroll.
- **Grid:** desktop/tablet `display: grid; grid-template-columns: minmax(0, 664fr) minmax(0, 560fr); gap: clamp(32px, 3.89vw, 56px); align-items: center;` (copy first; RTL auto-flips so copy is right / visual left). Figma desktop gap 56.
- **Visual:** `position: relative; aspect-ratio: 14 / 11` (560/440) desktop → mobile `aspect-ratio: 350 / 240; width: 100%`.
- **Type:** fluid clamp for title between 44px (≤767) and 80px (≥1100), preserving EN/AR line-heights (0.92 / 1.25); eyebrow 13px; breadcrumb 14px.
- **Float tag:** desktop `inset-inline-start: -36px; bottom: 31px;` mobile `inset-inline-start: 16px; bottom: 11px;` (bottom 30/10 AR due to 66px tag height; can use Figma-equivalent logical rules). Keep tag visible at all intermediate widths; use `max-width`/`min-width: 0` guards.
- **Vertical text:** desktop only (`> 1099px`); hide below 1100 like the approved Classes hero. Keep EN at outer right edge and AR at outer left edge.
- **Breakpoints (derived, non-token project conventions):** mobile ≤767px; tablet 768–1099px (fluid grid: copy col 664fr / visual 560fr with clamped gap and padding; consider `grid-template-columns: minmax(0, 1fr) minmax(0, 0.85fr)` around 768–1023 per approved Classes pattern, vertical text hidden); desktop ≥1100px up to 1440px; wide ≥1440px centered max-width 1440 with `bg/base` continuing full-bleed. Very narrow ≤360px: keep 20px side padding (or 16px guard), title clamps down safely, no clipped Arabic.
- **Marquee:** shared `variant="about"` is already responsive (145px/73 band desktop; 88px/48 band mobile) and RTL-aware; ensure it sits directly below the hero content row within the Hero section with no extra gap.
- **Height:** do not force fixed section heights for intermediate widths; heights grow naturally with wrapped Arabic/English text.

---

## 9. RTL requirements

- **Document direction:** `dir="rtl"` for AR (set globally in layout); locale and theme independent.
- **Desktop layout:** visual geometry left→right = Visual · Col (copy on right/inline-start, visual on left/inline-end). Implement with logical grid/flex and copy-first DOM; do NOT rely on Figma layer order [Visual, Col] which would misplace children under `dir=rtl`.
- **Breadcrumb AR order:** rightmost = `الرئيسية` (Home link, inline-start), middle `/`, leftmost = `الباقات` (current page, inline-end), right-aligned block; gap 10. Note: the approved Classes hero currently emits `[current, /, home]` in AR; verify its DOM direction/order before copying — Membership Figma requires Home at right and current at left. Render a plain `<span aria-current="page">` for `الباقات`.
- **Float tag AR:** DOM [icon, text] with inherited RTL yields icon on the right (inline-start) and text on the left (inline-end), matching Figma visual (text x17, icon x90). Tag overhangs the Visual's right edge by 36px on desktop (`inset-inline-start: -36px` relative to the Visual box in RTL → extends right); mobile inset-inline-start 16px inside right edge. Text frame: value `03` and label `خطط شهرية` right aligned (`text-align: start`), line-height 1.1 / 1.65, letter-spacing 0.
- **Typography:** Arabic display uses Alexandria Black (never italic, no negative letter-spacing, no forced uppercase), line-height 1.25 for 80/44px titles; Readex Pro for body/labels with lh 1.65 and letter-spacing 0; avoid fixed heights that clip Arabic ascenders/descenders — allow natural wrapping; verify title boxes 664×200 desktop / 350×110 mobile contain glyphs without clipping, including the outline line `باقات` (stroke outside).
- **Vertical AR text:** `تأسس 2026 · الرياض · عنان للاستدامة` at the outer left edge, rotated 90° CW, Readex Pro Medium 12 / 1.65, tracking 0, right aligned (`text-align: start`); bidi-isolate `2026` and `·` if needed. Desktop only.
- **Mixed content:** Latin digits `03`, `2026`, middle dots `·`, `✦` separators and any English abbreviation must stay correctly ordered inside Arabic text; use `dir`/isolation where necessary. Do not break link/route hrefs.
- **Marquee RTL:** handled by shared component (`dir="rtl"`, reversed track direction, AR fonts/lh); do not add per-section inversions. Confirm width/looping has no gap at 390 and 1440.
- **Motion in RTL:** AR mobile uses the standard order; AR desktop verified order starts with Visual, then Eyebrow → line 1 → line 2 → Breadcrumb → Vertical. TranslateY only; verify no clipping of Arabic outlines during animation; reduced-motion static state shows full text.
- **Logical CSS:** use `margin-inline`, `padding-inline`, `inset-inline-start/end`, `text-align: start`, `border-inline-*`; document any physical property if used intentionally (vertical text edges are the only physical-rotation case).
- **Verification:** inspect AR Desktop 1440 and AR Mobile 390 separately in Dark and Light, plus intermediate widths; do not assume EN results cover AR.

---

## 10. Implementation notes

- **Page/route:** No Membership route exists in the repo today (`src/app/[locale]/` has no membership dir; `src/app/[locale]/plans/page.tsx` currently renders `DestinationPage destination="plans"` → Home `<Plans>`, which is NOT the Membership page and must not be mistaken for it). Route naming/placement is owner decision D-MH5. If approved, create the real route (e.g., `src/app/[locale]/membership/page.tsx`) and section components under `src/components/membership/` with CSS module, following the approved `classes` inner-page structure (`classes-hero.tsx` + `classes-page.module.css`).
- **Shared shell:** Do not touch `src/app/[locale]/layout.tsx`, `Navbar`, `GlobalCTA`, `SiteFooter`; they render once around page children. The Membership page renders `<main id="main-content">` (or equivalent shared content wrapper consistent with other inner pages) containing Hero (+ composed Marquee) and later Plans.
- **Marquee inside Hero:** compose `<Marquee locale={locale} variant="about" />` inside the Hero `<section>` element after the content row (same section DOM, so the band is part of Hero). Do not modify `marquee.tsx` / `.c1-marquee*` styles; verify `variant="about"` output against §2.3. The shared marquee's `frame` prop defaults to `"A"` and is not used by the about variant; no new props needed.
- **Hero animation approach:** CSS keyframes with per-element delays/durations derived from §6.3 (2s sequence). Apply per locale/viewport as in the verified order; for AR desktop start Visual first. Only enable initial hidden/translated state under `@media (prefers-reduced-motion: no-preference)` (approved Classes pattern) so reduced-motion and no-CSS-failure states stay visible. The 2s loop in Figma vs one-shot entrance is D-MH1 — keep the timing definitions in a single isolated place so switching loop/once is trivial. No JS cleanup needed for pure CSS; if a JS island is used, clean up listeners/observers.
- **Title outline:** line 1 is transparent fill with outside stroke (1.5px desktop / 1px mobile) over `bg/base`; verify stroke rendering does not clip glyphs (Arabic `باقات` has tall ascenders/descenders — allow line-height 1.25 and enough block height; avoid `overflow: hidden` on the title text element). Use the same outline technique already approved for the Classes hero title.
- **Photo:** reuse `/images/about/hero.webp` via `next/image` (`priority`, `fill`, `sizes` per §7), alt per D-MH2 (recommended reusing About hero's approved localized alt for the identical photo: EN "Dumbbell racks and training benches in the gym", AR equivalent approved string) — do not leave alt empty if the photo is considered informative; keep duplicated? No, it's a single hero photo.
- **Float tag:** build as a non-interactive `div` (or `p`+`span`) inside `.heroVisual`, with icon square and two-line text; semantic text readable (`03`, `MONTHLY PLANS` / `خطط شهرية`). No `aria-hidden` needed for visible informative tag; icon bullet can be `aria-hidden="true"`.
- **Breadcrumb:** `<nav aria-label="Breadcrumb">` / Arabic equivalent ("مسار التنقل" per existing heroes) containing the link + separators, current `span` with `aria-current="page"`. Match approved About/Classes hero breadcrumb styling but use verified AR order from §9. Home link typography Roboto Medium 14 (AR Readex Pro Medium 14), color `text/muted`, underline none, visible focus via global focus-visible.
- **Vertical text:** desktop-only `<p>` absolutely positioned; follow approved Classes `.vertical` pattern (rotated 90° CW, `white-space: nowrap`, `bottom`-anchored, outer inset; AR uses left edge + `transform-origin: bottom left`). Figma shows origin (1396,420)/(44,420) with the run extending past the 584 frame bottom (to y 751 EN / y 623 AR) while the frame clips — see D-MH4; do not clip the text.
- **Do not touch:** Home page sections, Home Plans (`src/components/home/plans*`), shared `Button`/`Marquee`/drag hook, `plans` placeholder route, design tokens/globals unless a verified token is missing (none identified), dependencies/config (no GSAP/Framer; none installed/approved).
- **Copy pattern:** co-locate typed `en`/`ar` copy in the membership Hero component or `*-data.ts` consistent with existing sections; author Arabic independently (exact strings in §3.1, no mechanical mirror).
- **CSS:** CSS Modules per section + semantic vars from `globals.css`; scope locale/theme overrides with `:global(html[lang="ar"])` / `:global(html[data-theme="light"])` only if tokens don't already handle them (tokens handle Dark/Light; locale needs font/line-height/spacing overrides).

---

## 11. Unresolved owner decisions

### D-MH1 — Hero entrance motion playback (Figma timelines are 2000ms infinite loops)
- **Options:** (A, recommended) Play the verified entrance sequence once per page load (preserve verified order, staggered offsets and relative durations; may run at 2000ms or a documented shorter scale), hold the final state; (B) Replay the sequence each time the Hero re-enters the viewport; (C) Reproduce Figma literally as a continuous 2s loop.
- **Recommended:** A — standard purposeful entrance, avoids distracting perpetual replay; AR desktop starts with Visual as verified.
- **Provisional assumption:** A (once on mount, 2000ms sequence).
- **Impact if changed:** only animation timing/trigger logic in the Hero animation island/CSS; layout and content unaffected. Reduced-motion state (static final) is required in all options.

### D-MH2 — Hero photo alt text
- **Options:** (A, recommended) Reuse the approved localized alt text already used for the identical photo in the About hero (`public/images/about/hero.webp`): EN "Dumbbell racks and training benches in the gym" + the approved AR string; (B) Mark the photo decorative (`alt=""`) since the title/tag already state page context; (C) Author new descriptive alt text for the Membership hero.
- **Recommended:** A — same image, already-approved localized descriptive alt, no new copy invented.
- **Provisional assumption:** A.
- **Impact if changed:** accessibility text only.

### D-MH3 — Hero photo path (reuse About path vs membership-specific copy)
- **Options:** (A, recommended) Reuse verified `/images/about/hero.webp` directly (same `imageHash`, already in repo, no duplication); (B) Researcher/owner supplies a byte-identical copy at `public/images/membership/hero.webp` for semantic grouping (requires owner asset step; Implementer must not create it).
- **Recommended:** A — single source of truth, no duplicated binary; `DESIGN_SYSTEM.md` already flags duplicated media as a known issue.
- **Provisional assumption:** A.
- **Impact if changed:** one `src` path and asset inventory; add `public/images/membership/hero.webp` to `DESIGN_SYSTEM.md` §10 and handoff.

### D-MH4 — Vertical desktop text placement/clipping
- **Verified conflict:** Figma Hero frames are 584px tall with `clipsContent=true`; the rotated vertical text node origin is y=420 with a 331px run (EN, y extends to 751) / 203px run (AR, to 623), so Figma clips the tail of the text at the Hero bottom. The approved Classes hero pattern anchors `.vertical` to the frame bottom on the outer edge and renders it fully.
- **Options:** (A, recommended) Follow the approved Classes hero pattern: bottom-anchored at the outer edge, full text visible, not clipped; (B) Match exact Figma coordinates (44px from the outer viewport edge, start y=420) and let the section clip the tail as in Figma; (C) Match Figma coordinates but allow overflow over the Marquee (remove clip on vertical text only).
- **Recommended:** A — readable full tagline, consistent inner-page system.
- **Provisional assumption:** A.
- **Impact if changed:** CSS position/origin of one decorative text element only; verify visual against owner.

### D-MH5 — Membership route path/mounting
- **Verified facts:** no Membership route exists; `/plans` currently exists as a placeholder rendering Home `<Plans>`; Figma Membership frames have no URL; `research/shared-shell/navigation-footer-links.md` notes no route for Membership/Plans/Checkout.
- **Options:** (A, recommended) Create a new `/[locale]/membership` route/page for the Membership page (Components under `src/components/membership/`), leave existing `/plans` placeholder untouched; (B) Repurpose `/[locale]/plans` to host the Membership page (replaces the current DestinationPage placeholder); (C) Defer route creation and implement components only until navigation sitemap is approved.
- **Recommended:** A — preserves existing placeholder behavior and matches the Membership page name in the sitemap.
- **Provisional assumption:** A (route `/[locale]/membership`); if implementation scope excludes routing, build section components only and mount once approved.
- **Impact if changed:** page file path and any eventual Navbar/Footer link wiring (shared-shell links remain out of scope).

---

## 12. Acceptance criteria

- [ ] **Scope/C1 only:** Hero + composed Marquee implemented with only verified C1 content; no C2/C3 references/copy/assets.
- [ ] **Exact copy:** EN/AR strings match §3.1 (`06 — PACKAGES` / `06 — الباقات`, `MEMBERSHIP` outline + `PACKAGES.` lime; `باقات` outline + `العضوية.` lime; `03` + `MONTHLY PLANS` / `خطط شهرية`; breadcrumb items; vertical sentences; Marquee words/separators).
- [ ] **Desktop layout (1440 EN/AR):** 1440×~584 hero, padding 64/80/80/80, grid 664/560 with 56 gap, vertically centered copy Col, photo 560×440 radius 28 with lime multiply duotone, float tag geometry (−36 overhang, bottom 31/30, 175×65 EN / 139×66 AR, radius 18, icon 32×32 radius 10), breadcrumb gap 10, vertical text desktop-only (EN right outer edge, AR left outer edge).
- [ ] **Mobile layout (390 EN/AR):** 390×~493 EN / ~526 AR, padding 28/20/40/20, vertical stack gap 28 (Col gap 18), title 44px with correct line-heights, visual 350×240 radius 20, tag inside at inset-inline-start 16 / bottom 11 (EN) or 10 (AR), no vertical text.
- [ ] **Dark/Light:** all token mappings in §4 verified in both themes for all four locale/viewport variants; lime duotone and Marquee band fixed lime in both themes; no raw color drift.
- [ ] **Composed Marquee reuse:** `<Marquee lang={locale} variant="about" />` (existing shared component) rendered inside the Hero `<section>` after the content row; no new marquee component/keyframes; band matches 145/73 desktop, 88/48 mobile, RTL reversal, reduced-motion `animation: none`; outer Hero page does not render a second Marquee.
- [ ] **Shared shell:** Navbar/GlobalCTA/SiteFooter remain mounted exactly once via the locale layout; Membership page/hero does not duplicate them.
- [ ] **Motion:** verified entrance order/stagger plays in EN desktop/mobile, AR mobile, and AR desktop (Visual first); content is never permanently hidden if animation fails; `prefers-reduced-motion: reduce` shows static final state; no console errors; no duplicate triggers/listeners; no new animation dependency.
- [ ] **Prototype/interaction:** Home breadcrumb link navigates to the localized Home route (`/home`) via `next-intl` `Link`; current crumb is non-interactive with `aria-current="page"`; tag/photo/title are non-interactive; Home link has visible keyboard focus and accessible name.
- [ ] **RTL:** AR breadcrumb has `الرئيسية` at right / `الباقات` at left; AR tag icon at right with right-aligned two-line text; AR desktop copy at right / visual left; Arabic typography uses Alexandria Black/Readex Pro with no italic/negative tracking/uppercase; mixed `03`, `2026`, `·` stay correctly ordered; no clipped Arabic glyphs (including outline title).
- [ ] **Accessibility:** semantic section + heading hierarchy (Hero `h1`), breadcrumb `<nav>` labelled, decorative bullet/separator `aria-hidden`, meaningful photo alt per D-MH2 (or approved empty alt), global focus-visible preserved.
- [ ] **Assets:** only verified local `/images/about/hero.webp` used via `next/image` with `priority` and responsive `sizes`; no external/Figma URLs; no missing asset requests; no new/missing files in `public/`.
- [ ] **Responsive:** verified at 320/360/375/390/414/430/768/820/1024/1280/1366/1440/1920/2560 in EN/AR × Dark/Light combinations as scheduled; no horizontal page scroll, overlap, clipped text, or hidden controls; tablet/wide derived layouts preserve hierarchy.
- [ ] **Verification commands:** `npm run lint`, `npx tsc --noEmit`, `npm run build` run and exact results reported (environment failures recorded honestly); browser/manual QA across widths/locales/themes/motion/reduced-motion; shared shell present once; Marquee reuse confirmed; drag hook not applicable in Hero (documented); report completed work vs remaining owner decisions and await owner approval before next section.
