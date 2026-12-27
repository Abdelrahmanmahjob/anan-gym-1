<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# ANAN Gym — Agent Operating Manual

This file is the single source of truth for **how work is done** on this project. `DESIGN_SYSTEM.md` is the single source of truth for **what the approved C1 design looks like**. A new agent, session, or model must be able to start work from these two files without relying on conversation history.

Do not recreate `DESIGN_REFERENCES.md`, `PROJECT_PROGRESS.md`, `ASSETS_NEEDED.md`, or any other generic project-status/reference file. Section-specific research handoffs are different: they are required delivery artifacts for a requested section (see §5).

---

## 1. Project identity, stack, and architecture

- **Project:** ANAN Gym (ANAN Sustainability) bilingual marketing website.
- **Design source:** Concept 1 (C1) only from the official Figma file. Concept 2 and Concept 3 are forbidden everywhere.
- **Current status:** C1 Design System foundations and the Navbar/Header are complete and approved. The Home page is complete in EN/AR and Dark/Light with Hero, Marquee, Services, Classes, Trainers, Plans, App, Reviews, FAQ, and the shared Global CTA + Footer mounted from the locale layout. No other page or section has been approved or started.
- **Approval rule:** Work one approved section at a time. Do not start another section automatically. Wait for the owner's explicit approval before moving on.
- **Global shared layout rule (owner decision, mandatory for ALL pages):** `Navbar`, `GlobalCTA`, and `SiteFooter` must remain reusable shared components mounted once in the shared locale layout (`src/app/[locale]/layout.tsx`) for every C1 page, including inner and content pages. Never recreate or duplicate them inside individual pages. Preserve their approved design, responsive behavior, theme behavior, and EN/AR support.
- **Permanent shared-component and motion rules (owner decisions, mandatory):** Every page Hero must reuse the existing `src/components/design-system/marquee.tsx`; every page and section must receive an intentional animation treatment; every applicable horizontal-drag interaction must reuse the existing `src/hooks/use-horizontal-drag.ts`. See §8.

### Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js `16.5` App Router, React `19.3` |
| Language | Strict TypeScript (`strict: true`, `@/*` → `src/*`) |
| Styling | Tailwind CSS v4 via `@tailwindcss/turbopack` (theme aliases in `globals.css`) + CSS Modules per section + global `design-system.css` |
| Localization | `next-intl` with routes `/en` and `/ar`; `localePrefix: "always"`; engineering fallback `defaultLocale: "en"` (C1 does not prescribe a default locale) |
| Theme | Locale-independent `ThemeProvider` using `html[data-theme="dark"|"light"]`; persisted in `localStorage` key `anan-theme` |
| Fonts | `next/font/google`, self-hosted at build time in `src/app/[locale]/layout.tsx` |
| Icons | `lucide-react` for UI icons; supplied official SVGs for brand/social/payment/currency |
| Motion | Owner decision: every page/section requires intentional animation. GSAP/ScrollTrigger and Framer Motion are owner-endorsed candidate tools; inspect installed dependencies and project conventions before choosing. Neither is currently installed in `package.json`; dependency additions still follow §13. |
| Config | `next.config.ts`: `cacheComponents: true`, `partialPrefetching: true`, `next-intl` plugin |
| Scripts | `npm run dev`, `npm run lint` (= `eslint`), `npm run build`, `npm run start`; type check with `npx tsc --noEmit` |

### Entry points and current structure

```text
src/
  app/
    globals.css                         # C1 tokens, Tailwind aliases, theme + locale font vars
    [locale]/
      layout.tsx                        # Global page shell for EVERY page: html lang/dir,
                                        # data-theme="dark" SSR fallback, fonts,
                                        # ThemeProvider > NextIntlClientProvider >
                                        # Navbar > children > GlobalCTA > SiteFooter
      page.tsx                          # Home: Hero → Marquee → Services → Classes → Trainers →
                                        # Plans → AppSection → Reviews → FAQ inside <main>
                                        # (current Home renders shared Marquee after Hero)
      design-system-preview/            # Existing development-only QA route (NODE_ENV guard);
                                        # never link it, never add new preview/demo routes
  components/
    layout/                             # Navbar, GlobalCTA, SiteFooter (+ CSS Modules)
    theme/theme-provider.tsx            # useTheme, setTheme, toggleTheme
    design-system/                      # Button, Logo, NavigationItem, SocialButton,
                                        # WhatsAppButton, shared Marquee, design-system.css
    home/                               # Hero, Services, Classes, Trainers, Plans, AppSection,
                                        # Reviews, FAQ (+ *-data.ts, *-interactive.tsx,
                                        # *.module.css)
    dev/                                # Preview-only controls; not part of site UI
  hooks/use-horizontal-drag.ts          # Sole shared pointer-drag + RTL scroll normalization primitive (reuse only)
  i18n/                                 # routing.ts, request.ts, navigation.ts
  messages/en.json, ar.json             # next-intl request messages (scaffold; section copy is
                                        # currently co-located in typed en/ar component data)
  proxy.ts                              # next-intl middleware matcher
public/
  brand/anan-gym-mark.svg               # Official supplied brand mark
  icons/saudi-riyal.svg                 # Official supplied Saudi Riyal glyph (only currency mark)
  images/home/...                       # Hero/classes/services/trainers photography
  images/shared/cta, shared/footer/...  # Shared CTA background, social + payment SVGs
```

- **Anchors and order on Home:** header `#top`, `<main id="main-content">`, Hero `#home-hero`, Services `#about`, Classes `#classes`, Trainers `#trainers`, Plans `#plans`, App `#app`, Reviews `#reviews`, FAQ `#faq`.
- **Section copy pattern:** each section currently owns typed `en`/`ar` copy in its component or `*-data.ts`. `next-intl` provides locale routing and client context. Keep new section work consistent with this pattern unless a change is explicitly scoped.
- **Localization must not translate by mirroring:** English and Arabic copy are authored/transcribed separately from their respective C1 frames. Never derive Arabic copy mechanically from English or vice versa.

---

## 2. Authoritative documents and source boundaries

