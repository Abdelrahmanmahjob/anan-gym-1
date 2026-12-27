# C1 Shared Shell — Navbar & Footer Link Content / Destinations Handoff

**Task mode:** RESEARCH ONLY. No source, asset, documentation, dependency, or Figma changes were made for this handoff.
**Figma file:** `ey0NSc6JhioBxCabm4aXux` — official **Concept 1 (C1)** only.
**Date:** 2026-12-24.
**Handoff status:** Complete for research. Implementation is partially blocked by unresolved destination/route and footer-variant owner decisions listed in §14.

**Authoritative project rules:** `AGENTS.md`, `DESIGN_SYSTEM.md`. Owner rules for the shared shell (`Navbar`, `GlobalCTA`, `SiteFooter` mounted once from the shared locale layout) remain in force and are not replaced by this document.

---

## 1. Scope and exact Figma node IDs

### 1.1 In scope

- Compare the **latest C1 Figma Navbar and Footer link content, labels, ordering, states, and destinations** against the existing implementation.
- Cover English (LTR) and Arabic (RTL), Desktop and Mobile, Dark and Light, and the Home plus inner-page prototype states now present in the official C1 file.
- Produce this single handoff: `research/shared-shell/navigation-footer-links.md`.

### 1.2 Out of scope

- No source edits were made; no restyling, page creation, section work, or dependency changes.
- `GlobalCTA`, page sections, Hero/Marquee, shared horizontal-drag hook, and `design-system-preview` are untouched.
- The floating WhatsApp button (`42:33`, `https://wa.me/966112345678`) is a separate root-level fixed control in the prototype, **not a child of the Footer**; it is recorded only as evidence/out-of-scope.
- No Concept 2 or Concept 3 nodes, copy, assets, or interactions were inspected or used.
- No Figma mutation occurred.

### 1.3 Official C1 pages and evidence rule

| Page | Node ID | Purpose in this handoff |
| --- | --- | --- |
| C1 · Hi-Fi EN | `2:11` | Desktop/Mobile Hi-Fi frames, header/footer structure, typography, copy, Light/Dark frames. |
| C1 · Hi-Fi AR | `2:12` | Arabic Hi-Fi frames, RTL ordering, Arabic labels, mobile labels. |
| C1 · Prototype | `48:2` | Verified destination reactions, mobile menu/overlays, dropdowns, footer links, timing, interactive states. |
| C1 · 05 Sitemap & Content | `2:6` (node `14:2` is the sitemap node inside it) | Sitemap/page-name context and section anchors (`#about`, `#classes`, `#trainers`, `#plans`, `#app`, `#faq`; inner pages exist as separate pages). |

**Critical evidence note:** Hyperlink count across pages `2:11`, `2:12`, and `48:2` is **0**. Every destination below is a **Prototype reaction** (`NAVIGATE`, `OVERLAY`, `SWAP`, `SCROLL_TO`, `SET_VARIABLE`) attached to flow frames on `48:2`. Figma supplies **frame/page names**, not Next.js URL path strings. No URL path is invented in this handoff.

### 1.4 Verified newest issue vs existing implementation

- Existing implementation uses the old Home-section navigation (`Classes / Trainers / Plans / App / FAQ` anchors) and old Home footer social/list behavior.
- Latest C1 Figma adds inner pages and changed both shared-shell inventories:
  - Desktop Navbar: `Home / About / Services / Classes ▾ / Trainers / Contact` (EN) and `الرئيسية / من نحن / الخدمات / الحصص ▾ / المدربون / تواصل معنا` (AR).
  - Mobile Header: logo + locale label + menu trigger only; Login/Join live inside the menu overlay.
  - There are **two Figma footer variants**: the Home footer (`10 Footer` inside the 8 Home flows) and an **inner-page footer variant** (`10 Footer` inside all 128 inner-page flows). The existing repo has only one `SiteFooter`, which matches the Home footer family.

---

## 2. Existing source paths and shared-shell mounting

### 2.1 Verified source files

| Path | Role / verified facts |
| --- | --- |
| `src/app/[locale]/layout.tsx` | Mounts `ThemeProvider > NextIntlClientProvider > <Navbar /> {children} <GlobalCTA locale={locale} /> <SiteFooter locale={locale} />`. `<Navbar />` receives **no props**; global shell must remain mounted once here. |
| `src/app/[locale]/page.tsx` | Only real public route (`/[locale]`, Home). No inner-page routes exist. Renders Home sections; navbar is supplied by layout. |
| `src/components/layout/navbar.tsx` | `"use client"` Navbar. Current nav list/anchors, locale link, theme button, login/join buttons, mobile header actions, mobile menu overlay. Props `activeSection?: "classes" \| "trainers" \| "plans" \| "app" \| "faq"`, `onJoinNow?`, `onLogin?`; no callers pass props, so auth/join callbacks are currently unbound. |
| `src/components/layout/navbar.module.css` | Header 96px sticky; `max-width` responsive rules; `data-node-id` styling hooks not needed for links. |
| `src/components/layout/site-footer.tsx` | Server component. Single footer build matching Home desktop copy; brand anchor to `/${locale}`; 3 social spans (X/TikTok/YouTube); visit/contact/explore; phone `tel:+966112345678`; email `mailto:hello@anansustainability.sa`; WhatsApp plain span; 4 Explore anchors `${homePath}#classes|#trainers|#plans|#faq`; back-to-top `#top`; payment badges; 2 legal spans. `data-node-id` EN `28:90`, AR `34:487`. |
| `src/components/layout/site-footer.module.css` | Desktop grid and mobile (`max-width: 767px`) stacking; mobile hides `.explore`; legal uses CSS dot between spans; `.socialButton` is currently a span-style circle. |
| `src/components/layout/global-cta.tsx` | Shared CTA; untouched/out of scope. |
| `src/components/design-system/button.tsx` | Shared button supports `direction`, `label`, `showArrow`, optional `href`; current navbar uses callbacks only. |
| `src/components/design-system/nav-item.tsx` | Anchor navigation item with `state`/`aria-current`; no submenu/dropdown support. |
| `src/components/design-system/social-button.tsx` | Anchor primitive (`target="_blank"`, `rel="noreferrer"`, `aria-label`, `aria-hidden` icon); currently only used by dev preview, not `SiteFooter`. |
| `src/components/design-system/whatsapp-button.tsx` | Anchor primitive for WhatsApp; currently unused in real site shell. |
| `src/components/design-system/logo.tsx` | Logo slot (visual only; anchor wrappers live in Navbar/SiteFooter). |
| `src/i18n/routing.ts` | `locales: ["en", "ar"]`, `defaultLocale: "en"`, `localePrefix: "always"`. |
| `src/i18n/navigation.ts` | next-intl `Link`, `usePathname`, `useRouter`; locale links preserve current pathname with other locale. |
| `src/components/theme/theme-provider.tsx` | Locale-independent `html[data-theme]` toggle persisted in `localStorage` key `anan-theme`. |

### 2.2 Existing route inventory

- Real routes: `/[locale]` (Home) only.
- Development-only QA route: `/[locale]/design-system-preview` (guarded; never linked).
- **No route exists** for About Us, Services, Classes, Timetable, Trainers, Membership Packages/Plans, Blog, Blog Post, Contact, Terms & Conditions, Privacy Policy, Login, Register, Forgot Password, or Checkout.
- Therefore every Figma destination to an inner page is a **blocked link destination** until route paths/pages are approved. Do not create placeholder/dead links.

### 2.3 Working tree safety

Pre-existing uncommitted changes observed before this task: `M AGENTS.md`, `M DESIGN_SYSTEM.md`, `M README.md`, `D ASSETS_NEEDED.md`, `D DESIGN_REFERENCES.md`, `D PROJECT_PROGRESS.md`. Preserve them untouched. This task added only this handoff file.

---

## 3. Figma page / frame / node IDs

### 3.1 Hi-Fi header/footer frames

| Locale / viewport / theme | Hi-Fi frame | Header node | Footer node |
| --- | --- | --- | --- |
| EN Desktop Dark | `23:2` | `4300:11458` | `28:90` (`10 Footer`) |
| EN Desktop Light | `46:1029` | `4300:11503` | `46:1498` |
| EN Mobile Dark | `29:102` | `4300:11548` | `31:291` |
| EN Mobile Light | `61:3272` | `4300:11570` | `61:3469` |
| AR Desktop Dark | `34:2` | `4300:13041` | `34:487` |
| AR Desktop Light | `46:2667` | `4300:13086` | `46:3136` |
| AR Mobile Dark | `34:586` | `4300:13131` | `34:878` |
| AR Mobile Light | `61:4282` | `4300:13153` | `61:4479` |

Existing `Navbar` `data-node-id` values `23:3` (EN) and `34:3` (AR) are stale relative to the latest header node layout; `SiteFooter` `28:90`/`34:487` still match the latest Home Hi-Fi footers. Do not silently rewrite node IDs in a link-config task; record for separate cleanup.

