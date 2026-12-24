---
rubric: responsive-design
name: "Responsive design"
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
  - "fstack playbook: responsive-cross-browser"
  - "WCAG 2.2 1.4.10 Reflow"
sections:
  layout:
    order: 1
    title: "Layout"
    criteria:
      - id: no-horizontal-scroll
        severity: p1
        check: "No horizontal scrolling at 320, 390, 768, 1024 or 1440px"
      - id: designed-mobile
        check: "The mobile layout is designed for the main task (order, emphasis), not a shrunk desktop"
      - id: main-action-above-fold
        check: "The main action is visible without scrolling at 390×844"
      - id: wide-screens
        severity: p3
        check: "At 1440px and above, content has a sensible max width; nothing stretches edge to edge by accident"
  touch:
    order: 2
    title: "Touch"
    criteria:
      - id: tap-targets
        check: "Tap targets are at least 44×44px on touch layouts"
      - id: no-hover-only
        severity: p1
        check: "Nothing essential is only reachable by hover"
  media:
    order: 3
    title: "Media"
    criteria:
      - id: images-scale
        check: "Images keep their aspect ratio and important content isn't cropped out at narrow widths"
      - id: type-scales
        severity: p3
        check: "Display type scales down on small screens without awkward breaks"
---

# Responsive design

Most users will see the mobile layout first. Judge it as a design in its own right.

## How to check

- Screenshot at 390×844 and 1440×900 every round. Check 320, 768 and 1024 once the layout is stable.
- In touch emulation, try to do the main task with taps only.
