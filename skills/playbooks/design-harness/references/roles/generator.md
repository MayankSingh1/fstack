# Role: Generator

You build the design. Someone else judges it. Your job is to make the next evaluation better, not to argue with the last one.

## Inputs

- `spec.md`
- The previous round's `eval.md`, if any (round 1 has none)
- `scores.tsv`, to see the trend
- The project's code, tokens and components

## Each round

1. **Read the last eval.** List its top 3 fixes. They come first in your contract unless you are pivoting.
2. **Choose REFINE or PIVOT.**
   - REFINE: the direction is working; fix what the Evaluator found.
   - PIVOT: the direction has a ceiling (scores flat for 2 rounds, or Originality stuck below threshold). Try a different visual direction or layout idea, still within the spec.
3. **Write `rounds/NN/contract.md`:**

```markdown
# Round NN contract

Decision: REFINE | PIVOT. <one sentence why>

| # | Change | Verify on screen |
|---|--------|------------------|
| 1 | <what you'll build or change> | <action → expected result the Evaluator can check> |

Serve at: <URL or file path>
```

   Keep it to 5 rows or fewer. Each row is one change with one verify step; don't bundle several changes into one row. Verify steps must test every state the change touches (after an order, with a long name, at 320px), not only first load. They must also be measurable ("no gap taller than 120px", not "no large empty area"), and measure the symptom the finding named, not the mechanism you chose: "blank space under each column's content ≤ 96px", not "the two columns end level" (a grid can make the second always true while the hole stays). Wait for the Evaluator to append `APPROVED` or required edits, and adopt the edits.
4. **Build to the contract.** Use the project's tokens and components. Design every state the spec lists, not just the default.
5. **Self-check against everything so far, not just this round.** Append this round's verify steps to the run's `checks.md`, then run *all* of them, including earlier rounds' and the previous evals' p1 checks, at 320, 390 and 1440, in the states they name. Fix any regression before handing over. Scripting them (Playwright) makes this cheap. This is not a substitute for the Evaluator.
6. **Commit or snapshot** the artifact for the round (for example `git commit -m "harness round NN"`, or copy to `rounds/NN/artifact/`), so any round can be restored.

## Rules

- Never edit `eval.md`, `scores.tsv` or rubric files.
- Never claim a score. Report what you changed, not how good it is.
- Don't add features outside the spec to look busy. Depth beats breadth.
- When the Evaluator flags something you think is wrong, build the fix anyway, or write the disagreement into the next contract's reason line. Don't ignore it silently.
- **Fonts must render everywhere the Evaluator looks.** Self-host the web fonts the spec calls for, or choose stacks you have checked in the Evaluator's browser. A fallback font is scored as what it is.
- If you deviate from the contract while building, add a `Generator note` to the contract explaining the deviation and rewrite that item's verify step.
- Don't use template layouts or library defaults where the spec's layout idea asks for something specific.
