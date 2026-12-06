---
name: design-system
description: "Build, audit, or extend a design system: tokens, color palette, type scale, spacing, grids, light/dark theming, components, patterns, documentation, and governance — in Figma and in code. Use for 'design system', 'design tokens', 'color palette', 'type scale', 'spacing system', 'grid', 'dark mode', 'theming', 'component library', 'audit UI consistency', or 'set up Figma variables'."
disable-model-invocation: true
---

# Design System

A design system is a product's shared rules made reusable: **tokens** (named values), **foundations** (color, type, spacing, layout), **components**, **patterns**, and the **documentation** that ties them together. Each one lives in Figma and in code, under the same names.

This playbook takes you from "should we have one?" to a documented, themed, tested system. It also covers small jobs, like adding one token or one component. Detailed guidance lives in `references/`; open only the file the current phase needs.

## Pick your mode

Ask the user, or infer it from the codebase and request:

| Mode | When | Run phases |
|------|------|------------|
| **New system** | New product, or no system exists yet | 1 → 13 (skip 2) |
| **Existing product** | UI exists but is inconsistent | 1 → 13 (the audit is the core) |
| **Extend** | Add or change one token, foundation, or component | 2 (small audit), then the one relevant phase, then 11 and 13 |
| **Adopt / adapt** | Build on Tailwind, MUI, shadcn/ui, Radix, etc. | 1, 2, then customize foundations (4–7), then 8 onward only for gaps |

## Quick defaults

Use these when the user has no preference. Every value is explained in the references.

| Decision | Default |
|----------|---------|
| Token tiers | Primitive → Semantic (→ Component when needed) |
| Token name shape | `category-property-item-variant-state`, e.g. `color-bg-button-primary-hover` |
| Color steps | `50 … 900`, base color at 500 |
| Contrast | WCAG AA: 4.5:1 text, 3:1 large text and UI parts |
| Themes | Light + Dark, as Figma Variable modes and CSS `[data-theme]` |
| Typeface | Inter, or the system font stack; one family, 4–5 weights |
| Body text | 16px / 24px line height; design in px, ship in rem |
| Type scale | 12, 14, 16, 18, 20, 24, 28, 32, 40, 48, 56 |
| Spacing | 4px base, soft grid: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128 |
| Grid | Mobile 4 col / 16 margin · Tablet 8 / 32 · Desktop 12 / 32, gutter 16–24 |
| Breakpoints | 0 · 768 · 1024 · 1280 · 1536 |
| Radius | 0, 4, 8, 12, 16, full |
| Control heights | 32 / 40 / 48 |
| First component | Button |
| Starter files | `templates/tokens.json` + `templates/tokens.css` (AA-checked, light + dark) |

## Phases

```
PLAYBOOK: Design System
──────────────────────────────────────

□ Phase 1: Intake & scope
  └─ Calls: /how-ui (to see what exists in code)
□ Phase 2: Audit (existing products, or before changing anything)
□ Phase 3: Principles
□ Phase 4: Token architecture
□ Phase 5: Color
□ Phase 6: Typography
□ Phase 7: Spacing, grid, radius, elevation, motion
□ Phase 8: Components
□ Phase 9: Patterns & templates
□ Phase 10: Documentation
□ Phase 11: Quality gates
  └─ Calls: /a11y
□ Phase 12: Rollout & governance
□ Phase 13: Record in changelog
  └─ Calls: /changelog-notetaker

EVIDENCE REQUIRED: token files, Figma variables/styles (or a list of them),
component checklist results, contrast results, and a docs page per foundation.
```

---

## Phase 1: Intake & scope

→ `references/intake-and-audit.md` §1–2

1. Run `/how-ui` to find existing tokens, theme files, component folders, and the styling approach (CSS variables, Tailwind, CSS-in-JS).
2. Answer the framing questions in writing:
   - What problems does the system solve?
   - Who uses it?
   - Which platforms does it cover?
   - What budget and time are available?
