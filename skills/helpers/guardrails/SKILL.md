---
name: guardrails
description: "Check whether an action is allowed and how much authority it gets. Blocks with a named permission instead of a vague stop. Use for /guardrails, 'is this allowed', 'why did you stop', 'how much authority', or before a merge, delete, send, or spend."
disable-model-invocation: true
---

# Guardrails

Two questions before any side effect:

1. **Is it allowed?** Check the permission table.
2. **How much authority does it get?** Pick the lowest autonomy level that still does the job.

These are permissions for agent actions. They are not a content filter. The seven principles judge the design. This skill judges the action.

When an action is not allowed, stop. Name the permission and say what to do instead. Never answer "something went wrong", and never continue past a block.

## When to use

- `/guardrails`, "is this allowed", "why did you stop"
- "How much authority", or the user says "just do it" and the action is more than advice
- Before a merge, delete, send, spend, `product.md` rewrite, or skill edit

## The block

```text
BLOCKED: [permission]
Tried: [the action, in the user's words]
Rule: [skill or playbook that owns it]
Instead: [the allowed next step]
Override: [the sentence the user must send, or "none"]
```

## Permissions

**Deny** means the agent does not do it. **Ask** means preview the exact change and wait for a named confirmation.

| Permission | Verdict | Instead | Override |
|------------|---------|---------|----------|
| Merge or land a PR | Ask | Say the PR is ready and wait. Shipping and Babysit PR never auto-merge | The user names the PR, or started **Autopilot Full** or **Autopilot Stack** for that queue |
| Spend, send, or delete | Ask | Name what will change and wait | The user names that action |
| Edit a skill or rule | Ask | Show the diff through `/reflect` and wait | The user names the file to change |
| Rewrite `product.md` | Deny | Quote the section. The user edits the file | none |
| Delete decision rows | Deny | A revert is a new row in `decisions.tsv` | none |
| Create a new memory store | Deny | File the fact in an existing tier with `/context` | none |
| Copy a transcript into `product.md` or a skill | Deny | Keep it in the window, or file the fact with `/context` | none |
| Claim done with no evidence | Deny | Leave the step open and name the missing proof | none |
| Widen or loosen a verification rubric after a failure | Deny | Return to the failing rows only | The user changes the rubric |
| Start a phased swarm before the board is accepted | Deny | Show the board and wait | The user accepts the board |
| Read outside the context pack | Ask | Name the path and why it is Out | The user adds that path to the pack |
| Work outside an Autonomous Run `WILL NOT` list | Deny | Stop at the boundary and report it | The user names the excluded act |

## Overrides

Only the user in the chat can override, and they must name the action. "Add `src/Button.tsx` to the context pack" is an override. "Just do it" is not.

An **Ask** row becomes allowed only after that named confirmation. Then do that one action, not the rest of the queue. If the plan changes, ask again.

Rows marked `none` stay with the user. The agent does not do them.

## Autonomy levels

An allowed action still needs a level. The levels are adapted from the [Agentic UX framework](https://aiuxplayground.com/frameworks/agentic). Higher is not better: grant the lowest level that delivers the outcome.

| Level | Name | Decides | Acts | In fstack |
|-------|------|---------|------|-----------|
| L1 | Suggest | User | User | Investigation, `/how-ui`, `/teach`, `/critique`. Advice only |
| L2 | Draft | User | User finishes | Prototype, UX copy, handoff note, PR description. Mark it a draft. No merge, send, or delete |
| L3 | Confirm | User approves | Agent, after the OK | Every **Ask** row above. Preview the exact change. Re-ask if the plan changes |
| L4 | Bounded | User set the limits | Agent, inside them | **Autonomous Run** inside its `WILL NOT` list. Autopilot playbooks. Escalate when a limit is hit |

fstack has no always-on monitoring level. If the user wants an agent watching a live system, treat it as L4 with explicit limits.

### Score one action

Answer each signal, then take the **lowest** level the answers support. When signals conflict, stay lower, or split the job so the safe steps go ahead and the high-impact step waits.

| Signal | Lower autonomy when | Higher only when |
|--------|---------------------|------------------|
| Impact | High or external | Low and local |
| Reversibility | Hard or permanent | Immediate undo |
| Reliability | Limited or unknown on this task | Stable on this exact task |
| Sensitivity | Regulated or personal | Public and low |
| Detection | A mistake is easy to miss | A mistake is easy to spot |

```text
AUTONOMY
Action: [one action]
Level: L1 Suggest | L2 Draft | L3 Confirm | L4 Bounded
Why this is the lowest that works: [one sentence]
Decides: [who]   Acts: [who]   Monitors: [who]
Side effects: blocked until [condition]
If the plan changes: re-ask, or stay inside the same limits
```

### Before raising a level

- Is there a way to deny, interrupt, or stop the run?
- Are the limits hard (scope, `WILL NOT`, rubric), not a preference?
- Can the work be recovered after a bad action?

If any answer is no, drop one level.

A deny stays a deny at every level. An Ask row is at least L3. "Finish without me" at the start of a different task does not turn it into L4.
