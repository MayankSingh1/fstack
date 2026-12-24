---
rubric: design-system-compliance
name: "Design-system compliance"
applies_to:
  - css
  - tsx
  - jsx
  - vue
  - svelte
  - token-json
  - design-file
  - figma-frame
version: 1
severity_defaults:
  default: p1
source:
  - "fstack principles: tokens-over-hardcoded, design-system-consistency"
sections:
  tokens:
    order: 1
    title: "Tokens"
    criteria:
      - id: color-tokens
        check: "Colors come from tokens or CSS custom properties; no raw hex or rgb values in components"
      - id: spacing-tokens
        severity: p2
        check: "Spacing, radius and shadow use the token scale; no one-off pixel values"
      - id: type-tokens
        severity: p2
        check: "Font families, sizes and weights come from the type tokens or text styles"
      - id: semantic-not-primitive
        severity: p2
        check: "Components use semantic tokens (e.g. --color-action) rather than primitive ones (e.g. --blue-500)"
  components:
    order: 2
    title: "Components"
    criteria:
      - id: reuse-existing
        check: "Existing components are reused before new ones are made; no near-duplicates"
      - id: variants-not-overrides
        severity: p2
        check: "Differences are expressed as component variants or props, not local style overrides"
      - id: new-component-documented
        severity: p3
        check: "Any new component is named and placed to match the system and has its states listed"
  theming:
    order: 3
    title: "Theming"
    criteria:
      - id: themes-hold
        severity: p2
        check: "If the project has dark mode or themes, the new UI works in each one with no hard-coded colors leaking"
---

# Design-system compliance

Use this when the project has tokens or a component library. In that case, the Originality score should come from composition and structure, not from new one-off styles.

## How to check

- Search the diff for `#`, `rgb(` and `px` values inside component styles. Each hit outside the token files is evidence.
- Compare new components against the library's index. Look for an existing component with the same job under another name.