### 3.2 Home prototype flows and footer nodes

| Flow | Frame | Footer |
| --- | --- | --- |
| Desktop EN Dark | `56:2916` | `56:3384` |
| Desktop EN Light | `56:3428` | `56:3896` |
| Desktop AR Dark | `56:3940` | `56:4408` |
| Desktop AR Light | `56:4452` | `56:4920` |
| Mobile EN Dark | `61:6259` | `61:6456` |
| Mobile EN Light | `61:6479` | `61:6676` |
| Mobile AR Dark | `61:6699` | `61:6896` |
| Mobile AR Light | `61:6919` | `61:7116` |

Header instances inside prototype Home flows: EN Desktop Dark `4300:9405`, AR Desktop Dark `4300:9499`, EN Mobile Dark `4300:9593`, AR Mobile Dark `4300:9639`.

### 3.3 Inner-page flow frames

All `Inner · EN · *` and `Inner · AR · *` frames contain the **inner-page footer variant** (128 inner flows total: 16 page types × 2 locales × 4 Dark/Light × Desktop/Mobile). Verified representative frames:

| Page type | EN Desktop Dark | EN Mobile Dark | AR Desktop Dark | AR Mobile Dark |
| --- | --- | --- | --- | --- |
| About Us | `4247:2181` | `4247:2707` | `4247:4743` | `4247:5269` |
| Services | `4248:2287` | `4248:2675` | `4248:5652` | `4248:6040` |
| Service Details | `4248:3023` | `4248:3495` | AR flow IDs not individually sampled; inner Footer family present | same |
| Classes | `4251:2499` | `4251:2855` | `4252:2196` | `4252:2552` |
| Timetable | `4251:3171` | `4251:3563` | `4252:2880` | `4252:3272` |
| Trainers | `4251:3909` | `4251:4241` | `4252:3630` | `4252:3962` |
| Membership Packages | `4251:4533` | `4251:5091` | `4252:4266` | `4252:4824` |
| Blog | `4252:8088` | `4252:8556` | AR flow IDs not individually sampled | same |
| Blog Post | `4252:8984` | `4252:9396` | AR flow IDs not individually sampled | same |
| Contact | `4252:9768` | `4252:10212` | `4252:12515` | `4252:12959` |
| Terms & Conditions | `4255:3241` | `4255:3581` | `4255:9746` | `4255:10086` |
| Privacy Policy | `4255:3843` | `4255:4183` | `4255:10360` | `4255:10700` |
| Login | `4255:4445` | `4255:4749` | `4255:10974` | `4255:11278` |
| Register | `4255:5005` | `4255:5345` | `4255:11546` | `4255:11886` |
| Forgot Password / Checkout | Frames present in the inner-flow families; exact flow IDs not individually sampled | same | same | same |

Light variants are parallel frames (for example About EN Desktop Light `4247:2454`, AR Desktop Light `4247:5016`) with identical links/actions.

### 3.4 Overlay and dropdown nodes

- Overlays groups: Desktop group contains `48:3` EN Login, `48:52` EN Sign up, `48:276` AR Login, `48:325` AR Sign up; Mobile group contains `48:119` EN Login, `48:168` EN Sign up, `48:235` EN Menu, `48:392` AR Login, `48:441` AR Sign up, `48:508` AR Menu, `61:6157` EN Light Menu, `61:6217` AR Light Menu.
- Active-page mobile menu group: `68:4348` / `4301:22500` `Mobile menus · active page`; examples EN Dark Home `4301:22501`, EN Light Home `4301:22545`, AR Dark Home `4301:22589`, AR Light Home `4301:22633`, plus per-inner-page variants.
- Desktop Classes dropdown frames: EN Dark `4321:11919`, EN Light `4321:11927`, AR Dark `4321:11935`, AR Light `4321:11943`; additional inner-page variants `4321:11951`, `4321:11959`, `4321:11967`, `4321:11975`, `4321:11983`, etc.
- Fixed WhatsApp instances: `56:3424`, `56:3936`, `56:4448`, `56:4960`, `61:6476`, `61:6696`, `61:6916`, `61:7136`; component `42:33`; all URL `https://wa.me/966112345678`.

---

## 4. Current Navbar inventory

### 4.1 Props and rendering

- `Navbar` receives `activeSection`, `onJoinNow`, `onLogin`; layout passes none.
- All desktop/mobile nav items are raw anchors (`NavigationItem` or `<a>`), locale links use next-intl `Link` to `pathname` with the other locale, and theme uses `ThemeProvider.toggleTheme()` in place.
- Mobile header currently renders theme toggle and a login icon button in addition to locale and menu trigger.
- Mobile overlay currently renders logo `#top`, close button, 6 numbered items, CTA button and login outline button.

### 4.2 Current Desktop Navbar

| Element | EN label | AR label | Current destination / behavior |
| --- | --- | --- | --- |
| Logo | ANAN SUSTAINABILITY mark | same | `href="#top"` (top of current page; not locale Home route on inner pages) |
| Nav item 1 | Classes | الكلاسات | `#classes` |
| Nav item 2 | Trainers | المدربون | `#trainers` |
| Nav item 3 | Plans | الباقات | `#plans` |
| Nav item 4 | App | التطبيق | `#app` |
| Nav item 5 | FAQ | الأسئلة | `#faq` |
| Locale link | عربي | EN | next-intl Link to current pathname in other locale |
| Theme | icon (no visible text) | same | `toggleTheme()` in place |
| Login | Log in | دخول | `<button onClick={onLogin}>` (unbound) |
| Primary CTA | Join now | اشترك الآن | `<Button onClick={onJoinNow} showArrow={false}>` (unbound) |

### 4.3 Current Mobile Navbar and menu overlay

| Element | EN | AR | Current behavior |
| --- | --- | --- | --- |
| Logo | ANAN SUSTAINABILITY | same | header logo `#top`, overlay logo `#top` (closes menu) |
| Locale | عربي | EN | preserve current pathname, switch locale |
| Theme icon button | icon, aria switch to light/dark | same | toggle in place |
| Login icon button | aria `Log in` | aria `دخول` | `onLogin` (unbound) |
| Menu trigger | hamburger, aria Open menu | فتح القائمة | opens overlay |
| Overlay items 01–06 | Services, Classes, Trainers, Plans, App, FAQ | الخدمات، الكلاسات، المدربون، الباقات، التطبيق، الأسئلة | `#about`, `#classes`, `#trainers`, `#plans`, `#app`, `#faq` |
| Overlay primary CTA | Join now (with arrow) | اشترك الآن (RTL arrow) | `onJoinNow` (unbound) |
| Overlay login | Log in | تسجيل الدخول | `onLogin` (unbound) |

### 4.4 Current Footer inventory (`SiteFooter`)

| Area | EN | AR | Current element / destination |
| --- | --- | --- | --- |
| Brand logo + wordmark | ANAN SUSTAINABILITY | same | `<a href="/${locale}">`, aria Home/الرئيسية |
| Description | A gym built around how you move. Riyadh. | نادٍ مصمم حول طريقة حركتك. الرياض. | text |
| Socials | X, TikTok, YouTube | إكس، تيك توك، يوتيوب | 3 non-link `<span role="img">`; asset mapping: X→`tiktok.svg`, TikTok→`instagram.svg`, YouTube→`youtube.svg`; **no Instagram item** |
| Visit heading + address | VISIT; King Fahd Rd, Al Olaya / Riyadh 12211 / Open daily 5 AM – 1 AM | زورونا; طريق الملك فهد، العليا / الرياض 12211 / يوميًا من 5 ص إلى 1 ص | plain text |
| Contact heading | CONTACT | تواصل معنا | `<h2>`, not a link |
| Phone | +966 11 234 5678 | same | `<a href="tel:+966112345678">` (not specified by Figma reactions) |
| Email | hello@anansustainability.sa | same | `<a href="mailto:hello@anansustainability.sa">` (not specified by Figma reactions) |
| WhatsApp footer label | WhatsApp us | راسلنا على واتساب | plain text span |
| Explore heading | EXPLORE | استكشف | `<h2>`; mobile hidden via CSS |
| Explore links | Classes, Trainers, Plans, FAQ | الكلاسات، المدربون، الباقات، الأسئلة الشائعة | anchors to `${homePath}#classes`, `#trainers`, `#plans`, `#faq` |
| Back to top | ↑, aria Back to top | ↑, aria العودة إلى الأعلى | `<a href="#top">` |
| Copyright | © 2026 Anan Sustainability. All rights reserved. | © 2026 Anan Sustainability. جميع الحقوق محفوظة. | plain text; mobile still renders same desktop long copy |
| Payment badges | mada, Visa, Mastercard, Apple Pay | same | 4 non-link `<span role="img">` + SVG/Image |
| Legal | Terms & Conditions, Privacy Policy | الشروط والأحكام، سياسة الخصوصية | 2 non-link `<span>`; mobile dot added with CSS |

---

## 5. Intended Navbar inventory (latest C1 Figma)

