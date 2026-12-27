# C1 Blog Post — Article Section (Article + Sidebar) Research Handoff

**Status:** Research complete — ready for implementation pending owner decisions in §11
**Mode:** RESEARCH ONLY (no source, route, or Figma changes made)
**Target:** C1 Blog Post page — `02 Article` section (long-form Article column + Sidebar)
**Concept:** C1 only (C2/C3 never inspected, referenced, or used)

---

## 1. Scope and exact Figma node IDs

**Official Figma file:** `ey0NSc6JhioBxCabm4aXux` — *Anan Gym Landing Concepts — After changes*

**Pages:** C1 · Hi-Fi EN (`2:11`), C1 · Hi-Fi AR (`2:12`), and duplicate `C1 · Prototype` frames for verified interactions/motion.

### 1.1 In scope

- `02 Article` section of the individual Blog Post page in **EN + AR**, **Desktop 1440 + Mobile 390**, **Dark + Light**: Article column (image, meta chips, title, pull quote, body paragraphs, divider, share/copy-link row, back link + next-post card) and Sidebar (search, categories, recent posts).
- Exact copy, layout, typography, theme mapping, RTL behavior, responsive plan, asset reuse, accessibility, and Implementer-owned motion direction.

### 1.2 Out of scope

- `01 Hero` and the shared Marquee inside Hero — covered by `research/blog/blog-post-hero.md`. Article contains no Marquee.
- Blog listing page (`Inner · EN · Blog` / AR) and existing `research/blog/blog-hero.md`, `research/blog/blog-posts.md` — do not overwrite or mix handoffs.
- `00 Header` (Navbar), `09 Final CTA` (GlobalCTA), `10 Footer` (SiteFooter) — shared shell mounted once in `src/app/[locale]/layout.tsx`; never recreated here.
- Any route, slug, CMS/data source, search backend, clipboard implementation file, or page file. No source/config changes are made by this research task.

### 1.3 Frame table

