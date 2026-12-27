# ANAN Gym

ANAN Gym marketing website built from official Concept 1 (C1) in Figma, with English (LTR) and Arabic (RTL) support and independent Dark/Light themes. The C1 Design System, Navbar, and Home page are implemented.

## Authoritative project documents

- [AGENTS.md](./AGENTS.md) — the complete operating manual: project architecture, Researcher/Implementer roles, research and implementation workflows, owner-question protocol, RTL/responsive/accessibility/performance/verification rules, asset ownership, and project safety rules.
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) — the verified C1 visual source of truth: tokens, typography, spacing/layout, components, section references, theme rules, EN/AR RTL rules, asset inventory, implementation bindings, and unresolved design decisions.

Section-specific research handoffs live at `research/<page>/<section>.md` when a section is prepared for implementation. No other generic project-status or reference documents are maintained.

## Local development

```bash
npm install
npm run dev
```

Routes are prepared for `/en` and `/ar`.