### 5.1 Desktop Header

| Element | EN | AR | Intended destination (frame-level; see §11) |
| --- | --- | --- | --- |
| Logo | ANAN mark + wordmark | same | Home flow (`Home` / `الرئيسية` route) |
| Nav 1 | Home | الرئيسية | Home flow |
| Nav 2 | About | من نحن | About Us page |
| Nav 3 | Services | الخدمات | Services page |
| Nav 4 | Classes ▾ | الحصص ▾ | trigger toggles dropdown only (`SET_VARIABLE: VariableID:4315:214`) |
| Dropdown item 1 | Classes | الحصص | Classes page |
| Dropdown item 2 | Timetable | جدول الحصص | Timetable page |
| Nav 5 | Trainers | المدربون | Trainers page |
| Nav 6 | Contact | تواصل معنا | Contact page |
| Locale | عربي | English | other locale counterpart of current page; Home maps to other-locale Home |
| Theme | sun/moon icon | same | prototype goes to opposite-theme frame of same page; implementation preserves ThemeProvider toggle in place |
| Login | Log in | تسجيل الدخول | Login page |
| Primary CTA | Get started | ابدأ الآن | Register page; desktop button, no arrow visible |

Notes:

- Header row order in Arabic is mirrored RTL: logo on the right, nav center, actions on the left; labels and destinations correspond to the same logical items in the same order.
- `Classes ▾` is a button/trigger, not a page link.
- Desktop labels differ from current: EN CTA `Get started` (not `Join now`); AR CTA `ابدأ الآن` (not `اشترك الآن`); AR login `تسجيل الدخول` (not `دخول`); AR locale desktop `English` (not `EN`); EN locale desktop `عربي` (unchanged).
- Hi-Fi desktop header frame height is 99px (`4300:11458` etc.); current CSS header height is 96px. Do not restyle in a link-config task; note for any layout-touch scope.

### 5.2 Mobile Header

| Element | EN | AR | Intended destination/behavior |
| --- | --- | --- | --- |
| Logo | ANAN mark + wordmark | same | Home flow; verified reaction on prototype mobile flow `61:6259` / `61:6699` |
| Locale label | `ع` | `EN` | same-page other-locale flow (`Mobile · AR/EN · Dark/Light`); Home to Home flow |
| Menu trigger | icon (no visible text) | same | Open menu overlay (`Overlay · Menu · Mobile · EN/AR · ...`, `OVERLAY` 0.35s) |

Latest Figma mobile header has **no theme toggle and no standalone login icon button**. Theme toggling is also not visible inside the mobile menu overlay; Login/Join live at the bottom of the overlay. This differs from the current implementation and requires owner direction (§14 D3).

### 5.3 Mobile Menu Overlay

| Order | EN label (subtext) | AR label (subtext) | Intended destination |
| --- | --- | --- | --- |
| 01 | Home | الرئيسية | Mobile Home flow |
| 02 | About | من نحن | Mobile About Us page |
| 03 | Services | الخدمات | Mobile Services page |
| 04 | Classes (expand) | الحصص (expand) | toggle subitems only |
| 04a | Classes | الحصص | Mobile Classes page |
| 04b | Timetable | جدول الحصص | Mobile Timetable page |
| 05 | Trainers | المدربون | Mobile Trainers page |
| 06 | Contact | تواصل معنا | Mobile Contact page |
| CTA | Join now (with arrow →) | اشترك الآن (← arrow) | **Ambiguous prototype:** parent `Join` `SWAP` to Sign-up overlay; child text `Join now`/`اشترك الآن` `NAVIGATE` to Membership Packages page. See §14 D4. |
| Login | Log in | تسجيل الدخول | Overlay Login/Sign-up (`SWAP` 0.2s) mobile EN/AR |

- Overlay top has close button (`CLOSE`); logo instance is present with no reaction in the prototype overlay.
- Active-page-specific overlays (`4301:22501` etc.) keep the same items/destinations and vary the base flow/theme/locale target.
- AR overlay `48:508` (Dark) shows subitems `Classes` and `Timetable` in English while the newer active-page AR overlay `4301:22589` shows `الحصص` and `جدول الحصص`. Recorded discrepancy; use Arabic labels as recommended AR behavior (§14 D10).

### 5.4 Inner-page Header

- Same shared header design, labels, order, dropdown, actions, and destinations as Home; logo/Home return to Home; locale/theme preserve current page and locale/theme respectively.
- Existing shared `Navbar` mounted once in layout is the correct architecture; do not duplicate per page.

---

## 6. Current Footer inventory (see also §4.4)

- Single shared `SiteFooter` only; no pathname/variant awareness.
- Desktop and mobile use the same JSX/data; mobile CSS hides Explore, stacks columns, and adds legal dots.
- It corresponds to the Home-style footer only, and even there it has outdated social handling and non-link legal/contact heading items.
- It has no newsletter form, no inner-page footer variant, and no active-page link suppression.

---

## 7. Intended Footer inventory (latest C1 Figma)

There are **two distinct footer variants** in C1 Figma.

### 7.1 Home footer variant (`10 Footer` inside the 8 Home flows)

#### Desktop

| Area | EN | AR | Intended destination |
| --- | --- | --- | --- |
| Logo | ANAN mark + wordmark | same | no reaction in prototype (currently links to locale Home) |
| Description | A gym built around how you move. Riyadh. | نادٍ مصمم حول طريقة حركتك. الرياض. | text |
| Socials (logical order) | Instagram, X, TikTok, YouTube | Instagram, X, TikTok, YouTube (RTL mirrored visually) | all 4 are URL links (verified roots in §11) |
| Visit heading | VISIT | زورونا | text |
| Address lines | King Fahd Rd, Al Olaya / Riyadh 12211 / Open daily 5 AM – 1 AM | طريق الملك فهد، العليا / الرياض 12211 / يوميًا من 5 ص إلى 1 ص | plain text |
| Contact heading | CONTACT | تواصل معنا | navigates to Contact page (EN/AR desktop) |
| Phone | +966 11 234 5678 | same | plain text (no reaction) |
| Email | hello@anansustainability.sa | same | plain text (no reaction) |
| WhatsApp footer label | WhatsApp us | راسلنا على واتساب | plain text (no reaction) |
| Explore heading | EXPLORE | استكشف | text |
| Explore link 1 | Classes | الكلاسات | Classes page |
| Explore link 2 | Trainers | المدربون | Trainers page |
| Explore link 3 | Plans | الباقات | Membership Packages page |
| Explore link 4 | FAQ | الأسئلة الشائعة | **no reaction in prototype** (current uses Home `#faq`) |
| Back to top | ↑ | ↑ | `SCROLL_TO` `01 Hero` EASE_OUT 0.6s |
| Payment badges | mada, Visa, Mastercard, Apple Pay | visually reversed RTL order (Apple Pay, Mastercard, Visa, mada left-to-right) | non-link instances, no reactions |
| Copyright | © 2026 Anan Sustainability. All rights reserved. | © 2026 Anan Sustainability. جميع الحقوق محفوظة. | text |
| Legal links | Terms & Conditions, Privacy Policy | order Terms then Privacy in RTL reading; visually `سياسة الخصوصية` then `الشروط والأحكام` in left-to-right coordinate terms | both are page links in prototype desktop |

#### Mobile Home footer

| Area | EN | AR | Intended destination |
| --- | --- | --- | --- |
| Logo | same mark | same | no reaction |
| Description | A gym built around how you move. Riyadh. | نادٍ مصمم حول طريقة حركتك. الرياض. | text |
| Socials | Instagram, X, TikTok, YouTube | mirrored RTL | same 4 external root URLs |
| VISIT + combined address/hours | `King Fahd Rd, Al Olaya, Riyadh` newline `Open daily 5 AM – 1 AM` | `طريق الملك فهد، العليا، الرياض` newline `يوميًا من 5 ص إلى 1 ص` | plain text |
| CONTACT + combined phone/email | `+966 11 234 5678` newline `hello@anansustainability.sa` | same | plain text; heading `CONTACT`/`تواصل معنا` navigates to Mobile Contact page |
| Explore / Plans / Trainers | omitted entirely | omitted entirely | none |
| Legal line | `Terms & Conditions   ·   Privacy Policy` | `الشروط والأحكام   ·   سياسة الخصوصية` | plain text, no reactions |
| Copyright | `© 2026 Anan Sustainability` | same | plain text (short form) |
| Back to top | ↑ | ↑ | `SCROLL_TO` `01 Hero` EASE_OUT 0.6s |

Adjacent non-link copy note: mobile Home Figma uses combined address/contact lines and a shortened copyright; current mobile CSS still renders desktop three-line address, separate phone/email/WhatsApp, and long copyright. Link task scope should not silently rebuild visual layout/copy; record for owner (§14 D9).

### 7.2 Inner-page footer variant (`10 Footer` inside all 128 inner flows)