| Locale / viewport / theme | Parent page frame | `02 Article` node | Section size | Position in page |
| --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:55764` (1440×3259) | `4303:55817` | 1440×1423 | y=683–2106 (Hero 99–683; CTA 2106–2693; Footer 2693–3259) |
| EN Desktop Light | `4303:55954` (1440×3259) | `4303:56007` | 1440×1423 | same stack |
| EN Mobile Dark | `4303:56144` (390×3802.8) | `4303:56175` | 390×1818 | y=611–2429 (Hero 118–611; CTA 2429–2859; Footer 2859–3802.8) |
| EN Mobile Light | `4303:56313` (390×3802.8) | `4303:56344` | 390×1818 | same stack |
| AR Desktop Dark | `4303:73381` (1440×3348) | `4303:73434` | 1440×1446 | y=685–2131 (Hero 101–685; CTA 2131–2766; Footer 2766–3348) |
| AR Desktop Light | `4303:73571` (1440×3348) | `4303:73624` | 1440×1446 | same stack |
| AR Mobile Dark | `4303:73761` (390×3823) | `4303:73792` | 390×1736 | y=644–2380 (Hero 118–644; CTA 2380–2821; Footer 2821–3823) |
| AR Mobile Light | `4303:73930` (390×3823) | `4303:73961` | 390×1736 | same stack |

**Prototype duplicates on `C1 · Prototype`:**
- EN section root `4252:8983` — Desktop Dark `4252:8984`, Desktop Light `4252:9200`, Mobile Dark `4252:9396`, Mobile Light `4252:9592`.
- AR section root `4252:11718` — Desktop Dark `4252:11719`, Desktop Light `4252:11935`, Mobile Dark `4252:12131`, Mobile Light `4252:12339`.
- The Article region inside all prototype duplicates has **zero reactions** (verified; see §6.2).

### 1.4 Internal structure and exact node IDs

**EN Desktop Dark — Section `4303:55817` (1440×1423):**

- Layout `4303:55818` — 1280×1183 at (80, 120), HORIZONTAL, gap 56
  - Article `4303:55819` — 844×1183 at x=0 (inline-start, left), VERTICAL, gap 28
    - Image `4303:55820` — 844×460, radius 32
    - Meta row `4303:55821` — 381×36 at y=488, gap 10
      - Chip `4303:55822` — 134×34: `MENTAL HEALTH` `4303:55823` (lime fill, radius 999)
      - Date pill `4303:55824` — 119×36, radius 999: icon/calendar `4303:55825` (vectors `4303:55826`, `4303:55827`) + `07 Dec 2026` `4303:55828`
      - Read-time pill `4303:55829` — 108×36, radius 999: icon/clock `4303:55830` (vectors `4303:55831`, `4303:55832`) + `1 min read` `4303:55833`
    - Title `4303:55834` — 844×88 at y=552: `Benefits of Daily Exercise for Mental Health`
    - Quote `4303:55835` — 844×99 at y=668: Rectangle bar `4303:55836` (4×99, radius 2) + text `4303:55837` (820×99, x=24)
    - Body paragraph 1 `4303:55838` — 844×52 at y=795
    - Body paragraph 2 `4303:55839` — 844×52 at y=875
    - Divider `4303:55840` — 844×1 at y=955
    - Share row `4303:55841` — 180×43 at y=984: `SHARE` `4303:55842` + outlined button `4303:55843` 117×43 (icon/link `4303:55844` with vector `4303:55845` + `Copy link` `4303:55846`)
    - Bottom row `4303:55847` — 844×128 at y=1055, HORIZONTAL, SPACE_BETWEEN
      - Back link `4303:55848` — 121×24 at y=52: `←` `4303:55849` + `BACK TO BLOG` `4303:55850`
      - Next-post card `4303:55851` — 380×128 at x=464, radius 28: `NEXT POST →` `4303:55852` + `Home Workout Routine for Beginners (No Equipment)` `4303:55853`
  - Sidebar `4303:55854` — 380×558 at x=900 (inline-end, right), VERTICAL, gap 20
    - Search card `4303:55855` — 380×66, radius 999: placeholder `4303:55856` (`Search...`) + lime circle `4303:55857` 44×44 (icon/search `4303:55858` 18×18, vectors `4303:55859`, `4303:55860`)
    - Categories card `4303:55861` — 380×202 at y=86, radius 28: header frame `4303:55862` 133×20 (bar `4303:55863` 4×20 + `Categories` `4303:55864`); row 1 `4303:55865` 326×52 (`Fitness` `4303:55866`, count circle `4303:55867` 28×28, `1` `4303:55868`); row 2 `4303:55869` 326×52 (`Nutrition` `4303:55870`, count circle `4303:55871`, `1` `4303:55872`)
    - Recent Posts card `4303:55873` — 380×250 at y=308, radius 28: header `4303:55874` 156×20 (bar `4303:55875` + `Recent Posts` `4303:55876`); row 1 `4303:55877` 326×72 (Image `4303:55878` 72×72, Col `4303:55879` 240×60: title `4303:55880`, date `4303:55881` `04 Dec 2026`); row 2 `4303:55882` 326×72 (Image `4303:55883`, Col `4303:55884`: title `4303:55885`, date `4303:55886` `01 Dec 2026`)

**AR Desktop Dark — Section `4303:73434` (1440×1446):**

- Layout `4303:73435` — 1280×1206 at (80, 120), gap 56; visual layout: **Sidebar on left, Article on right**
  - Sidebar `4303:73436` — 380×568 at x=0: Search card `4303:73437` (lime circle `4303:73438`, icon/search `4303:73439`, `بحث...` `4303:73442`); Categories card `4303:73443` 380×207 (header `4303:73444` with `الفئات` `4303:73445` + bar `4303:73446`; row 1 `4303:73447` with count `4303:73448`/`1` `4303:73449` and `اللياقة` `4303:73450`; row 2 `4303:73451` with count `4303:73452`/`1` `4303:73453` and `التغذية` `4303:73454`); Recent Posts card `4303:73455` 380×255 (header `4303:73456` with `أحدث المقالات` `4303:73457` + bar `4303:73458`; row 1 `4303:73459` Col `4303:73460` title `4303:73461` + date `4303:73462`, Image `4303:73463`; row 2 `4303:73464` Col `4303:73465` title `4303:73466` + date `4303:73467`, Image `4303:73468`)
  - Article `4303:73469` — 844×1206 at x=436 (inline-start, right), gap 28: Image `4303:73470` 844×460; Meta row `4303:73471` 404×37 at x=440 (right-aligned inside Article) with Read-time pill `4303:73472` (`قراءة في دقيقة` `4303:73473`, clock icon `4303:73474`, vectors `4303:73475`/`4303:73476`), Date pill `4303:73477` (`07 ديسمبر 2026` `4303:73478`, calendar icon `4303:73479`, vectors `4303:73480`/`4303:73481`), Chip `4303:73482` (`الصحة النفسية` `4303:73483`); Title `4303:73484` 844×110; Quote `4303:73485` 844×111 (text `4303:73486` 820×111 + bar `4303:73487` 4×111 at x=840); Body 1 `4303:73488` 844×56; Body 2 `4303:73489` 844×56; Divider `4303:73490` 844×1; Share row `4303:73491` 187×45 at x=657 (button frame `4303:73492` 128×45 with `نسخ الرابط` `4303:73493` + icon/link `4303:73494`/vector `4303:73495`; label `مشاركة` `4303:73496`); Bottom row `4303:73497` 844×106 (Next-post Card `4303:73498` 380×106 at x=0 with `المقال التالي ←` `4303:73499` + title `4303:73500`; Back link frame `4303:73501` 109×26 at x=735 with `العودة للمدونة` `4303:73502` + `→` `4303:73503`)

**EN Mobile Dark — Section `4303:56175` (390×1818):**

- Layout `4303:56176` 350×1690 at (20, 64), VERTICAL, gap 40
  - Article `4303:56177` 350×1092, gap 20: Image `4303:56178` 350×230; Meta row `4303:56179` 350×82 (Chip `4303:56180` 134×34, date frame `4303:56182` 119×36, read-time frame `4303:56187` 108×36 wrapping at y=46); Title `4303:56192` 350×84; Quote `4303:56193` 350×156 (bar `4303:56194` 4×156 + text `4303:56195` 326×156); Body 1 `4303:56196` 350×115; Body 2 `4303:56197` 350×69; Divider `4303:56198` 350×1; Share row `4303:56199` 180×43 (`SHARE` `4303:56200`, button `4303:56201` 117×43); Bottom row `4303:56205` 350×152 (back frame `4303:56206` 121×24 at y=0, Card `4303:56209` 350×128 at y=24)
  - Sidebar `4303:56212` 350×558 at y=1132: Search card `4303:56213` 350×66 (text `4303:56214`, lime circle `4303:56215`, icon/search `4303:56216`); Categories card `4303:56219` 350×202 (header `4303:56220`, bar `4303:56221`, `Categories` `4303:56222`; row 1 `4303:56223` 296×52: `Fitness` `4303:56224`, count `4303:56225`; row 2 `4303:56227` 296×52: `Nutrition` `4303:56228`, count `4303:56229`); Recent Posts card `4303:56231` 350×250 (header `4303:56232`/`56233`/`56234`; row 1 `4303:56235` 296×72: Image `4303:56236`, Col `4303:56237` 210×60; row 2 `4303:56240` 296×72: Image `4303:56241`, Col `4303:56242` 210×60)

**AR Mobile Dark — Section `4303:73792` (390×1736):**

- Layout `4303:73793` 350×1608 at (20, 64), VERTICAL, gap 40
  - Article `4303:73794` 350×1000, gap 20: Image `4303:73795` 350×230; Meta frame `4303:73796` **404×37 at x=-54 (clipped in Figma)** with children read-time frame `4303:73797` 133×37 at x=0, date frame `4303:73802` 141×37 at x=143, Chip `4303:73807` 110×36 at x=294; Title `4303:73809` 350×70; Quote `4303:73810` 350×150 (text `4303:73811` 326×150 + bar `4303:73812` 4×150 at x=346); Body 1 `4303:73813` 350×100; Body 2 `4303:73814` 350×75; Divider `4303:73815` 350×1; Share row `4303:73816` 187×45 at x=163 (button frame `4303:73817` 128×45, label `مشاركة` `4303:73821`); Bottom row `4303:73822` 350×132 at y=868 (back frame `4303:73823` 109×26 at x=241 y=0; Card `4303:73826` 350×106 at y=26)
  - Sidebar `4303:73829` 350×568 at y=1040: Search card `4303:73830` 350×66 (circle `4303:73831`, icon/search `4303:73832`, `بحث...` `4303:73835`); Categories card `4303:73836` 350×207 (header `4303:73837`: `الفئات` `4303:73838`, bar `4303:73839`; row 1 `4303:73840` 296×52: count `4303:73841` 28×28 x=16, `اللياقة` `4303:73843`; row 2 `4303:73844` 296×52: count `4303:73845`, `التغذية` `4303:73847`); Recent Posts card `4303:73848` 350×255 (header `4303:73849`: `أحدث المقالات` `4303:73850`, bar `4303:73851`; row 1 `4303:73852` 296×72: Col `4303:73853` 210×62 y=5, Image `4303:73856` 72×72 x=224; row 2 `4303:73857` 296×72: Col `4303:73858` 210×62, Image `4303:73861` 72×72 x=224)

Light variants (`4303:56007`, `4303:56344`, `4303:73624`, `4303:73961`) mirror structure/geometry/copy with Light-frame child IDs; theme mapping is in §4. Mobile Light uses the same layout; verify clipping flag behavior only as research observation, not implementation.

**Evidence method:** read-only Figma plugin API queries, geometry/typography/color extraction, `get_motion_context`, prototype reaction inspection, and local asset byte verification. `download_assets` / `get_screenshot` were rejected due view-only file access; no Figma mutation occurred. No source code was edited.

---

## 2. Desktop and Mobile specifications

### 2.1 Desktop (1440px, EN and AR)

| Property | EN Desktop | AR Desktop |
| --- | --- | --- |
| Section frame | 1440×1423 | 1440×1446 (+23 due Arabic type/height) |
| Section padding | 120px top/bottom, 80px inline | 120px top/bottom, 80px inline |
| Layout | 1280×1183 HORIZONTAL, gap 56 | 1280×1206 HORIZONTAL, gap 56; **Article right, Sidebar left** |
| Columns | Article 844 at x=0 (left) + gap 56 + Sidebar 380 at x=900 (right) | Sidebar 380 at x=0 (left) + gap 56 + Article 844 at x=436 (right) |
| Article stack | 844×1183, VERTICAL gap 28, left-aligned | 844×1206, VERTICAL gap 28, right-aligned |
| Main image | 844×460, radius 32, cover | 844×460, radius 32, cover |
| Meta row | 381×36 at y=488, gap 10, starts inline-start (left): category chip → date pill → read-time pill | 404×37 at y=488, right-aligned to inline-start (x=440..844); visual left→right: read-time pill → date pill → category chip; logical order chip → date → read-time |
| Category chip | 134×34, radius 999, lime `#d3fe31` fill, padding 8px 14px; `MENTAL HEALTH` Space Grotesk Medium 12px / 150% / tracking +10%, `#0c0c0c` | 110×36, radius 999, lime `#d3fe31`, padding 8px 14px; `الصحة النفسية` Readex Pro Medium 12px / 165% / tracking 0, `#0c0c0c` |
| Date / read-time pills | Date 119×36, read-time 108×36; radius 999, 1px stroke subtle, padding 7px 12px, gap 6; icon 14×14 stroke 2 accent-text; text Roboto Regular 13px / 150%, secondary. Date `07 Dec 2026`; read time `1 min read` | Date 141×37, read-time 133×37; radius 999, 1px subtle stroke, padding 7px 12px, gap 6; icon 14×14 stroke 2 accent-text (right/inline-start of text); text Readex Pro Regular 13px / 165%, secondary. Date `07 ديسمبر 2026`; read time `قراءة في دقيقة` |
| Title | 844×88 at y=552; Archivo Black Italic 44px / 100%, primary; 2 lines | 844×110 at y=553; Alexandria Black 44px / 125%, primary; 2 lines |
| Quote | 844×99 at y=668; bar 4×99, radius 2, lime fixed, inline-start; gap 20; text width 820; Roboto Medium 21px / 155%, primary; 3 lines | 844×111 at y=691; bar 4×111 at right edge (x=840), radius 2, lime fixed; gap 20; text 820 wide; Readex Pro Medium 21px / 175%, primary; 3 lines |
| Body paragraphs | Roboto Regular 17px / 150%, secondary, width 844; p1 844×52, p2 844×52; gap 28 | Readex Pro Regular 17px / 165%, secondary, width 844, right-aligned; p1 844×56, p2 844×56; gap 28 |
| Divider | 844×1, subtle border | 844×1, subtle border |
| Share row | 180×43 at y=984, inline-start; gap 14; label `SHARE` + pill button 117×43 | 187×45 at x=657 (right aligned, inline-start); gap 14; label `مشاركة` on right, pill button 128×45 on left |
| Share label | Space Grotesk Medium 13px / 150% / tracking +16%, muted | Readex Pro Medium 13px / 165% / tracking 0, muted |
| Copy-link pill | Radius 999, 1px accent-text stroke, padding 10px 16px, gap 8; icon/link 16×16 + `Copy link` Roboto Bold 14px / 150%, accent-text | Radius 999, 1px accent-text stroke, padding 10px 16px, gap 8; `نسخ الرابط` Readex Pro SemiBold 14px, accent-text + icon/link 16×16 on inline-start/right |
| Bottom row | 844×128 at y=1055, HORIZONTAL, SPACE_BETWEEN, gap token 16; back link at left vertically centered (frame 121×24, y=52); next card 380×128 at right | 844×106 at y=1100, SPACE_BETWEEN, gap token 16; next card 380×106 at left; back link frame 109×26 at right (x=735, y=40) |
| Back link | `←` Roboto Bold 16px accent-text + gap 8 + `BACK TO BLOG` Roboto Bold 14px / 150% accent-text | `→` (16px) at inline-start/right + `العودة للمدونة` Readex Pro SemiBold 14px accent-text; visually text left, arrow right |
| Next-post card | 380×128, bg surface, 1px subtle stroke, radius 28, padding 24, gap 8, left-aligned; label `NEXT POST →` Space Grotesk Medium 12px / 150% / tracking +14% accent-text; title Roboto Bold 17px / 150% primary (330 wide, 2 lines, height 52) | 380×106, bg surface, 1px subtle stroke, radius 28, padding 24, gap 8, right-aligned; label `المقال التالي ←` Readex Pro Medium 12px / tracking 0 accent-text; title Readex Pro SemiBold 17px / 165% primary (330 wide, 1 line, height 28) |
| Sidebar column | 380×558 at x=900, VERTICAL gap 20 | 380×568 at x=0, VERTICAL gap 20, right-aligned text-direction |
| Search card | 380×66, radius 999, bg surface, 1px subtle stroke, padding 10px 22px, flex gap 10; placeholder `Search...` Roboto Regular 15px / 150% muted; lime circle 44×44 at inline-end/right (x=325), icon/search 18×18 `#0c0c0c` stroke | 380×66, same pill; lime circle 44×44 at inline-end/left (x=23); placeholder `بحث...` Readex Pro Regular 15px / 165% muted; right-aligned text area x=77..369 |
| Categories card | 380×202 at y=86, radius 28, bg surface, 1px subtle stroke, padding 26, gap 12; header frame 133×20: bar 4×20 lime radius 2 + gap 10 + `Categories` Archivo Black Italic 20px / 92% primary; rows 326×52, radius 14, bg elevated; text Roboto Medium 15px / 150% primary at inline-start; count circle 28×28 lime at inline-end/right, `1` Roboto Bold 13px / 100% `#0c0c0c` | 380×207 at y=86, same card/padding/radius; header frame 83×25 at right: `الفئات` Alexandria Black 20px / 125% primary + bar 4×20 lime at its right (inline-start); rows 326×52 at y=64/128, radius 14, bg elevated, padding block 12/inline 16; labels `اللياقة`, `التغذية` Readex Pro Medium 15px / 165% primary right-aligned; count circle 28×28 lime at left/inline-end x=16, `1` Readex Pro SemiBold 13px / 100% `#0c0c0c` |
| Recent Posts card | 380×250 at y=308, radius 28, bg surface, 1px subtle stroke, padding 26, gap 16; header 156×20: lime bar 4×20 + gap 10 + `Recent Posts` Archivo Black Italic 20px / 92% primary; rows 326×72 at y=63/151, gap 16; image 72×72 radius 14 at left; text col 240 wide gap 4 at x=86, y=6; title Roboto Bold 14px / 135% primary; date Roboto Regular 12px / 150% muted | 380×255 at y=313, radius 28; header 169×25 at x=184: `أحدث المقالات` Alexandria Black 20px / 125% + lime bar 4×20 on its right; rows 326×72 at y=68/156, gap 16; image 72×72 radius 14 at right (x=254); text col 240 wide at left (x=0), right-aligned; title Readex Pro SemiBold 14px / 135% primary (1 line, height 19); date Readex Pro Regular 12px / 165% muted at y=23 |

