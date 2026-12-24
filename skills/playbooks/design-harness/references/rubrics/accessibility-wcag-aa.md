---
rubric: accessibility-wcag-aa
name: "Accessibility: WCAG 2.2 AA essentials"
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
  default: p1
source:
  - "W3C, Web Content Accessibility Guidelines (WCAG) 2.2, level AA"
  - "fstack helper: /a11y"
sections:
  perceivable:
    order: 1
    title: "Perceivable"
    criteria:
      - id: text-contrast
        check: "Body text has at least 4.5:1 contrast; large text (24px, or 18.66px bold) at least 3:1 (1.4.3)"
      - id: non-text-contrast
        check: "Icons, input borders and focus indicators have at least 3:1 contrast against adjacent colors (1.4.11)"
      - id: not-color-alone
        check: "Color is never the only way to convey state or meaning (1.4.1)"
      - id: text-alternatives
        check: "Informative images have alt text; decorative images have empty alt (1.1.1)"
      - id: reflow
        severity: p2
        check: "Content reflows at 320px CSS width without horizontal scrolling (1.4.10)"
  operable:
    order: 2
    title: "Operable"
    criteria:
      - id: keyboard
        check: "Every function works with a keyboard alone, with no keyboard trap (2.1.1, 2.1.2)"
      - id: focus-order
        severity: p2
        check: "Focus order follows the visual and reading order (2.4.3)"
      - id: focus-visible
        check: "Keyboard focus is always visible and not hidden behind sticky elements (2.4.7, 2.4.11)"
      - id: target-size
        severity: p2
        check: "Pointer targets are at least 24×24px or adequately spaced (2.5.8)"
      - id: motion
        severity: p2
        check: "Non-essential animation respects prefers-reduced-motion"
  understandable-robust:
    order: 3
    title: "Understandable and robust"
    criteria:
      - id: labels
        check: "Every form input has a programmatic label (3.3.2, 4.1.2)"
      - id: names-roles
        check: "Custom controls expose a name, role and state to assistive technology (4.1.2)"
      - id: headings-landmarks
        severity: p2
        check: "Headings form a logical outline and the page has main and nav landmarks (1.3.1)"
      - id: error-identification
        severity: p2
        check: "Input errors are identified in text and announced (3.3.1, 4.1.3)"
---

# Accessibility: WCAG 2.2 AA essentials

The essentials that block a round. For a full audit, use the Accessibility Audit playbook. For a quick pass, `/a11y` covers the same ground.

## How to check

- Run axe (`@axe-core/playwright` or the browser extension) once per round and copy the violations as evidence.
- Then do the parts automation can't: tab through the whole page, check that focus is visible at each stop, and zoom to 200% and to 320px width.