Applies to all 16 inner page types, Desktop and Mobile, EN and AR. It is a different content/layout footer from the Home footer and contains **no social icons, no payment badges, no back-to-top, and no phone/email/WhatsApp**.

| Area | EN | AR | Intended destination |
| --- | --- | --- | --- |
| Brand description | Train smarter with coaching, classes, and memberships built around your goals. | تدرّب بذكاء مع تدريب وحصص وعضويات مبنية حول أهدافك. | text |
| EXPLORE heading | EXPLORE | استكشف | text |
| Explore 1 | Our Story | قصتنا | About Us page; inactive/unlinked on About Us itself |
| Explore 2 | Our Services | خدماتنا | Services page; inactive/unlinked on Services itself |
| Explore 3 | Our Blogs | مدونتنا | Blog page |
| Explore 4 | Meet the Team | تعرّف على الفريق | Trainers page |
| Explore 5 | Membership Plans | خطط العضوية | Membership Packages page |
| Explore 6 | Terms & Conditions | الشروط والأحكام | Terms & Conditions page; inactive/unlinked on Terms itself |
| Explore 7 | Privacy Policy | سياسة الخصوصية | Privacy Policy page; inactive/unlinked on Privacy itself |
| CONTACT INFORMATION heading | CONTACT INFORMATION | معلومات التواصل | text |
| Address | Startup Hub, Diriyah, Riyadh, Saudi Arabia | مركز الشركات الناشئة، الدرعية، الرياض، السعودية | plain text |
| Help link | Need Any Help | هل تحتاج مساعدة؟ | Contact page; inactive/unlinked on Contact itself |
| NEWSLETTER heading | NEWSLETTER | النشرة البريدية | text; no form action/reaction evidence |
| Newsletter copy | Sign up for our newsletter / Get class updates, offers, and gym news in your inbox. | اشترك في نشرتنا / تصلك تحديثات الحصص والعروض وأخبار النادي في بريدك. | text |
| Input placeholder | Enter Email Address | أدخل البريد الإلكتروني | no destination/action evidence |
| Submit button | Subscribe | اشترك | no reaction/action evidence; form design absent from Design System |
| Consent label | I agree to receive updates and accept the Privacy Policy. | أوافق على استلام التحديثات وأقبل سياسة الخصوصية. | plain text (no link reaction on Privacy Policy inside consent) |
| Copyright | © 2026 Anan Sustainability. All Rights Reserved. | © 2026 Anan Sustainability. جميع الحقوق محفوظة. | text |
| Bottom legal 1 | Terms & Conditions | الشروط والأحكام | Terms & Conditions page |
| Bottom legal 2 | Privacy Policy | سياسة الخصوصية | Privacy Policy page |

- Verified on About Us, Services, Classes (AR), Contact, Login, and Terms & Conditions; the footer signature (`Train smarter` / `تدرّب بذكاء` + these texts) appears across all 128 inner flows.
- Active/current-page Explore link is visible as text but has no reaction; other links in the same list remain wired.
- Footer sizes: Desktop `1440×566` (some pages `1440×582` for AR), Mobile `390×944` (Figma), distinct from Home footer `1440×560` / `390×632`.

### 7.3 Fixed WhatsApp button (out of Footer scope)

- 8 fixed instances, one per Home flow, parent is the flow root; separate component `42:33`.
- All open `https://wa.me/966112345678` on click.
- Not part of `10 Footer`; do not fold into Footer link config.

---

## 8. Exact comparison / change matrix

Action vocabulary: **KEEP** = same content/destination; **UPDATE** = existing control changes label, target, or semantics; **ADD** = not present; **REMOVE** = present in source but absent in latest C1; **REORDER** = same items in new order; **BLOCKED** = Figma destination known at frame level but route path/page decision prevents wiring.

### 8.1 Navbar comparison

| Item | Current | Intended latest C1 | Action | Notes |
| --- | --- | --- | --- | --- |
| Logo destination | `#top` on current page | Home page (locale Home) | UPDATE | `/${locale}` exists; on inner pages `#top` would not navigate Home. Keep `#top` only if already on Home; better locale Home link. |
| Desktop nav items EN | Classes, Trainers, Plans, App, FAQ | Home, About, Services, Classes ▾, Trainers, Contact | REMOVE / ADD / REORDER | Plans, App, FAQ removed from desktop nav; Home, About, Services, Contact added; Classes becomes dropdown trigger; Trainers moves after Classes dropdown. |
| Desktop nav items AR | الكلاسات، المدربون، الباقات، التطبيق، الأسئلة | الرئيسية، من نحن، الخدمات، الحصص ▾، المدربون، تواصل معنا | REMOVE / ADD / REORDER | Same logical replacement in Arabic. |
| Desktop Classes dropdown | none | Trigger `Classes ▾`/`الحصص ▾`; items Classes→Classes page, Timetable→Timetable page | ADD / BLOCKED | No existing dropdown primitive; requires accessible disclosure behavior; route pages absent. |
| Desktop locale label EN | عربي | عربي | KEEP | Same label, preserves current page in AR. |
| Desktop locale label AR | EN | English | UPDATE | Latest desktop uses `English`. |
| Desktop login label EN | Log in | Log in | KEEP | Destination changes from unbound callback to Login page (BLOCKED route). |
| Desktop login label AR | دخول | تسجيل الدخول | UPDATE | Destination Login page (BLOCKED route). |
| Desktop primary CTA label EN | Join now | Get started | UPDATE | Destination Register page (BLOCKED route). |
| Desktop primary CTA label AR | اشترك الآن | ابدأ الآن | UPDATE | Destination Register page (BLOCKED route). |
| Desktop theme button | icon toggle in place | icon toggle; prototype destination opposite-theme frame | KEEP implementation semantics | Keep `ThemeProvider`; no theme URL routes. |
| Mobile header controls | locale + theme + login icon + menu | locale (`ع`/`EN`) + menu only | UPDATE / REMOVE dependent | Theme/login controls removal is owner decision D3; don't remove theme accessibility silently. |
| Mobile locale label EN | عربي | ع | UPDATE | Latest mobile EN uses `ع`. |
| Mobile locale label AR | EN | EN | KEEP | Same. |
| Mobile menu items EN | Services, Classes, Trainers, Plans, App, FAQ | Home, About, Services, Classes(+sub), Trainers, Contact | REMOVE / ADD / REORDER | Numbers 01–06 remain; remove Plans/App/FAQ; add Home/About/Contact; Classes gains subitems. |
| Mobile menu items AR | الخدمات، الكلاسات، المدربون، الباقات، التطبيق، الأسئلة | الرئيسية، من نحن، الخدمات، الحصص(+sub)، المدربون، تواصل معنا | REMOVE / ADD / REORDER | Use Arabic subitems per `4301:22589`; see discrepancy §14 D10. |
| Mobile menu subitems | none | Classes / Timetable (EN); الحصص / جدول الحصص (AR) | ADD / BLOCKED | Route pages absent. |
| Mobile menu CTA | Join now / اشترك الآن with arrow | Join now / اشترك الآن with arrow | KEEP label; destination BLOCKED/ambiguous | Prototype conflict: Sign-up overlay vs Membership Packages (D4). |
| Mobile menu login | Log in / تسجيل الدخول | Log in / تسجيل الدخول | KEEP label; destination UPDATE | Prototype goes to Login overlay; current `onLogin` callback unbound. |
| Active section prop | `activeSection` keys classes/trainers/plans/app/faq | New page/route context | UPDATE | Current prop unused by callers; refactor or retain compatibility safely when nav structure changes. |
| `data-node-id` | EN `23:3`, AR `34:3` | Latest headers e.g. `4300:11458`/`4300:13041` | Non-link cleanup | Do not include in link-only patch unless explicitly scoped. |

### 8.2 Home Footer comparison (current single `SiteFooter` vs Figma Home footer)

