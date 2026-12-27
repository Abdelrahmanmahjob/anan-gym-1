# Research Handoff — Blog Page · Posts Section

**Status:** Research complete — ready for implementation
**Mode:** RESEARCH ONLY (no code changes made)
**Target:** ANAN Gym blog page — Posts section (`02 Posts`)
**Concept:** C1 only

---

## 1. Scope and exact Figma node IDs

**Official Figma file:** `ey0NSc6JhioBxCabm4aXux` — Anan Gym Landing Concepts — After changes

**Page:** C1 · Hi-Fi EN (`2:11`) and C1 · Hi-Fi AR (`2:12`)
**Section:** Inner · EN · Blog (`4303:54782`) / Inner · AR · Blog (`4303:72399`)
**Posts frame:** `02 Posts` — inside each Desktop/Mobile × Dark/Light blog frame

| Locale / viewport / theme | Blog frame | Posts node | Frame size |
| --- | --- | --- | --- |
| EN desktop dark | `4303:54783` | `4303:54854` | 1440×1340 |
| EN desktop light | `4303:55001` | `4303:55072` | 1440×1340 |
| EN mobile dark | `4303:55219` | `4303:55268` | 390×2178 |
| EN mobile light | `4303:55416` | `4303:55465` | 390×2178 |
| AR desktop dark | `4303:72400` | `4303:72471` | 1440×1340 |
| AR desktop light | `4303:72618` | `4303:72689` | 1440×1340 |
| AR mobile dark | `4303:72836` | `4303:72885` | 390×2186 |
| AR mobile light | `4303:73033` | `4303:73082` | 390×2186 |

**Posts internal structure (EN desktop dark, representative):**