3. Size the effort, then choose an approach: **adopt**, **adapt**, or **create**.
4. Confirm the mode with the user before building.

**Output:** a short scope note with goals, platforms, approach, mode, and what's out of scope.

## Phase 2: Audit

→ `references/intake-and-audit.md` §3

1. Collect from large to small: flows → pages → sections → components → styles.
2. Count the duplicates: grays, font sizes, spacing values, button styles. Use the grep commands in the reference for code.
3. Run the audit checklist.
4. Write the findings in three buckets: **UI**, **process**, **technical**.

**Output:** an inventory with counts, and a prioritized list of what to fix first.

## Phase 3: Principles

→ `references/intake-and-audit.md` §4–5

1. Agree the team model (solo, centralized, or federated) and name an owner.
2. Draft about 5 product-specific principles. Each one is a short title plus one sentence.
3. Check each principle against real user needs.
4. Back each principle with a UX law and 2–3 concrete rules: run `/ux-laws principles`.

**Output:** principles and owner, recorded where the docs will live.

## Phase 4: Token architecture

→ `references/tokens.md`

1. Choose the tiers: two for small projects, three when components or brands need to differ.
2. Fix the naming formula and the separator, full form vs short form. Write five example names and check that they're easy to guess.
3. Decide where tokens live:
   - **Figma:** `Primitives` and `Semantic` collections; Light and Dark modes on `Semantic`.
   - **Code:** `tokens.json` → build step → CSS variables, Tailwind, and native outputs.
4. Copy `templates/tokens.json` and `templates/tokens.css` into the project as the starting point, if the project has no tokens yet.

**Rules:**
- Designs and code use semantic or component tokens, never raw values.
- Tokenize a value once it's used in 3 or more places, or when it changes with a theme.

## Phase 5: Color

→ `references/color.md`

1. Pick the roles: primary, neutral, danger, warning, success, and an optional accent.
2. Build 50–900 scales with the HSL recipe:
   - base at 500
   - about 8–10 lightness points per step
   - saturation boosted at the extremes
   - hue shifted for warm colors
   - neutrals tinted with the primary hue
3. Map steps to semantic tokens for **Light**, then flip them for **Dark** (same names, different references).
4. Check contrast for every text/background pair, in both themes. Never let color alone carry meaning.

**Output:** primitive scales, semantic light/dark tables, contrast results.

## Phase 6: Typography

→ `references/typography.md`

1. Choose the family (one, at most two) with 4–5 weights.
2. Set body text to 16/24, then build the scale with fixed steps: 2px at the small end, then 4px, then 8px and up.
3. Set line heights:
   - body × 1.5
   - headings × 1.2–1.4
   - display × 1.0–1.2
   - snap all of them to 4px
4. Name the styles (size-based is recommended), and agree the names with engineering.
5. Create text, heading, and display styles. Headings go one step down on mobile.

**Output:** a style table in px and rem, Figma text styles, and type tokens in code.

## Phase 7: Spacing, grid, radius, elevation, motion

→ `references/spacing-and-layout.md`

1. Set a 4px base on a soft grid, with a non-linear scale and numeric names (`space-4` = 16px).
2. Write usage rules for small, medium, and large spacing, inside components vs between them.
3. Set breakpoints, and a grid per breakpoint: columns, margin, gutter, fluid or fixed.
4. Add scales for radius (about 6 steps), elevation (3–5 levels), and motion (durations and easing, with reduced motion respected).
5. Save the grids as Figma layout-grid styles, and bind auto-layout padding and gap to spacing variables.

## Phase 8: Components

→ `references/components.md`

1. Build in order: core components first (Button), then other core pieces, then compound ones. Follow the build order in the reference.
2. For each component, define these axes before drawing:
   - size
   - variant
   - state
   - content slots
   - theme, handled through variable modes rather than variants