| Item | Current | Intended latest C1 Home footer | Action | Notes |
| --- | --- | --- | --- | --- |
| Brand link | anchor to `/${locale}` | no reaction in prototype | KEEP provisional | Recommend keep existing functional Home link (D5). |
| Social count/order | 3 spans: X, TikTok, YouTube | 4 links: Instagram, X, TikTok, YouTube | ADD + UPDATE + REORDER | Add Instagram; all become anchor controls with verified root URLs; asset mismatch blocks genuine icon (D7). |
| Social destinations | none (spans) | External root URLs in §11 | UPDATE | Use `target="_blank" rel="noreferrer"` and accessible labels. |
| Social asset mapping | mismatched `tiktok.svg`/`instagram.svg`, no Instagram | 4 distinct icon instances | BLOCKED asset correction | Do not silently rename/redraw assets. |
| CONTACT heading | `<h2>` text | link to Contact page (desktop + mobile) | UPDATE / BLOCKED | Route absent. |
| Phone/email | `tel:` / `mailto:` anchors | plain text, no reactions | KEEP provisional | Recommend keep accessible functional links (D5). |
| WhatsApp us label | plain span | plain text, no reaction | KEEP | Matches; fixed floating WhatsApp separate out-of-scope. |
| EXPLORE desktop links | 4 anchors to Home `#classes/#trainers/#plans/#faq` | Classes→Classes page; Trainers→Trainers page; Plans→Membership Packages page; FAQ no reaction | UPDATE / BLOCKED | FAQ current `#faq` may remain Home anchor pending D5; all 3 inner page destinations blocked by routes. |
| Mobile Explore | hidden via CSS | omitted entirely | KEEP | Visually equivalent for links; no item changes needed unless footer variant scope expands. |
| Back to top | `<a href="#top">↑</a>` | `↑` SCROLL_TO `01 Hero` EASE_OUT 0.6s | KEEP with target check | Existing anchor works; on inner pages `#top` scrolls to header; Figma scrolls to top hero of current flow. |
| Bottom legal desktop | 2 non-link spans | Terms & Conditions link → Terms page; Privacy Policy link → Privacy page | UPDATE / BLOCKED | Both targets are inner pages with no routes. |
| Bottom legal mobile | spans with CSS dot | single combined plain-text line, no links | KEEP provisional | No reactions on mobile legal; if inner routes added, owner must decide whether mobile legal becomes links (D1/D5). |
| Logos/copyright/payment labels | current desktop copy matches Home desktop | same | KEEP | Mobile condensed copy/copyright differs from current rendered mobile; adjacent copy/layout out of link scope (D9). |

### 8.3 Inner-page footer variant (not represented in current source)

| Item | Current shared `SiteFooter` | Intended inner footer | Action |
| --- | --- | --- | --- |
| Footer variant selection | single Home footer | different 7-link Explore + contact + newsletter footer | **ADD variant only if D2 approves**; otherwise keep shared Home footer everywhere. |
| Explore links | Classes/Trainers/Plans/FAQ | Our Story/Our Services/Our Blogs/Meet the Team/Membership Plans/Terms/Privacy | ADD/UPDATE/BLOCKED |
| Help link | none | Need Any Help → Contact | ADD/BLOCKED |
| Newsletter | none | form UI present; no action evidence | NOT IMPLEMENTABLE without form/owner decision (D8) |
| Socials/payments/back-to-top | present | absent | REMOVE if inner variant adopted (design/layout scope, not link-only). |
| Bottom legal links | spans | Terms/Privacy page links | UPDATE/BLOCKED |

---

## 9. Layout, typography, Dark/Light, responsive, and component specifications

### 9.1 Layout / typography / theme notes relevant to links

- Figma C1 tokens and existing global CSS remain authoritative; no typography/color/radius token changes are introduced by this handoff.
- Desktop Home header frame is 1440 wide × 99 high; existing header CSS is 96 high. Footer Home frames are 1440×560 desktop and 390×632 mobile; inner footer frames are 1440×566/582 desktop and 390×944 mobile. These are evidence for layout scoping, not permission to restyle in a link-only change.
- Arabic footer legal/columns mirror RTL: brand on right, then VISIT, CONTACT, EXPLORE from right to left; English brand on left then VISIT, CONTACT, EXPLORE left to right.
- Inner footer uses its own layout/copy; adding it would be a visual build, not just link config.

### 9.2 Dark/Light differences

- Link labels, order, destinations, and footer/social URLs are identical between Dark and Light in both locales.
- Only frame/node IDs and theme tokens differ. Prototype theme toggle navigates to the opposite-theme copy of the same page (`56:2916` ↔ `56:3428`; AR `56:3940` ↔ `56:4452`).
- Implementation **must not** turn theme switching into theme-specific routes or lose `localStorage`/locale independence; keep existing `ThemeProvider` behavior.

### 9.3 Responsive notes

- Existing conventions: mobile boundary `max-width: 767px`; navbar mobile controls `max-width: 1099px`; desktop refinements near `1100–1439px`/`1240px`; narrow guard `≤ 360px`; Home container `max-width: 1440px` with verified gutters.
- Footer mobile is a stacked layout (`max-width: 767px`), Explore hidden; inner footer mobile remains 390×944 and includes Explore/contact/newsletter in the Figma flow.
- New nav items/labels must wrap or fit without overflow in EN/AR at 320–2560px; Arabic labels are longer (`تسجيل الدخول`, `تواصل معنا`, `الأسئلة الشائعة`) and need natural inline size rather than fixed widths. Figma uses flexible auto-layout/instance widths; verify no clipping.

### 9.4 Components and interactions

- Reuse existing primitives where compatible: `NavigationItem` for plain nav links, `Button` for CTA buttons (`direction="rtl"`, `label`, `showArrow` for mobile overlay CTA), next-intl `Link` for internal locale-aware navigation, `SocialButton`/existing footer styles for external social anchors, `WhatsAppButton` only if separate scope approves fixed button.
- No existing dropdown primitive exists in `src/components/design-system`; `Classes ▾` / `الحصص ▾` needs an accessible disclosure in the client Navbar (button `aria-expanded`/`aria-controls`, keyboard Enter/Space/Escape/Arrow navigation, focus management, outside click, closed state by default). Do not add a new dependency for this link config.
- Mobile overlay already has dialog behavior, Tab trap, Escape, scroll lock, focus restore, inert background. Preserve these. Submenu expand/collapse must use real buttons with `aria-expanded`; link items remain anchors.
- Prototype motion evidence: page navigation transitions EASE_OUT 0.35s; locale/theme/mobile-item transitions 0.3s; overlay swaps 0.2s; back-to-top scroll EASE_OUT 0.6s; dropdown item `SET_VARIABLE` + `NAVIGATE` 0.35s. These are Prototype reactions, not a Figma timeline; implementation motion remains owner/Implementer-owned under `AGENTS.md` §8, with `prefers-reduced-motion` respected. Link-only work should not create new decorative animations or block content.

---

## 10. EN/AR differences and strict RTL requirements

### 10.1 Locale label differences (exact)

| Control | EN frame | AR frame |
| --- | --- | --- |
| Desktop locale switch | عربي | English |
| Mobile header locale switch | ع | EN |
| Desktop login | Log in | تسجيل الدخول |
| Desktop primary CTA | Get started | ابدأ الآن |
| Mobile menu login | Log in | تسجيل الدخول |
| Mobile menu primary CTA | Join now → | ← اشترك الآن |
| Home footer CONTACT heading | CONTACT | تواصل معنا |
| Home footer EXPLORE links | Classes, Trainers, Plans, FAQ | الكلاسات، المدربون، الباقات، الأسئلة الشائعة |
| Home footer social order (logical) | Instagram, X, TikTok, YouTube | Instagram, X, TikTok, YouTube; visually reversed in RTL |
| Inner footer Explore | Our Story, Our Services, Our Blogs, Meet the Team, Membership Plans, Terms & Conditions, Privacy Policy | قصتنا، خدماتنا، مدونتنا، تعرّف على الفريق، خطط العضوية، الشروط والأحكام، سياسة الخصوصية |
| Inner footer help | Need Any Help | هل تحتاج مساعدة؟ |

### 10.2 RTL implementation requirements

- Use logical CSS (`margin-inline`, `padding-inline`, `inset-inline-start/end`, `text-align: start`) for any link-state/dropdown additions; preserve existing RTL CSS overrides.
- Social icons: keep DOM/logical order Instagram → X → TikTok → YouTube; RTL flex direction already mirrors visually. Do not add per-section JS reversal.
- Legal links: logical order Terms & Conditions then Privacy Policy in AR; avoid physical `left/right`.
- Mobile menu CTA arrow: existing `Button direction="rtl"` supplies leading-side arrow; EN mobile overlay shows trailing `→`, AR shows leading `←`.
- Keep `tel:`/`mailto:` values intact and isolate bidi if labels mix Arabic and Latin digits/email (`dir="ltr"` / Unicode isolation on the value spans if needed) without breaking link protocols.
- Locale switch must preserve current page on inner routes and switch theme independently; `usePathname` + next-intl `Link locale={otherLocale}` is already correct. Do not reset locale on theme toggle or vice versa.
- Arabic typography: display/heading 1.18 line-height, no negative letter-spacing, no forced uppercase, allow natural wrapping and avoid fixed heights clipping Arabic ascenders; current `SiteFooter`/Navbar token family rules remain.
- Mobile AR prototype discrepancy: `48:508` uses English subitems `Classes`/`Timetable`; `4301:22589` uses Arabic `الحصص`/`جدول الحصص`. Recommendation: Arabic labels; record owner confirmation D10.

---

## 11. Verified destinations, route mappings, and prototype behavior

### 11.1 Route mapping status