- `4303:54854` Posts frame (1440×1340)
  - `4303:54855` Layout (1280×1100, HORIZONTAL auto-layout, itemSpacing 48)
    - `4303:54856` Posts column (852×1100, VERTICAL, itemSpacing 28)
      - `4303:54857` Featured post (852×520)
        - `4303:54858` Rectangle (852×520, GRADIENT_LINEAR fill — dark overlay)
        - `4303:54859` Text frame (780×228)
          - `4303:54860` Meta frame (217×34)
            - `4303:54861` Chip frame
            - `4303:54863` "07 Dec 2026" TEXT (Readex Pro Regular, 13px)
          - `4303:54864` "Benefits of Daily Exercise for Mental Health" TEXT (Archivo Black Italic, 40px, white)
          - `4303:54865` Desc TEXT ("Learn how daily exercise reduces stress..." Roboto Regular, 16px, #cccccc)
          - `4303:54866` See more frame (84×24)
            - `4303:54867` "See more" TEXT
            - `4303:54868` "→" TEXT
      - `4303:54869` Card (852×262)
        - `4303:54870` Image frame (300×260, IMAGE fill)
        - `4303:54871` Text frame (550×260)
          - `4303:54872` Meta frame (186×36)
            - `4303:54873` Chip frame
            - `4303:54875` Frame (category + date)
          - `4303:54880` "Home Workout Routine for Beginners (No Equipment)" TEXT (Archivo Black Italic, 26px, white)
          - `4303:54881` Desc TEXT ("Start training at home..." Roboto Regular, 15px, #b5b5b5)
          - `4303:54882` See more frame
      - `4303:54885` Card (852×262) — same structure as Card 1, "Nutrition for Fitness: What to Eat for Better Performance"
    - `4303:54901` Sidebar (380×558, VERTICAL, itemSpacing 20)
      - `4303:54902` Card (380×66)
        - `4303:54903` "Search..." TEXT (Roboto Regular, 15px, #8a8a8a)
        - `4303:54904` Frame
      - `4303:54908` Card (380×202, fill #161616, stroke #2a2a2a, radius 28)
        - `4303:54909` Categories header frame (133×20)
          - `4303:54910` Rectangle
          - `4303:54911` "Categories" TEXT
        - `4303:54912` Category card (326×52, fill #1f1f1f)
          - `4303:54913` "Fitness" TEXT
          - `4303:54914` Frame
        - `4303:54916` Category card (326×52, fill #1f1f1f)
          - `4303:54917` "Nutrition" TEXT
          - `4303:54918` Frame
      - `4303:54920` Card (380×250, fill #161616, stroke #2a2a2a, radius 28)
        - `4303:54921` Recent Posts header frame (156×20)
          - `4303:54922` Rectangle
          - `4303:54923` "Recent Posts" TEXT
        - `4303:54924` Recent post card (326×72)
          - `4303:54925` Image frame
          - `4303:54926` Col frame (title + date)
        - `4303:54929` Recent post card (326×72)
          - `4303:54930` Image frame
          - `4303:54931` Col frame

**Posts internal structure (AR desktop dark, representative):**

- `4303:72471` Posts frame (1440×1340)
  - `4303:72472` Layout (1280×1100, HORIZONTAL, itemSpacing 48) — **RTL order: Sidebar first, then Posts**
    - `4303:72473` Sidebar (380×558)
    - `4303:72506` Posts column (852×1100, VERTICAL, itemSpacing 28)
      - `4303:72507` Featured post
      - `4303:72519` Card
      - `4303:72535` Card

**EN Desktop Dark — Posts copy:**

Featured post:
- Chip date: "07 Dec 2026"
- Chip category: "MENTAL HEALTH" (uppercase, small)
- Title: "Benefits of Daily Exercise for Mental Health" (Archivo Black Italic, 40px)
- Desc: "Learn how daily exercise reduces stress, improves mood, boosts focus, and supports mental well-being for a healthier, happier lifestyle." (Roboto Regular, 16px)
- See more: "See more →"

Card 1:
- Date: "04 Dec 2026"
- Category: "FITNESS"
- Title: "Home Workout Routine for Beginners (No Equipment)" (Archivo Black Italic, 26px)
- Desc: "Start training at home with a beginner-friendly, no-equipment routine that builds strength and burns calories." (Roboto Regular, 15px)
- See more: "See more →"

Card 2:
- Date: "01 Dec 2026"
- Category: "NUTRITION"
- Title: "Nutrition for Fitness: What to Eat for Better Performance" (Archivo Black Italic, 26px)
- Desc: "Discover the best foods for fitness, including pre- and post-workout meals, hydration tips, and balanced nutrition." (Roboto Regular, 15px)
- See more: "See more →"

Sidebar:
- Search: "Search..." (Roboto Regular, 15px)
- Categories header: "Categories"
- Category 1: "Fitness"
- Category 2: "Nutrition"
- Recent Posts header: "Recent Posts"
- Recent post 1: "Home Workout Routine for Beginners (No Equipment)", "04 Dec 2026"
- Recent post 2: "Nutrition for Fitness: What to Eat for Better Performance", "01 Dec 2026"

**AR Desktop Dark — Posts copy:**

Featured post:
- Chip date: "07 ديسمبر 2026"
- Chip category: "الصحة النفسية"
- Title: "فوائد التمرين اليومي للصحة النفسية" (Alexandria Black, 40px)
- Desc: "تعرّف كيف يقلل التمرين اليومي التوتر ويحسن المزاج ويرفع التركيز ويدعم صحتك النفسية." (Readex Pro Regular, 16px)
- See more: "عرض المزيد ←" (RTL: arrow leads)

Card 1:
- Date: "04 ديسمبر 2026"
- Category: "اللياقة"
- Title: "روتين منزلي للمبتدئين (بدون أجهزة)" (Alexandria Black, 26px)
- Desc: "ابدأ التمرين في المنزل بروتين مناسب للمبتدئين بدون أجهزة، يبني القوة ويحرق السعرات." (Readex Pro Regular, 15px)
- See more: "عرض المزيد ←"

Card 2:
- Date: "01 ديسمبر 2026"
- Category: "التغذية"
- Title: "تغذية اللياقة: ماذا تأكل لأداء أفضل" (Alexandria Black, 26px)
- Desc: "اكتشف أفضل الأطعمة للياقة، بما فيها وجبات قبل التمرين وبعده ونصائح الترطيب والتغذية المتوازنة." (Readex Pro Regular, 15px)
- See more: "عرض المزيد ←"

Sidebar:
- Search: "بحث..." (Readex Pro Regular, 15px)
- Categories header: "الفئات"
- Category 1: "اللياقة"
- Category 2: "التغذية"
- Recent Posts header: "أحدث المقالات"
- Recent post 1: "روتين منزلي للمبتدئين (بدون أجهزة)", "04 ديسمبر 2026"
- Recent post 2: "تغذية اللياقة: ماذا تأكل لأداء أفضل", "01 ديسمبر 2026"

**Out of scope:** Blog Post individual article page, pagination beyond the 3 visible posts, category filtering (sidebar category cards are UI-only), search functionality (search input is UI-only).

---

## 2. Desktop and Mobile specifications

### Desktop (1440×1340 posts frame)

| Property | EN | AR |
| --- | --- | --- |
| Posts frame | 1440×1340 | 1440×1340 |
| Layout width | 1280px | 1280px |
| Layout | HORIZONTAL, itemSpacing 48 | HORIZONTAL, itemSpacing 48 (Sidebar first — RTL) |
| Posts column | 852×1100, VERTICAL, itemSpacing 28 | 852×1100, VERTICAL, itemSpacing 28 |
| Sidebar | 380×558, VERTICAL, itemSpacing 20 | 380×558, VERTICAL, itemSpacing 20 |
| Featured post | 852×520 | 852×520 |
| Featured image overlay | GRADIENT_LINEAR (2 stops, dark) | GRADIENT_LINEAR |
| Featured title | 40px Archivo Black Italic | 40px Alexandria Black |
| Featured desc | 16px Roboto Regular | 16px Readex Pro Regular |
| Card | 852×262 | 852×262 |
| Card image | 300×260, IMAGE fill | 300×260, IMAGE fill |
| Card title | 26px Archivo Black Italic | 26px Alexandria Black |
| Card desc | 15px Roboto Regular | 15px Readex Pro Regular |
| Card meta (date/category) | 13px / 12px | 13px / 12px |
| Sidebar card (search) | 380×66 | 380×66 |
| Sidebar card (categories) | 380×202, radius 28, fill #161616, stroke #2a2a2a | same |
| Sidebar card (recent posts) | 380×250, radius 28, fill #161616, stroke #2a2a2a | same |
| Recent post card | 326×72 | 326×72 |
| Page margins | 80px desktop | 80px desktop |

### Mobile (390×2178 posts frame EN / 390×2186 AR)

| Property | EN | AR |
| --- | --- | --- |
| Posts frame | 390×2178 | 390×2186 |
| Layout width | 350px | 350px |
| Layout | VERTICAL, itemSpacing 32 (stacked) | VERTICAL (stacked) |
| Posts column | 350×1460 | 350×~1468 |
| Sidebar | 350×558 (stacked below posts) | 350×558 |
| Card | 350×~262 (full width) | 350×~262 |
| Card image | full width × 260 | full width × 260 |
| Page margins | 24px mobile | 24px mobile |

### Intermediate/Tablet (implementer-derived)

- 768px–1099px: transition from 2-column (posts + sidebar) to stacked; reduce itemSpacing; fluid widths
- Card image width scales with column; maintain aspect ratio with `object-fit: cover`
- Sidebar stacks below posts on mobile (verified in Figma mobile layout)

---

## 3. EN and AR differences

**Copy (authored independently per locale — not mirrored):**

| Element | EN | AR |
| --- | --- | --- |
| Featured date | "07 Dec 2026" | "07 ديسمبر 2026" |
| Featured category | "MENTAL HEALTH" | "الصحة النفسية" |
| Featured title | "Benefits of Daily Exercise for Mental Health" | "فوائد التمرين اليومي للصحة النفسية" |
| Featured desc | "Learn how daily exercise..." | "تعرّف كيف يقلل التمرين اليومي..." |
| Card 1 date | "04 Dec 2026" | "04 ديسمبر 2026" |
| Card 1 category | "FITNESS" | "اللياقة" |
| Card 1 title | "Home Workout Routine for Beginners (No Equipment)" | "روتين منزلي للمبتدئين (بدون أجهزة)" |
| Card 1 desc | "Start training at home..." | "ابدأ التمرين في المنزل..." |
| Card 2 date | "01 Dec 2026" | "01 ديسمبر 2026" |
| Card 2 category | "NUTRITION" | "التغذية" |
| Card 2 title | "Nutrition for Fitness: What to Eat for Better Performance" | "تغذية اللياقة: ماذا تأكل لأداء أفضل" |
| Card 2 desc | "Discover the best foods..." | "اكتشف أفضل الأطعمة..." |
| Search placeholder | "Search..." | "بحث..." |
| Categories header | "Categories" | "الفئات" |
| Category 1 | "Fitness" | "اللياقة" |
| Category 2 | "Nutrition" | "التغذية" |
| Recent Posts header | "Recent Posts" | "أحدث المقالات" |
| See more | "See more →" | "عرض المزيد ←" |

**Typography:**
- EN post titles: Archivo Black Italic; AR post titles: Alexandria Black
- EN body/desc: Roboto Regular; AR body/desc: Readex Pro Regular
- EN labels/categories: uppercase small caps style; AR labels: Readex Pro Medium, no uppercase
- Line heights: EN body 1.5, AR body 1.5; display 0.88 EN / 1.18 AR

**Layout (not a simple mirror):**
- EN Layout: Posts column first (left), Sidebar second (right)
- AR Layout: Sidebar first (right-leading in RTL), Posts column second (left-trailing in RTL)
- All text alignment: EN left, AR right
- "See more" arrow: EN "→" trails; AR "←" leads (RTL)
- Arabic post cards are vertically taller where verified (Arabic line-height 1.18, more vertical space needed)
- Dates: EN "07 Dec 2026" format; AR "07 ديسمبر 2026" with Arabic month name

**Mixed content:** Dates contain English numerals in AR (Arabic numerals not used); use bidi isolation for date strings where mixed with Arabic text.

---

## 4. Dark and Light differences

| Property | Dark | Light |
| --- | --- | --- |
| Posts background | #0c0c0c (bg/base) | #f4f4f1 (bg/base) |
| Featured overlay | GRADIENT_LINEAR dark gradient | GRADIENT_LINEAR dark gradient (kept dark for contrast) |
| Featured chip date | #d9d9d9 (light gray) | #6b6b6b |
| Featured chip category bg | #121212 (dark) | #121212 (dark) |
| Featured chip category text | #fcfcfc (white) | #121212 (dark) |
| Featured title | #fcfcfc (white) | #fcfcfc (white — on dark overlay) |
| Featured desc | #cccccc | #cccccc |
| Card title | #fcfcfc (white) | #0c0c0c (dark) |
| Card desc | #b5b5b5 | #4a4a4a |
| Card category chip | #4a4a4a (light gray) | #4a4a4a / #747474 |
| Card date | #8a8a8a | #6b6b6b |
| See more text | #d3fe31 (lime) | #0052cc (blue) |
| See more arrow | #d3fe31 (lime) | #0052cc (blue) |
| Sidebar cards | fill #161616, stroke #2a2a2a | fill #1f1f1f, stroke #121212 |
| Search placeholder | #8a8a8a | #6b6b6b |

**Featured post keeps dark treatment in Light theme:** The featured post rectangle uses a dark gradient overlay with white text even in Light theme (verified: title fill #fcfcfc in Light). Card posts switch to light background with dark text in Light theme.

---

## 5. Layout and typography

**Containers:** 1280px layout width within 1440px frame; 80px page margins desktop, 24px mobile.

**Grid:** No Figma `layoutGrids`. Layout uses HORIZONTAL auto-layout `itemSpacing: 48` desktop; Posts column VERTICAL `itemSpacing: 28`; Sidebar VERTICAL `itemSpacing: 20`. Mobile: VERTICAL `itemSpacing: 32`, stacked.

**Typography variables (from DESIGN_SYSTEM §3):**
- Display/post title: EN Archivo Black Italic; AR Alexandria Black
- Body/desc: EN Roboto Regular; AR Readex Pro Regular
- Labels/category: EN Roboto/Space Grotesk; AR Readex Pro Medium
- Card title: 26px (EN/AR); Card desc: 15px (EN/AR)
- Featured title: 40px (EN/AR); Featured desc: 16px (EN/AR)
- Meta date: 13px; Meta category: 12px

**Direct measurements (not tokens):**
- Featured post: 852×520 desktop; mobile full-width
- Card: 852×262 desktop; mobile full-width (~350px)
- Card image: 300×260 desktop; mobile full-width × 260
- Sidebar: 380×558 desktop; mobile 350×558

**Layout directions:** Logical properties; `text-align: start`; physical `left`/`right` only where verified AR frame differs (sidebar/posts swap order).

---

## 6. Components and interactions

**Reusable components:**
- `Button` — not used (see more uses text link style, not Button component)
- `Image` (next/image) — for post card images (IMAGE fill on `4303:54870`, `4303:54886`) and sidebar recent post images
- `Link` (next-intl) — for "See more" links and category navigation (destinations unbound — callbacks only)
- `Marquee` — not used in Posts section (used in Hero only)

**Variants/states:**
- No hover/active variants found in Figma for posts cards
- Category cards in sidebar are selectable UI (no active state specified)
- "See more" is a text link with arrow

**Interactions:**
- "See more" → unbound callback (destination not exposed in C1)
- Category cards → unbound callbacks
- Search input → UI-only, no search functionality specified

**Motion:**
- **No exported Figma motion** for Posts section
- Under mandatory owner animation decision (AGENTS.md §8), Implementer designs intentional Posts animation (staggered card entrance, featured post reveal, sidebar fade-in)
- Must support `prefers-reduced-motion`
- Must respect RTL (stagger direction should start from inline-start edge in both LTR and RTL)

**Horizontal drag:** Not applicable (posts are vertical cards, not a horizontal carousel). The shared `use-horizontal-drag` hook is NOT required here.

**Accessibility:**
- Card titles as `h3` or heading elements; desc as paragraph
- "See more" links need localized `aria-label`
- Images need localized `alt` or `aria-hidden` if decorative
- Search input needs `aria-label` if implemented
- Focus-visible outline preserved (2px lime, 4px offset)

---

## 7. Asset inventory with verified local paths

| Asset | Purpose | Figma slot | Local path | Status |
| --- | --- | --- | --- | --- |
| Featured post background | Gym photo with dark overlay | `4303:54858` Rectangle | `public/images/blog/blog-post/hero.webp` | 1536×1024 verified C1 WebP |
| Card 1 image | Post card thumbnail | `4303:54870` Image (300×260) | `public/images/blog/blog-post/recent-post-workout.webp` | 1024×1024 WebP, verified C1 asset |
| Card 2 image | Post card thumbnail | `4303:54886` Image (300×260) | `public/images/blog/blog-post/recent-post-nutrition.webp` | 1536×1024 WebP, verified C1 asset |
| Sidebar recent post 1 image | Recent post thumbnail | `4303:54925` Image | `public/images/blog/blog-post/recent-post-workout.webp` | Reuses C1 thumbnail for the same post |
| Sidebar recent post 2 image | Recent post thumbnail | `4303:54930` Image | `public/images/blog/blog-post/recent-post-nutrition.webp` | Reuses C1 thumbnail for the same post |

**Image sources:** Reuse the verified C1 article-sidebar photos for the corresponding posts, as documented in `blog-post-article.md`. Their hashes are `97b984e7f8958deecedaf47c1fe3627dec0292d1` and `02ed2b1002160d4352ca5e20f51496052ba201c1`. Exact listing-node image hashes remain unverified because export is disabled.
- The owner clarified that the featured post includes the gym photo. Reuse the verified C1 article hero image with a dark readability gradient.
- Search filters the posts after 300 ms of inactivity.
- Place under `public/images/blog/posts/` with verified names
- At minimum 1× (300×260 desktop) and 2× (600×520) recommended
- Use `next/image` with `object-fit: cover`, `object-position: center top`; guard with `hasPublicAsset`

---

## 8. Responsive behavior

**Breakpoints (project conventions):**
- `≤ 767px`: Mobile — single column, stacked posts then sidebar, 24px insets
- `768px–1099px`: Tablet — transition 2-column to stacked; fluid widths
- `≥ 1100px`: Desktop — 2-column (posts 852px + sidebar 380px, gap 48px), 80px insets, 1440px cap
- `≤ 360px`: Very narrow guard

**Stacking plan:**
- Desktop: Posts column (left) + Sidebar (right); EN LTR order, AR RTL order (Sidebar leading)
- Mobile: Posts column stacked above Sidebar (content first in both locales)
- Cards stack vertically within posts column on all widths

**Fluid values:** Card width = 100% of column on mobile; 852px fixed desktop. Use `max-width: 100%` and `width: 100%` on images with `object-fit: cover`.

**Overflow prevention:** `min-width: 0` on flex items, wrapping for long Arabic titles, no fixed heights on text containers, allow natural expansion for Arabic line-height 1.18.

---

## 9. RTL requirements

- `dir="rtl"` on `<html>` for Arabic; section sets `dir` via locale
- Logical CSS properties throughout
- **Sidebar/Posts swap in AR:** On desktop, AR Layout places Sidebar before Posts (verified RTL order in `4303:72472`)
- **Card image position:** Image on leading side in RTL (right side visually for AR), text on trailing side
- **"See more" arrow:** `←` leads in AR, `→` trails in EN
- **Arabic typography:** Alexandria Black for titles, Readex Pro for body/labels; line-height 1.18 for Arabic headings; no negative tracking; natural wrapping; avoid fixed heights
- **Mixed content:** Dates with Arabic month names + English numerals; use `<bdi dir="ltr">` for numerals where needed
- Verify Desktop and Mobile separately in AR, both themes, intermediate widths

---

## 10. Implementation notes

**File conventions:**
- Section component: `src/components/blog/blog-posts.tsx` + `blog-posts.module.css`
- Optional interactive: `blog-posts-interactive.tsx` if client state needed (currently all UI-only/callback)
- Data: `blog-posts-data.ts` with typed EN/AR copy
- Page: `src/app/[locale]/blog/page.tsx` (new page)

**Reuse:**
- Global shared shell via `layout.tsx` — never recreate in page
- `next/image` for all post images with `priority` only for featured/above-fold
- `Link` from `@/i18n/navigation` for "See more" and category links (callbacks/unbound)
- `use-horizontal-drag` — NOT required (no horizontal dragging in Posts)

**Theme:** Featured post keeps dark overlay in both themes; cards switch surface per theme. Scope theme overrides with `:global(html[data-theme="light"])`.

**Animation:** Implementer-owned motion. Recommended: featured post fade-in + slide-up, staggered card entrance (from inline-start edge), sidebar fade-in. Reduced-motion: static, all cards visible.

**Data pattern:** Typed en/ar copy in `blog-posts-data.ts`, consistent with existing `*-data.ts` pattern (services-data, classes-data, etc.)

**Preserve:** Do not modify Home page sections or shared components.

**Do not touch:** Navbar, GlobalCTA, SiteFooter, Marquee, Figma file, C2/C3 nodes.

---

## 11. Unresolved owner decisions

| # | Decision/question | Options | Recommended | Provisional assumption | Impact of changing |
| --- | --- | --- | --- | --- | --- |
| 1 | Post images — export from Figma or owner-supplied? | (a) Researcher exports, (b) Owner supplies | (a) if exportable | Images at `public/images/blog/posts/`, `hasPublicAsset` guard | Missing images = empty layout slots; path changes require code + docs |
| 2 | "See more" link destination | (a) Unbound callback, (b) `/blog/[slug]`, (c) External URL | (a) Unbound callback | `onClick` callback, no navigation | Affects routing, analytics, accessibility |
| 3 | Category card behavior | (a) Unbound callback, (b) Filter posts, (c) Navigate to category page | (a) Unbound callback | No filtering implemented | Affects interactivity complexity |
| 4 | Search functionality | (a) UI-only placeholder, (b) Full search page, (c) Client-side filter | (a) UI-only | Search input non-functional | Affects scope of implementation |
| 5 | Posts animation library | (a) CSS-only, (b) GSAP/ScrollTrigger, (c) Framer Motion | (a) CSS-only | CSS transforms/opacity, no deps | Adding dep requires owner approval per §13 |
| 6 | Number of posts to render | (a) 3 (matches Figma), (b) More with pagination, (c) All | (a) 3 | Featured + 2 cards = 3 posts | Affects layout height, data structure |
| 7 | Sidebar recent post images | (a) Export from Figma, (b) Omit on initial build | (a) Export | Images present with guard | Missing images = layout shift or empty slots |

---

## 12. Acceptance criteria

- [ ] Posts renders in EN/AR, Dark/Light, Desktop/Mobile/intermediate widths
- [ ] Copy matches Figma exactly per locale (featured, 2 cards, sidebar search/categories/recent posts)
- [ ] Typography: EN Archivo Black Italic / Roboto; AR Alexandria Black / Readex Pro; correct sizes
- [ ] RTL: Sidebar/Posts swap on desktop, image/text order, "See more" arrow direction, text alignment
- [ ] Theme: Featured post dark overlay in both themes; cards switch surface per theme
- [ ] `next/image` for all post images with `object-fit: cover`, `object-position: center top`
- [ ] Missing images handled via `hasPublicAsset` guard (no broken requests)
- [ ] Intentional animation on featured post and cards; `prefers-reduced-motion` respected
- [ ] No horizontal overflow at any width (320–2560px)
- [ ] "See more" links have localized `aria-label`; are keyboard-focusable
- [ ] Card titles use heading semantics (`h3`); desc uses paragraph semantics
- [ ] `npm run lint` passes, `npx tsc --noEmit` passes, `npm run build` passes (or env failures documented)
- [ ] Shared shell present exactly once via layout; Posts section does not recreate shell components

**Verification commands:** `npm run lint`, `npx tsc --noEmit`, `npm run build`

**Manual owner testing needed:** Browser inspection of Posts at 320/360/375/390/414/430/768/820/1024/1280/1440/1920px, EN/AR × Dark/Light, reduced-motion on/off, animation, image rendering, RTL sidebar/posts order, keyboard navigation on "See more" links.
