<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## ANAN Gym project rules

- Use Concept 1 (C1) from the official Figma file as the only design source. Do not use C2 or C3.
- Read `DESIGN_SYSTEM.md`, `DESIGN_REFERENCES.md`, and `PROJECT_PROGRESS.md` before starting a new implementation task.
- The Design System and Navbar are complete and approved. Preserve them; modify approved components only when the current task explicitly requires a change.
- The project is in actual website development. Implement ordinary work directly in the official project structure and website pages. Never add separate preview routes or temporary demo pages.
- The user handles manual website testing. Do not start a development server, open the website/browser, or create screenshots or visual QA sessions unless explicitly requested. Run relevant automated checks such as ESLint and TypeScript.
- Keep reports focused on the current task. Do not restate the full project instructions when the task provides its own scope, Figma references, and behavior requirements.
- Preserve the verified Figma values in tokens. Mark measurements that are direct layer values separately from Figma variables.
- English uses LTR and Arabic uses RTL. Theme selection is independent of locale.
- Prices that use the Saudi Riyal currency must use the official `public/icons/saudi-riyal.svg` asset only; never substitute SAR or ر.س text.
- Do not invent or redraw the brand logo, social icons, photographs, or other supplied visual assets. Integrate user-provided files from `public/` when they arrive.
- Do not use Concept 2 or Concept 3 references or assets.
- Keep TypeScript strict and run `npm run lint` and `npm run build` when implementation verification is requested.
- Arabic headings and text need font-appropriate line heights, natural wrapping, and enough vertical spacing; avoid fixed heights or overflow that clip glyphs or overlap content.
- Use logical CSS properties and check inline alignment/order in both LTR and RTL for each affected component.
- Reuse one horizontal-drag utility for sliders; support mouse and touch in LTR/RTL, avoid duplicate RTL inversion, and clear pointer capture state on `pointerup`, `pointercancel`, `lostpointercapture`, and window blur.
- Keep clear spacing between eyebrows, headings, controls, and following content. Accordions need complete localized answers and accessible, reliable open/close transitions.
- Make monochrome SVGs theme-aware with `currentColor` or masks. Use supplied theme variants when available; preserve multicolor artwork and the official logo without destructive filters or shape changes. Fix shared component causes instead of layering page-specific patches.