| Figma target page/frame | Current Next route? | Candidate route slug (NOT approved; owner decision D1) | Status |
| --- | --- | --- | --- |
| Home flow (`Home`/`الرئيسية`) | Yes: `/[locale]` | `/${locale}` | Ready |
| About Us | No | `/${locale}/about` | BLOCKED |
| Services | No | `/${locale}/services` | BLOCKED |
| Service Details | No | `/${locale}/services/[slug]` | BLOCKED/not linked from shell |
| Classes | No | `/${locale}/classes` | BLOCKED |
| Timetable | No | `/${locale}/timetable` | BLOCKED |
| Trainers | No | `/${locale}/trainers` | BLOCKED |
| Membership Packages (`Plans`) | No | `/${locale}/membership-packages` or `/${locale}/plans` | BLOCKED |
| Blog / Blog Post | No | `/${locale}/blog`, `/${locale}/blog/[slug]` | BLOCKED (inner footer) |
| Contact | No | `/${locale}/contact` | BLOCKED |
| Terms & Conditions | No | `/${locale}/terms` (or `/terms-and-conditions`) | BLOCKED |
| Privacy Policy | No | `/${locale}/privacy` (or `/privacy-policy`) | BLOCKED |
| Login | No | `/${locale}/login` | BLOCKED |
| Register | No | `/${locale}/register` | BLOCKED |
| Forgot Password / Checkout | No | not shell-linked except flows | Out of Navbar/Footer link scope |
| Mobile menu overlay / dropdown | overlay state only | client state, no URL | Not a Next route |

No actual pathnames are prescribed by Figma; the candidate column is a discussion aid for D1 only, not an implementation instruction.

### 11.2 Navbar destination table (prototype, verified)

| Control | EN destination | AR destination | Reaction |
| --- | --- | --- | --- |
| Header logo | Home flow (e.g. `56:2916` dark desktop, `61:6259` dark mobile) | Home flow (`56:3940` / `61:6699`) | NAVIGATE EASE_OUT 0.35s |
| Home nav | Home flow | Home flow | NAVIGATE 0.35s |
| About | Desktop `4247:2181` dark / `4247:2454` light; Mobile `4247:2707` / `4247:2961` | Desktop `4247:4743` / `4247:5016`; Mobile `4247:5269` / `4247:5531` | NAVIGATE 0.35s |
| Services | Desktop `4248:2287` / `4248:2491`; Mobile `4248:2675` / `4248:2859` | Desktop `4248:5652` / `4248:5856`; Mobile `4248:6040` / `4248:6236` | NAVIGATE 0.35s |
| Classes dropdown trigger | toggles dropdown frame | toggles dropdown frame | SET_VARIABLE `VariableID:4315:214` only |
| Dropdown Classes | `4251:2499` dark / `4251:2687` light | `4252:2196` dark / `4252:2384` light | SET_VARIABLE + NAVIGATE 0.35s |
| Dropdown Timetable | `4251:3171` dark / `4251:3377` light | `4252:2880` dark / `4252:3086` light | SET_VARIABLE + NAVIGATE 0.35s |
| Trainers | Desktop `4251:3909` / `4251:4085`; Mobile `4251:4241` / `4251:4397` | Desktop `4252:3630` / `4252:3806`; Mobile `4252:3962` / `4252:4130` | NAVIGATE 0.35s |
| Contact | Desktop `4252:9768` / `4252:10000`; Mobile `4252:10212` / `4252:10424` | Desktop `4252:12515` / `4252:12747`; Mobile `4252:12959` / `4252:13183` | NAVIGATE 0.35s |
| Mobile menu items | Same mobile targets listed above | Same AR mobile targets listed above | NAVIGATE 0.3s |
| Mobile subitems | Mobile Classes / Timetable targets above | AR Mobile Classes / Timetable targets above | NAVIGATE 0.35s |
| Locale switch | EN Home → AR counterpart; inner page EN → same AR inner page (verified About/Classes/Contact) | AR → EN counterpart / same page | NAVIGATE 0.3s; Home/Light maps to corresponding Home flow |
| Theme toggle | opposite-theme same page | opposite-theme same page | NAVIGATE 0.35s in prototype; implementation uses ThemeProvider in place |
| Login (desktop) | Desktop Login `4255:4445` dark / `4255:4607` light | Desktop Login `4255:10974` / `4255:11136` | NAVIGATE 0.35s |
| Get started (desktop CTA) | Desktop Register `4255:5005` dark / `4255:5185` light | Desktop Register `4255:11546` / `4255:11726` | NAVIGATE 0.35s |
| Mobile menu Login | Mobile Login overlay `48:119` (EN), `48:392` (AR) (EN Light `61:6157` login → EN Login overlay; AR Light `61:6217`) | AR Login overlay `48:392` / AR Light counterpart | SWAP 0.2s |
| Mobile menu Join CTA | Parent `Join` (`48:270`) → EN Sign-up overlay `48:168` SWAP 0.2s; child text `Join now` → EN Mobile Membership Packages `4251:5091` NAVIGATE 0.35s | Parent `Join` → AR Sign-up overlay `48:441`; child `اشترك الآن` → AR Mobile Membership Packages `4252:4824` | Conflicting ON_CLICK; see D4 |
| Mobile overlay close | close overlay | close overlay | CLOSE |
| Mobile overlay logo | no reaction in prototype overlay | same | none |

### 11.3 Home Footer destination table

| Element | EN | AR | Reaction / status |
| --- | --- | --- | --- |
| Social Instagram | `https://www.instagram.com/` | same | URL; generic platform root only |
| Social X | `https://x.com/` | same | URL |
| Social TikTok | `https://www.tiktok.com/` | same | URL |
| Social YouTube | `https://www.youtube.com/` | same | URL; total URL actions in prototype = 40 (4 socials × 8 flows + 8 WhatsApp) |
| CONTACT heading | Desktop `4252:9768`, Mobile `4252:10212` | Desktop `4252:12515`, Mobile `4252:12959` | NAVIGATE 0.35s |
| Classes | Desktop `4251:2499`, Mobile? no mobile Explore item | Desktop `4252:2196` | NAVIGATE 0.35s |
| Trainers | `4251:3909` | `4252:3630` | NAVIGATE 0.35s |
| Plans | `4251:4533` (Membership Packages) | `4252:4266` | NAVIGATE 0.35s |
| FAQ | no reaction | no reaction | label only; current uses `#faq` |
| Terms & Conditions | `4255:3241` | `4255:9746` | NAVIGATE 0.35s |
| Privacy Policy | `4255:3843` | `4255:10360` | NAVIGATE 0.35s |
| Back to top | `56:2928` (`01 Hero`) | `56:3952` | SCROLL_TO EASE_OUT 0.6s |
| Phone/email/WhatsApp/address/logo | no reactions | no reactions | plain text/instance only |
| Mobile legal line | no reactions | no reactions | plain text |
| Fixed WhatsApp button | `https://wa.me/966112345678` | same | separate root fixed instance |
| `tel:` / `mailto:` actions | none anywhere | none | existing source `tel:`/`mailto:` are implementation-added, not Figma |

### 11.4 Inner-page Footer destination table

| Element | EN target | AR target | Reaction |
| --- | --- | --- | --- |
| Our Story / قصتنا | Desktop `4247:2181`, Mobile `4247:2707` | `4247:4743` / `4247:5269` | NAVIGATE; absent on About page |
| Our Services / خدماتنا | `4248:2287` / `4248:2675` | `4248:5652` / `4248:6040` | NAVIGATE; absent on Services page |
| Our Blogs / مدونتنا | `4252:8088` / `4252:8556` | AR Blog flow | NAVIGATE |
| Meet the Team / تعرّف على الفريق | `4251:3909` / `4251:4241` | `4252:3630` / `4252:3962` | NAVIGATE |
| Membership Plans / خطط العضوية | `4251:4533` / `4251:5091` | `4252:4266` / `4252:4824` | NAVIGATE |
| Explore Terms / Privacy | `4255:3241` / `4255:3843` | `4255:9746` / `4255:10360` | NAVIGATE (current page item unlinked) |
| Need Any Help / هل تحتاج مساعدة؟ | `4252:9768` / `4252:10212` | `4252:12515` / `4252:12959` | NAVIGATE; absent on Contact page |
| Bottom Terms / Privacy | same Terms/Privacy pages | same AR | NAVIGATE |
| Newsletter Subscribe / اشترك | no reaction | no reaction | No destination evidence |
| Socials / payments / back-to-top | absent | absent | n/a |

### 11.5 Interaction/timing and accessibility rules

- All page navigation uses `NAVIGATE` with EASE_OUT 0.35s for desktop/header/footer/dropdown items, 0.3s for locale/theme/mobile menu items, 0.2s `SWAP` for login/sign-up overlays, 0.6s `SCROLL_TO` for back-to-top.
- Prototype mouse-click only; implementation must make every nav/footer link keyboard reachable, focus-visible (existing 2px lime outline, 4px offset), and use semantic anchors/buttons; submenu triggers need `aria-expanded` and controls; mobile dialog behavior stays intact.
- External social links: open in new tab with `rel="noreferrer"` and localized accessible names; icons decorative `aria-hidden`.
- No autoplay/slider/drag interaction exists in Navbar/Footer; shared horizontal-drag hook is not applicable.
- Reduced motion: smooth scroll/transition behavior must be disabled or reduced under `prefers-reduced-motion`; content remains visible/usable.

