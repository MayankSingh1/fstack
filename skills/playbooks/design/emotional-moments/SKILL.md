---
name: emotional-moments
description: "Design playbook for mapping and fixing the emotional moments in a flow: errors, failures, waits, success, data loss, empty states and notifications. Uses the psychology of feelings, mood, emotions in use, social responses to messages and fast versus slow thinking, then ranks fixes by impact and applies them."
---

# Emotional Moments

People remember a product by how its moments felt: the first success, the error that ate their work, the wait with no news. These moments add up to the product's mood. This playbook finds every emotional moment in a flow, audits it, ranks fixes by impact and applies them.

> Built on `/ux-psychology` concepts 12, 10, 03, 16 and 15, from Phil Turner, *A Psychology of User Experience* (Springer, 2017).

## When to Use

| When this happens | Run this playbook |
|-------------------|-------------------|
| Error, failure or validation states are being designed or reviewed | Yes |
| Loading, syncing or processing waits are longer than a second | Yes |
| A destructive action, data loss or undo path is involved | Yes |
| Success, completion or milestone screens are being designed | Yes |
| Notifications, toasts or system emails are being written | Yes |
| Users say the product feels "stressful", "cold" or "annoying" | Yes |
| The first screen or landing page is the problem | No, use `/first-impression-audit` |

## Playbook Steps

```
PLAYBOOK: Emotional Moments
──────────────────────────────────────

□ Step 1: Map the moments
  └─ Walk the flow and list every moment of type: first success, error, wait,
     loss or risk of loss, completion, empty state, notification
  └─ Calls: /how-ui (when auditing code: find every error, loading and empty state)
  └─ Tip: grep for toast, error, catch, loading, spinner, empty, confirm

□ Step 2: Capture each moment
  └─ Screenshot or trigger each state (force errors, throttle network, empty the data)
  └─ Record the exact copy, duration and what the user can do next

□ Step 3: Audit painful moments (errors, waits, loss)
  └─ Calls: concepts/12-feelings-and-mood.md (Review questions)
  └─ Is there a next step on the same screen? Is what was kept stated?
  └─ Is red or urgent motion used only for real problems?

□ Step 4: Audit the messages as conversation
  └─ Calls: concepts/03-shared-sense-making.md (Review questions)
  └─ Acknowledge, explain, offer a next step; no blame; repair on repeat failure

□ Step 5: Audit risky moments
  └─ Calls: concepts/16-fast-and-slow-thinking.md (Review questions)
  └─ Destructive actions state consequences and need deliberate confirmation
  └─ No destructive action sits where a habitual tap lands; undo is offered where possible

□ Step 6: Audit good moments and feedback
  └─ Calls: concepts/10-emotions-in-use.md and concepts/15-flow.md
  └─ Goal and progress visible; feedback within ~400 ms; celebration sized to the achievement
  └─ Calls: /ux-laws explain peak-end (design the peak and the end)

□ Step 7: Name the mood
  └─ Write the intended product mood in 2–3 words (e.g. calm and capable)
  └─ Check copy tone, color, motion, sound and notification frequency against it

□ Step 8: Ethics check
  └─ Calls: guides/ethics.md (feelings and mood, fast and slow thinking rows)
  └─ No manufactured urgency, guilt or anxiety to drive decisions

□ Step 9: Score the checklist and rank fixes
  └─ Fill the checklist below for each moment: Pass / Fail / N/A with evidence
  └─ Rank fixes: data loss and blocked tasks first, then trust, then polish

□ Step 10: Apply fixes (when working in code)
  └─ Principle: Fix the most painful moment first
  └─ Calls: /ux-copy or /unslop (copy changes)
  └─ Calls: /a11y (announce status changes to screen readers; respect reduced motion)
  └─ Take after screenshots of each changed state

□ Step 11: Verify
  └─ Re-trigger each changed state; confirm the next step works

□ Step 12: Record in changelog
  └─ Calls: /changelog-notetaker

EVIDENCE REQUIRED: Moment map, audit table with evidence per moment, ranked fixes, before/after screenshots of each changed state
```

## Checklist

Run per moment. Not every check applies to every moment type.

| # | Check | Applies to | Evidence strength | Concept |
|---|-------|-----------|-------------------|---------|
| E1 | The state is designed (not a raw exception, blank screen or default toast) | all | mixed | 12 |
| E2 | The message says what happened and what to do next, without blame | error, loss | mixed | 03, 12 |
| E3 | A next step is available on the same screen | error, loss, empty | mixed | 12 |
| E4 | What was kept or saved is stated | error, loss | mixed | 12 |
| E5 | A repeated failure gets a more helpful message | error | mixed | 03 |
| E6 | Messages stay visible until the user acts or the problem is solved | error, loss | mixed | 12 |
| E7 | Feedback appears within ~400 ms; longer waits show progress | wait | strong | 15 |
| E8 | Input is not blocked while saving or syncing | wait | strong | 15 |
| E9 | Destructive actions state the consequence and need deliberate confirmation | risk | strong | 16 |
| E10 | Undo is offered where the action allows it | risk | strong | 15, 16 |
| E11 | Goal and progress are visible during multi-step tasks | progress | mixed | 10 |
| E12 | Celebration is sized to the achievement (quiet for small, clear for large) | success | mixed | 10 |
| E13 | Red, shaking or urgent styles are used only for real problems | all | mixed | 12 |
| E14 | Tone matches the stakes (no jokes on serious failures) | error, loss | mixed | 12 |
| E15 | Copy, color, motion and sound fit the named product mood | all | mixed | 12 |
| E16 | No manufactured urgency, guilt or anxiety | all | — | ethics guide |

## Output format

```markdown
## Emotional moments: <flow>

**Intended mood:** calm and capable
**Moments found:** 14 (5 errors, 3 waits, 2 risks, 2 successes, 2 empty) · **Pass rate:** 41/62 checks

### Moment map
| Moment | Type | Where | Worst failing check |
|--------|------|-------|---------------------|
| Upload fails | error | `Uploader.tsx:88` | E3: no retry on screen |
| Delete project | risk | `ProjectMenu.tsx:31` | E9: no confirmation |

### Audit
| Moment | Check | Result | Evidence | Fix | Impact |
|--------|-------|--------|----------|-----|--------|
| Delete project | E9 | Fail | Deletes on first click, sits next to Rename | Separate danger section, typed-name confirmation | high |

### Fixes ranked by impact
| Rank | Fix | Moments | Evidence | Impact | Effort | Status |
|------|-----|---------|----------|--------|--------|--------|
| 1 | Confirmation and undo for delete | Delete project | strong | high | low | applied |
| 2 | Keep failed uploads in place with Retry | Upload fails | mixed | high | medium | applied |

### Before / after
- `screenshots/delete-before.png` → `screenshots/delete-after.png`

Source: /ux-psychology concepts 03, 10, 12, 15, 16 · Phil Turner, A Psychology of User Experience (2017)
```

Impact: **high** risks data loss, blocks the task or breaks trust; **medium** adds stress or confusion on a common path; **low** is tone or polish.

## Record in Changelog

Call `/changelog-notetaker` with:

| Field | Value |
|-------|-------|
| task_name | "Emotional moments: [flow]" |
| playbook_name | "emotional-moments" |
| summary | Moments found, pass rate before and after, top fixes |
| files | Components and copy changed |
| evidence | Moment map, audit table, before/after screenshots |

## Integration with Flash-Mode

After this playbook you have a moment map, a mood statement and fixed states. It feeds into **UX Copy** for a full copy pass, **Design Critique** for a wider review, and **Long-Term Experience** when the moments involve updates or migrations.
