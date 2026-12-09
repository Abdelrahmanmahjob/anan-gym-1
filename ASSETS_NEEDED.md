# ANAN Gym · Assets Needed

## Integrated C1 Navbar assets

- The user supplied `public/brand/anan-gym-mark.svg`. It is used at the C1 logo slot sizes; `ANAN` and `SUSTAINABILITY` are rendered as stacked text spans rather than a wordmark SVG.
- The mark is black in Light theme and CSS-inverted to white in Dark theme.
- Theme, account, and close controls use Lucide React icons. The menu trigger uses simple CSS bars matching the C1 geometry.
- No temporary Figma asset URL is referenced at runtime.

## Remaining C1 foundation assets

- Official Instagram, X, TikTok, YouTube, WhatsApp, and Saudi Riyal vector artwork. Suggested location: `public/icons/`.
- The C1 typefaces currently use Next.js `next/font/google` with local self-hosting at build time: Archivo Black Italic, Roboto, Space Grotesk Medium, Alexandria Black, Readex Pro, and Inter Semi Bold. If the project must use licensed or supplied font files instead, provide those font files and their permitted weights; none are committed locally now.

## Needed when page sections are approved

- Approved C1 gym, trainer, class, and facility photography/video, with intended desktop/mobile crops and usage rights. Suggested location: `public/images/` or `public/video/`.
- Any approved campaign imagery and app-store badges referenced by the selected C1 Hi-Fi screens.

## Home Hero photography

Supply one shared image at `public/images/home/hero.webp`. It will be used for English and Arabic at desktop and mobile sizes. The largest observed Figma display slot is 1060×900px; the mobile slot is 560×420px. These are rendered layer dimensions, not required intrinsic source dimensions. Use one source image with composition that remains suitable for `object-fit: cover` within both frame proportions; CSS keeps the Figma image-frame positioning responsive. No extra locale or breakpoint image files are required, and no substitute, generated, or downloaded image is used.

## Home Services photography

Provide one image per service. The same image is reused for EN/AR, Light/Dark, and desktop/mobile. Figma's desktop card image frame is 400×300px and the mobile image frame is 164×156px; supply each source at least 400×300px so the desktop rendition remains sharp. The card image element uses `object-fit: cover` and `object-position: center top`.

| Exact local path | Purpose | Figma display frame |
| --- | --- | --- |
| `public/images/home/services/personal-training.webp` | Personal training card | 400×300 desktop; 164×156 mobile |
| `public/images/home/services/group-classes.webp` | Group classes card | 400×300 desktop; 164×156 mobile |
| `public/images/home/services/boxing-combat.webp` | Boxing & combat card | 400×300 desktop; 164×156 mobile |
| `public/images/home/services/strength-program.webp` | Strength program card | 400×300 desktop; 164×156 mobile |
| `public/images/home/services/indoor-cycling.webp` | Indoor cycling card | 400×300 desktop; 164×156 mobile |
| `public/images/home/services/recovery-zone.webp` | Recovery zone card | 400×300 desktop; 164×156 mobile |

No service photo has been generated, downloaded, or substituted. Until a file is supplied, its card preserves the image area without issuing a broken image request.

The official Saudi Riyal vector used in the Figma price treatment is not present locally. Supply it at `public/icons/saudi-riyal.svg` (Figma symbol reference: 24×24px; card examples render it at 16×16px desktop and 13×13px mobile). The price UI uses only this icon; it does not show SAR/ر.س text. The icon slot remains omitted until the file is supplied.

## Home Classes photography

Supply one original photo for each C1 class card. Each single source is reused for EN/AR, Light/Dark, and desktop/mobile. The Figma card windows are 210×460px on desktop and 250×340px on mobile; provide each source at least 500×920px to preserve detail at 2× desktop scale. The rendered image element uses `object-fit: cover` and `object-position: center top`.

