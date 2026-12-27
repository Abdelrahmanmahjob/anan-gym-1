# Membership — Section 2: Plans

- **Page:** Membership (C1 only — never C2/C3)
- **Figma file key:** `ey0NSc6JhioBxCabm4aXux` (C1 Prototype page `48:2`; membership frames are not on `2:11`/`2:12`)
- **Status:** Research handoff READY for implementation (all 8 variants inspected: EN/AR × Desktop 1440 / Mobile 390 × Dark/Light; no assets to download; Figma has no motion timelines for this section → Implementer-owned motion per `AGENTS.md` §8)
- **Companion handoff:** `research/membership/membership-hero.md` (Membership Hero + composed Marquee; shared route/open items cross-referenced)

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- Membership page `02 Plans` section, all 8 variants (Desktop/Mobile, EN/AR, Dark/Light): layout, typography, colors/tokens, copy, 3 plan cards, prices, Riyal glyph, badges, check icons, feature lists, buttons, prototype destinations, responsive/mobile carousel plan, RTL, and Implementer-owned motion direction.

### 1.2 Out of scope

- Membership `01 Hero` + composed `Marquee` (`research/membership/membership-hero.md`).
- Shared global shell shown in the page frames: `Navbar/Header` above, `09 Final CTA` (`GlobalCTA`) and `10 Footer` (`SiteFooter`) below — mounted once in `src/app/[locale]/layout.tsx`; never recreate inside the Membership page.
- Checkout pages/frames (`4255:*` frames referenced as prototype destinations) and any Checkout implementation — missing from repo (see D-MP1).
- `Classes dropdown · desktop` overlay `4321:12047` and any other overlay/route; any C2/C3 node, copy, or asset.

### 1.3 Page context and `02 Plans` frames (verified)

Page order: Header → `01 Hero` → `Marquee` → `02 Plans` → `09 Final CTA` → `10 Footer`.

| Variant | Parent page frame | `02 Plans` frame | Plans size / page y | Page stack (y ranges) |
|---|---|---|---|---|
| EN Desktop Dark | `4251:4533` (1440×3127) | `4251:4614` | 1440×1146 / y 828 | Header 0–99, Hero 99–683, Marquee 683–828, Plans 828–1974 |
| EN Desktop Light | `4251:4822` | `4251:4893` | 1440×1146 / y 828 | same geometry as dark |
| EN Mobile Dark | `4251:5091` (390×2910.8) | `4251:5150` | 390×838 / y 699 | Header 0–118, Hero 118–611, Marquee 611–699, Plans 699–1537 |
| EN Mobile Light | `4251:5357` | `4251:5406` | 390×838 / y 699 | same geometry as dark |
| AR Desktop Dark | `4252:4266` (1440×3258) | `4252:4347` | 1440×1211 / y 830 | Header 0–101, Hero 101–685, Marquee 685–830, Plans 830–2041 |
| AR Desktop Light | `4252:4555` | `4252:4626` | 1440×1211 / y 830 | same geometry as dark |
| AR Mobile Dark | `4252:4824` (390×3066.8) | `4252:4883` | 390×892 / y 732 | Header 0–118, Hero 118–644, Marquee 644–732, Plans 732–1624 |
| AR Mobile Light | `4252:5102` | `4252:5151` | 390×892 / y 732 | same geometry as dark |

### 1.4 Key inner node IDs (verified)

**EN Desktop Dark `4251:4614`:** Header Row `4251:4615` (1280×130), Col `4251:4616` (720×130), Eyebrow `4251:4617`, Title `4251:4618`, lines `4251:4619` (`PICK YOUR`) / `4251:4620` (`PLAN.`); Plans row `4251:4621`. Cards:
- **BASIC `4251:4622`** — title frame `4251:4623` / title `4251:4624`; `MONTHLY` `4251:4625`; price frame `4251:4626`, Riyal `4341:11927`, number `4251:4628`, `/ month` `4251:4629`; divider `4251:4630`; feature rows `4251:4631`/`4635`/`4639`/`4643`/`4647`, texts `4634`/`4638`/`4642`/`4646`/`4650`; spacer `4251:4651`; Button `4251:4652`, label `4251:4653`, arrow `4251:4654`.
- **ADVANCE `4251:4655`** — title frame `4251:4656` / title `4251:4657`; Badge `4251:4658`, text `4251:4659`; `MONTHLY` `4251:4660`; price frame `4251:4661`, Riyal `4341:11929`, number `4251:4663`, `/ month` `4251:4664`; divider `4251:4665`; feature rows starting `4251:4666`, texts `4669`/`4673`/`4677`/`4681`/`4685`/`4689`; spacer `4251:4690`; Button `4251:4691`, label `4251:4692`, arrow `4251:4693`.
- **PRO `4251:4694`** — title `4251:4696`; `MONTHLY` `4251:4697`; price frame `4251:4698`, Riyal `4341:11931`, number `4251:4700`, `/ month` `4251:4701`; divider `4251:4702`; feature texts `4706`/`4710`/`4714`/`4718`/`4722`/`4726`/`4730`/`4734`; spacer `4251:4735`; Button `4251:4736`, label `4251:4737`, arrow `4251:4738`.

**EN Desktop Light `4251:4893`:** cards BASIC `4251:4901`, ADVANCE `4251:4934`, PRO `4251:4973`; Buttons `4251:4931` (BASIC, lime), `4251:4970` (ADVANCE, inverse), `4251:5015` (PRO, lime).

**EN Mobile Dark `4251:5150`:** Header Row `4251:5151` (350×92), Col `4251:5152`, Eyebrow `4251:5153`, Title `4251:5154`, lines `4251:5155`/`4251:5156`; Plans row `4251:5157`.
- **BASIC `4251:5158`** — title `4251:5160`, `MONTHLY` `4251:5161`, price `4251:5162`, Riyal `4341:11939`, number `4251:5164`, `/ month` `4251:5165`, divider `4251:5166`, feature rows from `4251:5167`, texts `5170`/`5174`/`5178`/`5182`/`5186`, Button `4251:5187`, label `4251:5188`, arrow `4251:5189`.
- **ADVANCE `4251:5190`** — title `4251:5192`, Badge `4251:5193`, text `4251:5194`, `MONTHLY` `4251:5195`, price `4251:5196`, Riyal `4341:11941`, number `4251:5198`, `/ month` `4251:5199`, divider `4251:5200`, feature texts `5204`/`5208`/`5212`/`5216`/`5220`/`5224`, Button `4251:5225`, label `4251:5226`, arrow `4251:5227`.
- **PRO `4251:5228`** — title `4251:5230`, `MONTHLY` `4251:5231`, price `4251:5232`, Riyal `4341:11943`, number `4251:5234`, `/ month` `4251:5235`, divider `4251:5236`, feature texts `5240`/`5244`/`5248`/`5252`/`5256`/`5260`/`5264`/`5268`, Button `4251:5269`, label `4251:5270`, arrow `4251:5271`.

**EN Mobile Light `4251:5406`:** cards BASIC `4251:5414`, ADVANCE `4251:5446`, PRO `4251:5484`; Buttons `4251:5443` (labels `5444`/`5445`), `4251:5481` (`5482`/`5483`), `4251:5525` (`5526`/`5527`).

**AR Desktop Dark `4252:4347`:** Header Row `4252:4348` (1280×165), Col `4252:4349` (720×165), Eyebrow `4252:4350`, Title `4252:4351`, lines `4352` (`اختر`) / `4353` (`خطتك.`); Plans row `4252:4354`. Cards (Figma order left→right):
- **PRO `4252:4427`** — title frame `4252:4428` / title `4429`; `شهري` `4252:4430`; price frame `4252:4431`, suffix `/شهريًا` `4252:4434`, Riyal `4341:11979`, number `4252:4432`; divider `4252:4435`; feature rows `4436`/`4440`/`4444`/`4448`/`4452`/`4456`/`4460`/`4464`, texts `4439`/`4443`/`4447`/`4451`/`4455`/`4459`/`4463`/`4467`; spacer `4252:4468`; Button `4252:4469`, arrow `4471`, label `4470`.
- **ADVANCE `4252:4388`** — title frame `4252:4389`, Badge `4252:4391`, text `4392`, title `4390`; `شهري` `4252:4393`; price frame `4252:4394`, suffix `4397`, Riyal `4341:11981`, number `4395`; divider `4252:4398`; feature rows `4399`/`4403`/`4407`/`4411`/`4415`/`4419`, texts `4402`/`4406`/`4410`/`4414`/`4418`/`4422`; spacer `4252:4423`; Button `4252:4424`, arrow `4426`, label `4425`.
- **BASIC `4252:4355`** — title frame `4252:4356` / title `4357`; `شهري` `4252:4358`; price frame `4252:4359`, suffix `4362`, Riyal `4341:11983`, number `4360`; divider `4252:4363`; feature rows `4364`/`4368`/`4372`/`4376`/`4380`, texts `4367`/`4371`/`4375`/`4379`/`4383`; spacer `4252:4384`; Button `4252:4385`, arrow `4387`, label `4386`.

**AR Desktop Light `4252:4626`:** Eyebrow `4252:4629`, lines `4252:4631`/`4632`; cards PRO `4252:4634`, ADVANCE `4252:4679` (badge `4252:4681`, text `4682`), BASIC `4252:4718`; Buttons PRO `4252:4676`, ADVANCE `4252:4715`, BASIC `4252:4748`.

