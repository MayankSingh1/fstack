---
rubric: typography
name: "Typography"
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
  - "Robert Bringhurst, The Elements of Typographic Style: measure, scale and rhythm"
  - "WCAG 2.2 1.4.12 Text Spacing"
sections:
  system:
    order: 1
    title: "Type system"
    criteria:
      - id: few-families
        check: "No more than two type families (plus a monospace if needed), each with a clear role"
      - id: modular-scale
        check: "Sizes follow a scale with visible steps; adjacent levels differ by at least about 1.2×"
      - id: weight-roles
        severity: p3
        check: "Weights are used for hierarchy consistently, not at random"
      - id: fits-direction
        check: "The type choice supports the spec's visual direction rather than defaulting to a system or stock sans"
  reading:
    order: 2
    title: "Reading"
    criteria:
      - id: body-size
        severity: p1
        check: "Body text is at least 16px on mobile and desktop"
      - id: measure
        check: "Long-form lines run about 45–80 characters"
      - id: line-height
        check: "Body line-height is about 1.4–1.7; headings are tighter"
      - id: text-spacing-tolerant
        severity: p3
        check: "Layouts survive user text-spacing overrides without clipping (WCAG 1.4.12)"
  detail:
    order: 3
    title: "Detail"
    criteria:
      - id: no-orphans-in-headings
        severity: p3
        check: "Headings don't end with a single orphaned word at common widths"
      - id: numerals
        severity: p3
        check: "Tables and prices use tabular figures where numbers are compared"
---

# Typography

Type carries most of a page's identity and most of its readability. Score it from screenshots at both widths, then confirm sizes in devtools.

## How to check

- List the computed font sizes on the page and check they form a scale.
- Measure a long paragraph's line length in characters at 1440px.
