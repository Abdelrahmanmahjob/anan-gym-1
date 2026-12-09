# ANAN Gym · C1 Design System

This file records verified specifications from Concept 1 (C1) in the official Figma source. Concept 2 and Concept 3 are out of scope. Values marked **variable** are defined by Figma variables. Measurements marked **direct** are properties read from a frame, component, or text layer; they are not promoted to Figma tokens.

## Color variables

Source collection: `Color` (`21:2`). Mode IDs: `Dark` (`21:0`) and `Light` (`21:1`). Values and variable names below were returned by Figma variable definitions and cross-checked against the C1 Color Tokens section (`22:30`, swatches `22:33`–`22:78`) and the Light/Dark frame assignments.

| Variable | Dark | Light | Semantic use verified in C1 |
| --- | --- | --- | --- |
| `bg/base` | `#0c0c0c` | `#f4f4f1` | Page/background base |
| `bg/surface` | `#161616` | `#ffffff` | Surface |
| `bg/elevated` | `#1f1f1f` | `#eaeae5` | Elevated surface |
| `bg/inverse` | `#fcfcfc` | `#0c0c0c` | Inverse button/background |
| `text/primary` | `#fcfcfc` | `#0c0c0c` | Primary text |
| `text/secondary` | `#b5b5b5` | `#4a4a4a` | Secondary text |
| `text/muted` | `#8a8a8a` | `#6b6b6b` | Muted text |
| `text/inverse` | `#0c0c0c` | `#fcfcfc` | Text on inverse background |
| `accent/lime` | `#d3fe31` | `#d3fe31` | Lime brand accent; primary button fill and active navigation indicator |
| `accent/on-lime` | `#0c0c0c` | `#0c0c0c` | Foreground on lime |
| `accent/text` | `#d3fe31` | `#0052cc` | Theme-specific text accent |
| `accent/blue` | `#0066ff` | `#0066ff` | Blue accent |
| `accent/royal` | `#0c38a6` | `#0c38a6` | Royal blue marquee band |
| `accent/on-blue` | `#fcfcfc` | `#fcfcfc` | Foreground on blue |
| `border/subtle` | `#2a2a2a` | `#e0e0da` | Subtle border |
| `border/strong` | `#3d3d3d` | `#c9c9c2` | Strong border |

Theme and text associations are explicit in token names or the inspected C1 examples. The Figma file describes switching the frame Color mode to re-theme screens; the implementation uses the same values under `data-theme="dark"` and `data-theme="light"`.

### Layer-level colors and effects

- The lime button uses `accent/lime` fill and `accent/on-lime` text. The inverse button uses `bg/inverse` and `text/inverse`. The outline button has a 1.5px `text/primary` stroke and text (Button set `22:29`).
- Navigation default uses `text/secondary`; hover and active use `text/primary`; active indicator uses `accent/lime` (Nav item set `42:45`).
- Marquee bands use `accent/royal` with `accent/on-blue`, and `accent/lime` with `accent/on-lime` (EN `42:609`, AR `101:916`).
- The WhatsApp button is a direct fill of approximately RGB `(0.145, 0.827, 0.400)`, 60×60px, radius 30px, shadow blur 24px / Y offset 10px / alpha 0.35 (node `42:33`). This green is not a named variable in the C1 color collection.
- The hero's image overlays are direct effects: brand-tint uses `accent/text` at 55% opacity with Color blend; black match uses `bg/base` with Lighten; fade is a direct gradient. They are not separate color variables.

## Modes and theme behavior

- Color collection (`21:2`): Dark mode `21:0`; Light mode `21:1`.
- Type collection (`21:19`): EN mode `21:2`; AR mode `21:3`.
- The inspected C1 Hi-Fi EN and AR desktop/mobile frames each have Dark and Light assignments. The Light palette is therefore present and verified; it is not inferred from the dark selection.
- Figma does not specify an initial website theme preference. The app uses the operating system preference unless a visitor saves a choice. The initial server-rendered attribute is Dark to match the selected C1 specimen until the client preference is read; this is an implementation fallback, not a Figma default.

## Typography

### Font roles

Figma Type collection `21:19`; type modes EN `21:2` and AR `21:3`. The displayed specimens are in `22:81` (text nodes `22:83`–`22:100`); bilingual examples are cross-checked against C1 Hi-Fi EN/AR (`2:11`, `2:12`) and the marquee variants.

| Role | EN | AR | Evidence |
| --- | --- | --- | --- |
| Display | Archivo, Black Italic | Alexandria, Black | `font/display`, `font/display-style`; EN/AR mode examples |
| Body | Roboto | Readex Pro | `font/body` in EN/AR modes |
| Labels | Space Grotesk Medium | Readex Pro Medium | C1 type specimens and component labels |
| Special UI | Inter Semi Bold | Not separately specified for Arabic | Component/Hi-Fi text inspection |

Roboto and Readex Pro show Regular, Medium, and Bold usage in the Hi-Fi references. The logo is an asset, not typeset body text. English labels are authored uppercase where shown; a global uppercase transform is not specified.

### Verified type measurements