### 2.2 Mobile (390px, EN and AR)

| Property | EN Mobile | AR Mobile |
| --- | --- | --- |
| Section frame | 390×1818 | 390×1736 |
| Section padding | 64px top/bottom, 20px inline | 64px top/bottom, 20px inline |
| Layout | 350×1690 at (20, 64), VERTICAL gap 40; Article then Sidebar | 350×1608 at (20, 64), VERTICAL gap 40; Article then Sidebar |
| Article column | 350×1092 at y=0, VERTICAL gap 20, left-aligned | 350×1000 at y=0, VERTICAL gap 20, right-aligned |
| Main image | 350×230, radius 24, cover | 350×230, radius 24, cover |
| Meta row | 350×82 at y=250; wraps: chip 134×34 at (0, 1); date 119×36 at (144, 0); read-time 108×36 wraps to second line at (0, 46); gap 10 both axes | **Figma anomaly:** frame `4303:73796` is 404×37 at x=-54, clipped by Article/Layout/frame (`clipsContent: true`): read-time 133×37 x=0, date 141×37 x=143, chip 110×36 x=294. **Implementation must wrap safely** (chip + date first line, read-time second line; no clipping/negative offset); verified frame must not be reproduced literally. |
| Title | 350×84 at y=352; 28px Archivo Black Italic / 100%, 3 lines, left | 350×70 at y=307; 28px Alexandria Black / 125%, 2 lines, right |
| Quote | 350×156 at y=456; bar 4×156 at left + gap 20 + text 326×156; Roboto Medium 17px / 155% primary | 350×150 at y=397; text 326×150 + gap 20 + bar 4×150 at x=346 (right); Readex Pro Medium 17px / 175% primary |
| Body | p1 350×115 at y=632; p2 350×69 at y=767; Roboto Regular 15px / 150% secondary | p1 350×100 at y=567; p2 350×75 at y=687; Readex Pro Regular 15px / 165% secondary |
| Divider | 350×1 at y=856 | 350×1 at y=782 |
| Share row | 180×43 at y=877, x=0; `SHARE` + pill 117×43 | 187×45 at y=803, x=163 (right-aligned to 350); pill 128×45 left, `مشاركة` right |
| Bottom row | 350×152 at y=940, VERTICAL; back frame 121×24 at y=0 (left); next card 350×128 at y=24 (full width). Measured visible gap is 0 (row fixed height = 24+128; Figma itemSpacing 16 + SPACE_BETWEEN resolves to 0 free space). | 350×132 at y=868, VERTICAL; back frame 109×26 at x=241 y=0 (right); next card 350×106 at y=26 (full width). Measured visible gap 0 (26+106=132). |
| Sidebar | 350×558 at y=1132; search 350×66; Categories 350×202; rows 296×52; Recent Posts 350×250; rows 296×72, image 72×72, text col 210; gap 20 | 350×568 at y=1040; search 350×66; Categories 350×207; rows 296×52; Recent Posts 350×255; rows 296×72, image 72×72 at right, text col 210 at left; AR first recent title wraps 2 lines (col height 62, centered y=5) |

- All mobile article stack gaps are 20px; Layout gap between Article and Sidebar is 40px; Sidebar card gaps are 20px.
- `next/image` display slots: main image 844×460 desktop / 350×230 mobile; recent thumbnails 72×72 radius 14 desktop and mobile. Use cover/center-top per project rule; verify crops against Figma.

---

## 3. EN and AR differences (exact copy)

### 3.1 Exact copy table

| Element | EN (exact) | AR (exact) |
| --- | --- | --- |
| Category chip | `MENTAL HEALTH` | `الصحة النفسية` |
| Date | `07 Dec 2026` | `07 ديسمبر 2026` |
| Read time | `1 min read` | `قراءة في دقيقة` |
| Article title | `Benefits of Daily Exercise for Mental Health` | `فوائد التمرين اليومي للصحة النفسية` |
| Pull quote | `Mental health has become a major concern in today's fast-paced world. Work pressure, academic stress, financial responsibilities, and constant screen time can affect mood, focus, and emotional stability.` | `أصبحت الصحة النفسية مصدر قلق كبير في عالمنا المتسارع. ضغط العمل والدراسة والمسؤوليات المالية والوقت الطويل أمام الشاشات تؤثر على المزاج والتركيز والاستقرار العاطفي.` |
| Body paragraph 1 | `Exercise is often seen as a way to stay physically fit, but its impact on mental health is just as powerful. Regular physical activity helps the brain function better, improves emotional balance, and supports a positive mindset.` | `يُنظر للتمرين غالبًا كوسيلة للحفاظ على اللياقة البدنية، لكن أثره على الصحة النفسية لا يقل قوة. النشاط البدني المنتظم يساعد الدماغ على العمل بشكل أفضل، ويحسن التوازن العاطفي، ويدعم التفكير الإيجابي.` |
| Body paragraph 2 | `Even simple daily movements like walking, stretching, or light workouts can create noticeable improvements in mood and mental clarity.` | `حتى الحركات اليومية البسيطة مثل المشي أو الإطالة أو التمارين الخفيفة تحدث تحسنًا ملحوظًا في المزاج وصفاء الذهن.` |
| Share label | `SHARE` | `مشاركة` |
| Copy-link button label | `Copy link` | `نسخ الرابط` |
| Back link | `←` + `BACK TO BLOG` | `→` (at inline-start/right) + `العودة للمدونة` |
| Next-post label | `NEXT POST →` | `المقال التالي ←` |
| Next-post title | `Home Workout Routine for Beginners (No Equipment)` | `روتين منزلي للمبتدئين (بدون أجهزة)` |
| Search placeholder | `Search...` | `بحث...` |
| Categories heading | `Categories` | `الفئات` |
| Category rows | `Fitness` — count `1`; `Nutrition` — count `1` | `اللياقة` — count `1`; `التغذية` — count `1` |
| Recent Posts heading | `Recent Posts` | `أحدث المقالات` |
| Recent post 1 | `Home Workout Routine for Beginners (No Equipment)` · `04 Dec 2026` | `روتين منزلي للمبتدئين (بدون أجهزة)` · `04 ديسمبر 2026` |
| Recent post 2 | `Nutrition for Fitness: What to Eat for Better Performance` · `01 Dec 2026` | `تغذية اللياقة: ماذا تأكل لأداء أفضل` · `01 ديسمبر 2026` |

Copy rules: copy is independent per locale from C1 frames — never derive Arabic from English or vice versa. The article title in Article differs from Hero breadcrumb (`Benefits of Daily Exercise` / `فوائد التمرين اليومي`); keep each exact. Next-post titles duplicate the recent-post-1 titles by design.

### 3.2 Typography and layout differences

| Area | EN | AR |
| --- | --- | --- |
| Display/title | Archivo Black Italic 44px desktop / 28px mobile; 100% line-height; italic/uppercase allowed | Alexandria Black 44px desktop / 28px mobile; 125% line-height; normal style, no italic/uppercase/tracking |
| Quote | Roboto Medium 21px / 155% desktop; 17px / 155% mobile | Readex Pro Medium 21px / 175% desktop; 17px / 175% mobile |
| Body | Roboto Regular 17px / 150% desktop; 15px / 150% mobile | Readex Pro Regular 17px / 165% desktop; 15px / 165% mobile |
| Meta text | Roboto Regular 13px / 150%; chip Space Grotesk Medium 12px / 150% / +10% | Readex Pro Regular 13px / 165%; chip Readex Pro Medium 12px / 165% / 0 |
| Share label / button | Space Grotesk Medium 13px / 150% / +16%; `Copy link` Roboto Bold 14px / 150% | Readex Pro Medium 13px / 165% / 0; `نسخ الرابط` Readex Pro SemiBold 14px |
| Back link | Roboto Bold 14px; arrow Roboto Bold 16px `←` | Readex Pro SemiBold 14px; arrow 16px `→` at right |
| Next card | Label Space Grotesk Medium 12px / 150% / +14%; title Roboto Bold 17px / 150% | Label Readex Pro Medium 12px / 0 tracking; title Readex Pro SemiBold 17px / 165% |
| Sidebar heading | Archivo Black Italic 20px / 92% (`Categories`, `Recent Posts`) | Alexandria Black 20px / 125% (`الفئات`, `أحدث المقالات`) |
| Search placeholder | Roboto Regular 15px / 150% | Readex Pro Regular 15px / 165% |
| Category label / count | Roboto Medium 15px / 150%; count Roboto Bold 13px / 100% | Readex Pro Medium 15px / 165%; count Readex Pro SemiBold 13px / 100% |
| Recent title / date | Roboto Bold 14px / 135%; date Roboto Regular 12px / 150% | Readex Pro SemiBold 14px / 135%; date Readex Pro Regular 12px / 165% |
| Desktop layout | Article left (inline-start), Sidebar right (inline-end); meta/share row start at left; back link left, next card right; sidebar image left of text; count circle at right | Visual mirror: Sidebar left, Article right; meta/share/back align to right (inline-start); next card left of back link; sidebar image right of text; count circle left; heading accent bar on right of Arabic heading |
| Heights | Desktop section 1423, Article 1183, Sidebar 558; Mobile section 1818, Article 1092, Sidebar 558 | Desktop 1446 (+23), Article 1206 (+23), Sidebar 568 (+10: cards +5 each); Mobile 1736 (−82), Article 1000 (−92), Sidebar 568 (+10); AR cards/rows must auto-size, never fixed to EN heights |
| Meta/pill order | Chip → date → read-time (visual left→right) | Logical chip → date → read-time; visual left→right read-time → date → chip |
| Text alignment | text-start = left everywhere | text-start = right everywhere (title, quote, body, meta, headings, sidebar text, recent titles/dates, card text) |