- **Authoritative general documents (only these two):** `AGENTS.md` and `DESIGN_SYSTEM.md`.
- **Section research handoffs:** `research/<page>/<section>.md`, for example `research/about/about-hero.md`. These are required implementation-handoff deliverables for a specific section. They do not replace or duplicate general workflow rules.
- **Official Figma file:** [Anan Gym Landing Concepts — After changes](https://www.figma.com/design/ey0NSc6JhioBxCabm4aXux/Anan-Gym-Landing-Concepts---After-changes--)
  - File key: `ey0NSc6JhioBxCabm4aXux`
  - C1 Design System root: `22:2`; Hi-Fi EN page `2:11`; Hi-Fi AR page `2:12`; sitemap `14:2`.
  - Exact collection IDs, frame/section node IDs, variables, and direct measurements are recorded in `DESIGN_SYSTEM.md`.
- **Owner decisions recorded in these documents are permanent project-wide rules**, not optional recommendations. Unless the owner explicitly changes them, do not remove, weaken, or silently replace them.
- **Evidence precedence:** Explicit owner decision/approval in the current task → verified C1 Figma evidence and approved `DESIGN_SYSTEM.md` values → approved section research handoff → existing approved implementation. If these conflict, stop and report the conflict; do not silently choose or rewrite an approved decision.
- **Never modify Figma.** Research is read-only against the official file.
- **Never invent design tokens, measurements, copy, routes, or business facts.** Values read from a layer/frame are marked as direct measurements in `DESIGN_SYSTEM.md`; only values from Figma variables are tokens.
- **Never use C2/C3 references, nodes, copy, or assets.** Do not use temporary Figma MCP asset URLs in code or docs.
- **Read `DESIGN_SYSTEM.md` before starting any implementation task.**

---

## 3. Starting any new session

1. Read `AGENTS.md` (this file) completely.
2. Read `DESIGN_SYSTEM.md` completely, or at minimum the sections relevant to the task plus §12 gaps.
3. Determine the role for this task:
   - **RESEARCH mode** — owner asks to research/prepare a page or section.
   - **IMPLEMENTATION mode** — owner provides a scope with a completed research handoff and asks to build it.
   - **Prep/maintenance mode** — owner asks to audit or update project documentation/configuration; make no website-section changes.
4. If implementation: read the specific `research/<page>/<section>.md` handoff.
5. Inspect `git status`, the relevant existing source files, and reusable components before editing. Preserve uncommitted owner work.
6. If something is unclear, check the two authoritative docs, the research handoff, existing code, and C1 Figma first. Never ask the owner to explain a general workflow that is already defined here. Ask only specific unresolved owner decisions, using the protocol in §7.
7. Do not rely on conversation history from another session.

---

## 4. Role separation: Researcher vs Implementer

The Researcher owns the entire research and preparation phase. The Implementer owns execution of an approved, fully-prepared scope.

| Researcher (preparation) | Implementer (execution) |
| --- | --- |
| Inspect relevant C1 Figma nodes in EN and AR, Desktop and Mobile, Dark and Light, including variants and interactions | Read the authoritative docs and section research handoff; implement only the requested scope |
| Understand the complete design, states, responsive behavior, and accessible behavior; record verified Figma motion or state that motion is left to Implementer | Reuse prepared local assets and existing reusable components, including the global shared shell, existing Marquee, and shared drag hook |
| Identify every required image, SVG, icon, font, video, or other asset | Preserve previously approved/completed sections and global layout behavior; never recreate shared layout components inside a page |
| Export/download and organize official assets in the project under `public/` | Follow verified tokens/specs; flag missing or conflicting specs rather than inventing; animate every section per §8 |
| Verify every asset's actual content, format, dimensions, and final local path | Run verification and inspect the implemented section across locales/themes/viewports/RTL, including animation and reduced-motion behavior |
| Document exact Figma node IDs, measurements, copy, interactions, and evidence | Report completed work, provisional assumptions, verification evidence, and remaining owner decisions |
| Document every page Hero's required reuse of the existing Marquee and every section requiring horizontal dragging with the shared hook | Reuse the existing Marquee inside every page Hero, use the shared drag hook for all horizontal dragging, and extend the shared hook if functionality is missing |
| Record unresolved owner questions with clear options, recommendation, provisional assumption, and impact | Send decision questions as soon as relevant; continue unaffected work; use isolated, reversible provisional implementations for decision-dependent parts |
| Deliver a complete handoff that lets the Implementer work without another research session | Never restart research, download assets, reconstruct missing specs, or silently replace approved decisions |

**Incomplete handoff rule:** If preparation is incomplete, the Researcher reports the exact missing items and does not mark the handoff ready. The Implementer must not fill the gap by searching/downloading assets, repeating Figma research, or inventing undocumented decisions; report the exact missing items instead. Independent, unaffected parts may still proceed when safe.

---

## 5. RESEARCH mode

For each requested page or section, the Researcher must:

1. **Scope the node map.** Identify the exact C1 page/frame/section/component nodes in EN and AR, Desktop and Mobile, Dark and Light. Record node IDs and frame sizes; confirm C1 only.
2. **Extract the full design.** Inspect structure, layout, typography, colors/bindings, spacing, radii, borders, effects, copy, component variants/instances, states, and interactions. Distinguish **Figma variables** from **direct layer/frame measurements**. Inspect prototype/motion data when available; if none exists, say so explicitly, never claim a Figma timeline that was not exported, and mark motion design as Implementer-owned (not a reason for static sections).
3. **Transcribe copy per locale.** Capture English and Arabic copy independently, including mobile-specific text differences and hidden/visible copy differences. Note missing copy instead of writing invented business facts.
4. **Audit assets.** List every needed image, SVG, icon, font, or video with purpose, Figma display slot, required/current intrinsic dimensions, theme variant needs, and exact target path under `public/`. Export/download official C1 assets, organize them inside the repo, and verify each file's actual content, format, dimensions, and local path. Never use temporary Figma URLs at runtime, never invent/redraw/source from C2/C3, and report any asset that is missing, mismatched, or still requires owner supply.
5. **Analyze theme behavior.** Record Dark/Light token differences and any section that keeps a fixed treatment in both themes (for example Hero and Global CTA are dark in both).
6. **Analyze responsive behavior.** Document Desktop and Mobile specifications and derive a deliberate responsive plan for all intermediate widths, including Tablet. Since Figma lacks complete Tablet specs, state which intermediate choices are implementer/research recommendations and mark them as non-token decisions.
7. **Analyze RTL and EN/AR differences.** Document Arabic layout, typography, ordering, spacing, line heights, icon/directional behavior, mixed-content handling, and slider/gesture behavior from verified Arabic specs. Never describe Arabic as a simple mirrored English layout.
8. **Analyze interactions, motion, and accessibility.** Document hover/focus/active/expanded states, carousel/slider behavior, keyboard behavior, reduced-motion support, labels, landmarks, and any missing interaction specs. Identify every section requiring horizontal dragging and document that the existing `src/hooks/use-horizontal-drag.ts` hook must be used. For every page Hero handoff, document that the existing `src/components/design-system/marquee.tsx` must be reused inside the Hero (with any needed configuration/presentation adaptation). Record verified Figma motion evidence where available and identify where motion design is left to the Implementer.
9. **Prepare owner decisions.** For every unresolved design/business choice, list 2+ clear options, your recommended option, a provisional assumption if implementation must continue, and the impact of changing it.
10. **Write the handoff.** Create `research/<page>/<section>.md` using the required structure below. Verify that local asset paths actually exist before declaring the handoff ready.

### Required research handoff structure

Every `research/<page>/<section>.md` must contain:

1. **Scope and exact Figma node IDs** — file key, page IDs, every relevant frame/section/component node, locales, viewports, themes, and what is out of scope.
2. **Desktop and Mobile specifications** — dimensions, layout, typography, spacing, colors/tokens, imagery, and behavior.
3. **EN and AR differences** — copy, fonts, sizes, line heights, ordering, alignment, hidden/shown elements, and mixed-content rules.
4. **Dark and Light differences** — token mapping and any section-specific fixed treatments.
5. **Layout and typography** — containers, grid/columns, gaps/insets, heading scales, body/label styles, and direct measurement vs variable labels.
6. **Components and interactions** — reusable components, global shared shell usage, variants, states, hover/focus/active/expanded behavior, verified Figma motion evidence or explicit absence/Implementer-owned motion direction, required reuse of the existing Marquee inside the Hero, sections requiring the shared horizontal-drag hook, and horizontal-drag behavior.
7. **Asset inventory with verified local paths** — every asset, its purpose, Figma display slot, actual local path, verified dimensions/format, and missing/owner-supplied items.
8. **Responsive behavior** — breakpoints, fluid rules, mobile/tablet/desktop/wide behavior, stacking, overflow prevention, and any derived intermediate decisions.
9. **RTL requirements** — logical CSS, ordering/alignment, icons/directional graphics, mixed numbers/English/email/phone, gesture direction, and Arabic typography/spacing constraints.
10. **Implementation notes** — component/file reuse (including global shared layout components, existing Marquee, and shared drag hook), animation approach/opportunities where Figma is silent, integration points, preserved approved behavior, constraints, and what not to touch.
11. **Unresolved owner decisions** — each with clear options, recommended option, provisional assumption, and impact; clearly separate verified facts from open questions.
12. **Acceptance criteria** — concrete checks for visual match, content, responsive behavior, RTL, theme, accessibility, assets, and verification commands.

The handoff must be sufficient for implementation without another research session.

---

## 6. IMPLEMENTATION mode

When working on an approved implementation task:

1. Read `AGENTS.md`.
2. Read `DESIGN_SYSTEM.md`.
3. Read the specific `research/<page>/<section>.md` handoff.
4. Inspect the relevant existing source code, installed dependencies, global shared shell, existing Marquee, shared drag hook, and reusable components.
5. Implement the requested scope only.
6. Reuse the prepared local assets.
7. Preserve previously approved and completed sections.

**Do not** restart research, search/download/prepare assets, reconstruct missing specifications, make up undocumented design decisions, or silently replace approved decisions. If the handoff is incomplete, report the exact missing items and continue only with independent parts that are not blocked.

### Implementation workflow

- Work on **one approved section at a time**.
- Keep changes in the real website structure (`src/app/[locale]/...`, real section components, real assets). Never add separate preview routes, temporary demo pages, or mock pages.
- Preserve the approved Design System foundations, Navbar, and completed Home sections unless the task explicitly scopes a change to them.
- **Shared shell:** never recreate `Navbar`, `GlobalCTA`, or `SiteFooter` inside a page; they are mounted once by the shared locale layout for every page. Preserve their approved design, responsive/theme behavior, and EN/AR support.
- **Hero Marquee:** reuse `src/components/design-system/marquee.tsx` inside the Hero of every page; never create another Marquee component or duplicate its animation logic. Inspect its implementation/props before use and adapt configuration/presentation through the existing component (extend it if genuinely necessary rather than forking).
- **Animation:** every page and section must receive an intentional animation treatment per §8, including sections with no Figma motion specifications.
- **Horizontal drag:** reuse `src/hooks/use-horizontal-drag.ts` for every applicable horizontal-drag interaction; never write custom pointer/mouse/touch drag logic or an alternative hook.
- Apply the owner-question protocol in §7 whenever a decision-dependent item appears.
- After implementation:
  1. Run project verification commands (`npm run lint`, `npx tsc --noEmit`, `npm run build`; record exact results and environment failures honestly).
  2. Open the application and inspect the implemented section (as required by the implementation workflow).
  3. Verify Desktop and Mobile references plus intermediate/tablet/wider widths, EN and AR, Dark and Light, RTL behavior, interactions, keyboard behavior, animation behavior and reduced-motion mode, shared-shell presence (exactly once), Marquee reuse inside the Hero, shared drag-hook usage, native text overflow/clipping, asset paths, and rendered proportions.
  4. Fix in-scope issues.
  5. Report what was actually tested and what still needs manual owner testing.
- Do not start another section automatically. Wait for explicit owner approval before moving to the next section.

### Implementation report requirements

End each implementation task with a focused report that contains:

- **Completed work** — what changed, which files/components, which section scope; confirm preserved approved areas, shared-shell reuse, existing Marquee reuse inside the Hero, and shared drag-hook reuse where applicable.
- **Assets** — local paths used; any still missing/mismatched (if any).
- **Verification evidence** — exact commands and results; what was tested in browser/manual inspection and at which widths/locales/themes, including animation/reduced-motion, shared shell, Marquee, drag behavior/cleanup; what was not tested.
- **Provisional assumptions** — any decision-dependent isolated/reversible implementation and where it lives.
- **Remaining owner decisions** — one consolidated list with options, recommendation, provisional assumption, and impact.
- **Manual owner testing needed** — clearly separated from completed work.

The final report must clearly distinguish **completed work** from **decisions still awaiting approval**.

---

## 7. Owner question and decision protocol (critical)

When a design/business decision needs owner approval:

1. **Ask as soon as it becomes relevant** — do not wait until the end to surface a blocking choice. Use clear multiple-choice options with a recommended choice.
2. **Do not stop the entire implementation while waiting.** Continue all independent and unaffected parts.
3. **For the decision-dependent part:** use an isolated, clearly documented, reversible provisional assumption. Never make an irreversible architectural decision based on an unapproved assumption.
4. **Incorporate the owner's answer when it arrives** if it can still be safely integrated. If the answer arrives too late or conflicts with completed work, report the exact impact and do not silently rework approved scope.
5. **At the end of the requested section:** provide one consolidated list of all remaining owner decisions. Each item must include:
   - decision/question,
   - clear options,
   - recommended choice,
   - provisional assumption currently used (if any),
   - impact of changing it.
6. Record accepted owner decisions in the section research handoff and, if they establish a reusable project/design rule, update `AGENTS.md` or `DESIGN_SYSTEM.md` only when the task explicitly includes that update or the decision creates a new authoritative rule that must persist. Do not create a separate progress file.

---

## 8. Component architecture and code-quality standards

### Mandatory shared architecture and motion rules (owner decisions)

These are permanent project-wide owner decisions; absence of Figma evidence never overrides them. Visual specifications and implementation conventions are recorded in `DESIGN_SYSTEM.md` §6.

- **Global shared layout — ALL PAGES.**
  - `Navbar`, `GlobalCTA`, and `SiteFooter` must be reusable shared components mounted once in `src/app/[locale]/layout.tsx` around page content (`Navbar > children > GlobalCTA > SiteFooter`).
  - Every C1 page — Home, inner pages, content pages, and all other pages in the Figma scope — must include these shared elements consistently through that shared layout.
  - Never independently recreate these components inside individual pages, and do not duplicate them when composing page layouts. Preserve their approved design, responsive behavior, theme behavior, and EN/AR support.
- **Existing Marquee — ALL PAGE HEROES.**
  - Reuse `src/components/design-system/marquee.tsx` inside the Hero section of every page. Inspect its current implementation, props (`locale`, optional `frame`, optional `className`), `.c1-marquee*` styling, EN/AR copy, RTL direction handling, responsive rules, and reduced-motion behavior before using it.
  - Do not create another Marquee component or duplicate its animation logic. Adapt its configuration and presentation to the individual page Hero when necessary through the existing component; if a new capability is genuinely required, extend the shared component rather than forking it. Avoid unnecessary component forks and preserve existing design-system conventions.
  - Ensure correct EN/AR direction/RTL behavior and responsive behavior across all screen sizes. Every Researcher Hero handoff must document this reuse requirement; the Implementer must reuse the existing component, never invent a replacement.
  - **Current Home note:** `src/app/[locale]/page.tsx` currently renders the shared `<Marquee />` immediately after `<Hero />`. The owner rule requires the shared Marquee inside every page Hero; any scoped Hero/page work must compose it within Hero without creating a replacement. This documentation update does not modify source.
- **Existing horizontal drag hook — REUSE ONLY.**
  - The repository's existing shared primitive is `src/hooks/use-horizontal-drag.ts` (spelling: `horizontal`; no `use-horizantal-drag.ts` file exists). It exports `useHorizontalDrag(isRtl)` → `{ dragHandlers, isDragging }` and `scrollToInlineStart(viewport, target, isRtl, behavior)`. Current consumers include Trainers, Plans, and Reviews.
  - Reuse it for all applicable horizontal drag interactions, including carousels and horizontally draggable content. Inspect the existing hook and respect its API, conventions, and implementation.
  - Never implement separate custom pointer, mouse, or touch drag logic in individual sections. Never create alternative horizontal-drag hooks or duplicate its RTL scroll-model normalization or drag behavior. If an interaction requires functionality the hook lacks, propose extending the shared hook rather than creating another implementation.
  - Researcher handoffs must identify every section requiring horizontal dragging and document that this existing hook must be used; the Implementer must reuse it.
- **Animations — MANDATORY FOR EVERY PAGE AND SECTION.** See the animation standards below.

#### Animation philosophy and implementation standards (owner decision)

- Animations are a major part of the ANAN Gym experience. Every page and section must receive an intentional animation treatment appropriate to its content, layout, and purpose — even when Figma provides no explicit animation specifications. Missing Figma motion evidence must never be used as a reason to leave a section static.
- **Evidence rule:** where Figma provides verified animation/prototype evidence, follow that behavior. Where Figma provides no animation details, the Implementer owns designing and implementing an appropriate animation treatment and records it as an implementation decision, never as Figma-specified motion.
- **Tool selection:** use suitable tools for the task. GSAP / ScrollTrigger are owner-endorsed for scroll-driven storytelling, pinned sections, scrub animations, complex timelines, and coordinated sequences. Framer Motion is owner-endorsed for component entrances, transitions, interactive states, and suitable UI animations. Inspect existing dependencies and project conventions before choosing; neither GSAP nor Framer Motion is currently installed. Avoid unnecessary animation libraries, duplicated animation systems, and excessive effects. Adding any package still follows §13 owner-approval/justification.
- **Craft and performance:** do not apply the same generic entrance animation to every section. Use meaningful timing, easing, stagger, and scroll behavior tailored to the section; preserve intended visual hierarchy; keep animation smooth and performant; prevent layout shifts and hydration mismatches; never hide content permanently behind JavaScript or animation failure. Prefer transform/opacity-based motion where possible.
- **Reduced motion:** every animation must support `prefers-reduced-motion` with an appropriate static or reduced treatment while keeping content visible and usable.
- **Lifecycle cleanup:** clean up animation contexts, event listeners, tweens, timelines, and ScrollTriggers on unmount or dependency re-run; avoid duplicate triggers and memory leaks.
- **Responsive and RTL:** ensure animations behave correctly responsively across all screen sizes and in RTL/Arabic. Direction-aware motion must respect RTL layout and Arabic content without clipping or overlap.
- **Implementation shape:** keep browser-driven motion in minimal `"use client"` islands; keep components server-rendered by default and avoid unnecessary client bundles.

### Component, styling, and code-quality standards

- **Default to Server Components.** Add `"use client"` only to components that need state, effects, refs, pointer/scroll events, or browser APIs. Keep interactive islands as small as the existing pattern permits (`navbar.tsx`, `*-interactive.tsx`, carousels, accordions, theme provider, animation islands).
- **Reuse existing design-system primitives** in `src/components/design-system/`: `Button` (`primary`, `outline`, `inverse`; `direction`, `label`, `showArrow`, optional `href`), `Logo`, `NavigationItem`, `SocialButton`, `WhatsAppButton`, `Marquee`, and the shared `useHorizontalDrag` / `scrollToInlineStart` hook.
- Fix shared component causes instead of layering page-specific patches. Do not fork a duplicate primitive when an existing one can be extended safely within scope.
- **File conventions:**
  - Layout/global components: `src/components/layout/*` with `*.module.css`.
  - Page sections: `src/components/home/*` with a section component, optional `*-data.ts` for localized content, optional `*-interactive.tsx` for client behavior, and `*.module.css`.
  - Reusable C1 primitives: `src/components/design-system/*` with `c1-*` global classes in `design-system.css`.
  - Shared browser behavior: `src/hooks/*`.
- **TypeScript:** strict mode; type locale as `AppLocale`; avoid `any`; keep data structures typed; use semantic React patterns and accessible names.
- **Styling:**
  - Use semantic CSS variables from `globals.css` (`--bg-*`, `--text-*`, `--accent-*`, `--border-*`, `--font-*`, `--type-*`, `--radius-*`, `--spacing-*`) rather than raw colors.
  - Direct Figma layer values that are not tokens must be scoped locally and documented as direct measurements; do not promote them to global tokens without evidence.
  - Use logical CSS properties (`margin-inline`, `padding-inline`, `inset-inline-*`, `text-align: start`, `border-inline`, etc.) for directional behavior.
  - Scope theme/locale overrides with `:global(html[lang="ar"])` / `:global(html[data-theme="light"])` inside the relevant CSS module, matching existing section patterns.
  - Tailwind v4 theme aliases exist in `globals.css`, but current sections use CSS Modules; keep the existing styling approach unless a task explicitly changes it.
- **Do not invent navigation or business behavior.** When Figma/Prototype has no destination or behavior (auth, join, plan selection, booking, waitlist, WhatsApp, social profiles, legal pages), keep controls visible and unbound/callback-driven or safe spans as existing Home does, and report the missing destination. Never create dead links or fake routes.
- **Do not invent business facts.** FAQ answers, schedules, prices, hours, contact details, policies, and legal copy must come from C1/owner-approved content. Where the source lacks an answer, use the existing safe localized guidance pattern (e.g., ask the club team) and record the gap.
- **Accordions/FAQ:** every localized question must have a complete answer; use accessible button semantics (`aria-expanded`, `aria-controls`, labelled region), reliable open/close transition, and content that can actually collapse. Never leave unspecified rows permanently unopenable.
- **Sliders/carousels:** reuse only the single shared horizontal-drag utility `src/hooks/use-horizontal-drag.ts`; never write section-specific pointer/mouse/touch drag logic or an alternative hook. Support mouse and touch in LTR and RTL; avoid duplicate RTL inversion; normalize browser `scrollLeft` models in one place; clear pointer capture state on `pointerup`, `pointercancel`, `lostpointercapture`, and window `blur`; derive active pagination from the inline-start edge; preserve snap points and reduced-motion behavior. If the shared hook lacks needed behavior, propose extending it rather than forking.
- **Keep scope tight:** no unrelated refactors, no formatting-only churn, no global token changes without explicit scope and DESIGN_SYSTEM update.
- **No preview/demo additions:** the existing `/[locale]/design-system-preview` route is legacy development-only QA (guarded by `NODE_ENV`); do not add more preview routes and do not link it from site UI.

---

## 9. Assets, imagery, and ownership rules

- **Researcher owns assets:** identify, export/download official C1 assets, organize them in the project under `public/`, verify content/format/dimensions/paths, and document them in the handoff.
- **Implementer consumes verified local paths only.** Never search for, generate, download, or substitute missing assets; never fetch from Figma at runtime. If an asset is missing, preserve the layout slot without issuing a broken request (existing `hasPublicAsset` guard pattern) and report the exact missing item.
- **Official supplied assets only.** Do not invent or redraw the brand logo, social icons, photographic content, payment marks, or other supplied visual assets. Integrate owner-provided files from `public/` when they arrive. Do not source anything from C2/C3.
- **Brand mark:** `public/brand/anan-gym-mark.svg` is the supplied official mark. Navbar uses it with stacked text `ANAN` / `SUSTAINABILITY` (wordmark is text, not a redrawn SVG). In Dark theme it is presented white (CSS inversion/filter/mask); preserve its shape and never redraw it. Footer reuses it via a theme-aware mask.
- **Currency:** Any Saudi Riyal price must use `public/icons/saudi-riyal.svg` only. Never substitute `SAR` or `ر.س` text in the visual price. Preserve the official glyph; in Light theme a non-destructive visibility filter (currently `brightness(0)` for the white-stroke SVG) is applied where needed. Accessible labels may spell out the currency.
- **Monochrome SVGs** must be theme-aware using `currentColor`, CSS masks, or the supplied theme variant. Never apply destructive filters/recoloring to multicolor payment artwork or alter brand artwork. Preserve aspect ratios and transparent backgrounds.
- **Photography:** use `next/image` with an appropriate `sizes` attribute; section photos use `object-fit: cover; object-position: center top` per the existing project image rule. Use actual local files; never use temporary Figma asset URLs.
- **Fonts:** currently loaded with `next/font/google` in `layout.tsx` and self-hosted at build time; no font files are committed. Do not add duplicate raw `@font-face`/CDN font loading. If the owner supplies licensed fonts, update layout/tokens/docs and verify weights.
- **Current asset audit:** all referenced paths currently exist locally, but there are known issues to preserve/report: several files are byte-identical across unrelated slots, some intrinsic sizes are below recommended 2× sizes, footer social filenames do not match their artwork (footer maps by verified glyph), `x.svg` duplicates YouTube, and a genuine Instagram glyph + official WhatsApp icon are still missing. See `DESIGN_SYSTEM.md` §10 for the full verified inventory and exact paths. Do not silently rename/replace assets; Researcher/owner supplies corrections.
- **Path contract:** public asset paths are part of the implementation contract. If a verified asset replaces another, keep the same path or update code, research handoff, and DESIGN_SYSTEM together.

---

## 10. Strict RTL requirements (non-negotiable)

Arabic support is a first-class design requirement, not a translation or a mirrored English layout.

- **Document direction:** English is LTR (`<html lang="en" dir="ltr">`), Arabic is RTL (`<html lang="ar" dir="rtl">`). Locale and theme are independent: switching language must not change theme and vice versa.
- **Follow verified Arabic Figma specs** for typography, sizes, line heights, copy, ordering, spacing, and composition. Do not simply mirror English; see §9 of `DESIGN_SYSTEM.md`.
- **Use logical CSS properties** (`margin-inline`, `padding-inline`, `inset-inline-start/end`, `text-align: start`, `border-inline-*`, etc.) instead of unnecessary physical `left`/`right`. Use physical properties only when a verified Arabic frame intentionally differs or an absolute Figma composition cannot be expressed logically, and document why.
- **Check every directional element independently in EN and AR:**
  - alignment and text order,
  - flex/grid order and handoff between locale specs,
  - icons, arrows, numbered lists, decorative slashes/angles, directional graphics,
  - mixed Arabic/English strings, numbers, currency icons, email addresses, phone numbers (use bidi isolation/`dir` where needed to prevent reordering; never break `tel:`/`mailto:` content),
  - buttons: the C1 RTL button places the arrow on the leading (left) side; `Button` handles this via `direction="rtl"` and `←`; verify visual order and spacing,
  - sliders: RTL drag direction follows the approved gesture behavior (pointer moving left→right advances to the next slide), implemented once in the shared `src/hooks/use-horizontal-drag.ts` (`useHorizontalDrag` / `scrollToInlineStart`); do not add per-section inversions or duplicate drag logic.
- **Shared shell and Marquee in RTL:** the global `Navbar`, `GlobalCTA`, and `SiteFooter` must keep their approved Arabic ordering/alignment when mounted across all pages, and the existing shared Marquee reused inside every page Hero must preserve its verified EN/AR copy, direction, frame handling, and RTL behavior.
- **Animation in RTL:** direction-aware animations must animate correctly for RTL layouts and Arabic content; verify reveal/scroll/pin/scrub/stagger direction, text clipping, and layout at Desktop and Mobile in both Arabic and English. Do not assume LTR motion works unchanged in RTL.
- **Arabic typography:** use Alexandria Black for display and Readex Pro for body/labels; no italic display, no negative letter-spacing, no forced uppercase; use Arabic line-height `1.18` for display/headings and enough vertical spacing to avoid clipped glyphs or overlap. Avoid fixed heights that clip Arabic ascenders/descenders; allow natural wrapping and overflow-safe blocks.
- **Mixed content:** keep Latin abbreviations/data (e.g., `HIIT`, `QR`, `+966`, emails) readable and correctly ordered inside Arabic text. Use logical `dir`/isolation where needed.
- **Verify Desktop and Mobile separately** in RTL, in both themes, and at intermediate widths. Do not claim RTL completion from one viewport or one theme.
- **Design-specific RTL/test rules** are detailed in `DESIGN_SYSTEM.md` §9; section handoffs must include their own RTL requirements.

---

## 11. Full responsive implementation requirements (non-negotiable)

Figma supplies Desktop (reference width 1440px) and Mobile (reference width 390px) frames, but not complete Tablet layouts. Responsive implementation across every width is the Implementer's responsibility.

- Support **all screen widths**, not only 1440px and 390px.
- Design fluid layouts between Mobile, Tablet, Desktop, and wider screens; derive intermediate layout decisions from the supplied Desktop and Mobile designs.
- Make deliberate decisions for grid columns, navigation, image sizing/cropping, typography, spacing, and stacking at intermediate widths. Use fluid values (`clamp()`, relative units, `minmax()`, percentage/aspect-ratio layouts) and appropriate breakpoints where beneficial.
- Avoid fixed widths/heights that cause overflow or clipping. Use `min-width: 0`, `max-width`, wrapping, and overflow-safe patterns; verify long English and Arabic text.
- **Current implementation breakpoint conventions (project decisions, not Figma tokens):**
  - Mobile boundary: `max-width: 767px`; tablet ranges commonly `768px–1099/1100px` (or `768px–1199px` for App/Reviews/FAQ); desktop reference 1440px; desktop refinements near `1240px`/`1100–1439px`; very narrow guard at `≤360px`.
  - Navbar switches to mobile controls/menu at `max-width: 1099px`, with medium desktop adjustments at `max-width: 1240px`.
  - Home section containers use `max-width: 1440px` with verified page insets (80px desktop, 24px mobile where specified) and intermediate padding/gutters (e.g., 40px/32px) where sections require it. These are implementation derivations from Figma measurements; see `DESIGN_SYSTEM.md` §4.
- **Test matrix to verify:** very narrow screens (e.g., 320px), common mobile widths (360/375/390/414/430px), tablets (e.g., 768/820/1024px), laptops (e.g., 1280/1366/1440px), and wide/ultrawide screens (e.g., 1920/2560px). Also test independent combinations of EN/AR and Dark/Light.
- **Pass criteria:** no horizontal scrolling, overlapping, clipped/broken text, hidden/blocked controls, or inaccessible interactions; intended visual hierarchy and design identity preserved at every width.
- **Do not claim responsive completion merely because the two Figma reference widths work.** Report the actual widths/locales/themes tested and what remains for owner manual testing.

---

## 12. Accessibility, performance, and verification requirements

### Accessibility

- Use semantic landmarks and heading hierarchy: one `h1` per page, section `h2`s, card titles `h3`, proper `header`/`nav`/`main`/`footer`/`section` labels.
- Every interactive element must be keyboard reachable and operable with visible focus. The global `:focus-visible` style uses a 2px lime outline with 4px offset; preserve or improve it, never remove focus indication.
- Dialogs/mobile menu: trap Tab focus, close on Escape, hide background from assistive tech (`aria-hidden`/`inert`), lock body scroll, restore focus to trigger, and respect reduced motion. Preserve these behaviors when touching the Navbar.
- Carousels/sliders: provide labels/roles/descriptions, dots with `aria-pressed`/descriptive labels, keyboard access, touch/mouse drag, visible focus, and reduced-motion handling.
- Accordions: use real buttons, `aria-expanded`/`aria-controls`, labelled regions, complete localized answers, and reliable transitions.
- Decorative images/graphics are hidden from assistive tech (`alt=""`/`aria-hidden`); informative images need meaningful localized `alt`. Icon-only buttons need localized `aria-label`.
- Respect `prefers-reduced-motion`: every marquee, scroll-driven/pinned/scrub sequence, entrance, menu transition, hover/carousel effect, and other animation must provide an appropriate static or reduced treatment while keeping content visible and usable.
- Ensure sufficient color contrast using C1 tokens; check focus/selection states in both themes. Do not rely on color alone for status (e.g., full/waitlist).
- Future forms must have labels, error identification, helper text, keyboard operation, and accessible grouping; no verified C1 form component exists yet (see DESIGN_SYSTEM gaps), so research/owner decision is required before building one.

### Performance

- Keep components server-rendered by default; isolate client interactivity; avoid unnecessary client bundles/dependencies.
- Use `next/image` with correct `sizes`, `fill`/dimensions, and `priority` only for above-the-fold critical imagery (Hero currently uses `priority`). Do not eagerly load offscreen media.
- Keep font loading through `next/font` (`display: "swap"`, self-hosted at build); no runtime Google Fonts requests or raw font CDNs.
- Use performant CSS transform/opacity or animation-library equivalents; respect reduced motion; avoid layout thrash in drag/scroll handlers (normalize RTL `scrollLeft` in the shared hook; pointer capture cleanup). Keep motion inside minimal `"use client"` islands; avoid unnecessary animation libraries, duplicated animation systems, excessive effects, and hydration/layout-shift issues. Clean up animation contexts, event listeners, tweens, timelines, and ScrollTriggers on unmount/re-run.
- Never reference Figma URLs or external hotlinked assets at runtime; all assets are local under `public/`.
- Preserve locale static generation (`generateStaticParams`) and existing Next config unless a task explicitly requires a config change.

### Verification commands and environment notes

- For implementation tasks, run:
  - `npm run lint` (`eslint`)
  - `npx tsc --noEmit` (strict TypeScript)
  - `npm run build` (production build)
- If a build fails due to an environment/sandbox limitation (historical examples: Turbopack loopback `EACCES 127.0.0.1`, `EPERM` writing `.next` while a dev server is running, Google Fonts DNS failure), record the exact failure and what could not be verified; never report a failed/blocked build as passing. Do not change project dependencies/config to work around a sandbox issue unless the task explicitly asks.
- For implementation tasks, perform actual browser/visual verification of the implemented section: inspect EN/AR, Dark/Light, Desktop/Mobile references, intermediate/tablet/wide widths, RTL ordering, interactions, shared global shell present exactly once on every page, existing Marquee reused inside every Hero, shared drag-hook behavior, animation behavior with `prefers-reduced-motion` enabled and disabled, animation cleanup/console errors, asset rendering/proportions, and horizontal overflow. The owner still performs final manual testing and acceptance.
- For documentation/research-only tasks: do not start a dev server, open the site/browser, or create screenshots unless explicitly requested. Automated lint/type checks may be run as a baseline when useful; no browser/visual QA is required by default.

---

## 13. Git and project safety rules

- Inspect `git status` and relevant diffs before editing; preserve all uncommitted owner work; never overwrite or revert unrelated changes.
- Make only scoped changes. Avoid unrelated formatting, renames, dependency updates, or refactors.
- Do not commit, amend, push, rebase, reset, or switch branches unless explicitly instructed by the owner.
- Do not delete files except when explicitly requested (for this task, remove the three obsolete generic docs after migrating useful info; preserve all source/assets). Never delete/replace supplied assets or approved implementation unless scoped.
- Do not touch `node_modules/`, `.next/`, generated build artifacts, or lockfiles unless the task explicitly requires it.
- Preserve the auto-generated Next.js blocks at the top of `AGENTS.md` and the `experimental.agentUpgrade` awareness; `next dev` may re-add/recreate them.
- Do not modify the Figma file. Do not add new dependencies without owner approval and justification; this includes animation libraries such as GSAP or Framer Motion. Do not add preview/demo routes or temporary pages.
- Keep secrets/credentials out of the repo; do not paste temporary Figma asset URLs or tokens into runtime code or docs.
- Keep `README.md` in sync with the two authoritative docs; never introduce references to removed generic docs.

---

## 14. Current approved inventory and known open items

### Approved/completed

- C1 Design System foundations: tokens/typography/theme, `Button`, `Logo`, `SocialButton`, `WhatsAppButton`, `NavigationItem`, `Marquee`, theme provider, EN/AR routing/RTL direction.
- C1 Navbar/Header with desktop + mobile menu, locale switch, theme toggle, callbacks for login/join (unbound destinations).
- Complete Home page (EN/AR, Dark/Light): Hero, Marquee, Services, Classes, Trainers, Plans, App, Reviews, FAQ, plus shared `GlobalCTA` and `SiteFooter` in the locale layout.
- All currently referenced local assets exist under `public/` (see audit notes and `DESIGN_SYSTEM.md` §10).
- Permanent mandatory owner rules are now recorded in §1, §4–§6, §8, §10, §12, §14, and §15 and in `DESIGN_SYSTEM.md` §6: global shared shell on every page, existing Marquee reused inside every page Hero, intentional animation on every page/section, and reuse-only shared horizontal drag hook.
- **Current Home alignment note:** the locale layout already mounts the shared shell; however, Home currently renders `<Marquee />` immediately after `<Hero />` in `page.tsx`, and its existing sections have not yet been given full every-section animation treatment. This documentation update makes no source changes. Any approved scoped Hero/Home work must apply the new rules without duplicating the shell, forking the Marquee, or creating another drag hook.

### Open design/business items (do not silently decide)

Full design-system gaps and options are maintained in `DESIGN_SYSTEM.md` §12. Key items that need owner approval before dependent work:

- Default locale behavior (engineering fallback `en`; C1 does not prescribe a default).
- Shared container max-width / mobile gutter / grid columns / layoutGrids (Figma has no layoutGrids or shared mobile gutter token; current home layouts use verified section dimensions and derived intermediate rules).
- Tablet layouts and intermediate responsive breakpoints (derived by implementer; no complete Figma Tablet reference).
- Form/input component design (no C1 input component set found).
- Button disabled/pressed/focus variants (not present in C1 component set; current focus-visible style is implementation accessibility treatment).
- Destinations/behavior for auth (Log in/Join now), Global CTA, plan Choose buttons, class booking/waitlist, FAQ WhatsApp contact button, footer social profiles, legal pages (not exposed in Prototype/sitemap).
- FAQ answers beyond the first source answer; only first answer exists in Figma layout, remaining five use safe localized team-contact guidance.
- Class schedule for Mon–Sat (Figma only shows Sunday rows; currently those days show a no-schedule message).
- Plans yearly price display (computed as monthly × 12 × 0.85 from the exposed monthly amounts and −15% label; Figma does not expose a separate annual amount).
- Reviews/carousel autoplay/motion timing (Prototype returned no motion timelines; current behavior is swipe/drag + dots with no autoplay). Missing Figma motion is not a reason to leave the section static: under the mandatory animation rule in §8, the Implementer designs intentional motion for the section/carousel in scoped work; any autoplay must include pause/reduced-motion accessibility and owner-approved behavior.
- Asset corrections: genuine Instagram artwork, official WhatsApp vector, footer SVG filename/content mismatch (`x.svg` duplicates YouTube), duplicated/low-resolution local media (see DESIGN_SYSTEM §10), official currency SVG viewBox vs Figma symbol note.
- Initial theme preference (Figma does not specify a default; app uses dark SSR fallback then system/localStorage preference).
- Arabic long-copy/layout refinements where implementation QA adjusted sizes/spacing (documented in DESIGN_SYSTEM; verify with owner during manual acceptance).

---

## 15. Definition of done (quick checklists)

### Research handoff checklist

- [ ] C1-only node scope with exact IDs/locales/viewports/themes.
- [ ] Desktop + Mobile specs, EN/AR differences, Dark/Light differences, layout/typography, components/interactions.
- [ ] Assets identified, downloaded/organized, verified, and documented with exact local paths.
- [ ] Shared global shell dependencies documented (Navbar/Global CTA/Footer reused via layout; never recreated per page).
- [ ] Hero handoff documents reuse of existing `src/components/design-system/marquee.tsx` inside the Hero; every horizontal-drag section documents reuse of existing `src/hooks/use-horizontal-drag.ts`.
- [ ] Verified Figma motion evidence recorded where available; missing motion explicitly marked Implementer-owned with section-appropriate animation direction (not static).
- [ ] Responsive plan including Tablet/intermediate behavior and RTL requirements, including animation and drag behavior.
- [ ] Implementation notes and preserved-approved-areas notes.
- [ ] Unresolved owner decisions with options/recommendation/provisional assumption/impact.
- [ ] Acceptance criteria cover shared shell, Marquee reuse, motion/reduced-motion, drag-hook reuse, and responsive/RTL/theme checks. Gaps explicitly reported if handoff is incomplete.

### Implementation checklist

- [ ] Read `AGENTS.md`, `DESIGN_SYSTEM.md`, and section research handoff.
- [ ] Inspect existing source/reusable components, installed dependencies, global shared shell, existing Marquee, shared drag hook, and `git status`.
- [ ] Scope only the approved section; preserve approved Navbar/Design System/completed sections.
- [ ] Never recreate `Navbar`, `GlobalCTA`, or `SiteFooter` in a page; they remain mounted once through the shared locale layout for every page.
- [ ] Reuse `src/components/design-system/marquee.tsx` inside every page Hero; never fork it or duplicate its animation logic.
- [ ] Implement intentional, section-appropriate animation for every section per §8, including sections with no Figma motion specs; verify reduced motion, RTL/Arabic, responsiveness, performance, and cleanup.
- [ ] Reuse `src/hooks/use-horizontal-drag.ts` for all applicable horizontal drag; no custom drag hooks/logic or duplicate RTL normalization.
- [ ] Reuse verified local assets; no runtime Figma URLs/C2/C3/invented content.
- [ ] Apply owner-question protocol; keep decision-dependent work isolated/reversible with documented assumptions.
- [ ] Verify responsive widths, EN/AR, Dark/Light, RTL, keyboard/a11y, shared-shell presence, Marquee reuse, drag behavior, animation/reduced motion, assets, overflow.
- [ ] Run `npm run lint`, `npx tsc --noEmit`, `npm run build`; report exact results/environment failures.
- [ ] Report completed work vs remaining owner decisions; wait for explicit approval before next section.
