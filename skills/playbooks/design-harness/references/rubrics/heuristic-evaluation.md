---
rubric: heuristic-evaluation
name: "Usability heuristics (Nielsen's 10)"
applies_to:
  - html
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
  - "Jakob Nielsen, '10 Usability Heuristics for User Interface Design' (1994, updated 2020)"
sections:
  heuristics:
    order: 1
    title: "Heuristics"
    criteria:
      - id: system-status
        severity: p1
        check: "Every user action gets visible feedback within about a second (pressed state, spinner, toast, count change)"
      - id: real-world-match
        check: "Labels use the users' words, not internal or technical terms, and follow real-world order"
      - id: user-control
        severity: p1
        check: "Users can cancel, go back or undo from every flow and dialog"
      - id: consistency
        check: "The same action looks and is named the same everywhere, and follows platform conventions"
      - id: error-prevention
        severity: p1
        check: "Destructive or costly actions are confirmed or undoable; inputs constrain invalid values"
      - id: recognition-over-recall
        check: "Options, current state and needed information are visible, not remembered between steps"
      - id: flexibility
        severity: p3
        check: "Frequent actions have shortcuts or defaults without making the novice path harder"
      - id: minimalist
        check: "Every element on screen supports the main task; nothing competes with the main action"
      - id: error-recovery
        severity: p1
        check: "Error messages say what happened and how to fix it, in plain language, next to the problem"
      - id: help
        severity: p3
        check: "Help or hints appear in context where users are likely to get stuck"
---

# Usability heuristics

A baseline usability pass for any interactive UI. Walk the main task from the spec once with each heuristic in mind, rather than scanning the page ten times.

## How to check

- **System status:** click everything, and throttle the network in devtools to "Slow 3G" once to see whether async actions show progress.
- **User control:** open every dialog and try Escape, the close button and the browser Back button.
- **Error recovery:** submit each form empty, then with an invalid value. Read the message as a user would.