**AR Mobile Dark `4252:4883`:** Header Row `4252:4884` (350×115), Col `4252:4885`, Eyebrow `4252:4886`, Title `4252:4887`, lines `4888`/`4889`; Plans row `4252:4890`. Cards (Figma x=0/304/608): PRO `4252:4961` (title `4963`, price frame `4965`, number `4966`, feature texts `4973`…`5001`, Button `4252:5002`, label `5003`, arrow `5004`, Riyal `4341:11991`), ADVANCE `4252:4923` (title frame `4924`, badge `4926`, text `4927`, title `4925`, number `4930`, feature texts `4937`…`4957`, Button `4252:4958`, label `4959`, arrow `4960`, Riyal `4341:11993`), BASIC `4252:4891` (title frame `4892`, title `4893`, price frame `4895`, number `4896`, suffix `4898`, feature texts `4903`…`4919`, Button `4252:4920`, label `4921`, arrow `4922`, Riyal `4341:11995`).

**AR Mobile Light `4252:5151`:** Eyebrow `4252:5154`, lines `4252:5156`/`5157`; cards PRO `4252:5229`, ADVANCE `4252:5191`, BASIC `4252:5159`; Buttons PRO `4252:5270`, ADVANCE `4252:5226`, BASIC `4252:5188`; Riyals `4341:11997`/`11999`/`12001`.

Bound variables verified on plan nodes `4251:4622`, `4251:4655`, `4251:4624`, `4251:4657`, `4251:4625`, `4251:4627`, `4251:4630`, `4251:4652`, `4251:4691` (cards, titles, labels, divider, buttons).

---

## 2. Desktop and Mobile specifications

### 2.1 Desktop (1440px reference) — EN

**EN Desktop Dark `4251:4614` / Light `4251:4893`** — frame 1440×1146, `clipsContent=true`, vertical flex, **gap 56px**, padding `120px 80px 120px 80px`, bg `bg/base`.

| Element | Verified spec |
|---|---|
| Header Row | 1280×130 at (80,120); horizontal, gap 24, SPACE_BETWEEN; contains a single Col (no billing toggle, no extra control). |
| Header Col | 720×130 at (0,0); vertical, gap 14; EN left aligned. |
| Eyebrow | `07 — PLANS`, Space Grotesk Medium 13px / 150%, tracking 16%, uppercase, `accent/text`. |
| Title | 720×96 at y=34: 2 block lines, Archivo Black Italic (900) **52px / 92%**: `PICK YOUR` fill `text/primary`; `PLAN.` fill `accent/text`. |
| Plans row | 1280×720 at (80,306); horizontal, gap **24px**, align MIN,CENTER, `clipsContent=true`. Card x positions 0 / 435.3 / 868.7; widths 411.3 / 409.3 / 411.3; heights 720 (treat as equal thirds ≈410.7 with borders inside; see §10). |
| Normal card (BASIC, PRO) | 411.3×720; vertical flex, gap **20px**, padding **36px**; radius **28px**; fill `bg/surface`; stroke 1px INSIDE `border/subtle`; content width 337.3 starting x=37 (36 padding + 1 stroke). |
| Card title | `BASIC` / `PRO`, Archivo Black Italic 34px / 92%, `text/primary`; title frame y=37 h=31. |
| Period label | `MONTHLY`, Space Grotesk Medium 12px / 150%, tracking 14%, `text/muted`; y=88. |
| Price row | y=126 h=72, horizontal, gap **8px**, align MIN,BASELINE (HUG width 236): Saudi Riyal icon 21×21 (`#fcfcfc`/`#0c0c0c` via theme) · number Archivo Black Italic **72px / 100%** `text/primary` (`199` / `499`) · `/ month` Roboto Regular 15px / 150% `text/muted` (at x=182 desktop). |
| Divider | y=218, 337.3×1, fill `border/subtle`. |
| Features | Row block starts y=239, step **43px**; each row 337.3×23, horizontal, gap **12px**, align MIN,CENTER: `icon/check` 18×18 (vector 10.5×7.1, see §2.4) · text at x=30, Roboto Regular 15px / 150%, `text/secondary`. |
| Spacer | Empty frame with `layoutGrow=1` filling remaining height (BASIC 150px, PRO 21px), pushing the button to the bottom. |
| Button | 337.3×59 at bottom (y=624 for BASIC/PRO; bottom padding 37 = 36 + 1 stroke); fill `accent/lime`, radius 999; content centered, gap 10: label `Buy plan` Roboto Bold 16px / 150% + arrow `→` Roboto Bold 18px / 150%, both `accent/on-lime` (`#0c0c0c`). |
| Featured card (ADVANCE) | 409.3×720; vertical gap **20px**, padding **48px 36px**; radius 28px; fill `accent/lime` (`#d3fe31`), no stroke; inner width 337.3 at x=36. Title row y=48 h=31, horizontal gap **10px**, align MIN,CENTER: `ADVANCE` Archivo Black Italic 34 / 92% `#0c0c0c` + Badge 113×21 at x=193 y=5 (pill radius 999, fill `#0c0c0c`, padding `5px 10px`, text `RECOMMENDED` Space Grotesk Medium 11px / 100%, tracking 10%, `#d3fe31`). `MONTHLY` y=99 `#0c0c0c`; price row y=137 h=72 (Riyal `#0c0c0c`, `399` 72/100% `#0c0c0c`, `/ month` `#0c0c0c`); divider y=229 337.3×1 `#0d0d0d` @ 0.2; features start y=250 step 43 (check stroke `#0c0c0c`, text `#0c0c0c`); spacer 85px; Button 337.3×59 at y=613: fill **`bg/inverse`** (`#fcfcfc` Dark / `#0c0c0c` Light), radius 999, label + arrow `text/inverse` (`#0c0c0c` Dark / `#fcfcfc` Light). |

### 2.2 Desktop (1440px reference) — AR

**AR Desktop Dark `4252:4347` / Light `4252:4626`** — frame 1440×1211, `clipsContent=true`, vertical flex, gap 56px, padding `120px 80px 120px 80px`, bg `bg/base`.

| Element | Verified spec |
|---|---|
| Header Row / Col | Row 1280×165 at (80,120), gap 24; single Col 720×165 at (0,0), vertical gap 14, align MIN,MAX (right aligned). |
| Eyebrow | 75×21 at x=645 (right aligned): `07 — الخطط`, Readex Pro Medium 13px / 165%, tracking 0, `accent/text`. |
| Title | 720×130 at y=35: `اختر` Alexandria Black (900) **52px / 125%** `text/primary`; `خطتك.` `accent/text`; right aligned. |
| Plans row | 1280×750 at (80,341); horizontal gap **24px**, align MIN,CENTER, **not clipped** (cards fit). Figma order left→right: **PRO `4252:4427` (x=0) · ADVANCE `4252:4388` (x=435.3, lime) · BASIC `4252:4355` (x=868.7)**; widths 411.3 / 409.3 / 411.3; heights **750**. |
| Normal card | 411.3×750, padding 36, gap 20, radius 28, fill `bg/surface`, stroke 1px `border/subtle`; inner width 337.3 at x=37 (PRO/BASIC). ADVANCE 409.3×750, padding `48px 36px`, gap 20, fill `accent/lime`, inner width 337.3 at x=36. |
| Card title | Normal: Alexandria Black 34px / 125%, `text/primary`; title frame 337.3×43 at y=37; the title text box hugs at the **left inner edge x=37** (PRO `الاحترافية` 171 wide; BASIC `الأساسية` 170 wide), text right-aligned inside its own box. Featured: title row at (36,48) 337.3×43, left-anchored: Badge **70×21** at x=36..106 (y=59) with `موصى بها` Readex Pro Medium 11 / 100%, tracking 0, `#d3fe31` on `#0c0c0c`, pill radius 999, padding `5px 10px`; title `المتقدمة` 173 wide at x=116 (right of badge, gap 10), `#0c0c0c`. |
| Period label | `شهري`, Readex Pro Medium 12px / 165%, `text-muted`; 34×20; **right aligned** to inner right edge: x=340.3 y=100 (normal), x=339.3 y=111 (ADVANCE). |
| Price row | Right-aligned to inner right edge (x ends 374.3 normal / 373.3 featured); horizontal, gap **8px**, align MIN,BASELINE, height 72: visual left→right = suffix `/شهريًا` (Readex Pro Regular 15 / 165%, 47×25, `text-muted`) · Saudi Riyal 21×21 · number Alexandria Black **72px / 100%** (PRO `499`, BASIC `199`, ADVANCE `399`). Normal y=140: PRO frame 219 wide at x=155.3, BASIC frame 205 wide at x=169.3; featured y=151: frame 219 wide at x=154.3. Number/Riyal color: `text/primary` normal; `#0c0c0c` featured. |
| Divider | 337.3×1 at x=37 y=232 (normal) / x=36 y=243 (ADVANCE); fill `border/subtle` (featured `#0d0d0d` @ 0.2). |
| Features | Rows 337.3×25 at x=37 (ADVANCE x=36), y=253 (normal) / y=264 (ADVANCE), step **45px**; row left-anchored, gap **12px**, align MIN,CENTER: Arabic text box at inner-left x=37 (Readex Pro Regular 15px / 165%, `alH RIGHT` inside its hug box) **then** `icon/check` 18×18 to the **right** of the text (x = 37 + text width + 12). Text color `text/secondary` normal / `#0c0c0c` featured; check stroke `accent/text` normal (`#d3fe31` Dark / `#0052cc` Light) / `#0c0c0c` featured. |
| Spacer | `layoutGrow=1` (PRO 18px high at y=613; ADVANCE 86px at y=534; BASIC 153px at y=478). |
| Button | Full-width 337.3×**62** at bottom: normal y=651, ADVANCE y=640; padding `16px 26px`, gap 10, radius 999; content group centered: arrow `←` Readex Pro SemiBold **18px / 165%** at x=152.7 (ADVANCE 151.7) and label `شراء الخطة` Readex Pro SemiBold **16px / 165%** at x=173.7 (ADVANCE 172.7) → arrow is to the **left** of the label; normal buttons fill `accent/lime` with `#0c0c0c` text; ADVANCE button fill `bg/inverse` (`#fcfcfc` Dark / `#0c0c0c` Light) with `text/inverse` (`#0c0c0c` Dark / `#fcfcfc` Light). |