---

## 12. Asset inventory with verified local paths

| Purpose | Figma evidence | Local path / status | Notes |
| --- | --- | --- | --- |
| Brand mark | Header/Footer `Logo` instances and `#keep Logo` | `public/brand/anan-gym-mark.svg` — exists | Official mark; do not redraw. Current footer applies theme-aware mask; navbar uses Next Image. |
| Footer socials | 4 icon components `Icon / Instagram`, `Icon / X`, `Icon / TikTok`, `Icon / YouTube` | `public/images/shared/footer/instagram.svg`, `x.svg`, `tiktok.svg`, `youtube.svg` — all exist | **Known verified mismatch:** current `site-footer.tsx` maps X→`tiktok.svg`, TikTok→`instagram.svg`, YouTube→`youtube.svg`; `x.svg` duplicates YouTube; no genuine Instagram artwork. Do not silently rename/recolor or invent. Owner asset correction needed before adding Instagram anchor. |
| Footer payment badges | 4 instances `Payment / mada`, `Visa`, `Mastercard`, `Apple Pay` | `public/images/shared/footer/payment-mada.svg`, `payment-visa.svg`, `payment-mastercard.svg`, `payment-apple-pay.svg` — exist | Non-link decorative badges; unchanged; do not recolor multi-color artwork. |
| WhatsApp icon | Floating component `42:33`; Footer text label has no icon | no official WhatsApp glyph in repo (known gap) | `WhatsAppButton` primitive exists but fixed floating button is out of Navbar/Footer link scope; no asset downloaded/created. |
| Currency glyph | Not used by Navbar/Footer links | `public/icons/saudi-riyal.svg` exists | Out of scope. |
| Hero/section images | Not part of Navbar/Footer | existing under `public/images/home/...` | Untouched. |

No Figma temporary asset URLs, external hotlinks, or new package/font assets are permitted at runtime.

---

## 13. Implementation notes and Implementer scope

### 13.1 Preserved architecture and constraints

- Keep shared shell mounted once in `src/app/[locale]/layout.tsx`: `Navbar > children > GlobalCTA > SiteFooter`. Never duplicate Navbar/Footer per page; never touch `GlobalCTA`.
- No source/docs/assets/Figma changes in this research task; the next Implementer must inspect `git status` and preserve existing uncommitted owner work.
- Do not invent routes or wire dead links. Where Figma points to a page that does not exist, keep the control safe/unbound or leave destination switching behind a route decision; report blocked items rather than creating placeholder pages.
- Do not invent business facts or external profile handles; use only verified destinations or owner-supplied URLs.
- Do not add dependencies (no new animation/dropdown libraries) for this link config.
- Keep `ThemeProvider` locale-independent behavior; locale switch must preserve pathname and theme.

### 13.2 Scoped work checklist for Implementer

**A. Navbar configuration (labels/order/structure; destinations only when D1/D4/D3 resolved):**

- [ ] Replace desktop nav configuration with `Home/About/Services/Classes▾(dropdown: Classes/Timetable)/Trainers/Contact` and AR counterparts.
- [ ] Implement accessible `Classes ▾` / `الحصص ▾` disclosure if D1 route pages are approved; otherwise keep trigger non-dead/unexpanded or defer with explicit owner sign-off.
- [ ] Update desktop action labels: EN CTA `Get started`, AR CTA `ابدأ الآن`, AR login `تسجيل الدخول`, AR locale `English` (keep EN desktop `عربي`).
- [ ] Update logo destination to locale Home route (`/${locale}`) while preserving `#top` on Home if desired; ensure inner-page logo returns Home.
- [ ] Update mobile header locale labels (`ع` EN, `EN` AR) and apply D3 decision on theme/login icon controls.
- [ ] Replace mobile overlay items/order with `01 Home, 02 About, 03 Services, 04 Classes(+subitems), 05 Trainers, 06 Contact` and AR counterparts; preserve overlay accessibility.
- [ ] Keep mobile menu CTA/login labels (`Join now`/`اشترك الآن`, `Log in`/`تسجيل الدخول`), wire only per D4/D1; keep `Button` direction/arrow behavior.
- [ ] Update/remove obsolete `activeSection` key assumptions safely; retain backward compatibility if prop callers appear.

**B. Home Footer configuration:**

- [ ] Add 4th social item Instagram in logical order `Instagram, X, TikTok, YouTube`; convert all social items to external anchors with verified URLs (`target="_blank"`, `rel="noreferrer"`, localized `aria-label`) once D6/D7 resolved; preserve current footer visual styling. Do not silently alter asset paths.
- [ ] Keep Home footer structure/copy scope as agreed; update CONTACT heading to Contact link only after D1 route is approved (desktop + mobile).
- [ ] Update Explore links to page destinations after D1; keep FAQ label; resolve FAQ destination per D5 (recommended Home `#faq`).
- [ ] Convert desktop legal spans to Terms/Privacy links only after D1; keep mobile legal text behavior per D1/D5.
- [ ] Back to top: preserve `↑` anchor/scroll; if changing to `#home-hero` or smooth-scroll, respect reduced motion and inner-page top-of-page behavior.
- [ ] Keep `tel:`/`mailto:` links provisionally per D5; keep WhatsApp us as plain label (fixed WhatsApp separate out of scope).
- [ ] Do not add inner-footer variant unless D2 explicitly approves; if approved, extend the single shared `SiteFooter` (not duplicate per page) and implement links only per §7.2 + D8/D2.

**C. Blocked / do not do in link-only scope:**

- [ ] Do not create Next.js page routes, auth screens, blog, checkout, or form components here.
- [ ] Do not create `tel:`/`mailto:` links in Figma or invent FAQ destination from Figma (none exists); current repo links stay as provisional behavior.
- [ ] Do not add fixed floating WhatsApp button unless separately approved.
- [ ] Do not update stale `data-node-id` values in the same link patch unless explicitly scoped.
- [ ] Do not restyle/modify `GlobalCTA`, Hero, sections, design tokens, assets, or dependencies.

### 13.3 Recommended implementation shape

1. Centralize Navbar/Footer link labels + logical destination keys in typed structures near existing `*-data` style; keep locale-specific copy separately (no mirroring).
2. Use next-intl `Link` for internal routes once D1 routes exist; keep existing anchors/handlers until then.
3. For mobile menu, preserve the current dialog behavior and add a submenu disclosure for Classes/Timetable only when required; no custom drag/motion logic.
4. If implementing dropdown/disclosure or smooth scroll, keep animation minimal, transform/opacity or native scroll behavior, cleanup listeners, and honor reduced motion.

---

## 14. Unresolved owner decisions

