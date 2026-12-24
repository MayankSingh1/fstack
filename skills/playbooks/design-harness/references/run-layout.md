# Run layout and handoff files

Roles communicate only through these files, so any role can start fresh, in a new subagent or a new session, and pick up exactly where the last one stopped.

```
.fstack/harness/
├── lessons.md                      # across runs: appended in Phase 8, read in Phase 2
├── evals/                          # one-off /design-eval reports
└── <YYYY-MM-DD>-<slug>/            # one folder per run
    ├── config.md                   # brief, rubrics, weights, thresholds, limits
    ├── spec.md                     # Planner
    ├── rounds/
    │   └── 01/
    │       ├── contract.md         # Generator proposes, Evaluator approves
    │       ├── eval.md             # Evaluator
    │       ├── screenshots/        # desktop.png, mobile.png, states
    │       └── artifact/           # optional snapshot, if not using git commits
    ├── scores.tsv                  # Evaluator appends one row per round
    ├── checks.md                   # Generator's cumulative regression checks: every round's verify steps
    ├── decisions.tsv               # orchestrator logs each Phase 6 decision
    └── result.md                   # Phase 7
```

## `config.md`

```markdown
# Harness run: <slug>

Brief: <1–4 sentences>
Artifact: <URL, path, or "new">
Started: <YYYY-MM-DD>

## Criteria
| Criterion | Weight | Threshold |
|-----------|--------|-----------|
| Design quality | 2 | 7 |
| Originality | 2 | 7 |
| Craft | 1 | 7 |
| Functionality | 1 | 7 |

## Rubrics
- design-quality (bundled)
- accessibility-wcag-aa (bundled)
- heuristic-evaluation (bundled)
- <name> (docs/rubrics/<name>.md: team override)

## Limits
- max_rounds: 8
- budget: <optional: tokens or hours for the whole run; stop early and write result.md when reached>
- plateau: < 0.3 weighted gain over 2 rounds while a criterion is below threshold → must PIVOT (not when only rubric p1s remain)
- stop after plateau following a pivot
```

## `scores.tsv`

Tab-separated, with one header row. One column per criterion, in `config.md` order.

```
round	design_quality	originality	craft	functionality	weighted	rubric_verdict	result	decision
01	5	3	6	5	4.50	degraded	FAIL	PIVOT
02	6	6	7	6	6.17	healthy	FAIL	REFINE
```

`rubric_verdict` is the worst verdict across rubrics (`critical_fail` > `degraded` > `healthy`). `decision` is the Decision line (REFINE or PIVOT) from that round's contract. The Evaluator copies it in. When the round ends the run (thresholds passed, `max_rounds` or budget reached), the orchestrator changes it to `STOP`.

## `decisions.tsv`

Same columns as fstack's decision log (`references/decision-log-template.tsv`). Log each Phase 6 decision and each stop.

```
ts	phase	decision	why	evidence	result
2026-12-09T14:02	6	PIVOT	originality flat at 4 for 2 rounds	scores.tsv rows 02–03	round 04 contract
```

## `result.md`

```markdown
# Result: <slug>

Status: DONE | STOPPED: <reason> (next action: <step>)
Chosen round: NN (weighted X.XX, verdict healthy)
Screenshots: rounds/NN/screenshots/desktop.png, mobile.png

## Why this round
<compared with the next-best round, in 2–4 sentences>

## Score history
<paste scores.tsv>

## Open gaps
- <criterion or finding still below the bar, and the suggested fix>
```

## `lessons.md`

Append-only. One entry per lesson:

```markdown
## <YYYY-MM-DD> · <short title>
- Run: <slug>
- What happened: <one or two sentences>
- Next time: <the change to the spec, criteria, contract or rubric>
- Seen: 1   <!-- bump when the same lesson recurs; at 3, propose a project rule -->
```