---

## 4. Dark and Light differences

All theme values are verified from C1 Dark/Light frames (`21:0` / `21:1`) and map to semantic tokens in `globals.css`. Light palette is not inferred from Dark.

| Element | Dark (verified) | Light (verified) | Token / handling |
| --- | --- | --- | --- |
| Section background | `#0c0c0c` | `#f4f4f1` | `--bg-base` |
| Primary text — article title, quote, card title, sidebar headings, category labels, recent titles, count text chip | `#fcfcfc` | `#0c0c0c` | `--text-primary` |
| Secondary text — body paragraphs, meta pill text (date/read-time) | `#b5b5b5` | `#4a4a4a` | `--text-secondary` |
| Muted text — share label, search placeholder, recent dates | `#8a8a8a` | `#6b6b6b` | `--text-muted` |
| Accent text — share button border/text/icon, back link/arrow, next-post label, calendar/clock icons, link icon | `#d3fe31` | `#0052cc` | `--accent-text` |
| Subtle divider/borders — divider, meta pill strokes, card strokes, search stroke | `#2a2a2a` | `#e0e0da` | `--border-subtle` |
| Surface — next-post card, sidebar cards/search | `#161616` | `#ffffff` | `--bg-surface` |
| Elevated — category row backgrounds | `#1f1f1f` | `#eaeae5` | `--bg-elevated` |
| Fixed lime fills — category chip background, quote bar, search icon circle, category count circles, sidebar heading accent bars | `#d3fe31` | `#d3fe31` | Fixed `--accent-lime` in both themes (do not switch to `--accent-text`) |
| On-lime foreground — chip text, search icon, count numerals | `#0c0c0c` | `#0c0c0c` | Fixed `--accent-on-lime` |

Theme notes:
- Verified Light node examples: chip fill stays `#d3fe31` with `#0c0c0c` text; quote bar stays `#d3fe31`; sidebar search circle/count circles/header bars stay `#d3fe31`; cards become `#ffffff` with `#e0e0da` strokes; category rows become `#eaeae5`; article title/quote/card titles/sidebar headings become `#0c0c0c`; body/pill text becomes `#4a4a4a`; share label/placeholder/recent dates become `#6b6b6b`; share/back/next accent and icons become `#0052cc`.
- Main image and recent thumbnails do not have separate dark/light files; same local images in both themes.
- Scope theme overrides with semantic variables; use `:global(html[data-theme="light"])` only where a specific non-token treatment requires it. Verify every element in both themes, both locales, desktop and mobile.

---

## 5. Layout and typography

### 5.1 Token vs direct measurements

| Category | Values |
| --- | --- |
| Semantic tokens (`globals.css`) | `--bg-base`, `--bg-surface`, `--bg-elevated`, `--text-primary`, `--text-secondary`, `--text-muted`, `--accent-lime`, `--accent-on-lime`, `--accent-text`, `--border-subtle`; radii available: `--radius-sm 8`, `--radius-md 16`, `--radius-lg 28`, `--radius-pill 999`; existing font family variables (Archivo Black Italic, Space Grotesk, Roboto, Readex Pro, Alexandria) |
| Direct Figma measurements (scoped locally; do not promote to global tokens) | Desktop section padding 120 / 80; Layout 1280, gap 56, columns 844 + 380; Article vertical gap 28; image 844×460, radius 32; mobile section padding 64 / 20; Layout width 350, gap 40; Article gap 20; image 350×230, radius 24; sidebar gap 20; card radius 28; search radius 999; category row radius 14; recent thumb 72×72 radius 14; category/pill radius 999; quote bar 4px radius 2; next card 380×128 desktop EN / 106 desktop AR / full-width mobile; type sizes 44/28 title, 21/17 quote, 17/15 body, 20 sidebar headings, 15 category/search, 14 labels/recent title, 13 meta/count, 12 chip/next label/recent date; stroke 1px/2px; icon sizes 14/16/18 |
| Verified variables / fonts | Color variables Light/Dark; `--radius-lg` and `--radius-pill` match card/pill geometry; other values are direct layer measurements recorded here |

### 5.2 Layout behavior and typography scale

- **Desktop reading column:** Article is 844px wide inside 1280px Layout; line length and paragraph widths are part of the approved design. Keep Article width 844 at ≥1440; at intermediate widths scale fluidly rather than forcing 844px overflow. Sidebar is 380px fixed-designed width; card heights emerge from content (`Categories` 202 EN / 207 AR, `Recent Posts` 250 EN / 255 AR, `Search` 66 both).
- **Logical alignment:** desktop EN Article first (inline-start/left) and Sidebar second (inline-end/right); AR uses the same DOM order [Article, Sidebar] with `dir="rtl"` placing Article on the right and Sidebar on the left. Mobile Layout is vertical: Article first, then Sidebar, in both locales (DOM order preserved).
- **Stack rhythm:** desktop row gap 56; Article children gap 28; sidebar card gap 20; mobile Layout gap 40; Article children gap 20; sidebar gap 20.
- **Quote:** flex row `[bar, text]`; bar width 4px fixed-height (stretches to text height), radius 2, gap 20; on desktop quote height determined by text (99 EN / 111 AR); mobile 156 EN / 150 AR. Bar is a fixed lime accent in both themes.
- **No fixed heights on text:** title, quote, body, meta row, cards, rows, next card, and buttons must size from content/line-height/auto wrapping; Figma heights are reference outcomes, not clipped boxes. This is essential for Arabic line-height and narrow widths.
- **Bidi:** dates (`07 Dec 2026`, `07 ديسمبر 2026`) and counts `1` are mixed Latin digits/Arabic text; keep day-month-year visual order, use `<bdi>`/isolation for numeric segments if browser bidi changes order; preserve `tel:`/`mailto:` none here. Arrows in back/next labels are directional text glyphs; keep them as authored per locale and isolate where needed so adjacent text is not reordered.
- **Meta row overflow:** use `display:flex; flex-wrap:wrap; gap:10px; align-items:center;` with logical DOM `[chip, date, read-time]`. At desktop widths it stays one line (EN 381px, AR 404px); at mobile EN 381>350 wraps read-time to line 2, and AR 404>350 must wrap read-time to line 2 instead of the Figma x=-54 clipping. Do not set negative margins/translate to mimic clipping.

---

## 6. Components and interactions

### 6.1 Reusable components, global shell, and assets in UI

- **Global shared shell (owner rule):** `Navbar`, `GlobalCTA`, and `SiteFooter` stay mounted once in `src/app/[locale]/layout.tsx`; never import or duplicate them in Article/Sidebar or the Blog Post page. Article sits between Hero and Global CTA.
- **No Marquee in Article:** the shared Marquee rule applies to every page Hero (see `blog-post-hero.md`); Article has no marquee band and must not render another Marquee.
- **No shared `Button` variant matches these controls:** the Copy-link pill is an outlined accent pill (custom style), back link is a text link with arrow, next-post is a card link-style surface. Reuse `Link` from `@/i18n/navigation` where destinations are approved; do not force unrelated Button variants.
- **Image component:** `next/image` for main image and two recent thumbnails using verified local paths in §7; below-the-fold Article image should not use `priority`; provide responsive `sizes`, `fill` or intrinsic dimensions with aspect-ratio wrapper, `object-fit: cover`, `object-position: center top` per project image rule (verify framing against Figma). Radius 32 desktop / 24 mobile for main image; 72×72 radius 14 for thumbnails.
- **UI icons:** calendar, clock, search, and link icons are simple 2px-stroke UI icons (14×14 for meta, 18×18 for search, 16×16 for link) colored via `currentColor`. Use the existing `lucide-react` dependency (`CalendarDays`/`Calendar`, `Clock`, `Search`, `Link`/`Link2`) and mark them decorative `aria-hidden="true"` (the adjacent date/read-time/copy label/search input provides the accessible name; if the lime search circle is implemented as a submit button, give it a localized `aria-label`). No exported SVG asset is required; Figma export was unavailable due view-only access. Do not redraw brand/supplied artwork (none here).
- **Search field:** render as a real `<input type="search">` with localized placeholder `Search...` / `بحث...` and an accessible label (visually hidden localized label such as "Search articles" / "ابحث في المقالات" — accessible-name copy addition, owner confirm in D-BPA6). Search card is a pill radius 999; lime circle sits inline-end (EN right, AR left) and is decorative unless search submit behavior is approved. Avoid a form that reloads the page when no search behavior exists.
- **Category rows:** visual rows 52px tall with elevated surface, label, and count circle; no active/selected/hover state exists in C1 and no prototype reaction. Render semantically as list items with buttons/links only when behavior is approved (D-BPA7); provisional non-navigating controls/static list without dead links. Do not invent active states.
- **Recent Posts:** list/article items with thumbnail, title, date; no prototype reaction. Provisional static list items with thumbnails; links only after destination/slug strategy is approved (D-BPA8). Do not invent fake routes/hrefs.
- **Copy-link button:** real `<button type="button">` with outlined pill style, link icon + `Copy link` / `نسخ الرابط`. Behavior per D-BPA3; no prototype reaction.
- **Sections/landmarks:** `<section>` for Article area; Article title as `h2` because the page Hero title is the single `h1` (Hero handoff). Quote as `<blockquote>` with paragraphs; body as `<p>`. Sidebar as `<aside>` with a localized `aria-label` (e.g., Blog sidebar / الشريط الجانبي للمقال — accessible label copy; do not expose as visible body copy). Sidebar card headings (`Categories`/`الفئات`, `Recent Posts`/`أحدث المقالات`) should be subordinate headings (`h3`, or `h2` if not nested under the Article section; keep one `h1` on page and no heading-level skips). Recent post titles can be list links/strong text when non-interactive.
- **Decorative elements:** divider (could be `<hr>` or decorative rule), quote bar, sidebar accent bars, icons are presentational (`aria-hidden`); icons that duplicate adjacent text are hidden.