### 2.3 Mobile (390px reference)

**EN Mobile Dark `4251:5150` / Light `4251:5406`** — frame 390×838, `clipsContent=true`, vertical flex, gap **28px**, padding `64px 20px 64px 20px`, bg `bg/base`.

| Element | Verified spec |
|---|---|
| Header Row | 350×92 at (20,64); vertical flex, gap 24; single Col 350×92 gap 14. |
| Eyebrow | `07 — PLANS`, 13px, same styling as desktop. |
| Title | 350×58 at y=34: `PICK YOUR` / `PLAN.`, Archivo Black Italic **32px / 92%**; line 1 `text/primary`, line 2 `accent/text`. |
| Plans row | 350×590 at (20,184); horizontal, gap **14px**, `clipsContent=true`, **horizontal overflow / scroll-drag carousel**. Cards 290×590 at x=0 / 304 / 608 → content width **898px**, overflowing the 350px viewport by 548px; second card peeks 46px (350−304). **No pagination/dots node exists in any Mobile Plans frame.** |
| Cards | BASIC `4251:5158`, ADVANCE `4251:5190`, PRO `4251:5228`; 290×590; radius 28. Normal cards: gap 16, padding 26 + 1px stroke (children start x=27, inner width 236). Featured: gap 16, padding 26, no stroke (children x=26, inner width 238). |
| Title | Archivo Black Italic **28px / 92%**, y=27 (featured title row y=26). Featured title row: `ADVANCE` + Badge 113×21 at x=161..274 (y≈2.5 within row; padding `5px 10px`, same badge style as desktop). |
| Period label | `MONTHLY`, y=69 (featured y=68). |
| Price row | y=103 h=56 (featured y=102) gap 8 align baseline: Riyal 21×21 at y=26 · number Archivo Black Italic **56px / 100%** · `/ month` at x=150 (BASIC), Roboto Regular 15 / 150%. |
| Divider | y=175 (featured y=174), width 236 (featured 238). |
| Features | Start y=192 (featured y=191), step **39px**, rows 236×23 (featured 238×23), gap 12, check 18×18 + text Roboto Regular 15 / 150%. |
| Button | 236×59 (featured 238×59), padding `16px 26px`, gap 10, radius 999, same typography/colors as desktop; y=387 (BASIC), y=425 (ADVANCE), y=504 (PRO). Use flex spacer (`margin-top: auto`) to pin buttons to the bottom. |

**AR Mobile Dark `4252:4883` / Light `4252:5151`** — frame 390×892, `clipsContent=true`, vertical flex, gap **28px**, padding `64px 20px 64px 20px`, bg `bg/base`.

| Element | Verified spec |
|---|---|
| Header Row / Col | Row 350×115 at (20,64), gap 24; Col 350×115 gap 14 align MIN,MAX (right aligned). |
| Eyebrow | 75×21 at x=275: `07 — الخطط`, Readex Pro Medium 13 / 165%, `accent/text`. |
| Title | 350×80 at y=35: `اختر` / `خطتك.`, Alexandria Black **32px / 125%**; line 1 `text/primary`, line 2 `accent/text`; right aligned. |
| Plans row | 350×621 at (20,207); horizontal gap **14px**, `clipsContent=true`, horizontal overflow / scroll-drag carousel; cards 290×621 at x=0 / 304 / 608; content width 898px. **Figma card order:** PRO `4252:4961` (x=0) · ADVANCE `4252:4923` (x=304, lime) · BASIC `4252:4891` (x=608). No pagination/dots node. |
| Cards | 290×621; radius 28; normal padding 26 + 1px stroke (children x=27, inner width 236), featured padding 26 (x=26, inner width 238); gap 16; children align MAX. Figma title/feature geometry (see §2.2/§9): normal title frame 236×35 at (27,27), featured 238×35 at (26,26) with Badge **70×21** at x=26..96 (y=33) then title at x=106 (gap 10). |
| Period label | `شهري`, Readex Pro Medium 12 / 165%, right-aligned to inner right edge (BASIC x=229 y=78 → 229+34=263 = 290−27). |
| Price row | Right-aligned to inner right edge; height 56; gap 8 align baseline; visual left→right: `/شهريًا` 47×25 · Riyal 21×21 · number Alexandria Black **56px / 100%** (BASIC frame 178 wide at (85,114): suffix x=85, Riyal x=140, number x=169..263; featured frame 189×56, number 135 wide at x=84 within frame). |
| Divider | Width 236 (featured 238), height 1; `border/subtle` (featured `#0d0d0d` @ 0.2). |
| Features | Rows 236×25 (featured 238×25), gap 12, y=203 (featured y=202), step **41px**; left-anchored with Arabic text then check 18×18 to its right (same rule as desktop: text box at x=27 / 26, check at x = x_text + width + 12). Colors as §2.2/§4. |
| Button | 236×**62** (featured 238×62), padding `16px 26px`, gap 10, radius 999, `شراء الخطة` + `←` (arrow left of label), arrow Readex Pro SemiBold 18 / 165%, label Readex Pro SemiBold 16 / 165%; y=408 (BASIC), y=448 (ADVANCE), y=531 (PRO); colors per card type as desktop. |

Hidden/visible differences: no vertical text/hidden content in Plans; all 3 cards exist in all variants. AR is taller than EN: section +65 desktop / +54 mobile, cards +30 / +31, buttons +3, feature rows/step larger due to Arabic line-heights.

### 2.4 Plans content (exact copy and prices)

| Plan | EN name | AR name | Price / month | Featured | EN features (in order) | AR features (in order) |
|---|---|---|---|---|---|---|
| BASIC | `BASIC` | `الأساسية` | `199` | No | `8 classes`; `Gym Locker`; `Group Classes`; `Freeze Option`; `Diet Plan` | `8 حصص`; `خزانة النادي`; `حصص جماعية`; `خيار التجميد`; `خطة تغذية` |
| ADVANCE | `ADVANCE` | `المتقدمة` | `399` | Yes — lime card + badge `RECOMMENDED` / `موصى بها` | `10 classes`; `Gym Locker`; `Group Classes`; `Freeze Option`; `Diet Plan`; `Shower` | `10 حصص`; `خزانة النادي`; `حصص جماعية`; `خيار التجميد`; `خطة تغذية`; `دش` |
| PRO | `PRO` | `الاحترافية` | `499` | No | `12 classes`; `Gym Locker`; `Group Classes`; `Freeze Option`; `Diet Plan`; `Private Classes`; `Shower & SPA`; `Jacuzzi` | `12 حصة`; `خزانة النادي`; `حصص جماعية`; `خيار التجميد`; `خطة تغذية`; `حصص خاصة`; `دش وسبا`; `جاكوزي` |

- **No billing toggle, no yearly prices, no discounts/old prices, no "from" text.** Only the static month labels `MONTHLY` / `شهري` and price suffixes `/ month` / `/شهريًا`.
- Check icon (`icon/check`): FRAME **18×18** containing VECTOR **10.5×7.1** placed at icon-relative ≈ (3.8, 5.6); stroke `sw 2.4` CENTER, round cap/join, path `M 0 3.75 L 3.375 7.125 L 10.5 0`; **not** a lucide icon and not a `✓` glyph. Colors: normal EN/AR Dark `#d3fe31`; normal Light `#0052cc`; featured `#0c0c0c` (both themes). Implement as inline SVG with `stroke="currentColor"` (no new file needed).
- Saudi Riyal icon: 21×21 instance in every price row (official glyph, see §7), never replaced with `SAR` / `ر.س` text in the visual.
- AR note: `12 حصة` is singular while `10 حصص` / `8 حصص` are plural — transcribe exactly as authored; do not normalize.
- Buttons: visible label `Buy plan` / `شراء الخطة`; EN arrow `→` right of label, AR arrow `←` left of label (verified positions above).

---

## 3. EN and AR differences

### 3.1 Copy differences (authored separately)

| Item | EN | AR |
|---|---|---|
| Eyebrow | `07 — PLANS` | `07 — الخطط` |
| Title | `PICK YOUR` / `PLAN.` | `اختر` / `خطتك.` |
| Period label | `MONTHLY` | `شهري` |
| Price suffix | `/ month` | `/شهريًا` |
| Plan names | `BASIC`, `ADVANCE`, `PRO` | `الأساسية`, `المتقدمة`, `الاحترافية` |
| Badge | `RECOMMENDED` | `موصى بها` |
| Button | `Buy plan` + `→` | `شراء الخطة` + `←` |
| Plan order in Figma row (left→right) | BASIC · ADVANCE · PRO | PRO · ADVANCE · BASIC (RTL reading start = BASIC at right) |

### 3.2 Typography / layout / ordering differences

