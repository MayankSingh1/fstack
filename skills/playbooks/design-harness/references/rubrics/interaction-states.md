---
rubric: interaction-states
name: "Interaction and data states"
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
  - "fstack principle: states-are-design"
  - "WAI-ARIA Authoring Practices: state and property guidance"
sections:
  control-states:
    order: 1
    title: "Control states"
    criteria:
      - id: hover
        severity: p3
        check: "Interactive elements have a hover state on pointer devices"
      - id: focus-visible
        severity: p1
        check: "Every interactive element has a visible focus style when reached by keyboard"
      - id: active-pressed
        check: "Buttons and toggles show a pressed or selected state"
      - id: disabled
        check: "Disabled controls look disabled, explain why when it isn't obvious, and are not the only way forward"
  data-states:
    order: 2
    title: "Data states"
    criteria:
      - id: empty
        check: "Lists, searches and dashboards have a designed empty state with a next action"
      - id: loading
        check: "Async content shows a loading state that holds the layout (no jumps when data arrives)"
      - id: error
        severity: p1
        check: "Failed loads and submissions show a designed error with a retry or fix"
      - id: success
        check: "Completed actions confirm success in a way that fits their importance"
      - id: long-content
        severity: p3
        check: "Long names, large numbers and many items don't break the layout"
---

# Interaction and data states

Each state is part of the design, not an afterthought. Check every state the spec lists, plus every state the contract adds.

## How to check

- **Control states:** tab through the page for focus, hover with the mouse, then click and hold.
- **Data states:** force them. Clear the data, block the API URL in devtools, or edit the mock. Paste a 60-character name into each name field.