### 6.2 Verified prototype interactions (none in Article)

- **Hi-Fi Article frames:** zero reactions across all 8 variants.
- **Prototype duplicates** (`C1 · Prototype`): Article/Sidebar region has **zero reactions** on every element:
  - Search input / lime circle: no reaction, no destination, no search metadata.
  - Copy link button `4303:55843` / AR `4303:73492`: no reaction, no clipboard action recorded.
  - Category rows (`Fitness`, `Nutrition` / `اللياقة`, `التغذية`): no reaction.
  - Recent post rows (workout, nutrition): no reaction.
  - Back-to-blog link / frame: no reaction.
  - Next-post card: no reaction.
- No explicit hover, focus, pressed, active, loading, expanded, or success/error states are specified in C1 for any Article/Sidebar control. Preserve global `:focus-visible` (2px lime outline, 4px offset). If interactions are approved, add subtle derived hover/focus treatment only, never fake selected states or dead links.
- Only prototype reactions in the whole Blog Post page belong to Hero breadcrumb Home/Blog (documented in `blog-post-hero.md`).

### 6.3 Motion evidence

- `get_motion_context` returned **zero motion nodes** for all Article section frames (`nodes: []`). No Figma timeline, prototype transition, autoplay, or hover animation exists for Article or Sidebar.
- The only verified Blog Post page motion is the 2000ms Hero timeline in `blog-post-hero.md`; it does not apply to Article.
- Under the permanent owner animation rule (`AGENTS.md` §8), the absence of Figma motion is **not** a reason to leave Article static. The Implementer owns an intentional, section-appropriate animation treatment, recorded as an implementation decision (not Figma-specified motion).

### 6.4 Animation implementation direction (Implementer-owned, non-Figma)

- **Recommended approach (no new dependency):** a restrained reading-focused reveal using CSS transitions/keyframes triggered once by IntersectionObserver from a minimal `"use client"` island (or progressive CSS scroll-timeline where supported), with **all content visible by default** if JS is unavailable, observer unsupported, or motion is reduced). Do not introduce GSAP/Framer Motion without owner approval; do not animate layout properties.
- **Suggested choreography (tailored, not generic):**
  1. Article main image: subtle opacity fade + scale from ~1.03→1 over ~650ms ease-out as it enters view.
  2. Meta chip/pills, title, and quote: staged fade + translateY(16–24px) over ~450–550ms with ~60–80ms stagger; quote bar can grow vertically from its inline-start height/scaleY with text fading; keep natural layout space reserved.
  3. Body paragraphs and divider: quiet fade-up as user reaches them; divider draws from inline-start (`scaleX` with `transform-origin` logical start: left in EN, right in AR) or simply fades; share row/back link fade in; next-post card rises slightly on approach.
  4. Sidebar cards (search, categories, recent posts): fade/slide up staggered ~70–90ms as the sidebar enters view, from inline-start edge direction if translating horizontally (or use translateY to stay direction-neutral); recent rows can stagger 40–60ms.
- **Motion constraints:** durations ~350–700ms, easing ease-out/cubic-bezier with minimal overshoot; no autoplay carousel, no looping attention animation, no text scramble/typewriter for readability; don't animate every element identically; no hydration mismatch or content hidden behind JS failure; reserve aspect ratios to avoid CLS. RTL: prefer vertical/opacity motion; if horizontal, flip origin/direction logically (start from right in AR). Reduced motion: `prefers-reduced-motion: reduce` renders final state immediately, no transforms/transitions; hover/focus transitions also disabled. Clean up IntersectionObserver (`unobserve` after reveal, `disconnect` on unmount) and any listeners; avoid duplicate triggers on re-render (once-only).
- **Hover/focus transitions (if controls become interactive):** short ~150–200ms color/border/transform micro-transitions, reduced-motion safe; do not add continuous motion.

### 6.5 Horizontal drag

- **Not applicable.** Article and Sidebar contain no carousel, slider, horizontally draggable rail, or swipe interaction in C1; no prototype reaction suggests one. Do **not** use `src/hooks/use-horizontal-drag.ts` in this section and do not write custom pointer/mouse/touch drag logic.
- If a future approved scope adds a horizontal carousel (e.g., recent posts rail), it must reuse the existing shared `useHorizontalDrag(isRtl)` / `scrollToInlineStart` hook and never fork it.

### 6.6 Accessibility behavior