| Item | EN | AR |
|---|---|---|
| Display / titles font | Archivo Black Italic | Alexandria Black, non-italic |
| Section title | 52 / 0.92 desktop; 32 / 0.92 mobile | 52 / 1.25 desktop; 32 / 1.25 mobile; title box 720×130 / 350×80 |
| Card title | 34 / 0.92 desktop (frame h 31); 28 / 0.92 mobile | 34 / 1.25 desktop (frame h 43); 28 / 1.25 mobile (frame h 35) |
| Period label | Space Grotesk Medium 12 / 1.5, tracking 14% | Readex Pro Medium 12 / 1.65, tracking 0 |
| Price number | Archivo Black Italic 72 / 1.0 desktop; 56 / 1.0 mobile | Alexandria Black 72 / 1.0 desktop; 56 / 1.0 mobile |
| Price suffix | `/ month` Roboto Regular 15 / 1.5, rightmost in price row | `/شهريًا` Readex Pro Regular 15 / 1.65, leftmost in price row |
| Feature text | Roboto Regular 15 / 1.5 | Readex Pro Regular 15 / 1.65 |
| Feature row geometry | 23px tall desktop / step 43; 23px tall mobile / step 39; icon left of text | 25px tall desktop / step 45; 25px tall mobile / step 41; text left, icon right of text |
| Button | Roboto Bold 16 / 1.5 label + Roboto Bold 18 / 1.5 `→`; height 59 | Readex Pro SemiBold 16 / 1.65 label + Readex Pro SemiBold 18 / 1.65 `←`; height 62 |
| Badge | 113×21; Space Grotesk Medium 11 / 1.0, tracking 10% | 70×21; Readex Pro Medium 11 / 1.0, tracking 0 |
| Card heights | 720 desktop / 590 mobile | 750 desktop / 621 mobile |
| Section heights | 1146 desktop / 838 mobile | 1211 desktop / 892 mobile |
| Eyebrow alignment | left | right (x=645 desktop / x=275 mobile) |
| Card title/badge order | title then badge (badge right of title) | badge left then title to its right (group left-anchored) |
| AR internal alignment | — | Title and feature rows hug the card's **left** inner edge (icon/check to the right of each Arabic label); `شهري` and price row are right-aligned to the right inner edge; button content centered with `←` left of label. See §9 + D-MP4. |
| Card order in DOM/RTL | BASIC · ADVANCE · PRO | Figma layer/geometry order [PRO, ADVANCE, BASIC] at x=0/435.3/868.7 (mobile x=0/304/608); logical RTL order is BASIC (inline-start/right) → ADVANCE → PRO (inline-end/left). See D-MP3. |

### 3.3 Mixed-content / bidi notes

- AR price number uses Latin digits `199`/`399`/`499` with Alexandria Black; keep digits LTR and isolate inside the RTL price row.
- `/شهريًا` starts with a slash; keep it as one authored token (e.g., `<span dir="rtl">/شهريًا</span>` or bdi) and verify visually that the slash sits at the start (right side) of the word as in Figma; do not reorder it to the right of the number.
- Currency icon is a graphic; accessible labels may spell out the currency in words, visual never shows `SAR`/`ر.س`.

---

## 4. Dark and Light differences