| Specimen | Size | Line height | Tracking / style |
| --- | ---: | ---: | --- |
| Display XL | 160px | 92% | Archivo Black Italic |
| Display L | 96px | 92% | Archivo Black Italic |
| Display M | 56px | 92% | Archivo Black Italic |
| Body L | 22px | 150% | Roboto Regular in EN; Arabic body role uses Readex Pro |
| Body | 17px | 150% | Roboto Regular in EN; Arabic body role uses Readex Pro |
| Label | 14px | 150% | Space Grotesk Medium; 12% tracking (1.68px) |

Direct Hi-Fi hero/section measurements:

- EN hero: 112px desktop and 66px mobile; 88% line height.
- AR hero: 72px desktop and 43px mobile; 118% line height.
- EN section heading example: 104px at 88%; AR section heading example: 62px at 118%.
- Marquee display words: 46px at 118%; separators: 26px.
- EN navigation item: 16px Roboto Medium by default and Bold when active. Button label: 16px Roboto Bold, 0.32px tracking; arrow: 18px.

The EN/AR type families and the measurements above are wired as CSS variables and `next/font` families. Font loading is self-hosted by Next.js at build time. No font files were manually added to the repository.

## Spacing, layout, and shape

Source collection: `Radius & Space` (`21:23`), mode `21:4`.

| Figma variable | Value |
| --- | ---: |
| `radius/sm` | 8px |
| `radius/md` | 16px |
| `radius/lg` | 28px |
| `radius/pill` | 999px |
| `space/section` | 140px |
| `space/gutter` | 80px |

Other inspected direct measurements (not Figma variables):

- C1 Design System canvas: 1680×4019px. Root content begins 120px from its top/left; this is a specimen layout measurement, not the website page gutter.
- Hi-Fi desktop frame width: 1440px; mobile frame width: 390px. Desktop examples use an 80px page margin. Mobile page margin was not verified as a single shared token.
- Button: 28px horizontal / 18px vertical padding, 10px content gap; outline border 1.5px.
- Navigation item: 6px label/indicator gap, 6px top inset; indicator 3px tall with 2px radius.
- Social control: 44×44px, radius 22px, icon artwork 18×18px. WhatsApp: 60×60px, radius 30px. Saudi Riyal icon: 24×24px.
- Marquee artboards: EN 1482×362px and AR 1480×360px; component frame variants use a 1440×150px viewport.

Figma's Radius & Space collection contains only the six named spacing/radius variables above. The inspected C1 Design System and Hi-Fi frames expose no responsive `layoutGrids`; the 240px guide rectangles are manual guides, not a grid definition. No shared container max-width, mobile gutter, or column count was defined in the inspected source.

## C1 component foundation

| Component | Figma source and verified structure | States/variants present | Project foundation |
| --- | --- | --- | --- |
| Button | Set `22:29`; primary/outline/inverse. LTR/RTL variants; component variants are about 152×57px (outline 155×60px). Default label “Join now”, arrow shown. | Primary, Outline, Inverse; LTR, RTL. No disabled variant was found; no separate hover/pressed button variant was found. | `Button` supports the three visual variants, direction, label, and arrow. |
| Logo | Symbol `22:9`; total 159×48px, mark 34×48px, wordmark 113×30px, 12px gap. Figma description calls this a placeholder for the official logo. | Theme-colored mark/wordmark. | `Logo` reserves the measured slot and accepts the official asset via children. No logo art was copied. |
| Social button | Set `42:32`; platforms Instagram, X, TikTok, YouTube; 44×44px, radius 22px; icon artwork 18×18px. | Four platform variants. | `SocialButton` accepts a user-supplied icon element and link. |
| WhatsApp button | Symbol `42:33`; 60×60px; green fill, radius 30px; 24px icon; shadow described above. | Single observed treatment. | `WhatsAppButton` accepts a user-supplied icon element and link. |
| Navigation item | Set `42:45`; label default “Classes”; 16px. | Default, Hover, Active. Default secondary text/no indicator; hover primary text/50% indicator; active bold primary text/lime indicator. | `NavigationItem` implements the item only. A composed site navbar is intentionally not included. |
| Navigation set | Set `42:239`; EN/AR with active None, Classes, Trainers, Plans, App, FAQ. | Locale and active destination combinations. | Not composed into a navbar/page in this foundation phase. |
| Marquee | EN `42:609`, AR `101:916`; A/B frames; two angled bands; 1440×150px viewport; words and copy visible in Figma context. | EN/AR; Frame A/B. | `Marquee` supports locale and frame, repeats C1 copy, and honors reduced-motion preferences. |
| Saudi Riyal icon | Symbol `30:2`; 24×24px. | Single symbol. | Artwork is not present locally; add when the official vector is supplied. |

No input component set was found in the inspected C1 Design System. Cards in Hi-Fi are page-specific frames rather than a verified shared component set; no generic card or badge was added. No custom disabled, pressed, or keyboard-focus component variant is documented; keyboard focus treatment in code is an accessibility implementation detail.

## Implementation boundaries

- Tailwind CSS v4 is integrated with semantic color, type, radius, and spacing aliases.
- EN/AR routing is configured through `next-intl`; locale and theme are independent. C1 does not prescribe a default locale; `en` is the route fallback in this foundation.
- The theme provider exposes `useTheme`, `setTheme`, and `toggleTheme`; this phase adds no theme-toggle UI.
- No page, Hero, composed Navbar, or Concept 2/3 content is included.
- No Figma asset URLs are used at runtime.
