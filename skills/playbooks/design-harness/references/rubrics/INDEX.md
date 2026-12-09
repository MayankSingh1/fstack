# Rubrics

The Evaluator applies these rubrics in Phase 5 of the Design Harness and in `/design-eval`. Each one keeps its machine-readable criteria in YAML frontmatter and its explanations in the body.

| Rubric | Use when | Fallback severity (`severity_defaults`) |
|--------|----------|------------------|
| [design-quality](design-quality.md) | Always: the four harness criteria as checks | p2 |
| [heuristic-evaluation](heuristic-evaluation.md) | Any interactive UI | p2 |
| [interaction-states](interaction-states.md) | Anything with buttons, forms, data or async work | p2 |
| [accessibility-wcag-aa](accessibility-wcag-aa.md) | Always for shipped UI | p1 |
| [design-system-compliance](design-system-compliance.md) | The project has tokens or a component library | p1 |
| [typography](typography.md) | Text-heavy pages, marketing, editorial | p2 |
| [color-and-contrast](color-and-contrast.md) | New palettes, theming, dark mode | p2 |
| [responsive-design](responsive-design.md) | Anything a phone will open | p2 |

## Schema

The schema is adapted from Bill Guo's [harness-designing-plugin](https://github.com/BilLogic/harness-designing-plugin) (MIT), `version: 1`.

```yaml
---
rubric: <kebab-case, matches the file name>
name: "<human title>"
applies_to: [html, css, tsx, jsx, design-file, figma-frame, ...]
version: 1
severity_defaults:
  default: p2          # used when a criterion has no severity
source:
  - "<where the rules come from>"
sections:
  <section-slug>:
    order: 1
    title: "<title>"
    criteria:
      - id: <kebab-case, unique in its section>
        severity: p1   # p1 | p2 | p3
        check: "<one checkable sentence>"
---
```

**Severity** belongs to each criterion. The Evaluator doesn't choose it, and only `config.md` overrides it. The fallback column above applies only to criteria that don't set their own severity.

**Levels:**
- **p1** blocks the round.
- **p2** is a real problem; two or more mark the rubric `degraded`.
- **p3** is polish.

**Verdict per rubric:**
- `critical_fail` if there's 1 or more p1 finding
- `degraded` if there are 2 or more p2 findings
- `healthy` otherwise

A malformed rubric is an error. Report it; don't guess at its criteria.

## Team overrides

Copy a rubric to the project's `docs/rubrics/<same-name>.md` and edit it. The project's copy wins over the bundled one. To add a new rubric, follow the schema and list it in `config.md`. Override severities per run in `config.md` as `<rubric>/<section>/<id>: p3`.
