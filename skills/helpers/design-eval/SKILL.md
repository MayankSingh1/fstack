---
name: design-eval
description: "Helper skill: score a live page or screen like a skeptical design evaluator. Opens it in a browser, scores Design quality, Originality, Craft and Functionality from 1 to 10 with evidence, applies YAML rubrics, and returns the top fixes. The one-shot Evaluator from the Design Harness playbook."
---

# /design-eval

Get a one-off, evidence-backed score and critique of a live UI without running the full loop. It's the same Evaluator, criteria and rubrics as the [Design Harness](../../playbooks/design-harness/SKILL.md) playbook, used once.

## When to Use

- "How good is this page, honestly?"
- Before and after a redesign, to compare scores
- To check a Generator's or teammate's work against the team's rubrics
- To set a baseline before starting a Design Harness run

For critique from several perspectives, use `/critique`. For accessibility only, use `/a11y`.

## How to Invoke

```
/design-eval http://localhost:3000
/design-eval http://localhost:3000/pricing --rubrics accessibility-wcag-aa,typography
/design-eval ./dist/index.html --spec docs/spec.md
```

## Procedure

```
□ 1. Resolve inputs
□ 2. Open live and capture
□ 3. Score and apply rubrics
□ 4. Write the report
```

### 1. Resolve inputs

- **Target:** a URL or a local HTML file. If it's a dev server, start it first and confirm it responds.
- **Spec:** use `--spec` if given. Otherwise write three lines yourself and show them to the user: the main user, the main task, and the generic version to avoid. Originality is judged against that last line.
- **Rubrics:** `design-quality` is always applied, plus any rubrics passed with `--rubrics`. Default to `accessibility-wcag-aa` and `heuristic-evaluation`. Use the project's `docs/rubrics/<name>.md` if it exists; otherwise use the bundled [rubrics](../../playbooks/design-harness/references/rubrics/INDEX.md).

### 2. Open live and capture

Follow [the Evaluator role](../../playbooks/design-harness/references/roles/evaluator.md):

- Use Playwright MCP, or the screenshot script in the role file.
- Capture 1440×900 and 390×844.
- Walk the main task, tab through the page, and note any console errors.

### 3. Score and apply rubrics

- Score each criterion in [criteria.md](../../playbooks/design-harness/references/criteria.md) from 1 to 10. Check against the [calibration anchors](../../playbooks/design-harness/references/calibration.md) first.
- Every score cites evidence: a screenshot, a selector or `file:line`.
- For each rubric, list failed criteria as `section/id · severity · evidence · fix`, and give the verdict (`critical_fail`, `degraded` or `healthy`).
- Never soften a finding after writing it. Put doubts in a note.

### 4. Write the report

Save the report to `.fstack/harness/evals/<YYYY-MM-DD>-<slug>.md`, with screenshots in a folder of the same name next to it. Use the Evaluator's `eval.md` template, adapted for a one-off evaluation:

- Title it `Evaluation: <target>`, not `Round NN`.
- Don't write to `scores.tsv`; there is no run.
- Mark `design-quality/functionality/contract-verified` as n/a; there is no contract.

**Verdict:** FAIL if any criterion is below its threshold, or if any rubric is `critical_fail`. Name both kinds of reason in the verdict line. In chat, give:

```markdown
**<target>**: weighted 5.3/10 · FAIL (Originality 4 < 7, Functionality 5 < 7; heuristic-evaluation critical_fail)

| Criterion | Score | Evidence |
|-----------|-------|----------|

**Top 3 fixes**
1.
2.
3.

Report: .fstack/harness/evals/<file>.md
```

If the user wants it fixed, offer the Design Harness playbook with this report as the round 0 evaluation.

## Rules

- Don't evaluate from code alone. If the page can't be opened, say so and stop.
- Don't fix anything during an evaluation.
- Judge against the spec and the anchors, not personal taste.
