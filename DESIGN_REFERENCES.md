# ANAN Gym · Design References

## Source of truth

- Official C1 Figma file: [Anan Gym Landing Concepts — After changes](https://www.figma.com/design/ey0NSc6JhioBxCabm4aXux/Anan-Gym-Landing-Concepts---After-changes--)
- Concept 1 Design System root: [node 22:2](https://www.figma.com/design/ey0NSc6JhioBxCabm4aXux/Anan-Gym-Landing-Concepts---After-changes--?node-id=22-2)
- C1 Hi-Fi EN page ID: `2:11`; C1 Hi-Fi AR page ID: `2:12`.
- C1 design tokens: Color collection `21:2`; Type collection `21:19`; Radius & Space collection `21:23`.

## Inspected C1 nodes

## Home Hero · C1

Official source: [Anan Gym Landing Concepts — After changes](https://www.figma.com/design/ey0NSc6JhioBxCabm4aXux/Anan-Gym-Landing-Concepts---After-changes--). Only Concept 1 was used.

| Locale / viewport / theme | Hi-Fi frame | Hero node | Verified frame size |
| --- | --- | --- | --- |
| EN desktop dark | `23:2` | `23:28` | 1440×680 |
| EN desktop light | `46:1029` | `46:1041` | 1440×680 |
| EN mobile dark | `29:102` | `29:123` | 390×804 |
| EN mobile light | `61:3272` | `61:3289` | 390×804 |
| AR desktop dark | `34:2` | `34:19` | 1440×680 |
| AR desktop light | `46:2667` | `46:2679` | 1440×680 |
| AR mobile dark | `34:586` | `34:597` | 390×834 |
| AR mobile light | `61:4282` | `61:4299` | 390×834 |

- Desktop image layer: EN `23:36` / Light `46:1047`, x=380, 1060×900; AR `34:25` / Light `46:2685`, x=0, 1060×900. Mobile image: EN `29:124` at x=-130, 560×420; AR `34:598` at x=-40, 560×420.
- Project asset mapping: one shared local `public/images/home/hero.webp` source is used across these locale/viewport frames; responsive frame geometry and `object-fit: cover` handle the crops.
- Screenshots and structured contexts were retrieved for EN and AR desktop/mobile, in both theme variants. `get_variable_defs` on dark and light Hero selections returns the same effective Hero colors: `bg/base #0c0c0c`, `accent/text #d3fe31`, `text/primary #fcfcfc`, `text/secondary #b5b5b5`, `text/muted #8a8a8a`, `border/subtle #2a2a2a`. Hero remains dark in both theme variants; implementation scopes these values to Hero, leaving the approved Navbar theme-aware.
- EN heading: Archivo Black Italic, 112px / .88 desktop and 66px mobile. AR: Alexandria Black, 72px / 1.18 desktop and 43px mobile. EN body: Roboto 20px desktop / 16px mobile. AR body: Readex Pro 18px desktop / 16px mobile. Copy and placement come from the Hi-Fi nodes above.
- Direct measurements: desktop content margins 80px; EN headline/body/actions at x=72, y=361, y=445; AR content right edge x=1360 and headline/body/actions at y=66/334/412. Stats start x=820/y=445 (EN), x=232/y=412 (AR). Mobile body/actions margins 24px; EN title x=18/y=260; AR title right edge 366/y=282. Hero heights are 804px (EN) and 834px (AR). These are frame/layer measurements, not shared variables.
- Desktop screenshots include 240px guide lines, but no `layoutGrids` definition. Image effects are direct layer styles: brand tint uses `accent/text` at 55% with Color blend; black match uses `bg/base` with Lighten blend; desktop horizontal/bottom fades and mobile vertical fade are gradients. The second heading line has transparent fill and an outline in screenshots; its stroke width was not explicitly surfaced in text metadata.
- Prototype Hero flow frames inspected: EN desktop `56:2928` / light `56:3440`; AR desktop `56:3952` / light `56:4464`; EN mobile `61:6276` / light `61:6496`; AR mobile `61:6716` / light `61:6936`. Recursive `get_motion_context` returned empty `nodes` for all eight. No Hero animation/keyframes were available. Prototype context did not expose CTA destinations; CTA buttons remain unbound pending approved action/route behavior.

| Section | Figma node | Use |
| --- | --- | --- |
| C1 Design System canvas | `22:2` | Source hierarchy and visual cross-check |
| Logo | `22:9` | Official-logo placeholder dimensions and description |
| Button variants | `22:29` | Primary/Outline/Inverse, LTR/RTL properties |
| Color Tokens | `22:30` (swatches under `22:32`) | Semantic swatch names and theme bindings |
| Type Scale | `22:81` | Display/body/label specimens |
| Interactive Components | `42:2` | Interactive component section structure |
| Social button | `42:32` | Social platform variants and icon slot |
| Navigation item | `42:45` | Default/Hover/Active styles |
| Navigation set | `42:239` | EN/AR and active-destination options |
| WhatsApp button | `42:33` | Floating contact control geometry/effect |
| EN marquee | `42:609` | English bands, text, and A/B frames |
| AR marquee | `101:916` | Arabic bands, text, and A/B frames |
| Saudi Riyal glyph | `30:2` | Icon size |

The Hi-Fi references use C1-only desktop/mobile frames in EN and AR; their frame IDs used to confirm responsive type and theme assignment are `23:2`, `46:1029`, `29:102`, `61:3272` (EN) and `34:2`, `46:2667`, `34:586`, `61:4282` (AR). The selected node URL and all Figma page/frame references are for Concept 1 only.

## C1 Navbar / Header

The implementation uses the top-of-page `00 Header` nodes from the first Hi-Fi frame for each locale, breakpoint, and theme. All eight variants are nested in the listed frames; the component node and its screenshot/context were inspected individually:

| Variant | Hi-Fi frame | Header node | Size |
| --- | --- | --- | --- |
| EN desktop dark | `23:2` | `23:3` | 1440×96 |
| EN desktop light | `46:1029` | `46:1030` | 1440×96 |
| EN mobile dark | `29:102` | `29:106` | 390×64 |
| EN mobile light | `61:3272` | `61:3275` | 390×64 |
| AR desktop dark | `34:2` | `34:3` | 1440×96 |
| AR desktop light | `46:2667` | `46:2668` | 1440×96 |
| AR mobile dark | `34:586` | `34:590` | 390×64 |
| AR mobile light | `61:4282` | `61:4285` | 390×64 |

- Desktop logo slot: 159×48 at 80px from the locale-leading edge; mobile logo slot: 119.25×36 with 20px outer inset. Both use the official-logo placeholder (`22:9`).
- Desktop header has a 1px `border/subtle` bottom edge at y=95. The centered Nav component set is `42:239` (desktop EN width about 359px; AR about 424px; item gap 36px). Navigation items come from `42:45`, 16px EN Roboto Medium / AR Readex Pro Medium, with 6px label-indicator gap and a 3px active underline. Hi-Fi labels: EN Classes, Trainers, Plans, App, FAQ; AR الكلاسات، المدربون، الباقات، التطبيق، الأسئلة.
- EN desktop action group: language, theme toggle (36×36), Log in, and 124×55 Join now primary button with no arrow; gaps are 24px. AR desktop presents the mirrored order, with a 139×56 اشترك الآن button, دخول, theme control, and EN language control.
- Mobile controls are 40×40 except the language pill (EN specimen 62px wide; AR 49px), with 6px gaps. The header action order mirrors for RTL. The menu trigger is 40×40 with a 1px `border/strong` edge and three 18×2 bars.
- Prototype mobile menu source frames: EN dark `48:235`, AR dark `48:508`, EN light `61:6157`, AR light `61:6217`. These show a full-screen base surface, logo placeholder, 44×44 close control, six numbered rows, and CTA/Log in buttons. EN row height 73px / Archivo Black Italic 34px; AR row height 62px / Alexandria Black 25px. C1 menu labels: EN Services, Classes, Trainers, Plans, App, FAQ; AR الخدمات، الكلاسات، المدربون، الباقات، التطبيق، الأسئلة. Theme accent for row numbers follows `accent/text`.
- Sitemap source `14:2` specifies one landing page with anchored sections and a sticky header. Mapped destinations: Services/الخدمات → `#about`; Classes/الكلاسات → `#classes`; Trainers/المدربون → `#trainers`; Plans/الباقات → `#plans`; App/التطبيق → `#app`; FAQ/الأسئلة → `#faq`. The mobile menu includes Services; desktop nav uses the five values from Nav set `42:239`.
- Sitemap text says Log in, Checkout, and Free trial open as their own screens, but it does not provide URL paths for those screens. Navbar login and join actions therefore accept callbacks; destination pages/routes remain outside this Header task.
- Prototype frames identify the menu and auth overlay screens, but the Figma metadata exposed here did not include transition timing/easing. The menu uses a short CSS open/close transition and respects reduced-motion.
- Theme, account, and close controls use Lucide React icons. The user-supplied dark logo mark is used with the stacked text `ANAN` / `SUSTAINABILITY`; the mark is inverted in Dark theme. No wordmark SVG or temporary Figma URL is used.

## Home Marquee + Services · C1

Only Concept 1 was used. Hi-Fi page IDs are EN 2:11 and AR 2:12; the C1 Design System Marquee sources are EN 42:609 and AR 101:916.

### Hi-Fi reference frames

| Locale / viewport / theme | Page frame | Marquee instance | Services frame | Services node size |
| --- | --- | --- | --- | --- |
| EN desktop dark | 23:2 | 45:303 | 24:15 | 1440×1573 |
| EN desktop light | 46:1029 | 46:1075 | 46:1076 | 1440×1573 |
| EN mobile dark | 29:102 | 45:447 | 29:166 | 390×1083 |
| EN mobile light | 61:3272 | 61:3301 | 61:3302 | 390×1083 |
| AR desktop dark | 34:2 | 46:257 | 34:109 | 1440×1432.54 |
| AR desktop light | 46:2667 | 46:2713 | 46:2714 | 1440×1432.54 |
| AR mobile dark | 34:586 | 46:401 | 34:636 | 390×1074.32 |
| AR mobile light | 61:4282 | 61:4311 | 61:4312 | 390×1074.32 |

Marquee viewport sizes: desktop 1440×150, mobile 390×90. Hi-Fi text, layout, and theme variants were inspected via Figma MCP. The Marquee get_motion_context calls returned nodes: [], so the Figma export did not provide timing/keyframes. Existing C1 CSS motion is retained (blue band 34s, lime band 30s); these durations are project CSS values, not extracted Figma timeline values. Reduced-motion turns off these animations. RTL reverses the text band motion.

### Services direct measurements and styles

| Property | EN desktop | EN mobile | AR desktop | AR mobile | Source |
| --- | --- | --- | --- | --- | --- |
| Section size | 1440×1573 | 390×1083 | 1440×1432.54 | 390×1074.32 | Section nodes above |
| Page inset | 80px | 24px | 80px | 24px | Services frame/layout nodes |
| Card grid | 3 columns; 400px card width, 40px column gap | 2 columns; 164px card width, 14px gap | 3 columns; 400px cards | 2 columns; 164px cards | Card node geometry |
| Card image frame | 400×300 | 164×156 | 400×300 | 164×156 | Image child layers |
| Card corner radius | 20px | 14px | 20px | 14px | Card frames |
| Card border | 1px, white at 7% | 1px, white at 7% | 1px, white at 7% | 1px, white at 7% | Dark card frame styles |
| Light card surface | White with shadow 0 10px 30px rgba(13,13,26,.1) | Same | White with same shadow | Same | Light card frames |

Dark frame values returned by get_variable_defs on EN 24:15 / AR 34:109: bg/base #0c0c0c, text/primary #fcfcfc, text/secondary #b5b5b5, accent/text #d3fe31; EN display Archivo Black Italic and body Roboto; AR display Alexandria Black and body Readex Pro. Light frame values returned on EN 46:1076 / AR 46:2714: bg/base #f4f4f1, text/primary #0c0c0c, text/secondary #4a4a4a, accent/text #0052cc, with the same locale font pairs. Card dark fill #171717, card light fill white and shadow are direct layer treatments, not separate variables. Existing shared tokens supply theme changes; section backgrounds use bg/base.

Desktop EN heading: Archivo Black Italic, 104px, .88 line height, at x≈74; first line WHAT WE, second OFFER. in accent text. Its eyebrow is Space Grotesk Medium, 14px. Description is Roboto Regular, 19px / 1.5. Desktop cards are 400×479px; image 400×300px; title Roboto Bold 22px / 1.5; description Roboto Regular 16px / 1.5; amount 30px and label 13px Space Grotesk Medium. The desktop CTA is Outline, 210×60px, Explore services.

Mobile EN heading is 44px Archivo Black Italic / .88. The mobile intro uses 16px Roboto / 1.5 and shorter copy; the desktop CTA is not shown. Cards are two columns with 164×156px image frames, 17px title, and 15px amount. Descriptions are not shown within mobile cards.

Desktop AR heading: Alexandria Black, 62px / 1.18; eyebrow Readex Pro Medium 14px; description Readex Pro Regular 19px / 1.5. Cards are 400×446px, with 18px Readex Pro Bold title and 16px Readex Pro Regular description. Desktop CTA is Outline, اكتشف الخدمات, shown on the left side of the header. Mobile AR heading is 29px Alexandria Black / 1.18; intro is 16px Readex Pro / 1.5; titles are 17px Readex Pro Bold; card descriptions and CTA are hidden. RTL layouts place the first card on the right.

Observed section copy and card labels are encoded in src/components/home/services.tsx. Arabic copy is independently authored, not mirrored from English. Card prices in Figma use the Saudi Riyal glyph 30:2 (16px desktop, 13px mobile). The implementation uses only public/icons/saudi-riyal.svg for this glyph. Its supplied path has a white stroke; the light theme applies a black filter so it remains visible against the light card surface. Six photography files are still missing and are enumerated with exact local paths in ASSETS_NEEDED.md; Figma's temporary asset URLs are not used. The explicit project image rule is object-fit: cover; object-position: center top on each actual image element.

### Prototype inspection

Service-flow section roots were checked with recursive get_motion_context: EN desktop dark/light 56:2962 / 56:3474, EN mobile dark/light 61:6289 / 61:6509, AR desktop dark/light 56:3986 / 56:4498, and AR mobile dark/light 61:6729 / 61:6949; all returned nodes: []. No documented motion timeline or transition behavior was available from those queries. CTA targets/interactions were not exposed in the frame data, so this implementation does not invent navigation actions. Desktop CTA remains a button without a destination.

## Evidence notes

- Structured node contexts provide layer names, node IDs, dimensions, properties, and component examples. Variable values are from Figma variable definitions. The screenshot of node `22:2` was used only as a visual cross-check.
- The root design-system context exceeded the MCP response size and returned sparse metadata. Component and section nodes were queried separately for high-fidelity context.
- Some variable aliases above are semantic interpretations from Figma's own names and inspected component bindings; direct effects and geometric values are labeled as direct measurements in `DESIGN_SYSTEM.md`.
- No screenshots or temporary Figma asset URLs are included in project code.

## Home Classes · C1

Only Concept 1 was inspected. Structured Figma MCP contexts and variable definitions were queried individually for Classes in each locale, theme, and viewport. Hi-Fi section references:

| Variant | Classes section node | Size |
| --- | --- | --- |
| EN desktop Dark | `24:51` | 1440×1560 |
| EN desktop Light | `46:1110` | 1440×1560 |
| EN mobile Dark | `29:190` | 390×1026 |
| EN mobile Light | `61:3326` | 390×1026 |
| AR desktop Dark | `34:143` | 1440×1433 |
| AR desktop Light | `46:2748` | 1440×1433 |
| AR mobile Dark | `34:660` | 390×1003.32 |
| AR mobile Light | `61:4336` | 390×1003.32 |

The class-flow Prototype section nodes checked for motion context were EN desktop dark/light `56:2996` / `56:3508`, AR desktop `56:4020` / `56:4532`, EN mobile `61:6313` / `61:6533`, and AR mobile `61:6753` / `61:6973`. Recursive `get_motion_context` returned `nodes: []` for each; no exported timeline, easing, or action destination was available. Added section motion is therefore CSS interaction behavior, not a Figma-specified animation.

### Verified layout and content

- Desktop cards: 460px tall, 20px gap and 20px radius. Inactive cards 210px wide; the open HIIT card 602px. The selected card has a 3px lime edge; card photography fills the frame. Selection/default in the rendered section starts on HIIT. Card content and details are taken from card labels in the frames: Boxing / 45 MIN · ALL LEVELS; HIIT / 30 MIN · INTERMEDIATE; Cycle / 45 MIN · ALL LEVELS; Strength / 60 MIN · BEGINNER+. Arabic labels and details are separately recorded in `classes-data.ts`.
- Mobile card viewport is 390×416 with 250×340 card windows, 12px gap, and four navigation dots. The mobile carousel is horizontal and uses snap points. Figma mobile variant shows the first three schedule entries.
- EN desktop header uses Archivo Black Italic, 104px/.88; eyebrow Space Grotesk Medium 14px; summary Roboto 19px/1.5. AR desktop title uses Alexandria Black 62px/1.18, eyebrow Readex Pro Medium 14px, summary Readex Pro 19px/1.5. EN mobile heading uses Archivo Black Italic 41px/.88; AR mobile Alexandria Black 29px/1.18. Mobile variants do not show the summary paragraph.
- EN and AR copy is transcribed from their respective frames rather than directionally mirroring one locale. The Figma color definitions on these frames return Dark `bg/base #0c0c0c`, `text/primary #fcfcfc`, `text/secondary #b5b5b5`, `text/muted #8a8a8a`, `accent/text #d3fe31`, `accent/lime #d3fe31`, and Light `bg/base #f4f4f1`, primary `#0c0c0c`, secondary `#4a4a4a`, muted `#6b6b6b`, `accent/text #0052cc`, `accent/lime #d3fe31`. EN fonts are Archivo Black Italic/Roboto; AR fonts are Alexandria Black/Readex Pro. Card photo overlay, white card text, and lime outline are direct frame styles.
- Sunday is the only day with schedule rows in the inspected design: 06:00 Morning HIIT (Omar, 4 spots), 07:30 Strength Basics (Saad, 8 spots), 18:00 Boxing (Faisal, 2 spots), 20:00 Cycle Night (Saad, full/waitlist). Arabic content is independently transcribed. The weekday selector shows dates 06–12, but no Mon–Sat class data was surfaced. The mobile frame contains only the first three Sunday entries.
- Schedule day tabs, times, class names, coaches, availability, and booking labels are present. Prototype data provided no booking route or reservation behavior; booking and waitlist buttons are UI only pending a destination/behavior specification.
- Card image windows are 210×460px inactive and 602×460px active on desktop, and 250×340px on mobile. Each source path and asset requirements are listed in `ASSETS_NEEDED.md`. Each actual `next/image` element applies cover with top-center positioning.
- Direct measurements above are frame/layer measurements, not variable tokens; the exact node IDs in the table are their source. No screenshot was requested or retrieved for this task under the project-wide prohibition on screenshots. This extraction uses structured Figma MCP node context and variables.

## Home Trainers + Plans · C1

Only Concept 1 was used. Hi-Fi section references queried individually through Figma MCP:

| Locale / viewport / theme | Trainers node | Plans node |
| --- | --- | --- |
| EN desktop dark | `25:27` | `25:53` |
| EN desktop light | `46:1176` | `46:1222` |
| EN mobile dark | `29:247` | `31:128` |
| EN mobile light | `61:3362` | `61:3367` |
| AR desktop dark | `34:209` | `34:235` |
| AR desktop light | `46:2814` | `46:2860` |
| AR mobile dark | `34:711` | `34:727` |
| AR mobile light | `61:4372` | `61:4377` |

The Figma component instances use the term `Coaches` / `Coach card` for the five profile cards nested within the page section named `04 Trainers` / `04 — المدربون`. They are the same component content and have been implemented under the site's Trainers section and `#trainers` anchor.

### Trainers component and content

- Desktop carousel instances: EN `111:2008`, AR `112:2283`; five profile cards at 408×520px, with 28px gaps. Mobile instances: EN `61:1122`, AR `61:2682`; five 260×360px cards, 12px gap, and five pagination dots. The source layout includes an experience badge, full-height photo and lower dark gradient, name, and role. Page section frame: EN 1440×1160 desktop / 390×658 mobile; AR 1440×1061 desktop / 390×635.32 mobile.
- Verified profiles (EN name / role / experience; AR name / role / experience): Faisal Al-Harbi / Boxing & conditioning / 9 years; فيصل الحربي / ملاكمة ولياقة / خبرة 9 سنوات. Saad Al-Otaibi / Strength & cycling / 7 years; سعد العتيبي / قوة ودراجات / خبرة 7 سنوات. Omar Haddad / HIIT & functional / 6 years; عمر حداد / HIIT وتمارين وظيفية / خبرة 6 سنوات. Majed Al-Shehri / Boxing & MMA / 11 years; ماجد الشهري / ملاكمة وفنون قتالية / خبرة 11 سنة. Yousef Al-Dosari / Mobility & stretching / 5 years; يوسف الدوسري / مرونة وإطالة / خبرة 5 سنوات.
- Desktop titles: EN Archivo Black Italic; AR Alexandria Black. Body/roles use Roboto EN and Readex Pro AR. Colors use shared C1 theme variables; card text and gradient treatments are direct Figma layer styles. Each profile image path and exact card window is listed in `ASSETS_NEEDED.md`.

### Plans component and content

- Desktop carousel: EN `111:1598`, AR `112:1789`, four 408px-wide cards with 28px gap. Pro is the highlighted card. Mobile: EN `61:1603`, AR `61:3163`, four cards 306px wide with 12px gap; Pro is the first highlighted card. Page section frames: EN 1440×1220 desktop / 390×904 mobile; AR 1440×1138.54 desktop / 390×877.32 mobile.
- C1 plan data is recorded in the localized plan component: Basic/أساسية 199, Pro/برو 299, Elite/النخبة 449, and Student/طلاب 149, each monthly in the source variant. All feature labels, highlighted Pro state, and Choose/اختر CTAs come from the carousel contexts. The billing control labels Monthly/Yearly and −15% (شهري/سنوي وخصم 15%). The exact annual displayed price formatting is an implementation calculation from the source monthly amounts and stated discount; Figma did not expose a separate annual amount in the inspected variant.
- English includes the four lower perks: no joining fee, no long-term contract, freeze up to 30 days, and Mada/Visa/Apple Pay. Arabic has the same four claims in localized text. No Plans photography is used.
- C1 theme variables on EN dark/light frames use the global Light/Dark palette; Arabic frames use the same palette with Alexandria/Readex Pro families. Card surface, highlighted fill, and typography measurements are direct layer values, not token variables.
- Prototype section roots checked recursively for motion: desktop EN dark/light `56:3062` / `56:3574`, desktop AR `56:4086` / `56:4598`, mobile EN `61:6349` / `61:6569`, mobile AR `61:6789` / `61:7009`. `get_motion_context` returned empty node lists for these section roots; no named timeline or CTA destination was available. Implemented carousel drag/hover transitions are UI behavior and are not represented as exported Figma keyframes.
- No screenshot was retrieved for this correction task. Page and component structure/content use Figma MCP metadata, design contexts, and variable definitions; no C2/C3 references were used.

## Home App, Reviews, FAQ, Global CTA and Footer · C1

Only Concept 1 was queried through Figma MCP. `get_design_context` was called separately for each listed node, including all English/Arabic, desktop/mobile, and dark/light variants:

| Locale / viewport / theme | App | Reviews | FAQ | CTA | Footer |
| --- | --- | --- | --- | --- | --- |
| EN desktop dark | `26:33` | `26:118` | `28:36` | `28:77` | `28:90` |
| EN desktop light | `46:1341` | `46:1426` | `46:1451` | `46:1489` | `46:1498` |
| EN mobile dark | `31:194` | `31:233` | `31:245` | `31:279` | `31:291` |
| EN mobile light | `61:3378` | `61:3417` | `61:3429` | `61:3461` | `61:3469` |
| AR desktop dark | `34:330` | `34:415` | `34:440` | `34:478` | `34:487` |
| AR desktop light | `46:2979` | `46:3064` | `46:3089` | `46:3127` | `46:3136` |
| AR mobile dark | `34:787` | `34:826` | `34:838` | `34:870` | `34:878` |
| AR mobile light | `61:4388` | `61:4427` | `61:4439` | `61:4471` | `61:4479` |

### Extracted section details and source limitations

- **App:** Structured UI reproduces the phone mockup; Figma has no separate photographic app asset. EN desktop frame is 1440×1000 with four-line 104px display title; mobile 390×803 with two-line 32px title and a 260×420 phone. AR desktop frame is 1440×838.46, Alexandria 53px / 1.18; mobile 390×789.6 with 24px title and the same phone size. Desktop EN phone is 360×740, right aligned and rotated +4°; desktop AR phone is left aligned and rotated −4°. The three benefit labels, phone labels, and screen UI are transcribed from each language's contexts. Figma interactions/motion are absent from the retrieved motion data.
- **Reviews:** EN desktop is 1440×880 with 104px display heading and 408×394 cards; AR desktop is 1440×798.54 with 62px Arabic heading. EN mobile is 390×520 and AR mobile 390×497.32; horizontal cards are 342×246 with 18px spacing. Rating is 4.9 / 380+ reviews. Five desktop reviews are present; mobile frame exposes four. Mobile Yazeed quote differs from the desktop text and has a separate string. Carousel is identified as swipeable; no prototype timeline or autoplay specification was returned.
- **FAQ:** EN desktop frame 1440×1211, AR desktop 1440×1129.54; mobile EN 390×763 and AR 390×728.32. Six desktop questions and five mobile questions. Only the first answer is actually present in inspected EN/AR layouts (the mobile wording is slightly shorter). Remaining five answer contents are absent and are not supplied in the implementation; those rows do not open.
- **Global CTA:** Displayed with the dark treatment in all inspected theme variants, over a photographic background. EN desktop title is 124px and mobile title 34px; AR desktop title is 74px and mobile 27px. The desktop CTA Figma frame sizes differ by locale (EN 1440×820; AR root 1440×710.26 while its background layer is 820px high); mobile roots likewise differ (EN 390×560; AR 390×528.32 while background is 560px). The join/free-trial button labels are present, but their actual destinations were not exposed by the retrieved contexts or Prototype motion.
- **Footer:** EN/AR desktop frame 1440×560 and mobile 390×632. Desktop has Brand, Visit, Contact, Explore columns; mobile stacks content and omits Explore. Social/payment marks appear as vector artwork. The source does not expose actual social profile URLs or legal document destinations; those controls are rendered without fabricated destinations. The existing local C1 brand mark is reused.
- **Prototype/motion:** Prototype page `48:2` and the relevant App/Reviews/FAQ/CTA/Footer section roots were inspected. Recursive `get_motion_context` returned empty node lists; no keyframe timelines, destination URLs, or additional interaction rules were retrievable. The review carousel swipe and first FAQ row toggle are supported by the visible component treatment; no other unsupported behavior was inferred.
- **Variables:** CTA node variable definitions resolve to the same dark text/surface and lime values in the inspected Light and Dark selections; this confirms the CTA is intentionally dark across page themes. Other sections use the project C1 theme variables where they are bound; direct dimensions and typography are layer properties, not variables.
- **Visual evidence:** Screenshot retrieval was skipped because the permanent project rule prohibits screenshots and browser visual sessions unless explicitly requested. Comparison was therefore limited to the structured Figma MCP contexts, node metadata, and variable definitions.
