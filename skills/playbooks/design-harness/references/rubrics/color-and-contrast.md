---
rubric: color-and-contrast
name: "Color and contrast"
applies_to:
  - html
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
  default: p2
source:
  - "WCAG 2.2 1.4.3 Contrast (Minimum), 1.4.11 Non-text Contrast"
  - "fstack design-system playbook: references/color.md"
sections:
  palette:
    order: 1
    title: "Palette"
    criteria:
      - id: restrained-accent
        check: "One main accent is used for actions and emphasis; it is not spread over decoration"
      - id: tinted-neutrals
        severity: p3
        check: "Neutrals are tuned to the palette rather than pure grey, unless the direction calls for it"
      - id: semantic-colors
        check: "Success, warning, error and info colors are distinct from the brand accent and from each other"
      - id: fits-direction
        check: "The palette expresses the spec's mood; it isn't a default framework palette"
  contrast:
    order: 2
    title: "Contrast"
    criteria:
      - id: text-aa
        severity: p1
        check: "All text meets 4.5:1 (3:1 for large text), including placeholder text and text on images"
      - id: ui-aa
        severity: p1
        check: "Input borders, icons and focus rings meet 3:1 against their background"
      - id: dark-mode
        check: "If there is a dark theme, it is designed (adjusted surfaces and accents), not simply inverted"
---

# Color and contrast

Measure contrast; don't judge it by eye. Text on photos and gradients is where most failures hide.

## How to check

- Use the devtools color picker's contrast readout, or compute it from the CSS colors.
- For text on images, sample the lightest pixel behind the text.