- One `h1` per page (Hero); Article title `h2`; sidebar headings `h3`; sub-list titles semantic text; `<blockquote>` for quote; paragraphs `<p>`; `<aside>` labelled; section landmark labelled by title.
- Ensure logical DOM order matches reading order (Article before Sidebar; sidebar search → categories → recent posts). Do not use CSS-only rearrangement that breaks focus reading order.
- Input search has accessible name; icons decorative; copy-link button has visible focus and keyboard activation; if clipboard succeeds/fails, announce via `aria-live="polite"` status (when approved) and do not rely on color alone.
- Touch targets: ensure interactive controls have adequate hit area (at least ~44px height; back link's 24px visual height should receive expanded padding/hit area via inline padding/block padding or pseudo-element without altering layout drastically). Category rows 52px already good; copy button 43–45px; next card large.
- Images: alt per D-BPA2; thumbnails can be decorative when adjacent title provides same info. Contrast checked in both themes; focus outline visible against both `#0c0c0c` and `#f4f4f1`; reduced motion honored; no keyboard traps; search does not auto-submit/reload unexpectedly.

---

## 7. Asset inventory with verified local paths

All required Article/Sidebar content images exist locally and were verified (WebP signature, dimensions, byte size, SHA-256). No content image is missing. Figma `download_assets`/`get_screenshot` failed due view-only access; verified existing project conversions with matching official C1 image hashes were byte-copied to blog-post-specific paths.

| Asset | Purpose / Figma slot | Local path | Verified facts |
| --- | --- | --- | --- |
| Article main photo | Article `Image` — EN desktop `4303:55820`, AR desktop `4303:73470`, EN mobile `4303:56178`, AR mobile `4303:73795` (all themes); **same official image hash as Hero photo** | `public/images/blog/blog-post/hero.webp` | WebP, **1536×1024**, **187,554 bytes**, no alpha; SHA-256 `2231d32713ea3d4e9127018718851fbc9c761ed0cc9c44b3e8e6ca8226061e57`; official C1 imageHash `04061e2a26e4f6030924f9b84d2547c6a03c2682`. Byte-identical copy of verified `public/images/timetable/hero.webp` / `public/images/service-details/more-services/flexibility.webp`; intentionally reused for Hero and Article (no duplicate file needed). |
| Recent post 1 thumbnail (workout) | Sidebar Recent Posts row 1 `Image` — EN desktop `4303:55878`, AR desktop `4303:73463`, EN mobile `4303:56236`, AR mobile `4303:73856` | `public/images/blog/blog-post/recent-post-workout.webp` | WebP, **1024×1024**, **134,940 bytes**, no alpha; SHA-256 `f07e0bed44ca8df68e967e641700856a09163d30d075d9eac39af7b53a919ccf`; official C1 imageHash `97b984e7f8958deecedaf47c1fe3627dec0292d1`. Byte-identical copy of verified `public/images/about/who-we-are-photo-2.webp` (another verified conversion of same hash exists at `public/images/service-details/more-services/personal-coaching.webp`, 107,620 bytes; not used here). Display 72×72 radius 14. |
| Recent post 2 thumbnail (nutrition) | Sidebar Recent Posts row 2 `Image` — EN desktop `4303:55883`, AR desktop `4303:73468`, EN mobile `4303:56241`, AR mobile `4303:73861` | `public/images/blog/blog-post/recent-post-nutrition.webp` | WebP, **1536×1024**, **74,790 bytes**, no alpha; SHA-256 `f05706c138c0bd70db7f10c4d6d414ab97aca40c0db68ba9e17a492d61e5a28b`; official C1 imageHash `02ed2b1002160d4352ca5e20f51496052ba201c1`. Byte-identical copy of verified `public/images/service-details/hero.webp` (also used for C1 Services Strength Training image hash). Display 72×72 radius 14. |
| UI icons (calendar, clock, search, link) | Meta pills, search circle, copy-link button | Existing `lucide-react` package (no new asset files) | Simple 2px-stroke UI glyphs; use `lucide-react` at 14×14 / 18×18 / 16×16 with `currentColor`/token colors; decorative `aria-hidden`. No official SVG export was possible due view-only Figma access; these are generic UI icons, not brand/supplied artwork. |

**Asset notes:**
- All three WebPs were copied into a dedicated `public/images/blog/blog-post/` directory to avoid colliding with the Blog listing handoff's expected `public/images/blog/hero.webp` and `public/images/blog/posts/` paths. Do not move or overwrite listing assets/handoffs.
- Main image 1536px width is ~1.82× the 844px desktop display (slightly under 2×) but is the verified existing local conversion; no larger official conversion is available locally and Figma export is blocked. Do not fetch remote/Figma URLs, upscale, or invent replacements; record as existing verified asset quality.
- Recent thumbnails are square 1024×1024 / 1536×1024 source cropped to 72×72 squares (`object-fit: cover; object-position: center top` consistent with project rule; verify visual crop).
- No brand logo, social icons, payment icons, fonts, videos, or other images are required in this section. Marquee assets belong to Hero; shared shell owns its own assets.

---

## 8. Responsive behavior

Figma supplies only 1440px Desktop and 390px Mobile references. Breakpoints below are **derived implementation decisions (non-token)** consistent with project conventions; exact reference match is required at 1440 and 390.

| Range | Layout | Typography / cards / behavior |
| --- | --- | --- |
| ≥1440 (wrapper max 1440 centered) | Exact desktop: padding 120px 80px; Layout 1280 with columns `minmax(0, 844fr) minmax(0, 380fr)`, gap 56, align-items start; EN [Article, Sidebar]; AR [Article right, Sidebar left] via DOM order + dir | Exact §2.1/§5; image 844×460 radius 32; Article gap 28; Sidebar gap 20; next card 380 wide; meta single line; sidebar cards fixed-designed 380 width |
| 1100–1439 (fluid desktop) | Inline padding `clamp(40px, 5.55vw, 80px)`; block padding 120px 0; Layout grid `minmax(0, 844fr) minmax(0, 380fr)` gap `clamp(32px, 3.89vw, 56px)`; Article & Sidebar fluid widths; image `aspect-ratio: 844/460`, width 100%; sidebar cards 100%; next card `clamp(280px, 26.4vw, 380px)` or `max-width: 380px` | Title `clamp(36px, 3.06vw, 44px)` (EN 100%, AR 125%); main image radius clamp 28–32; keep desktop type scale where comfortable; meta wraps if needed; sidebar recent text col flex 1 min-width 0; avoid fixed heights; hover/focus targets preserved |
| 768–1099 (tablet derived) | **Stack single column:** Layout becomes VERTICAL; width `min(100%, 760px)` centered (or max-width 760px with side gutters); padding `80px clamp(32px, 5vw, 40px)` (vertical rhythm derived); Article full width then Sidebar with 40px gap (same content-first order both locales); image `aspect-ratio: 844/460` or `clamp(300px, 46vw, 420px)` height, radius 28; Sidebar cards full width, rows full width minus padding | Title `clamp(32px, 5vw, 44px)`; quote `clamp(17px, 2.3vw, 21px)`; body 16–17px with EN 150% / AR 165%; meta uses flex-wrap; sidebar recent row text col flex 1 min-width 0; next card max-width 380px aligned inline-end? Keep row stack/wrap safe — prefer next card full column width or align at inline-end without overflow; verify 768 and 820 and 1024. This single-column tablet decision is derived because Figma has no tablet frame and prioritizes long-form readability. |
| ≤767 (mobile reference 390) | Exact mobile: padding 64px 20px; Layout width 100% VERTICAL gap 40; Article full width gap 20; image aspect 350/230, width 100%, radius 24; Sidebar full width, cards gap 20; rows width 100% (reference 296 inner), recent image 72×72 fixed, text col flex 1; bottom row VERTICAL, back link then full-width next card | Exact §2.2: title 28px (EN 100% / AR 125%); quote 17px (EN 155% / AR 175%); body 15px (EN 150% / AR 165%); meta `flex-wrap: wrap` gap 10 — EN wraps read-time to line 2 at left/inline-start; **AR wraps read-time to line 2 at right/inline-start (never x=-54 clipping)**; share row stays single line; next card width 100%, height auto (reference EN 128 / AR 106); sidebar cards height auto, recent row min-height 72 grows when titles wrap |
| ≤360 / 320 narrow guard | Same mobile stack with reduced gutters if needed (e.g., `padding-inline: clamp(16px, 5vw, 20px)`), inner width at 320 = 288 with 16px gutters; image aspect scales; sidebar card padding `clamp(18px, 6.6vw, 26px)` so rows remain readable; next card full width; share pill 128–187 fits within ~248+ inner width; meta wraps to 2–3 lines as needed | Title clamp lower bound ~24px or allow natural wrap at 28px; ensure words/titles wrap, no overflow; `Recent Posts` row: image 72 + gap 14 + text col ≥ 120; allow row height auto (not fixed 72); card/row min-heights only; category label + 28px count fit; search input min-width 0; no horizontal page scroll at 320 |

**Important responsive fixes / derived decisions:**
- **AR mobile meta row is a verified Figma clipping defect:** the 404px-wide row sits at x=-54 inside a 350px column with `clipsContent: true` on Article/Layout/section. Reproducing it would hide the beginning of the first pill and violate pass criteria (no clipped/hidden content, no negative overflow). Implementation must use logical wrapping (`flex-wrap: wrap`) so all three chips/pills are fully visible, stacked 2 lines at 350px in AR; this is a deliberate accessible responsive resolution (D-BPA9), not a spec invention of new content.
- **EN mobile meta row** already wraps in Figma: chip+date on line 1, read-time on line 2. Use the same wrapping behavior at all mobile widths; do not fix to a 404px row.
- **Bottom row gap:** desktop uses SPACE_BETWEEN; mobile reference y coordinates show 0px visible gap between back link and next card (24+128=152 EN; 26+106=132 AR), even though the Figma row declares itemSpacing 16 with SPACE_BETWEEN. Implement natural flow with the measured visual spacing at 390 and allow height to grow; if a small gap is introduced at narrower widths for focus/hit separation, document as derived and verify. Do not hard-code 152/132 heights.
- **Cards/rows:** use `min-height`/padding/aspect-ratio, not fixed heights, for next card, recent rows, category rows, and buttons; Arabic line-height 125%/165%/175% must be allowed to expand.
- **Fluid values:** container `max-width: 1440px`; CSS module media queries matching project conventions (`max-width: 767px`, tablet 768–1099, desktop ≥1100), fluid padding `clamp()`, grid ratios, and `min-width: 0` on flex children.
- Verify at 320, 360, 375, 390, 414, 430, 768, 820, 1024, 1099, 1100, 1280, 1366, 1440, 1920, 2560; no horizontal scroll, overlap, clipped text/cards, or hidden controls.

---

## 9. RTL requirements

- **Direction:** `<html lang="ar" dir="rtl">`; section inherits or receives `dir`. Use logical CSS (`margin-inline`, `padding-inline`, `inset-inline-*`, `text-align: start`, `border-inline`, logical flex/grid auto-placement). Physical coordinates only where an approved Figma rotation/composition requires and is documented.
- **DOM order and desktop layout:** DOM order `[Article, Sidebar]` at all sizes. With `dir="rtl"` and two-column grid/flex, Article sits on the right (inline-start) and Sidebar on the left (inline-end), matching AR Desktop frame (`Sidebar` x=0..380, `Article` x=436..1280). On mobile Layout becomes vertical: Article appears above Sidebar in both locales (DOM order preserved).
- **Article internals:**
  - Text alignment right (`text-align: start`); title, quote, paragraphs, next card text all right-aligned in AR.
  - **Meta row:** DOM logical order `[Chip (الصحة النفسية), Date pill, Read-time pill]`; with `dir="rtl"` this places chip rightmost, date middle, read-time leftmost, matching AR desktop visual order left→right read-time/date/chip. Icons inside pills: DOM `[icon, text]` yields icon at inline-start (left in EN, right in AR) and text after it logically; matches AR icon at x=106/114 inside pills. Pill padding/gap identical. At AR mobile widths the row wraps safely: line 1 chip + date, line 2 read-time, each line starting from the right (do not use physical left offsets).
  - **Quote:** DOM `[bar, text]` puts bar at inline-start: left in EN (x=0) and right in AR (x=840 desktop / x=346 mobile) with 20px gap; matches both frames. Quote text right-aligned AR; bar stays fixed lime.
  - **Share row:** container aligned to inline-start (left EN, right AR — AR frame x=657..844). DOM `[label, button]` puts label at inline-start and button at inline-end: EN label left/button right; AR label right/button left, matching frame. Inside button DOM `[icon, text]` puts icon at inline-start: left in EN, right in AR (AR node text x=17, icon x=95), matching. Use exact labels `SHARE`/`Copy link` vs `مشاركة`/`نسخ الرابط`; no uppercase transform/letter-spacing for Arabic.
  - **Bottom row:** `justify-content: space-between` with DOM `[back link, next card]`: EN back left/card right; AR back right/card left, matching AR desktop frame. On mobile vertical, DOM order puts back link first (top) then card below in both locales; AR frame indeed has back at y=0 and card y=26. Back link internal DOM `[arrow, text]`: EN arrow left `←` + text; AR arrow right `→` + text to left, matching node positions (`العودة للمدونة` x=0..91, `→` x=99..109). Keep exact arrow glyphs (`←` EN, `→` AR back; `→` EN next label, `←` AR next label) — do not mirror them programmatically. Next card AR text right-aligned; label/title order top-to-bottom; exact `المقال التالي ←` and title.
  - **Card sizes:** AR next card height 106 desktop / mobile vs EN 128 at reference because Arabic title fits one line; allow auto height; next card label/title use AR fonts/line-heights.
- **Sidebar internals:**
  - Search card: DOM `[input, icon-circle]` places input at inline-start and circle at inline-end: EN input left/circle right; AR input right/circle left, matching AR frame (circle x=23 left; text x=77..369 right-aligned). Placeholder right-aligned in AR; input `dir="rtl"`; icon 18px inside circle.
  - Sidebar headings: DOM `[bar, title]` puts lime bar at inline-start (left EN, right AR) and title after it; AR frame header at right with `الفئات`/`أحدث المقالات` visually left of the bar (bar right x=79/165). Use logical flex order, no `row-reverse` hacks. Alexandria Black 20px / 125%, no tracking/uppercase.
  - Categories rows: DOM `[label, count]` with `justify-content: space-between` puts label at inline-start (left EN/right AR) and count circle at inline-end (right EN/left AR); matches AR frame (label right x=272, count circle left x=16) and keeps DOM reading order label → count. Row text right-aligned AR; count digits isolated; no active state unless approved.
  - Recent Post rows: DOM `[image, col]` puts image at inline-start (left EN/right AR) and text col at inline-end (right EN/left AR) under flex row? Check: with `dir="rtl"` and DOM [image, col], first image is on right, col to its left — matches AR frame (image x=254 right, col x=0 left). EN LTR image left, col right — matches. Text col right-aligned in AR; title/date line order vertical same; allow 2-line wrapping in AR mobile col 210 (row height 72, col 62 centered) without clipping.
  - Sidebar heading bars, search circle, count circles stay fixed lime in both themes; search icon/count numerals `#0c0c0c`; links/buttons apply accent-text if active.
- **Mixed content / bidi:** AR dates (`07 ديسمبر 2026`, `04 ديسمبر 2026`, `01 ديسمبر 2026`) include Latin digits; wrap digit groups in `<bdi dir="ltr">` or use Unicode isolation so day/month/year stay in order. Count `1` is neutral; center inside circle. Arrows `←`/`→` can reorder against Arabic text; isolate arrow glyph in its own `<span aria-hidden="true">` or `<bdi>` and control visual order logically. Category/chip labels are Arabic only; no italic/uppercase/negative tracking. English copy uses Roboto/Space Grotesk/Archivo roles; do not substitute Arabic fonts for English or vice versa.
- **RTL motion:** Implementer-owned reveal should not assume LTR direction; use opacity/translateY or logical inline-start origins for divider/line growth. Verify animations in AR (desktop + mobile) with reduced motion; no clipping of Arabic ascenders/descenders during transforms; observer cleanup.
- Verify AR and EN separately at desktop/mobile, both themes, and intermediate widths; never approve from mirrored screenshots.

---

## 10. Implementation notes

- **Suggested files (only after explicit owner approval):** `src/components/blog/blog-post-article.tsx` + `blog-post-article.module.css`; optional `blog-post-article-data.ts` for typed EN/AR copy following `*-data.ts` convention; optional minimal `"use client"` island(s) for copy-link/search/reveal. Keep Server Component by default. No Blog Post page route exists yet; do not create a route, slug, or listing integration unless explicitly scoped. Existing `src/app/[locale]/blog/page.tsx` listing placeholder stays untouched.
- **Page composition (future approved route):** Hero (with shared Marquee inside Hero per `blog-post-hero.md`) → Article section (this handoff) inside `<main>`; global `Navbar`, `GlobalCTA`, `SiteFooter` remain in `src/app/[locale]/layout.tsx` once. Do not duplicate shell components or import them here.
- **Asset rendering:** use `next/image` with `/images/blog/blog-post/hero.webp` for main image (reused from Hero path; identical hash, no duplicate file) and `/images/blog/blog-post/recent-post-workout.webp` + `/images/blog/blog-post/recent-post-nutrition.webp` for thumbnails; `sizes` main `(max-width: 767px) 100vw, (max-width: 1099px) 760px, 844px` (tune to actual container) and thumbnails `72px`; `object-fit: cover; object-position: center top`; no `priority` (below fold) — lazy by default; no runtime Figma URLs; `alt` per D-BPA2.
- **Tokens/CSS:** consume semantic variables for colors; scope direct values in CSS module. Use `:global(html[lang="ar"])` for Arabic font/line-height/tracking/order overrides where needed and `:global(html[data-theme="light"])` only for values not covered by variables (most map directly via tokens). Use logical properties, `min-width: 0`, `overflow-wrap`/natural wrapping, no fixed heights on text/cards; use `isolation: isolate` only where needed. Do not modify global token values or shared component CSS without a scoped update.
- **Copy/data:** type EN/AR content in typed data structures matching existing project pattern; keep Arabic and English independently authored as captured in §3; next-post/recent titles share exact C1 copy in each locale; do not machine-translate or invent excerpt/category/search result copy. Any accessible labels/status text not present in Figma must be flagged/approved (D-BPA3, D-BPA6); provisional hidden labels in §6.1 are localization additions for accessibility, not visible copy.
- **Interactions:** implement only approved behaviors. Back link → localized `/blog` listing; Copy link → clipboard behavior per D-BPA3; search/category/recent/next-post only per owner decisions; no dead links, no fake routes, no disabled controls hidden from keyboard. If clipboard/search needs browser APIs, isolate in minimal client components; handle errors safely; clean up listeners/observers; avoid page reloads on search Enter when unbound.
- **Motion:** Implementer-owned per §6.4; no new dependency (GSAP/Framer not installed and require owner approval); use CSS transitions/keyframes + minimal IntersectionObserver island with default-visible fallback; reduced-motion static; verify cleanup (unobserve/disconnect) and no duplicate triggers; avoid CLS via aspect-ratio containers; hover/focus micro-transitions restrained.
- **Accessibility:** Hero owns the sole `h1`; Article title is `h2`; section labelled by title; Sidebar `<aside>` with accessible localized label; sidebar card headings `h3` (keep heading hierarchy valid); blockquote for quote; real `<button>` for copy link, real `input` with label for search; decorative icons/bars/divider hidden; focus-visible preserved; aria-live status for clipboard only if approved; adequate hit areas; alt per D-BPA2; contrast in both themes; reduced motion honored.
- **No horizontal drag:** do not import `useHorizontalDrag` or add pointer/touch drag logic in Article/Sidebar (not applicable; see §6.5). No Marquee in Article.
- **Do not touch:** `Navbar`, `GlobalCTA`, `SiteFooter`, `src/app/[locale]/layout.tsx` mounting order, shared `Marquee`, Hero implementation/handoff, Blog listing implementation/handoffs, approved Home sections, existing assets outside added Blog Post folder, Figma file, C2/C3 nodes. No new dependencies, no preview/demo routes, no route creation.
- **Research-only status:** this task only copied verified local WebPs under `public/images/blog/blog-post/` and authored this handoff + `blog-post-hero.md`. No source/config/route changes; no dev server/browser QA run.

---

## 11. Unresolved owner decisions

### D-BPA1 — Implementer-owned Article/Sidebar animation treatment (no Figma motion exists)

**Verified:** `get_motion_context` returns zero motion nodes for all Article frames; no prototype transitions/autoplay/hover animation; mandatory project rule still requires intentional animation for every section.
- **Options:** (A) CSS-only subtle initial-load reveal/keyframes (no observer, but may finish before user scrolls to section); (B) **recommended** restrained scroll-triggered reveal using CSS + minimal IntersectionObserver client island comparing image/meta/title/quote/body/sidebar cards with staggered opacity/translateY and logical divider growth, default visible without JS; (C) add GSAP/ScrollTrigger or Framer Motion (requires dependency approval per `AGENTS.md` §13, not currently installed).
- **Recommendation:** B. **Provisional assumption:** B, isolated in a small reveal wrapper/classes with static fallback; reduced-motion always static final state; no new dependencies.
- **Impact of changing:** motion feel/performance/client bundle only; no copy/layout/asset change; A may not animate when scrolled into view; C requires dependency approval.

### D-BPA2 — Image alt treatment (main article photo + recent thumbnails)

**Verified:** Figma image fills have empty alt; adjacent title/copy conveys content; thumbnails sit beside recent-post titles.
- **Options:** (a) **recommended** decorative `alt=""` on main photo and thumbnails (matches Figma empty alt; thumbnails redundant with adjacent titles); (b) localized descriptive alt on main photo (requires owner-approved EN/AR wording describing the image) and `alt=""` on thumbnails; (c) descriptive alt everywhere.
- **Recommendation:** (a). **Provisional assumption:** `alt=""`; images remain normal decorative `<img>` (not `aria-hidden`).
- **Impact of changing:** screen-reader description/verbosity only; requires approved localized copy if descriptive.

### D-BPA3 — Copy link button behavior and status copy

**Verified:** outlined `Copy link` / `نسخ الرابط` button exists in all frames; prototype has no reaction; no behavior or success copy specified.
- **Options:** (A) **recommended** copy the current article's canonical URL to clipboard on click, keep label unchanged visually, announce success/failure via a visually hidden `aria-live="polite"` status (requires owner-approved localized wording, e.g. "Link copied" / "تم نسخ الرابط" and error wording); (B) clipboard copy only with no announcement/visual feedback; (C) unbound callback placeholder until owner defines behavior.
- **Recommendation:** A (accessible feedback without changing visible Figma layout; status copy needs owner sign-off). **Provisional assumption:** A with proposed hidden status strings; if copy fails, silent-safe fallback/no navigation or fallback message per owner. If owner rejects hidden copy, use A without status (silent copy).
- **Impact:** browser clipboard/HTTPS permissions, client island needed, localized accessibility copy, user feedback; changing later affects only Copy-link component/handoff.

### D-BPA4 — Back to Blog link destination

**Verified:** Back link styled as accent text + arrow; prototype has zero reactions; existing app has Blog listing route `/blog` (`src/app/[locale]/blog/page.tsx` placeholder).
- **Options:** (A) **recommended** localized `Link` to `/blog` (existing approved listing route; label `BACK TO BLOG` / `العودة للمدونة`); (B) unbound callback until listing page implementation is approved; (C) external URL (not indicated by C1).
- **Recommendation:** A. **Provisional assumption:** A, uses `@/i18n/navigation` `Link` preserving locale; no new route created.
- **Impact:** navigation/UX/SEO; if Blog Post route path differs later, review relative breadcrumb/back linking.

### D-BPA5 — Next-post card destination, post-detail route/slug, and data source

**Verified:** card shows label `NEXT POST →` / `المقال التالي ←` and title `Home Workout Routine for Beginners (No Equipment)` / `روتين منزلي للمبتدئين (بدون أجهزة)`; prototype has zero reactions; no individual Blog Post route/slug exists in the app, and C1 sitemap does not expose the next post URL.
- **Options:** (A) **recommended** until a Blog Post route/slug and post dataset are approved: render the next-post card as a visually complete but non-navigating static `<article>`/card (not a dead `<a>`), and wire it as a localized link once the approved route exists; (B) unbound button/callback placeholder; (C) implement `/blog/[slug]` route now with slug `home-workout-routine-for-beginners` (invents structure outside this handoff; needs explicit route/data scope).
- **Recommendation:** A. **Provisional assumption:** A — static card, no link; if owner wants immediate click, B callback until route approved. Never render `href="#"` or a dead route.
- **Impact:** routing, SEO, next-post data/lookup, accessibility (card is not announced as link until wired); changing after implementation requires adding Link/route and maybe CMS lookup.

### D-BPA6 — Sidebar search input behavior and accessible labeling

**Verified:** search pill with placeholder `Search...` / `بحث...`, 44×44 lime circle with 18px search icon; no prototype reaction, no search results/backend specified. Existing Blog listing handoff treats search as UI-only placeholder.
- **Options:** (A) **recommended** UI-only search input: real `<input type="search">` with localized placeholder and approved visually hidden accessible label (e.g. "Search articles" / "ابحث في المقالات"), no filtering/navigation/page reload; lime circle decorative (not a dead submit button); (B) client-side filter of something on page (no post list exists in Article; not meaningful without scoped behavior); (C) submit/navigate to listing search route/query or backend (requires route/query/search backend spec from owner); (D) unbound callback/static visual placeholder only.
- **Recommendation:** A, matching existing listing handoff; owner to approve/confirm hidden accessible label wording. **Provisional assumption:** A, input accepts typing but performs no search; no form reload; circle decorative with `aria-hidden`.
- **Impact:** if C chosen, needs client/server search scope, listing integration, query URL, loading/empty states; if A, must be clearly scoped as UI-only to avoid misleading expectations.

### D-BPA7 — Categories behavior and data source

**Verified:** two rows `Fitness` `1`, `Nutrition` `1` (`اللياقة`, `التغذية`) with lime count circles; no prototype reaction, no active/hover state; existing listing handoff has open category decision (unbound callbacks). Data likely C1 snapshot.
- **Options:** (A) **recommended** for this Article handoff: render categories as static informational rows (or `<ul>` items) with exact labels/counts, no click behavior/dead links; later wire when listing category filter/query convention is approved; (B) buttons/links with unbound callbacks matching listing provisional pattern; (C) localized links to `/blog?category=...` or future category routes (needs route/query/data agreement); (D) client-side filtering (no list on Article, so not meaningful here).
- **Recommendation:** A for Article (avoid inert interactive controls); owner may align with listing decision later. **Provisional assumption:** A; if listing team implements category links, switch to B/C with shared data source.
- **Impact:** interactivity/accessibility, data model (static snapshot vs dynamic counts), consistency with Blog listing sidebar/filters.

### D-BPA8 — Recent Posts behavior, destinations, and data source

**Verified:** two recent rows with titles/dates and verified local thumbnails; no prototype reaction; individual post routes/slugs not defined; content matches C1 snapshot (`04 Dec 2026`, `01 Dec 2026`).
- **Options:** (A) **recommended** for initial Article build: static typed EN/AR data snapshot from C1 with verified thumbnails; rows are non-navigating list items until post-detail routes/slug strategy/data source are approved; (B) rows as unbound callback placeholders; (C) link rows to proposed `/blog/[slug]` using derived slugs (route/data scope required); (D) dynamic/CMS-driven recent posts (requires data source, ordering, image pipeline, fallback behavior, owner approval).
- **Recommendation:** A; if next-post route is approved, wire B/C consistently. **Provisional assumption:** A — static typed data; no dead links.
- **Impact:** data architecture (static C1 data vs CMS), required slug fields, thumbnail management, link accessibility/SEO; content updates require owner-supplied data if dynamic.

### D-BPA9 — AR mobile meta-row overflow/clipping resolution

**Verified:** AR Mobile meta frame `4303:73796` is 404×37 at x=-54 inside a 350px column and is clipped by parent frames (`clipsContent: true`); EN Mobile already wraps read-time pill to line 2. Reproducing the Figma clipping would hide content and fail responsive/RTL acceptance criteria.
- **Options:** (A) **recommended** wrap the meta row logically with `flex-wrap: wrap; row-gap: 10px` so at 350px the read-time pill moves to a second line, all pills fully visible, aligned to inline-start (right in AR / left in EN); (B) shrink pills/type to force single line (would diverge from verified type/padding/accessibility and still tight at 320); (C) keep single row overflowing horizontally or clipped (forbidden by pass criteria/hidden content).
- **Recommendation:** A. **Provisional assumption:** A — layout fix only; copy/sizes/pills unchanged; AR at 390 shows chip+date line 1, read-time line 2, right-aligned; verify EN wraps identically to Figma.
- **Impact:** slight vertical height increase / spacing change vs the clipped AR Figma frame; ensures full content visibility and RTL compliance; no copy/asset changes.

### Cross-reference — Hero and listing owner decisions

- Hero motion loop/once, Marquee presentation, Hero photo alt, and Hero breadcrumb/route decisions live in `research/blog/blog-post-hero.md` §11 (D-BPH1–D-BPH4). Article implementation must stay consistent with shared route/slug decisions (D-BPH4) and listing category/search conventions where applicable.
- Existing `research/blog/blog-hero.md` and `research/blog/blog-posts.md` retain their own pending listing decisions/assets; do not overwrite or alter them.

---

## 12. Acceptance criteria

- [ ] C1 Blog Post `02 Article` matches 1440 and 390 references in EN/AR and Dark/Light: exact copy per §3 (category, date, read time, title, quote, two body paragraphs, SHARE/Copy link, back link, next-post card, sidebar search/categories/recent posts); exact typography/fonts/line-heights; desktop frame heights EN 1423 / AR 1446, mobile EN 1818 / AR 1736 (height differences from wrapping/type are expected and natural).
- [ ] Desktop layout: padding 120/80, Layout 1280 with Article 844 + gap 56 + Sidebar 380; EN Article left/Sidebar right; AR Article right/Sidebar left; Article gap 28; Sidebar gap 20; image 844×460 radius 32; next card correct side/size (380×128 EN, 380×106 AR); share/back/meta alignment matches locale.
- [ ] Mobile layout: padding 64/20, Layout 350 vertical gap 40; Article then Sidebar both locales; image 350×230 radius 24; Article gap 20; title 28px; quote/body sizes per §2.2; sidebar cards full width with correct heights/rows; bottom row back link above full-width next card; no fixed-height clipping.
- [ ] Meta row implemented with logical wrap: EN mobile chip+date line 1, read-time line 2; AR mobile wraps all pills visibly without x=-54 clipping/negative offset; desktop AR/EN meta rows single line at full width; pill icons/colors/strokes/typography exact; date numerals bidi-safe.
- [ ] All image assets load from verified local paths: `/images/blog/blog-post/hero.webp` (main Article image), `/images/blog/blog-post/recent-post-workout.webp`, `/images/blog/blog-post/recent-post-nutrition.webp`; `next/image` with appropriate `sizes`/lazy loading (no priority below fold), `object-fit: cover; object-position: center top`, radius 32/24 main + 14 thumbs; no runtime Figma URLs, broken requests, or duplicated conflicting listing asset paths.
- [ ] Dark/Light tokens match §4: section bg, primary/secondary/muted text, accent text, subtle strokes, surfaces/elevated rows, fixed lime chip/quote bar/search circle/count circles/sidebar bars, on-lime `#0c0c0c`; both themes visually checked in EN/AR desktop/mobile.
- [ ] Sidebar: search pill with real labelled input/placeholder, lime circle, icon, 44×44; Categories card with heading, lime accent bar, two rows with labels/counts/states per D-BPA7; Recent Posts card with heading, two rows with verified thumbnails/titles/dates; RTL mirror order and logical alignment exact; AR mobile recent title wraps without clipping.
- [ ] Share/quote/bottom row: quote bar side and 20px gap, body/divider widths, outlined copy-link pill, back-link arrow/text per locale, next card padding/radius/labels/titles; Copy link/back/next/category/recent/search behavior matches approved owner decisions (D-BPA3–D-BPA8); no dead links/fake routes/unbound `href="#"`; keyboard focus visible; no invented active/selected states.
- [ ] Motion: intentional Implementer-owned animation treatment implemented per approved D-BPA1 (provisional restrained scroll reveal for image/meta/title/quote/body/sidebar cards with logical direction), no Figma motion claimed; all content visible if JS/observer fails or animation unsupported; `prefers-reduced-motion: reduce` static final state; no layout shift; IntersectionObserver/listeners cleaned up (unobserve/disconnect) on unmount; no new animation dependency without approval.
- [ ] RTL verified independently in AR Desktop + Mobile, Dark + Light: DOM order [Article, Sidebar] gives Article right/Sidebar left desktop and Article above Sidebar mobile; meta chips logical order/visual order; quote bar right; share row right-aligned with pill left/label right; back link right with arrow `→` right; next card left desktop/mobile below; sidebar headings bar right; categories label right/count left; recent image right/text left; bidi dates/counts/arrows correct; Arabic line-heights 125/165/175% no clipping. EN verified separately.
- [ ] Responsive checks show no horizontal page scroll, overlap, clipped text/cards, or hidden controls at 320, 360, 375, 390, 414, 430, 768, 820, 1024, 1099, 1100, 1280, 1366, 1440, 1920, 2560; tablet single-column derived layout is intentional; cards/rows/next card auto-height; long Arabic/English text wraps naturally; narrow 320 layout remains usable.
- [ ] Global shared shell (`Navbar`, `GlobalCTA`, `SiteFooter`) remains mounted exactly once via `src/app/[locale]/layout.tsx`; Article/Sidebar does not import or duplicate shell landmarks; no Marquee in Article; Hero remains responsible for shared Marquee inside Hero.
- [ ] Accessibility: single page `h1` in Hero (Article title `h2`), section labelled, Sidebar `<aside>` labelled, subordinate headings valid, `<blockquote>` quote, paragraphs real `<p>`, real button for Copy link, labelled search input, decorative icons/bars/divider hidden, adequate touch targets/focus-visible, contrast both themes, alt per D-BPA2, copy status `aria-live` if approved, reduced motion; no horizontal-drag hook/custom drag logic added (not applicable).
- [ ] Implementation verification after approval: `npm run lint`, `npx tsc --noEmit`, `npm run build` pass or exact environment failure recorded; browser/manual checks across width/locale/theme/motion matrix and interactions above; report completed work vs remaining owner decisions and wait for explicit approval before starting any other section.
