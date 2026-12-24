---
name: design-harness
description: "Long-running design loop: a Planner writes the spec, a Generator builds the UI, and a separate, skeptical Evaluator scores it on the live screen against weighted criteria and YAML rubrics, then sends a critique back. Repeats until thresholds pass or scores plateau. Use for 'iterate until it's great', 'design harness', 'generator/evaluator loop', or 'make this world-class'."
disable-model-invocation: true
---

# Design Harness Playbook

Build a design, have an independent judge score it on the real screen, and feed the critique back. Repeat until it is good, not until the generator says it is good.

Agents grade their own design work too generously. This playbook separates the one who builds from the one who judges. The judge gets explicit criteria, calibrated anchors and a rule against talking itself out of its findings. Based on Anthropic's [harness design for long-running apps](https://www.anthropic.com/research/harness-design-long-running-apps). The rubric schema and lessons layer are adapted from Bill Guo's [harness-designing-plugin](https://github.com/BilLogic/harness-designing-plugin) (MIT).

## Phases

```
□ Phase 1: Intake and plan (Planner writes spec.md)
□ Phase 2: Calibrate the Evaluator (rubrics, weights, thresholds, anchors, past lessons)
□ Phase 3: Agree the round contract (Generator proposes, Evaluator approves)
□ Phase 4: Generate (Generator builds and serves the artifact)
□ Phase 5: Evaluate on the real screen (Evaluator scores with evidence)
  └─ Calls: /a11y, /ux-laws when a rubric asks for them
□ Phase 6: Decide: loop, refine, pivot or stop
□ Phase 7: Select the best round and prove it
□ Phase 8: Capture lessons and record in changelog
  └─ Calls: /reflect, /changelog-notetaker
```

## Roles and handoff

| Role | Prompt | Reads | Writes | Model role (`fstack-models.mdc`) |
|------|--------|-------|--------|------|
| Planner | [roles/planner.md](references/roles/planner.md) | brief, `lessons.md` | `spec.md` | Judgment |
| Generator | [roles/generator.md](references/roles/generator.md) | spec, last `eval.md` | `contract.md`, the artifact | Implementation |
| Evaluator | [roles/evaluator.md](references/roles/evaluator.md) | spec, contract, rubrics, live artifact | `eval.md`, `scores.tsv` row | Review |

**Context resets.** Run each role as a fresh subagent when the tool can (Claude Code Agent/Task, Cursor subagents). Give it only its role file and the input files listed above. Roles talk through files, never through shared chat memory.

**No subagents?** Play the roles in turn in one session. Before each role, re-read its role file and only its input files, and write a one-line header `ROLE: <name>, round NN` before acting.

All files live under one run folder. See [run-layout.md](references/run-layout.md). Add `.fstack/` to the project's `.gitignore` unless the team wants runs in history.

## Phase 1: Intake and plan

1. Get the brief: 1–4 sentences of what to build and for whom. If there is an existing page, get its URL or path.
2. Create the run folder `.fstack/harness/<YYYY-MM-DD>-<slug>/` and write `config.md` from the template in [run-layout.md](references/run-layout.md).
3. Spawn the **Planner**. It writes `spec.md`: users and main task, scope (be ambitious), screens, a named visual direction, and success signals. It does not write implementation detail. Errors there cascade.
4. Show the spec summary to the user. Proceed unless they object.

## Phase 2: Calibrate the Evaluator

1. Pick rubrics. Always include [design-quality](references/rubrics/design-quality.md), plus `accessibility-wcag-aa` and `heuristic-evaluation` for any interactive UI. Add the others from [the rubric index](references/rubrics/INDEX.md) that fit the artifact.
2. **Team overrides win:** if the project has `docs/rubrics/<name>.md`, use it in place of the bundled rubric with the same name.
3. **Fix the rubric set now.** Adding a rubric mid-run moves the goalposts. If one must be added later, log it in `decisions.tsv` and don't let its findings block until the round after the Generator has seen them.
4. Set weights and thresholds in `config.md`. Defaults are in [criteria.md](references/criteria.md): Design quality ×2, Originality ×2, Craft ×1, Functionality ×1. Each must reach 7/10, with no `critical_fail` rubric.
5. Load the few-shot anchors in [calibration.md](references/calibration.md) into the Evaluator's prompt.
6. If `.fstack/harness/lessons.md` exists, give the relevant lessons to the Planner and Evaluator.

## Phase 3: Agree the round contract

The Generator writes `rounds/NN/contract.md`:

- What this round will build or change (no more than 5 items)
- REFINE or PIVOT, with one sentence on why (round 1 is always PIVOT: first direction)
- How each item will be verified on screen ("click Add to cart → badge shows 1")

The Evaluator reviews it and appends `APPROVED` or a list of required edits. They are allowed two exchanges, after which the Evaluator's version stands. The contract turns the spec into testable behavior.

## Phase 4: Generate

The Generator builds to the contract, self-checks once, and serves the result at a URL or a file path. It writes the URL in the contract. It never edits `eval.md` or `scores.tsv`.

## Phase 5: Evaluate on the real screen

The Evaluator follows [roles/evaluator.md](references/roles/evaluator.md):

1. Open the live artifact (Playwright MCP, or the screenshot script in the role file). Capture desktop (1440) and mobile (390) screenshots into `rounds/NN/screenshots/`.
2. Walk the main task like a user. Click, type, resize, tab.
3. Score each criterion from 1 to 10 using the anchors. **Every score cites evidence:** a screenshot, a selector or `file:line`.
4. Apply each rubric. Findings are given as `criterion_id · severity · evidence · fix`.
5. Write `eval.md`: scores table, verdict, the top 3 fixes in priority order, and an "AI-slop" check.
6. Append one row to `scores.tsv`.

**Hard rule:** a finding, once written, is never downgraded or removed in the same round. If the Evaluator doubts it, it adds a note but leaves the score.

## Phase 6: Decide

| Condition | Action |
|-----------|--------|
| Any criterion below threshold, or any rubric `critical_fail` | Next round: back to Phase 3 |
| Weighted total has not improved by ≥ 0.3 for 2 rounds, and a criterion score is still below its threshold | Next contract must PIVOT, not refine |
| Every criterion meets its threshold, but a rubric is `critical_fail` | Next contract REFINEs, targeting only the p1 findings; the plateau rule doesn't apply |
| All thresholds pass and no `critical_fail` | Stop: go to Phase 7 |
| Plateau after a pivot, or `max_rounds` reached (default 8) | Stop: go to Phase 7, and report the gap |

Log each decision to `decisions.tsv`.

## Phase 7: Select the best round and prove it

Scores rise and then plateau, and the last round is not always the best. Pick the round with the highest weighted total and no `critical_fail`. If two rounds tie, open both and choose. Write `result.md` with:

- The chosen round, its scores and its screenshots
- Why it beat the others
- Known gaps still open

If the chosen round is not the latest, restore that round's artifact (git commit or copy) before handing off.

## Budget, stopping early and resuming

A run can be stopped before Phase 6 says so: by the user, by the budget in `config.md`, or by a session ending. Each Evaluator round is expensive (a full browser pass, typically 100–200k tokens), so set the budget up front.

**Stopping early:** write `result.md` anyway, with the status `STOPPED: <reason>`, the best round so far, and the next action (for example "round 03 contract: fix focus ring p1"). Log the stop in `decisions.tsv`. Never leave a run with no record of why it stopped.

**Resuming:** everything needed is in the run folder. Read `config.md`, `scores.tsv` and the latest `rounds/NN/`, then continue at the first missing step:

| Latest round has | Continue at |
|------------------|-------------|
| No `contract.md` | Phase 3 |
| A contract, but no Evaluator verdict appended | Phase 3, contract review |
| An approved contract, but no `eval.md` | Phase 4, or Phase 5 if the artifact is already served |
| An `eval.md` | Phase 6 |

In a single-session run the artifact may already be built when the contract is reviewed. The Evaluator then reviews the contract and evaluates the build in the same pass (see the Evaluator role).

When resuming, first check that the stop was recorded: `result.md` with `STOPPED`, and the stop in `decisions.tsv`. If not, write both before continuing. Remove `STOPPED` from `result.md` once the run resumes.

## Phase 8: Capture lessons and record

1. Run `/reflect` on the run. Append 1–3 lessons to `.fstack/harness/lessons.md` covering what the Evaluator caught that the Generator kept missing, and any criteria wording that pushed outputs somewhere unwanted.
2. If the same lesson appears three times, propose it as a project rule (AGENTS.md, CLAUDE.md or a `docs/rubrics/` criterion). Ask the user before adding it.
3. Call `/changelog-notetaker` with the run folder, the rounds count, the final scores and the chosen screenshot.

## Evidence required

- `spec.md`, one `contract.md` and one `eval.md` per round, `scores.tsv`, `result.md`
- Screenshots for every round at desktop and mobile widths
- Every score in every `eval.md` cites evidence

## Anti-patterns

| Don't | Do instead |
|-------|-----------|
| Let the Generator score its own work | A separate Evaluator, with its own context |
| Accept "looks good" with no evidence | A screenshot, selector or `file:line` for every score |
| Soften a finding because the fix is hard | Keep the score; put the difficulty in the note |
| Polish forever | Pivot after a 2-round plateau; stop at `max_rounds` |
| Ship the last round automatically | Compare rounds and pick the best |
| Prompt "museum quality" or similar | Use the criteria words; adjectives in prompts make outputs converge |