All geometry is identical between Dark and Light in each locale/viewport pair (light frames mirror the dark frames' layout).

| Element | Dark | Light | Token |
|---|---|---|---|
| Section bg | `#0c0c0c` | `#f4f4f1` | `bg/base` |
| Eyebrow | `#d3fe31` | `#0052cc` | `accent/text` |
| Title line 1 | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Title line 2 | `#d3fe31` | `#0052cc` | `accent/text` |
| Normal card bg | `#161616` | `#ffffff` | `bg/surface` |
| Normal card stroke (1px INSIDE) | `#2a2a2a` | `#e0e0da` | `border/subtle` |
| Normal card title / price number / Riyal | `#fcfcfc` | `#0c0c0c` | `text/primary` |
| Normal card `MONTHLY`/`شهري`, `/ month`/`/شهريًا` | `#8a8a8a` | `#6b6b6b` | `text/muted` |
| Normal card divider | `#2a2a2a` | `#e0e0da` | `border/subtle` |
| Normal card feature text | `#b5b5b5` | `#4a4a4a` | `text/secondary` |
| Normal card check icon stroke | `#d3fe31` | `#0052cc` | `accent/text` |
| Featured card (ADVANCE) | `#d3fe31` fill both themes | same | `accent/lime` |
| Featured title / period label / price / suffix / Riyal / features / check | `#0c0c0c` both themes | same | `accent/on-lime` (use local `#0c0c0c` / token as appropriate) |
| Featured divider | `#0d0d0d` @ 0.2 | same | **direct measurement** (scope locally, not a token) |
| Badge | bg `#0c0c0c`, text `#d3fe31` | same | `accent/on-lime` bg / `accent/lime` text |
| Normal card button | bg `#d3fe31`, text/arrow `#0c0c0c` | same | `accent/lime` bg / `accent/on-lime` text |
| Featured card button | bg `#fcfcfc`, text/arrow `#0c0c0c` | bg `#0c0c0c`, text/arrow `#fcfcfc` | `bg/inverse` / `text/inverse` |

Theme override note: shared `Button variant="inverse"` (`c1-button--inverse`) is the expected primitive for the featured button; verify its token mapping matches this table. Riyal SVG has a white stroke (`#FCFCFC`) so normal cards need the existing non-destructive light-theme filter (currently `brightness(0)` for white-stroke SVGs) and the featured card needs the same dark treatment in both themes — follow the approved Home Plans riyal implementation pattern.

---

## 5. Layout and typography

### 5.1 Variables vs direct measurements

- **Figma variables confirmed bound:** card surfaces/strokes, card titles, `MONTHLY`, divider, buttons (`4251:4622`, `4251:4655`, `4251:4624`, `4251:4657`, `4251:4625`, `4251:4627`, `4251:4630`, `4251:4652`, `4251:4691`).
- **Direct layer/frame measurements (scope locally, document, do not promote to global tokens without evidence):**
  - Section padding `120/80/120/80` desktop; `64/20/64/20` mobile; section gap `56` desktop / `28` mobile; header Row gap `24`; header Col gap `14`.
  - Plans row gap `24` desktop / `14` mobile; card internal gap `20` desktop / `16` mobile; card padding `36` normal desktop, `48/36` ADVANCE, `26` mobile; content widths 337.3 desktop (236/238 mobile); card radii `28`; badge/button radius `999`; button padding `16/26`, gap `10`.
  - Card heights: 720/750 desktop (EN/AR), 590/621 mobile (EN/AR); card widths 411.3/409.3 desktop, 290 mobile; card x offsets 0/435.3/868.7 desktop, 0/304/608 mobile (mobile content width 898 in 350 viewport).
  - Type sizes/line-heights/tracking per §3.2; title boxes 720×96 EN / 720×130 AR desktop, 350×58 EN / 350×80 AR mobile; ripple spacing: desktop rows title y37 (ADV y48), period y88/99, price y126/137, divider y218/229, features y239/250 step 43; mobile features y192/191 step 39.
  - AR vertical offsets: title y37, period y100/111, price y140/151, divider y232/243, features y253/264 step 45; buttons y651/640 h62; mobile buttons y408/448/531 h62.
  - Check icon 18×18 with vector 10.5×7.1, stroke 2.4 round; Riyal 21×21.
  - Featured divider `#0d0d0d` @ 0.2.
- Use semantic CSS vars (`--bg-base`, `--bg-surface`, `--bg-inverse`, `--text-primary`, `--text-secondary`, `--text-muted`, `--text-inverse`, `--border-subtle`, `--accent-lime`, `--accent-on-lime`, `--accent-text`, `--font-*`, `--radius-*`) rather than raw hex wherever a token exists.

### 5.2 Type scale

| Role | EN | AR |
|---|---|---|
| Eyebrow | Space Grotesk Medium 13 / 1.5, ls 16% | Readex Pro Medium 13 / 1.65, ls 0 |
| Section title | Archivo Black Italic 52 / 0.92 desktop, 32 / 0.92 mobile | Alexandria Black 52 / 1.25 desktop, 32 / 1.25 mobile |
| Plan name | Archivo Black Italic 34 / 0.92 desktop, 28 / 0.92 mobile | Alexandria Black 34 / 1.25 desktop, 28 / 1.25 mobile |
| Period label | Space Grotesk Medium 12 / 1.5, ls 14% | Readex Pro Medium 12 / 1.65, ls 0 |
| Price number | Archivo Black Italic 72 / 1.0 desktop, 56 / 1.0 mobile | Alexandria Black 72 / 1.0 desktop, 56 / 1.0 mobile |
| Price suffix | Roboto Regular 15 / 1.5 | Readex Pro Regular 15 / 1.65 |
| Feature text | Roboto Regular 15 / 1.5 | Readex Pro Regular 15 / 1.65 |
| Badge | Space Grotesk Medium 11 / 1.0, ls 10% | Readex Pro Medium 11 / 1.0, ls 0 |
| Button label / arrow | Roboto Bold 16 / 1.5 and 18 / 1.5 | Readex Pro SemiBold 16 / 1.65 and 18 / 1.65 |

---

## 6. Components and interactions

### 6.1 Reusable components and required reuse

- **Global shared shell:** `Navbar`, `GlobalCTA`, `SiteFooter` are mounted once via `src/app/[locale]/layout.tsx` around the page; do NOT recreate or duplicate them here. `02 Plans` is the last page section before the shared `09 Final CTA` (`GlobalCTA`).

- **Button (shared primitive):** reuse `src/components/design-system/button.tsx` (`Button`: `variant: "primary" | "outline" | "inverse"`, `direction`, `label`, `showArrow`, optional `href`, `className`) wherever its rendered metrics match this section: normal cards = lime pill (`primary`), ADVANCE = inverse pill (`inverse`, theme-flipped `bg/inverse`/`text/inverse`), `showArrow` true (`→` EN / `←` AR), `direction={locale === "ar" ? "rtl" : "ltr"}`. Verify rendered font family/sizes/weights/line-heights (EN Roboto Bold 16/18 at 150%; AR Readex Pro SemiBold 16/18 at 165%), height (59 desktop/mobile EN; 62 AR), padding `16px 26px`, gap 10, radius 999, and arrow placement (EN arrow right of label; AR arrow left of label, group centered). If the shared Button differs, apply scoped local overrides via `className`/CSS Module (as existing sections do with `.moreButton`/`.scheduleButton`/`.global-cta` overrides) or extend the shared component safely — never fork a duplicate button. Do not create per-section button markup unless Button cannot represent the required unbound/checkout behavior without breaking its contract; report exact reasons if so.

- **Saudi Riyal glyph:** reuse verified `public/icons/saudi-riyal.svg` only (see §7), 21×21 instance in every price row; never text-substitute. Keep `alt=""`/`aria-hidden="true"` and provide currency wording in accessible text if needed.

- **Check icon:** inline SVG inside each feature row (18×18, path/stroke per §2.4, `stroke="currentColor"`, `aria-hidden="true"`). No existing design-system check primitive covers this exact glyph; keep it local to the Membership Plans component/module (do not add a global icon library or dependency).

- **Badge:** styled `<span>` pill (`RECOMMENDED` / `موصى بها`) inside the featured card title row; decorative-ish marker but meaningful text so keep it readable (not `aria-hidden`); no dedicated component required.

- **Shared horizontal drag hook (mandatory for mobile/tablet carousel):** use `src/hooks/use-horizontal-drag.ts` (`useHorizontalDrag(isRtl, options?)` → `{ dragHandlers, isDragging }` and `scrollToInlineStart(viewport, target, isRtl, behavior)`). Attach `dragHandlers` to the horizontal scroll viewport that is scrollable at mobile (and any tablet carousel range). Use the default interactive guard so clicks on the Buy plan buttons remain clicks; only set `allowButtonDrag` if owner explicitly wants drag-start from buttons (recommended default `false`). Use `isDragging` for `cursor: grabbing`/`user-select` states. Do not write custom pointer/mouse/touch drag logic, custom RTL scroll inversion, or duplicate the hook's pointer-capture cleanup. If dots are later approved (D-MP2 option B), derive the active card from the inline-start edge and use `scrollToInlineStart` for dot navigation (same semantics as approved Home/Trainers carousels). Preserve CSS scroll snap; under `prefers-reduced-motion` avoid smooth-scrolling animations.

- **No Marquee / no Hero logic here.** No other shared primitives required (no accordion, no form).

### 6.2 Prototype interactions (verified all 8 variants)

Every `Buy plan` / `شراء الخطة` button (`NAVIGATE_TO` → matching Checkout frame):

| Variant | Buttons → destination Checkout frame |
|---|---|
| EN Desktop Dark | `4251:4652` (BASIC), `4251:4691` (ADVANCE), `4251:4736` (PRO) → `4255:6149` (`Desktop · EN · Dark · Checkout`, 1440×1976) |
| EN Desktop Light | `4251:4931`, `4251:4970`, `4251:5015` → `4255:6337` |
| EN Mobile Dark | `4251:5187`, `4251:5225`, `4251:5269` → `4255:6505` (390×2478.8) |
| EN Mobile Light | `4251:5443`, `4251:5481`, `4251:5525` → `4255:6669` |
| AR Desktop Dark | `4252:4469` (PRO), `4252:4424` (ADVANCE), `4252:4385` (BASIC) → `4255:12714` (`Desktop · AR · Dark · Checkout`, 1440×2062) |
| AR Desktop Light | `4252:4676` (PRO), `4252:4715` (ADVANCE), `4252:4748` (BASIC) → `4255:12902` |
| AR Mobile Dark | `4252:5002` (PRO), `4252:4958` (ADVANCE), `4252:4920` (BASIC) → `4255:13070` (390×2581.8) |
| AR Mobile Light | `4252:5270` (PRO), `4252:5226` (ADVANCE), `4252:5188` (BASIC) → `4255:13246` |

- No other reactions exist in Plans frames. No hover/pressed/focus/loading/disabled states are specified in Figma — use the global `:focus-visible` treatment and accessible button semantics; hover treatment is Implementer-owned (subtle, see §6.3).
- **No checkout route exists in the repo** (`src/app/[locale]/checkout` absent; existing `/plans` is a placeholder rendering Home Plans). Do not invent a Checkout page or dead route; see D-MP1 for the approved button behavior.

### 6.3 Motion (Figma silent → Implementer-owned)

- `get_motion_context` on all 8 Plans frames returned `nodes: []`: **no Figma motion timelines exist for Plans.** Under the mandatory animation rule (`AGENTS.md` §8), the section must still receive an intentional animation treatment; record it as an implementation decision, never as Figma-specified motion.
- **Recommended direction (provisional; see D-MP5):** a tailored scroll-triggered entrance for the header (eyebrow + title short rise/fade) followed by a staggered rise/fade of the three cards (≈60–100ms stagger, ~500–600ms ease-out; featured lime card may settle with a slightly later beat to emphasize hierarchy), played once when the section enters the viewport; subtle card hover lift/border emphasis; button hover/focus handled by the shared Button. No autoplay carousel; no continuous looping shimmer.
- **Implementation shape:** keep motion in a minimal client island (e.g., an `IntersectionObserver` wrapper/hook that adds an `.is-visible` class on first intersection) + CSS keyframes/transitions; content must be visible by default if JS fails (apply initial hidden/offset only after mount/inside `prefers-reduced-motion: no-preference`), clean up observer/listeners on unmount. No GSAP/Framer Motion (neither installed; adding requires owner approval per §13). Do not add an animation library for this section alone.
- **Reduced motion:** `prefers-reduced-motion: reduce` → no entrance transforms/opacity animation, no smooth scroll behavior; cards/buttons immediately usable; hover motion reduced to non-motion states (e.g., border/color change) or none.
- **RTL/responsive:** stagger order must respect visual/logical DOM order; no horizontal-directed transforms that clip Arabic; animation works at desktop (row) and mobile/tablet (carousel); drag/scroll interactions remain smooth (no animation fighting the scroll container).
- No animation cleanup issues for drag hook beyond shared hook's own cleanup; any observer/timers must be cleaned up.

---

## 7. Asset inventory with verified local paths

| Asset | Purpose / Figma slot | Figma reference | Verified local path | Verified file facts | Status |
|---|---|---|---|---|---|
| Saudi Riyal glyph | Currency icon before/after price number in every card price row (21×21 instance): EN desk `4341:11927`/`11929`/`11931`; EN mob `4341:11939`/`11941`/`11943`; AR desk `4341:11979`/`11981`/`11983`; AR mob `4341:11991`/`11993`/`11995`; Light `4341:11997`/`11999`/`12001` | `Icon / Saudi Riyal` 21×21, vector ≈14.9×16.4 | `public/icons/saudi-riyal.svg` | Exists; **445 bytes**; viewBox `0 0 13 14`; stroke `#FCFCFC` (white); official supplied glyph | Verified — reuse only; never substitute `SAR`/`ر.س` text visually; apply approved non-destructive theme treatment (Dark normal: native white; Light normal: `brightness(0)`-style visibility filter → `#0c0c0c`; featured lime card: dark `#0c0c0c` in both themes) |
| Check icon | Feature row leading/adjacent glyph (EN left of text; AR right of text) | `icon/check` FRAME 18×18 + VECTOR 10.5×7.1, path `M 0 3.75 L 3.375 7.125 L 10.5 0`, stroke 2.4 round cap/join | Inline SVG in component/CSS module (no external file required) | Verified geometry from Figma vectors; not an instance, not lucide | Implement inline; color via currentColor tokens per §2.4/§4 |
| Button arrows `→` / `←` | Inside Buy plan buttons | Text glyphs (Roboto Bold / Readex Pro SemiBold) | Text via shared Button / typography | Verified as text layers, not SVG assets | No file needed |
| Badge | Pill background + text | CSS / text | CSS + text (`RECOMMENDED` / `موصى بها`) | — | No file needed |
| Card background / pattern | None | — | CSS tokens (`bg/surface` / `accent/lime` / borders) | — | No file needed |
| Images / icons folders | — | — | No `public/images/membership/` directory exists; `public/icons/home/`, `public/icons/about/`, `public/icons/classes/`, `public/icons/timetable/` exist | — | No new Plans assets required |

- No missing Plans assets. No external/Figma asset URLs at runtime or in docs. Do not download/rename/replace assets; if a missing asset appears during implementation, report it rather than substituting.

---

## 8. Responsive behavior

- **Reference widths:** Desktop 1440, Mobile 390. Support 320–2560 with no horizontal page scroll, clipping, overlap, or hidden controls.
- **Section container:** full-bleed `bg/base`; inner content max-width 1440 centered; desktop padding `120px clamp(40px, 5.55vw, 80px)` (reference 80px inline), mobile ≤767px `64px 20px`; section vertical gap 56 desktop / 28 mobile.
- **Header:** desktop single Col max-width 720 (EN left / AR right; title 52px); fluid title scale between 32px (mobile) and 52px (desktop) — e.g., `clamp(32px, 3.6vw + 12px, 52px)` preserving EN 0.92 / AR 1.25 line-heights; mobile Row/Col gap 24/14, title block 350×~58 EN / ~80 AR.
- **Desktop (≥1280px; reference ≥1440px):** 3-column grid `grid-template-columns: repeat(3, minmax(0, 1fr))` (Figma widths 411.3/409.3/411.3 ≈ equal thirds inside 1280 with 24px gaps; render equal 1fr with borders inside so 2px border differences don't shift alignment), gap 24, `align-items: stretch`; cards `min-height: 720px` EN / `750px` AR and flex column with `margin-top: auto` button (or flex-grow spacer) so buttons align at the bottom across cards. Normal card padding 36, featured `48px 36px`; card internal gap 20. Row is not horizontally scrollable/clipped on desktop; no drag hook active.
- **Desktop intermediate 1100–1439px (derived):** keep the 3-column grid; fluid padding `clamp(24px, 3.2vw, 36px)`, gap `clamp(16px, 2vw, 24px)`, price number `clamp(56px, 5vw, 72px)` to keep the price row inside the card; min-width 0 on cards/children and allow price row wrap only if unavoidable (verify EN and AR at 1100/1200/1280/1366).
- **Tablet 768–1099px (derived, non-token recommendation):** 3 columns become too narrow for 72px price + badge + 8 features. Recommended: switch the same Plans list into the horizontal scroll-snap carousel (reusing the shared drag hook) with cards `width: min(340px, 62vw)` and gap 20–24, card padding 32, keeping desktop typography slightly reduced (title 44–48px, price 64px) or simply reuse the mobile card spec with more surrounding whitespace; verify 768/820/1024 in EN/AR × Dark/Light. Alternatively keep 3-col only at ≥1100 and treat 768–1099 as carousel; final choice is an implementation/research recommendation (not a Figma token).
- **Mobile/≤767px (Figma):** Row 350 vertical; Plans viewport full content width (`100%`, at 390 = 350px), horizontal flex with gap 14, `overflow-x: auto`, `scroll-snap-type: x mandatory`, each card `flex: 0 0 290px`, `scroll-snap-align: start` (logical start handles RTL), cards 590px EN / 621px AR tall, padding 26, gap 16, radius 28; peek of the next card (46px at 390) preserved; hide scrollbar visually if needed while keeping scrollability/keyboard access (Figma shows no scrollbar); never cause page-level horizontal scroll (the viewport clips/scrolls inside itself). Content width 898px is expected; do not compress cards to fit all three on mobile.
- **Narrow guard ≤360px:** at 320–360 keep section padding 20 (or reduce to 16 with guard) and cards `flex-basis: min(290px, calc(100vw - 64px))` so the card fits nicely without page overflow; title 32px; verify Arabic features (`خزانة النادي`, `حصص جماعية`, `خيار التجميد`) don't overflow 25px-height rows (use natural line-height/min-height rather than hard clipping).
- **Wide ≥1440px (1920/2560):** section bg full-bleed; content centered max-width 1440; cards/typography remain reference size (do not stretch cards beyond ~411px each).
- **Heights:** do not hard-code fixed section/card heights that clip Arabic glyphs; use the Figma heights as `min-height` and allow natural growth; cards in a row should still equalize height (`align-items: stretch`).
- **Marquee/Hero** are separate sections; preserve page order Hero (+ composed Marquee) → Plans → shared CTA/Footer.

---

## 9. RTL requirements

- **Document direction:** AR is `dir="rtl"`; locale independent of theme.
- **Section header:** AR right aligned (Eyebrow at x=645 desktop / x=275 mobile; Col align MIN,MAX); Arabic title `اختر` / `خطتك.` Alexandria Black 52/32 lh 125%, right aligned; never uppercase/italic/negative tracking.
- **Card order and flow:** verified AR desktop left→right = PRO · ADVANCE · BASIC (RTL reading start = BASIC at right, inline-start; PRO at inline-end/left); mobile frames show the same slot geometry (x=0 PRO, x=304 ADVANCE, x=608 BASIC) in a horizontally clipped row. Implement with logical RTL flow so desktop matches Figma and the mobile carousel uses the shared hook's normalized RTL behavior; the AR mobile initial scroll position / literal left-origin frame is explicitly D-MP3 (options and impact there). Do not add per-section RTL scroll inversions — the shared `useHorizontalDrag` owns that.
- **Card internals (verified Figma; do not mechanically mirror):**
  - AR title row and feature rows are anchored at the card's **left** inner edge (x=37 desktop / 27 mobile; featured x=36 / 26): Arabic title text box starts at left inner edge and is right-aligned inside its hug box; feature row = Arabic label at inner-left, then 12px gap, then 18×18 check icon to the right of the label (x = label x + label width + 12). EN is icon then label from the left edge.
  - AR `شهري` (right aligned) and the price row are right-aligned to the card's **right** inner edge (normal right edge = 374.3 desktop / 263 mobile; featured 373.3 / 264): visual left→right `/شهريًا` · Riyal · number; number is rightmost.
  - AR featured title row is left-anchored: Badge (70×21, `موصى بها`) at left, 10px gap, title `المتقدمة` to its right; EN is title left, badge right.
  - AR button is full width; content centered as a group with arrow `←` to the **left** of label `شراء الخطة` (arrow x=152.7, label x=173.7 desktop; group centered). Use the shared Button `direction="rtl"` and verify this visual order.
  - This asymmetry (left-hugging title/features vs right-aligned period/price) is a verified Figma fact, not a mirroring assumption → D-MP4 for owner confirmation; provisional implementation follows Figma exactly.
- **Arabic typography:** Alexandria Black 34/28 lh 1.25 for plan names, 52/32 lh 1.25 section title; Readex Pro for body/labels with lh 1.65 and letter-spacing 0 (badge `موصى بها` lh 1.0 ls 0); price numbers Alexandria Black lh 1.0; buttons Readex Pro SemiBold 16/18 lh 1.65. Use card heights 750 desktop / 621 mobile and button height 62; avoid fixed heights that clip Arabic ascenders/descenders — allow natural growth/`min-height`.
- **Mixed content/bidi:** numbers `199`/`399`/`499` are Latin digits; keep them intact and ordered; `/شهريًا` slash must remain at the start (right) of the word as authored; `12 حصة`, `10 حصص`, `8 حصص` transcribed exactly; no Latin abbreviations inside Arabic except the digits. Price group gap 8, baseline aligned.
- **Shared Button in RTL:** `direction="rtl"` renders `←` per C1; confirm actual DOM/CSS places arrow left of label and group centered as verified, not inverted by inherited `dir`.
- **Drag gesture:** mobile/tablet carousel uses shared hook; RTL pointer moving left→right advances to next slide per approved hook semantics; snap alignment uses logical `start` (`scroll-snap-align: start`) so cards align to the inline-start edge; test touch/mouse/RTL at 390.
- **Motion in RTL:** card entrance stagger must respect AR visual/data order and avoid horizontal displacement that could clip Arabic content; no direction-specific transforms; reduced-motion static state.
- **Verification:** inspect AR Desktop 1440 and AR Mobile 390 separately in Dark and Light, at intermediate widths, including drag behavior and keyboard order.

---

## 10. Implementation notes

- **Files/structure:** new Membership section components under `src/components/membership/` — e.g., `membership-plans.tsx` (server component), optional `membership-plans-data.ts` (typed `en`/`ar` copy, prices, features), `membership-plans-carousel.tsx` (minimal `"use client"` island for horizontal drag via `useHorizontalDrag`; may also host the motion IntersectionObserver), `membership-plans.module.css`. Mount in the Membership page after the Hero (which composes `<Marquee variant="about">`). Route/mounting is D-MH5 in `membership-hero.md` (recommended `/[locale]/membership`); do not instantiate a new route inside this section's scope unless the task includes it.
- **Do NOT reuse Home Plans:** `src/components/home/plans.tsx`, `plans.module.css`, `plans-data.ts` represent Home's 4 plans with basic/pro/elite/student, billing toggle, computed yearly prices, `Choose …` labels, different features/description/eyebrow. Membership has 3 plans (BASIC 199 / ADVANCE 399 lime featured `RECOMMENDED` / PRO 499), no toggle, no yearly, `Buy plan` buttons, different features and AR names/order. Build Membership Plans from this handoff only; preserve Home untouched.
- **Semantic markup:** `<section aria-labelledby="…">` with one `<h2>` (the two-line title; keep accessible name as "Pick your plan." / "اختر خطتك." without splitting into two headings — e.g., line spans inside `h2` with a space or visually hidden space so screen readers don't read two separate headings), eyebrow as `<p>`; plan cards as an ordered/unordered list (`<ul>`/`<li>`) or `<article>` elements with `<h3>` plan names; price as a `<p>` group with visually hidden currency/period wording where helpful (accessible label may spell out currency; visible row uses the SVG glyph + number + `/ month` / `/شهريًا`); features as `<ul>` with decorative check SVG `aria-hidden="true"` and text; badge text present in DOM; Buy buttons real `<button type="button">`/shared `Button` controls with accessible names that include the plan (e.g., visible `Buy plan` + visually hidden/`aria-label` "BASIC plan" / Arabic equivalent) so repeated buttons are distinguishable.
- **Layout CSS:**
  - Section: `background: var(--bg-base); overflow: clip;` inner frame `max-width: 1440px; margin-inline: auto; padding: 120px clamp(40px, 5.55vw, 80px); display: flex; flex-direction: column; gap: 56px;` mobile `padding: 64px 20px; gap: 28px;`.
  - Header: single column max-width 720, `display: flex; flex-direction: column; gap: 14px;`; EN `align-items: flex-start; text-align: start;`, AR right aligned (`text-align: start` under RTL + align to inline-start/right; verify eyebrow right edge at x=645/720 desktop → padding-inline-start auto/`margin-inline-start: auto`); mobile row gap 24 as Figma (Col gap 14).
  - Cards row desktop: grid 3 equal columns, gap 24, align stretch; mobile/tablet: flex row, `overflow-x: auto`, `scroll-snap-type: x mandatory`, `gap: 14px` (mobile), cards `flex: 0 0 290px` (mobile), `scroll-snap-align: start`, `-webkit-overflow-scrolling: touch`, hide scrollbar visual (optional) while retaining keyboard/AT scrolling. Avoid `overflow: hidden` on the scroll container; `overflow-x: auto` only, with section `overflow: clip` preventing page scroll.
  - Card: `display: flex; flex-direction: column; border-radius: 28px; min-width: 0;` normal `background: var(--bg-surface); border: 1px solid var(--border-subtle); padding: 36px; gap: 20px;` (mobile `padding: 26px; gap: 16px;`), featured `background: var(--accent-lime); border: 0; padding: 48px 36px 48px 36px; gap: 20px;` (mobile `padding: 26px; gap: 16px;`). Because normal cards have a 1px border and featured does not, Figma inner content sits at x=37 vs x=36 desktop and x=27 vs x=26 mobile — using `box-sizing: border-box` plus matching padding gives the same 1px offset naturally; do not compensate with arbitrary margins unless verified in QA.
  - Card bottom alignment: spacer element `flex: 1 1 auto` (or button `margin-top: auto`) after features so buttons align to the card bottom in desktop rows and keep Figma button y positions/section heights; use `min-height` (720/750 desktop, 590/621 mobile) not fixed height clipping.
  - Price row: `display: flex; align-items: baseline; gap: 8px; flex-wrap: nowrap; min-width: 0;` EN DOM [Riyal, number, `/ month`]; AR DOM [number, Riyal, `/شهريًا`] under RTL flex yields visual left→right [suffix, Riyal, number] matching Figma; use logical structure/conditional locale markup (authored independently per locale, not mechanical mirroring). Exact AR style: suffix `dir="rtl"`/bdi to keep `/شهريًا` intact.
  - Feature rows: EN `[check][text]` from left edge (gap 12, align center); AR Figma geometry `[text][check]` anchored at left inner edge with text right-aligned inside its own box — implement per D-MP4 (default reproduce Figma: `display: flex; flex-direction: row; justify-content: flex-start; align-items: center; gap: 12px;` with the AR row's text box before the icon; EN row icon before text; AR row still starts at inline-start? Caution: `flex-start` under RTL with DOM [text, check] would place text at RIGHT. The verified Figma AR row group sits at the LEFT inner edge, so if reproducing Figma literally use physical `justify-content: flex-start` under `direction: ltr` row or explicit `order`/`direction: ltr` with right-aligned text boxes — document this intentional physical choice, see D-MP4. If D-MP4 option B is chosen, use logical RTL flow with text right-aligned and check to its left/right per owner choice.) This is the main RTL implementation nuance; verify against the verified AR coordinates.
  - Check icon: inline `<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">` with `<path transform="translate(3.8 5.6)" d="M0 3.75 L3.375 7.125 L10.5 0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />`; color via CSS `color: var(--accent-text)` normal / `#0c0c0c` featured (light normal uses `--accent-text` `#0052cc`; dark `#d3fe31`).
  - Divider: `<hr>` or `<div role="presentation">` height 1px; normal `background: var(--border-subtle)`, featured `background: rgb(13 13 13 / 0.2)` scoped locally as direct measurement.
  - Badge: pill span `border-radius: 999px; background: var(--accent-on-lime) or #0c0c0c; color: var(--accent-lime) or #d3fe31; padding: 5px 10px; font: Space Grotesk Medium 11px/1 ...` / AR Readex Pro Medium 11/1 ls 0.
  - Card title row: EN `[title][badge]` flex row gap 10 align center; AR `[badge][title]`? Visual Figma is badge left then title right; under RTL logical flow with DOM [title, badge] would put title right, badge left (matches Figma visual!). So using DOM [title, badge] and dir=rtl flex row gives title right / badge left — matching AR Figma (badge x36..106 left, title x116..289 right). But the row itself is left-anchored at x36 (not right-aligned) in Figma; see D-MP4. Ensure whichever implementation matches verified coordinates/owner decision.
  - Featured button: shared `Button variant="inverse"` (or local inverse styles) with `bg-inverse`/`text-inverse`; verify light theme flips to black bg/white text as specified.
- **Riyal rendering:** inspect existing approved Home Plans implementation for the local `/icons/saudi-riyal.svg` rendering and theme filters; reuse the same approach (e.g., `next/image` with `width/height` or CSS mask, non-destructive `filter: brightness(0)` for light normal cards and dark icon on featured). Keep accessible currency wording separate; never replace the visual glyph with text.
- **Buttons & destinations:** follow D-MP1. If buttons remain unbound per current scope, render them as accessible controls with no navigation (no dead links/fake routes); keep visible labels exact (`Buy plan` / `شراء الخطة`) and shared Button/arrow styles. If a Checkout route later exists, wire `<Link>`/`href` through the same Button API to the localized checkout route with the selected plan while preserving labels/styles; the Figma prototype destinations are listed in §6.2 for future wiring.
- **Motion implementation:** minimal client island + CSS per §6.3; visible-by-default fallback; `prefers-reduced-motion` static; observer cleanup on unmount; no new deps (GSAP/Framer not installed/approved). Avoid layout-shifting hidden states that would break scroll height; stagger cards in DOM/visual order.
- **Drag implementation details:** client carousel wrapper renders the cards row; on mobile (and optional tablet carousel) spread `dragHandlers` from `useHorizontalDrag(locale === "ar")` onto the scroll viewport; add `data-no-drag` or rely on hook's interactive guard so buttons/links remain clickable; use `isDragging` to toggle grabbing cursor/transition suppression; rely on hook's pointer capture cleanup (`pointerup`/`pointercancel`/`lostpointercapture`/`blur` already implemented there — do not duplicate). Native touch scrolling should remain enabled (`touch-action: pan-x pan-y`/`pan-y` appropriate per hook conventions; check hook's own CSS expectations). Do not implement custom drag logic or RTL scroll sign inversions.
- **Tokens/CSS conventions:** CSS Modules + semantic vars; scope locale overrides with `:global(html[lang="ar"])` and theme overrides with `:global(html[data-theme="light"])` only where tokens aren't already sufficient; note that light/dark colors above are token-mapped, so most should resolve automatically from `var(--…)`; the featured divider `#0d0d0d` @ 0.2 and radius/spacing measurements stay local.
- **Do not touch:** Hero/other sections, `src/components/design-system/marquee.tsx`, `use-horizontal-drag.ts` internals (reuse only; propose extension if a real gap is found), `Button` shared styles (extend safely if needed), Home Plans, shared shell/layout, `/[locale]/plans` placeholder, `globals.css` tokens, dependencies/config (`package.json` currently has no animation libraries). Preserve approved sections and uncommitted owner work.
- **Scope reminder:** implement sections one at a time after approval; report verification results honestly and do not start other pages/sections automatically.

---

## 11. Unresolved owner decisions

### D-MP1 — Buy plan button destinations / missing Checkout route
- **Verified facts:** all three buttons in all 8 variants prototype-navigate to matching Checkout frames (`4255:6149`, `6337`, `6505`, `6669`, `12714`, `12902`, `13070`, `13246`), but the repo has no Checkout route; `src/app/[locale]/plans/page.tsx` is a placeholder rendering Home Plans (not checkout). `AGENTS.md` §8 forbids inventing navigation/fake routes.
- **Options:** (A, recommended) Keep the three buttons visible, styled and keyboard-operable as callback-driven/unbound controls (no navigation, no dead links) until Checkout is scoped and approved; (B) Define and build a new localized Checkout route/page and wire buttons to it with plan selection (new scope/page beyond this research handoff); (C) Point buttons to the existing `/plans` placeholder (not recommended — it shows Home Plans, not Checkout).
- **Recommended:** A.
- **Provisional assumption:** A — buttons are real `<button>` controls with accessible names including plan name, no destination wired.
- **Impact if changed:** button element type/href wiring, selected-plan state/query, accessibility name; layout/visual unchanged. Future Checkout work needs its own research handoff.

### D-MP2 — Mobile carousel pagination/dots (none in C1 membership frames)
- **Verified facts:** mobile Plans is a 350px clipped horizontal row with 290px cards (content 898px, 46px peek); no dots/pagination nodes exist in any Mobile Plans frame. `AGENTS.md` §12 asks carousels to provide accessible labels/keyboard/drag/reduced-motion and mentions dots where provided; Home Plans/Trainers use dots.
- **Options:** (A, recommended) Match Figma: no dots; implement an accessible labelled carousel region (`role="group"`/`aria-label` e.g. "Membership plans"/Arabic), horizontal scroll + scroll snap, shared `useHorizontalDrag` pointer drag, keyboard-scrollable container (`tabIndex={0}` with visible focus) and tab-reachable card buttons, no autoplay; (B) Add 3 pagination dots (Home Plans pattern) with `aria-pressed`/descriptive labels and `scrollToInlineStart` navigation — new visual element not in C1 membership frames requiring design sign-off.
- **Recommended:** A (design fidelity) with full accessibility wrapper; if owner prefers dot parity with Home, choose B.
- **Provisional assumption:** A.
- **Impact if changed:** mobile UI adds dots/controls and active-slide tracking; desktop unaffected.

### D-MP3 — AR plan order and AR mobile carousel start position
- **Verified facts:** AR desktop row left→right = PRO (`الاحترافية`) · ADVANCE (`المتقدمة`, lime) · BASIC (`الأساسية`) → under RTL logical reading, BASIC is at inline-start/right and PRO at inline-end/left. AR mobile static frame uses the same geometry slots (PRO x=0, ADVANCE x=304, BASIC x=608) inside a 350px clipped viewport, so it visually shows PRO first at the left with ADVANCE peeking to the right. The shared drag hook normalizes RTL scroll so pointer left→right advances to the next slide; a natural RTL scroller starts at its inline-start (right) edge.
- **Options:** (A, recommended) Use the logical RTL order BASIC → ADVANCE → PRO so AR desktop matches Figma exactly (BASIC right · PRO left); on AR mobile the RTL scroller starts at inline-start (BASIC visible on the right, drag toward inline-end reveals ADVANCE then PRO) using the shared hook's RTL semantics — initial visible card differs from the static Figma mobile frame (which shows PRO at left); (B) Match both static Figma frames literally on mobile too by starting the AR mobile scroller at the inline-end side (PRO at left, overflow to the right), deviating from the natural RTL scroll start/shared-hook direction; (C) Treat AR card order as LTR geometry PRO → ADVANCE → BASIC on all viewports (matches both static frames literally but reverses RTL reading order and conflicts with the logical desktop order).
- **Recommended:** A (consistent RTL reading order + shared hook semantics; desktop pixel match, mobile behavior verified in RTL QA). If owner prioritizes literal static-frame match on mobile, choose B.
- **Provisional assumption:** A.
- **Impact if changed:** AR data/DOM order, mobile initial scroll position and which card is visible first in RTL, drag direction expectations; desktop layout could change under C.

### D-MP4 — AR card internal alignment (verified Figma asymmetry)
- **Verified facts:** In AR cards, the plan title and every feature row hug the card's **left** inner edge (title text box starts at x=37 desktop / x=27 mobile; feature rows start at the same left edge with the 18×18 check icon to the **right** of each Arabic label), while `شهري`, the price row, and nothing else are right-aligned to the right inner edge; featured title row is left-anchored with badge at left then title. EN cards are left-anchored with check left of text and badge right of title. This looks like a Figma mirroring artifact but is consistent across desktop/mobile and Dark/Light.
- **Options:** (A, recommended for C1 fidelity) Reproduce verified Figma coordinates/order exactly: left-anchored AR title/feature rows with check to the right of the text, right-aligned `شهري`/price row, left-anchored badge-then-title featured row; (B) Normalize AR cards to conventional RTL: right-align title/feature rows from the right inner edge with checks on the inline-start/right or left per standard RTL convention, keep price row right-aligned — deviates from C1 Figma; (C) Hybrid (e.g., right-align text but keep physical icon placement) — specify if chosen.
- **Recommended:** A pending owner visual confirmation (evidence-first; implementation can be isolated in CSS so switching to B is reversible).
- **Provisional assumption:** A.
- **Impact if changed:** AR card internal text/icon alignment and spacing only; no copy/data changes, desktop/mobile layout otherwise unchanged.

### D-MP5 — Plans motion treatment (Figma has no motion timelines)
- **Verified facts:** `get_motion_context` on all 8 Plans frames returned `nodes: []` — no Figma motion evidence. Owner rule (`AGENTS.md` §8) requires an intentional animation treatment anyway; GSAP/Framer are not installed and dependency additions need approval.
- **Options:** (A, recommended) Custom CSS/IntersectionObserver entrance once on scroll into view (header subtle rise/fade then staggered card rise/fade ~500–600ms ease-out, 60–100ms stagger, featured card slightly emphasized; subtle hover lift/border) + `prefers-reduced-motion` static fallback, no autoplay, no new deps; (B) Scroll-driven scrub/pinned sequence using GSAP ScrollTrigger (richer but requires new dependency approval and more QA/perf); (C) Ambient continuous animation (e.g., lime card pulse/shimmer) — more distracting, not recommended for pricing comparison clarity.
- **Recommended:** A.
- **Provisional assumption:** A.
- **Impact if changed:** motion code/dependencies/performance/reduced-motion behavior; layout/content unaffected.

---

## 12. Acceptance criteria

- [ ] **Scope/C1 only:** `02 Plans` uses only verified C1 membership frames/content; no C2/C3 nodes/copy/assets; no Home Plans reuse; shared shell untouched/not duplicated.
- [ ] **Exact content:** 3 plans with exact names/prices/features/badge/labels per §2.4 (BASIC 199, ADVANCE 399 lime + `RECOMMENDED`/`موصى بها`, PRO 499; EN & AR lists and order; `MONTHLY`/`شهري`; `/ month`/`/شهريًا`; `Buy plan`/`شراء الخطة`; no billing toggle, no yearly prices, no old prices).
- [ ] **Desktop EN 1440:** section padding 120/80, gap 56, header Col 720 left aligned, title 52/92% (`PICK YOUR` primary, `PLAN.` accent), 3-column cards gap 24/equal widths ≈411, heights 720, normal pad 36/gap 20/surface+border/radius 28, featured pad 48/36/lime/badge 113×21/title 34/92%, price 72px + Riyal 21×21 + `/ month`, divider, feature rows gap 12/step 43 with check 18×18 + text 15px, bottom-pinned buttons 59px lime (ADVANCE inverse `#fcfcfc`/`#0c0c0c` dark; flipped light), all token colors per §4.
- [ ] **Desktop AR 1440:** section 1440×~1211, header Col right aligned (eyebrow x=645, title `اختر`/`خطتك.` 52/125%), AR card geometry (750 tall, ADV featured pad 48/36, buttons 62, rows step 45, title 34/125%, `شهري`, `/شهريًا`, badge 70×21 `موصى بها`), card geometry/order per Figma (left→right PRO · ADVANCE · BASIC) and internal alignment per D-MP4, no clipping/overflow, all tokens/colors correct in Dark and Light.
- [ ] **Mobile EN 390:** 390×~838, padding 64/20, header gaps 24/14, title 32/92%, carousel row 350×590 with 290px cards gap 14, content width 898 (next-card peek ~46px), no dots unless D-MP2=B, card pad 26/gap 16, title 28/92%, price 56px, rows step 39, buttons 59px; no page-level horizontal scroll; vertical stack heights natural.
- [ ] **Mobile AR 390:** 390×~892, title 32/125% right aligned, carousel row 350×621 cards 290×621 gap 14, MSA copy exact (`الأساسية`/`المتقدمة`/`الاحترافية`, `شهري`, `/شهريًا`, `موصى بها`, `شراء الخطة`), AR card internals per D-MP4, buttons 62px, arrows left of label, no clipped Arabic glyphs; carousel drag/scroll behavior per D-MP3 and shared hook.
- [ ] **Theme:** every Dark/Light mapping in §4 verified in both locales/viewports; featured card lime + dark text + inverse button flip in Light; featured divider `#0d0d0d`@0.2; riyal icon color correct in every card/theme (native white, light-filtered dark, featured dark).
- [ ] **Assets:** only `public/icons/saudi-riyal.svg` reused for currency (never text-substituted visually; correct 21×21 rendering/theme treatment, decorative/alt handled); check icon matches verified vector path/stroke/caps and colors; arrow glyphs match; no external/Figma URLs; no missing requests; no new `public/` files required.
- [ ] **Components:** shared `Button` reused (or safely extended with documented reason) with verified typography/heights/radius/arrow; shared `useHorizontalDrag` reused for mobile/tablet dragging (no custom pointer/touch drag logic or RTL inversion; button clicks preserved; pointer-capture cleanup via hook; `isDragging` state; scroll-snap preserved); no duplicate/competing carousel implementations.
- [ ] **Interactions:** button behavior matches D-MP1 (no dead links/fake routes; accessible names distinguish plan buttons); keyboard tab order reaches every button; focus-visible lime outline preserved; carousel region has accessible label and keyboard scroll access; no console errors.
- [ ] **Motion:** intentional section-appropriate motion implemented per D-MP5 (header + staggered cards; visible default fallback if JS/observer fails); `prefers-reduced-motion: reduce` shows static usable content; hover transition subtle; observer/listeners/timers cleaned up on unmount; no new animation dependency; motion verified in EN/AR and desktop/mobile.
- [ ] **RTL:** AR section right-aligned; logical CSS for container direction; AR card order/start and internal alignment verified against §9 and D-MP3/D-MP4 decisions; `/شهريًا` slash intact and price order correct; `199`/`399`/`499` bidi-stable; Arabic fonts line-heights 1.25/1.65/1.0, no italic/uppercase/negative tracking; carousel RTL drag direction (left→right advances next) matches shared hook; no mirrored-English assumption.
- [ ] **Responsive:** tested at 320/360/375/390/414/430/768/820/1024/1100/1280/1366/1440/1920/2560 in EN/AR × Dark/Light as scheduled; no horizontal page overflow, overlap, clipped text, or hidden controls; tablet carousel/grid derivation preserves hierarchy; wide screens centered max-width 1440.
- [ ] **Verification commands:** `npm run lint`, `npx tsc --noEmit`, `npm run build` run and exact results reported (record environment failures honestly); actual browser/visual verification at Desktop/Mobile/tablet/wide widths across EN/AR, Dark/Light, RTL ordering, drag behavior/cleanup, animation + reduced-motion, shared shell presence once, no Marquee duplication, console errors, assets/proportions; final report separates completed work from remaining owner decisions and waits for explicit owner approval before any next section.