| Exact local path | Purpose | Figma display frame |
| --- | --- | --- |
| `public/images/home/classes/boxing.webp` | Boxing class card | 210×460 desktop; 250×340 mobile |
| `public/images/home/classes/hiit.webp` | HIIT class card | 602×460 active desktop; 250×340 mobile |
| `public/images/home/classes/cycle.webp` | Cycling class card | 210×460 desktop; 250×340 mobile |
| `public/images/home/classes/strength.webp` | Strength class card | 210×460 desktop; 250×340 mobile |

No class photography is present locally. Until supplied, the section preserves each image area and does not request a missing image.

## Home Trainers photography

Provide one portrait photo for each trainer shown in the C1 carousel. The same source is reused in English/Arabic, both themes, and desktop/mobile. Desktop image windows are 408×520px; mobile windows are 260×360px. Provide each portrait at least 816×1040px. Each image element uses `object-fit: cover` and `object-position: center top`.

| Exact local path | Trainer / purpose | Figma display frame |
| --- | --- | --- |
| `public/images/home/trainers/faisal-al-harbi.webp` | Faisal Al-Harbi profile | 408×520 desktop; 260×360 mobile |
| `public/images/home/trainers/saad-al-otaibi.webp` | Saad Al-Otaibi profile | 408×520 desktop; 260×360 mobile |
| `public/images/home/trainers/omar-haddad.webp` | Omar Haddad profile | 408×520 desktop; 260×360 mobile |
| `public/images/home/trainers/majed-al-shehri.webp` | Majed Al-Shehri profile | 408×520 desktop; 260×360 mobile |
| `public/images/home/trainers/yousef-al-dosari.webp` | Yousef Al-Dosari profile | 408×520 desktop; 260×360 mobile |

The Trainers portraits are not present locally; the card layout remains intact until supplied. The C1 Plans cards use no photography, so no Plans image files are required.

Do not source assets from C2/C3, invent brand artwork, or put temporary Figma MCP URLs into runtime code.

## Shared CTA and Footer assets

Provide the original CTA background image and footer brand marks below. The CTA uses one image source across EN/AR, both themes, and responsive sizes; provide at least 2880×1640px so the 1440×820 desktop frame remains sharp at 2×. Footer icons are vector assets; keep their aspect ratio and transparent backgrounds.

| Exact local path | Purpose | Recommended source size |
| --- | --- | --- |
| `public/images/shared/cta/cta-background.webp` | Shared CTA photographic background | 2880×1640px (1440×820 frame at 2×) |
| `public/images/shared/footer/instagram.svg` | Footer Instagram icon | 18×18px display |
| `public/images/shared/footer/x.svg` | Footer X icon | 18×18px display |
| `public/images/shared/footer/tiktok.svg` | Footer TikTok icon | 18×18px display |
| `public/images/shared/footer/youtube.svg` | Footer YouTube icon | 18×18px display |
| `public/images/shared/footer/payment-mada.svg` | Footer mada mark | 60×38px display |
| `public/images/shared/footer/payment-visa.svg` | Footer Visa mark | 60×38px display |
| `public/images/shared/footer/payment-mastercard.svg` | Footer Mastercard mark | 60×38px display |
| `public/images/shared/footer/payment-apple-pay.svg` | Footer Apple Pay mark | 60×38px display |

The footer brand mark reuses the existing `public/brand/anan-gym-mark.svg`. No CTA or footer artwork was generated, downloaded, or substituted. Missing icon slots remain empty rather than displaying invented glyphs.

An inspection of the local monochrome social SVGs found their filenames do not match their artwork: `instagram.svg` contains a TikTok-style note, `tiktok.svg` contains the X mark, and `x.svg` duplicates the YouTube play mark in `youtube.svg`. The footer maps the verified X, TikTok, and YouTube artwork by its actual shape, not the misleading filename. Supply a genuine Instagram glyph at `public/images/shared/footer/instagram.svg`; the current file there is not Instagram artwork. No multi-color payment artwork is filtered or recolored.

## Home App imagery

No external image is required for the App section: the phone and interface are structured Figma layers rendered as UI. The CTA background and footer marks listed above are the outstanding shared assets for this task.
