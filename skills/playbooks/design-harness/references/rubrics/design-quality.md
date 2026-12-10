---
rubric: design-quality
name: "Design quality, originality, craft and functionality"
applies_to:
  - html
  - css
  - tsx
  - jsx
  - vue
  - svelte
  - design-file
  - figma-frame
version: 1
severity_defaults:
  default: p2
source:
  - "Anthropic, 'Harness design for long-running application development' (2026): the four frontend design criteria"
  - "fstack design-harness criteria.md and calibration.md"
sections:
  design-quality:
    order: 1
    title: "Design quality"
    criteria:
      - id: one-coherent-system
        severity: p1
        check: "All sections share one type, color, spacing and imagery system; no section looks like it came from a different kit"
      - id: mood-fits-users
        check: "The mood stated in the spec's visual direction is recognizable on screen and fits the spec's users"
      - id: clear-hierarchy
        check: "Each screen has one obvious focal point and a reading order that matches the main task"
      - id: details-carry-identity
        severity: p3
        check: "Small details (icons, dividers, empty states, focus styles) carry the same identity as the hero"
  originality:
    order: 2
    title: "Originality"
    criteria:
      - id: avoids-spec-default
        severity: p1
        check: "The design is clearly different from the generic version named in the spec's 'Must avoid' line"
      - id: structural-idea
        check: "At least one layout, navigation or interaction decision comes from the product itself, not a template"
      - id: no-ai-slop
        check: "No more than one item from criteria.md's AI-slop checklist is present without a reason in the spec"
      - id: customized-library
        check: "Component library defaults (radius, shadow, color, type) are adapted to the visual direction"
  craft:
    order: 3
    title: "Craft"
    criteria:
      - id: type-scale
        check: "Font sizes follow a consistent scale with clear steps between levels"
      - id: spacing-rhythm
        check: "Spacing uses a consistent base unit or token set; no one-off values"
      - id: alignment
        severity: p3
        check: "Edges and baselines align to a grid; icons are optically aligned with text"
      - id: contrast-aa
        severity: p1
        check: "Text and essential UI meet WCAG AA contrast (4.5:1 text, 3:1 large text and UI)"
      - id: no-layout-breaks
        severity: p1
        check: "No overflow, overlap, clipped text, broken wrapping or horizontal scroll at 320px, 390px and 1440px widths. Broken wrapping: a single label, value, time or button text of typical length (per the spec's content bounds) splits across lines, or a list row with typical content grows to more than 1.5× the height of its siblings. Maximum-length user text may wrap but must not overflow or hide controls. Paragraphs and display headings may wrap (a one-word last line in a heading is p3 polish, not a break)."
  functionality:
    order: 4
    title: "Functionality"
    criteria:
      - id: main-action-findable
        severity: p1
        check: "A first-time user can find the main action within 5 seconds at both widths"
      - id: main-task-completes
        severity: p1
        check: "The main task in the spec can be completed end to end"
      - id: no-dead-controls
        severity: p1
        check: "Every control that looks interactive does something visible"
      - id: contract-verified
        check: "Every verify step in this round's contract passes on screen"
---

# Design quality rubric

The four harness criteria from [criteria.md](../criteria.md), written as checks. The Evaluator scores each criterion from 1 to 10 with the anchors in [calibration.md](../calibration.md). This rubric supplies the pass/fail findings behind those scores.

## How to check

- **One coherent system:** put the desktop screenshot next to itself scrolled to each section. If you could swap a section in from another site in the same palette without anyone noticing, it fails.
- **Avoids spec default:** read the spec's "Must avoid" line out loud, then look at the screenshot. If it describes the screenshot, this is a p1.
- **No dead controls:** hover and click every button, link, tab and card that looks clickable. Display-only features were the most common failure in Anthropic's runs.
- **Contrast:** measure; don't eyeball. Use devtools, axe, or compute from the CSS colors.