| ID | Decision / question | Options | Recommendation | Provisional assumption if work must continue | Impact of changing |
| --- | --- | --- | --- | --- | --- |
| **D1** | **Inner-page route URLs and when to wire links.** Figma has frame-level inner-page destinations but supplies no URL paths; repo has only Home. | A. Approve descriptive ASCII locale-prefixed slugs (`/about`, `/services`, `/classes`, `/timetable`, `/trainers`, `/plans` or `/membership-packages`, `/blog`, `/contact`, `/terms`, `/privacy`, `/login`, `/register`) and build pages before wiring. B. Use different slugs/page structure owner defines. C. Keep only Home route for now; do not wire inner-page links; retain existing anchors/controls until pages exist. | **A** for eventual route architecture; but for a link-only patch, **C until pages/routes exist**. | No inner-page route is created; no href to non-existent paths; keep current working Home anchors/callbacks and report blocked destinations. | Highest impact: unblocks/block-large Navbar desktop/mobile links, footer CONTACT/Explore/legal, inner footer links, Login/Register. Wrong slugs create dead links/SEO/redirect issues. |
| **D2** | **Two footer variants in Figma:** Home footer vs inner-page footer (Explore/contact/newsletter, no socials/payments/back-to-top). Should shared `SiteFooter` stay Home-style everywhere or gain inner variant? | A. Extend single shared `SiteFooter` with a route-aware variant to port inner footer (major visual/form scope, needs active-page link state). B. Keep single Home-style footer on every page (consistent with shared-shell rule; ignore inner variant for now). C. Build inner variant in a separate approved task after link-config. | **B for this link-only task**, with inner footer inventory preserved for later task; **C** if inner pages are implemented. | Single shared Home-style `SiteFooter` on all pages; do not add inner footer variant in link-only work. | If A/C later: footer changes visually/semantically on all inner pages; newsletter/form needs D8; active-page link suppression; mobile footer height/layout changes. |
| **D3** | **Mobile header controls:** latest Figma has only logo + locale (`ع`/`EN`) + menu trigger; current has theme toggle + login icon too; no theme toggle visible in overlay. | A. Match Figma exactly: remove theme toggle and header login icon from mobile; Login/Join in overlay; mobile theme control absent. B. Keep current theme toggle + login icon in header (inconsistent with Figma). C. Match Figma header chrome but add theme toggle inside overlay for parity/accessibility. | **C** (preserve accessible theme behavior while matching Figma header); if strict Figma only, A. | Keep current mobile header controls unchanged until decision; do not silently delete theme toggle. | Removing controls changes mobile accessibility/theme switching; adding overlay toggle needs icon/label/layout. |
| **D4** | **Mobile menu Join CTA conflict:** parent `Join` SWAP → Sign-up overlay vs child text `Join now`/`اشترك الآن` NAVIGATE → Membership Packages page (both ON_CLICK). | A. Sign-up overlay (`Overlay · Sign up · Mobile · EN/AR`), matching desktop Get started → Register and parent component reaction. B. Membership Packages page, matching child label reaction. C. Keep `onJoinNow` callback/join flow existing until auth/register route exists. | **A** (Sign-up overlay) once auth/register exists; **C** in link-only phase. | Keep current unbound `onJoinNow` callback; do not pick either destination silently. | Determines whether mobile CTA enters registration or plans purchase; analytics/flow and route dependency. |
| **D5** | **Unwired Home footer elements:** logo, phone, email, WhatsApp us, FAQ label, mobile legal line have no prototype reactions; current has brand link to Home, `tel:`/`mailto:`, FAQ `#faq` anchor. Keep functional current behavior or strictly mirror plain text? | A. Keep existing functional links: brand→locale Home, phone `tel:`, email `mailto:`, FAQ→Home `#faq`; WhatsApp us/mobile legal remain plain text. B. Strict Figma plain text for logo/phone/email/FAQ/mobile legal (except fixed WhatsApp separate). C. Owner supplies new verified destinations (e.g., FAQ page). | **A**: retain beneficial existing functional links and sitemap-verified `#faq`; do not add new unverified links. | Keep current behavior for all D5 items unless owner chooses B/C; flag FAQ prototype omission. | Changing to B removes accessibility/convenience links; changing FAQ to separate page requires D1. |
| **D6** | **Social profile URLs:** prototype only has root platform URLs (`https://www.instagram.com/`, `https://x.com/`, `https://www.tiktok.com/`, `https://www.youtube.com/`); no handles. | A. Implement verified root URLs now. B. Owner supplies official profile URLs/handles and use those. C. Keep socials non-link until handles supplied. | **B** if official profiles exist; otherwise **A** as verified Figma destinations. | Use verified root URLs for link configuration; note they are generic roots. | Changing URLs later is small config change; wrong handles/branding impact external profile trust. |
| **D7** | **Social icon assets:** adding Instagram requires genuine icon; existing footer SVG filenames/artwork mismatch (`x.svg` duplicates YouTube, no genuine Instagram glyph, current mapping intentionally mismatched). | A. Owner supplies/corrects official Instagram/X/TikTok/YouTube SVGs before enabling 4 social anchors. B. Keep current 3-item visual set and defer 4th anchor until assets fixed. C. Use mismatched assets temporarily. | **A**; do not redraw/recolor/invent; **B** provisionally until assets arrive. | Keep current 3 social spans/assets untouched; do not add broken/wrong Instagram icon; report blocked asset. | Blocked social link count/visual match; wrong icon damaging brand; filename contract changes affect code/docs. |
| **D8** | **Inner footer newsletter form** (if D2/C approved later): Subscribe has no reaction/action, email input has no behavior; no C1 form/input component exists. | A. Exclude form from scope and display non-submitting visual/disabled state only if approved. B. Design/approve form component + validation + endpoint later. C. Omit newsletter block from inner footer port. | **B** in a future inner-footer/form task; **do not build now**. | No newsletter UI/behavior implemented in link-only scope. | Requires backend/validation/accessibility/design-system work; cannot be silently invented. |
| **D9** | **Mobile Home footer condensed copy/layout:** Figma mobile has combined address/contact lines, shortened copyright, legal dot line, omitted Explore; current mobile renders desktop lines/copy with CSS-only hiding. | A. Treat as separate visual/copy footer task; keep current layout/copy in link-only scope. B. Align mobile copy/layout to Figma in same footer scope. | **A** for this link-only handoff; **B** when footer visuals are scoped. | Keep current mobile copy/layout; link-only changes do not restructure. | Visual mismatch/mobile height/content density; Arabic combined punctuation/address differences must be authored separately. |
| **D10** | **AR mobile menu subitem label inconsistency:** `48:508` shows English `Classes`/`Timetable`; `4301:22589` and newer active-page AR variants show Arabic `الحصص`/`جدول الحصص`. | A. Use Arabic labels (`الحصص`, `جدول الحصص`) for AR. B. Use English labels exactly as `48:508` Dark frame. | **A** Arabic labels; B only if owner confirms English is intentional branding. | Use Arabic subitems for AR. | Label language/consistent terminology; visual width in overlay. |

No decision is silently accepted here; Figma facts and owner decisions are separated.

---

## 15. Acceptance criteria and verification

### 15.1 Handoff completeness

- [x] C1-only node scope with exact IDs, locales, viewports, themes, and both footer variants recorded.
- [x] Zero-hyperlink / prototype-reaction-only evidence recorded; no invented URL paths.
- [x] Existing source paths and shared-shell mounting documented.
- [x] Current and intended Navbar/Footer inventories documented for EN/AR Desktop/Mobile.
- [x] Exact KEEP/UPDATE/ADD/REMOVE/REORDER/blocked comparison documented.
- [x] Verified destinations/route-mapping gaps documented.
- [x] Local asset paths and known mismatches documented; no assets modified or downloaded.
- [x] Owner decisions include options, recommendation, provisional assumption, and impact.

### 15.2 Implementer acceptance criteria (once decisions approved)

**Navbar**
- [ ] Desktop EN/AR items exactly match §5.1 labels/order, including `Classes ▾`/`الحصص ▾`; dropdown items `Classes`/`Timetable` and AR equivalents match §5.1 when routes exist.
- [ ] Desktop actions match labels: EN `عربي`, Log in, Get started; AR `English`, تسجيل الدخول, ابدأ الآن; destinations match §11 or are safely unbound pending D1.
- [ ] Logo returns to locale Home from any page.
- [ ] Mobile header matches approved D3 decision; locale labels `ع`/`EN`; overlay items/order/subitems match §5.3; overlay behavior, focus trap, Escape, scroll lock, and focus restore remain intact.
- [ ] Mobile CTA/login behavior matches D4 decision; labels preserve arrow direction (`Join now →`, `← اشترك الآن`).
- [ ] No dead links/fake routes; unapproved destinations stay safe/report blocked.

**Home Footer**
- [ ] Home footer links match §7.1 / §8.2; 4 social items in logical order with localized accessible names and external URL behavior per D6/D7 when assets resolved.
- [ ] CONTACT heading, Explore, legal links update only after D1 and obey D5; FAQ remains safe Home anchor or owner-approved destination; phone/email/WhatsApp/logo follow D5.
- [ ] Back-to-top scrolls appropriately and respects reduced motion.
- [ ] Payment badges remain non-link; no visual regression outside approved link changes.

**Inner footer (only if D2 approves)**
- [ ] Variant is provided through the single shared `SiteFooter`, not per-page duplicates; Explore/help/legal labels and destinations match §7.2, active-page item is unlinked/current, newsletter behavior awaits D8.

**Shared shell / responsive / EN-AR / theme / a11y**
- [ ] Exactly one Navbar and one SiteFooter on every page (mounted from locale layout); `GlobalCTA` unchanged.
- [ ] Verified widths: 320, 360, 375, 390, 414, 430, 768, 820, 1024, 1280, 1366, 1440, 1920, 2560 (or equivalent representative matrix) have no horizontal overflow, overlapping text, clipped Arabic/Latin labels, or hidden controls.
- [ ] EN LTR and AR RTL both verified in Dark and Light, including RTL menu order, mirrored socials, legal order, mixed phone/email bidi, dropdown placement, and focus-visible states.
- [ ] Keyboard: all links/buttons reachable; dropdown and mobile overlay/expand controls operable by keyboard; visible 2px lime focus outline; Escape closes overlays/submenus; focus returns appropriately.
- [ ] Reduced motion verified; no layout shifts, content hidden behind animation, or console errors.
- [ ] No Figma runtime URLs, no C2/C3 assets, no new dependencies, no unrelated refactors; local asset paths unchanged.
- [ ] Commands run by Implementer: `npm run lint`, `npx tsc --noEmit`, `npm run build`; record exact results/environment failures honestly. (This research task did not run build or modify sources.)
- [ ] Final Implementer report separates completed work from remaining owner decisions and manual owner testing.

### 15.3 Manual owner testing still required

- Confirm D1 route slugs/build order, D2 footer variant strategy, D3 mobile theme/login control decision, D4 mobile CTA destination, D5 unwired footer links, D6/D7 official social handles and icon assets, D8 newsletter behavior if applicable, D9 mobile copy/layout scope, D10 AR submenu labels.
- Final visual/QA acceptance in browser with actual owner-approved pages/assets and screen-reader/manual keyboard pass.