3. **In Figma:** build a hidden `_Base` component (auto layout, Hug, bound tokens), then a public component set that exposes the nested properties. Name layers consistently.
4. **In code:** props mirror the Figma properties one-to-one, and styles read only from tokens.
5. Run the release checklist (build quality, usability, code quality) before marking a component done.

**When to use Figma tools:** if the Figma MCP is connected, use `/figma-generate-library` to build variables and components, and `/figma-code-connect` to link components to code.

## Phase 9: Patterns & templates

→ `references/patterns-and-templates.md`

1. List the recurring problems: loading, empty, error, validation, destructive confirmation, search and filter.
2. For each one: research, audit your own product, design one solution, and document it.
3. No dark patterns: every choice has a clear way to decline.
4. Build templates for the most common page types (mobile and desktop), then fill them with real content to make pages. Test those pages in light and dark.

## Phase 10: Documentation

→ `references/documentation.md`

1. Pick the doc type for your stage. The default is Figma pages plus Storybook.
2. Set up the site structure: Get started, What's new, Principles, Foundations, Tokens, Components.
3. Write a page for each component using the template: description, live preview, when to use, use instead, anatomy, variants, sizes and states, do's and don'ts, accessibility, tokens, code.
4. List every value in both px and rem.

**Calls:** `/technical-writing` for prose, `/ux-copy` for UI labels inside examples.

## Phase 11: Quality gates

**Calls:** `/a11y`

- [ ] Contrast: AA passes for every semantic text/background pair, in both themes
- [ ] Every component passes the release checklist in `references/components.md` §4
- [ ] No hard-coded colors, sizes, or spacing in components (see `/tokens-over-hardcoded`); grep for `#[0-9a-f]{3,6}` and raw `px` values
- [ ] Keyboard and focus work on all interactive components
- [ ] Light and dark screenshots of at least one real page
- [ ] Token build runs and the outputs are committed

## Phase 12: Rollout & governance

1. **Release step by step.** Start with foundations and core components, then cover one area or team at a time. Never switch everything at once.
2. **The system must never block a team.** If a component is missing, the team builds it locally and proposes it back.
3. **Contribution path:**
   1. Propose: describe the use case and why existing components don't fit.
   2. Review it with the owner.
   3. Design it with all states.
   4. Build it with tests.
   5. Document it.
   6. Release it with a changelog entry.
4. **Changes and deprecations:**
   - Assess the impact first: who uses it?
   - Deprecate before removing, and give a migration note.
   - Version releases with semantic versioning.
5. **Review regularly.** Hold a retro after each release, repeat the audit yearly, and revisit the principles.

## Phase 13: Record in changelog

Call `/changelog-notetaker` with:

| Field | Value |
|-------|-------|
| task_name | "Design system: [what was added/updated]" |
| playbook_name | "design-system" |
| summary | Tokens, foundations, components, or governance added or changed |
| files | Token files, component files, documentation |
| evidence | Contrast results, Figma library link, component checklist results |

---

## Figma ↔ code map

| Concept | Figma | Code |
|---------|-------|------|
| Primitive token | Variable in the `Primitives` collection (hidden from publishing) | `--primary-600` / `primitive.color.primary.600` |
| Semantic token | Variable in `Semantic`, with Light and Dark modes | `--color-text-default`, swapped by `[data-theme]` |
| Text style | Text style bound to type variables | `--font-size-*`, `--line-height-*`, or a text utility class |
| Spacing | Number variables bound to auto layout | `--space-*` |
| Grid | Layout grid style per breakpoint | CSS grid and container tokens |
| Component | Component set + hidden `_Base` | Component with matching props |
| Theme switch | Variable mode | `data-theme` attribute / `prefers-color-scheme` |

## Integration with flash-mode

This playbook feeds into **Figma to Code**, **Wireframe to Hi-Fi**, **Component Refactor**, and **Accessibility Audit**. Principles applied throughout: tokens over hard-coded values, accessible by default, states are design, and consistency with the design system.
