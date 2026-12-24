---
name: loop-engineering
description: "Map a task onto stacked agent loops: do the work, grade it, trigger it, then improve the skills. Use for /loop-engineering, 'stack loops', 'which loop', or 'how do loops work in fstack'."
disable-model-invocation: true
---

# Loop Engineering

A map, not a workflow. It shows which fstack skill owns each kind of agent loop, so you call the right one instead of inventing a new process.

Agents do useful work by looping. One loop is not enough when quality, scale, or repeated mistakes matter. Stack loops so each outer loop makes the inner ones better. The four-loop model is adapted from [The Art of Loop Engineering](https://www.langchain.com/blog/the-art-of-loop-engineering).

## The four loops

| Loop | What it does | Stop when |
|------|--------------|-----------|
| **1. Agent** | The model uses tools until the task is done | The done predicate is true, or a blocker needs a person |
| **2. Verification** | Grade the output against a rubric and retry with feedback | The rubric passes, or the retry cap is hit |
| **3. Event-driven** | Something outside the chat starts the agent | A trigger fires and Loop 1 (usually with Loop 2) runs |
| **4. Skill improvement** | Use failures to edit skills, rules, or graders | The next run is less likely to repeat the miss |

Outer loops do not replace inner ones. Loop 2 sends the agent back into Loop 1 with a specific failure. Loop 4 edits the skills Loop 1 follows.

```
Event (optional)
  → Agent loop (playbook)
    → Verification loop (rubric, retry)
      → Skill improvement (only after a pattern, not every task)
```

## fstack command map

| Loop | Use when | Start here |
|------|----------|------------|
| 1. Agent | Default task execution | `/flash-mode`, domain playbooks, **Autonomous Run**, **Orchestrate**, `/swarm` |
| 2. Verification | Consistency matters more than one-shot speed | **Verification Loop** for anything a command or reviewer can grade. **Design Harness** and `/design-eval` for design quality. Also Visual Parity, Accessibility Audit, Shipping |
| 3. Event-driven | The agent should run without someone typing | Not a playbook. See below |
| 4. Skill improvement | The same miss keeps showing up | `/reflect`, `/correct`, `/maintain-verification-skill`, **Authoring a Skill** |

**Design Harness** is Loop 1 and Loop 2 built together: a Generator builds, a separate Evaluator scores, and the critique goes back. Do not wrap it in a second Verification Loop for the same criteria.

## Stacking rules

- **Ordinary task:** Loop 1 only. `/flash-mode` picks the playbook, and its evidence rules are enough.
- **High quality bar** (ship, visual match, accessibility, "don't stop until this passes"): the Loop 1 playbook, then **Verification Loop** around the result.
- **Design that has to be good, not just correct:** **Design Harness**.
- **Unattended finish:** **Autonomous Run** is still Loop 1. Add Verification Loop before calling it done.
- **Repeated agent mistakes:** stop adding prompt text in chat. Run Loop 4 with `/reflect` (skills) or `/correct` (the repo).
- **Product metric** (LCP, bundle size, axe count): **Hillclimb**.

## Two kinds of "climb"

| Name | Changes | Example |
|------|---------|---------|
| **Hillclimb** playbook | A product metric | "Get LCP under 2.5s" |
| Loop 4: `/reflect`, `/correct` | Skills, rules, graders, or the repo | "Agents keep skipping empty states" |

The source article uses "hill climbing" for Loop 4. In fstack, Hillclimb always means the metric playbook.

## Loop 3: event triggers

fstack does not ship an event-trigger playbook. An event-driven run means an outside signal starts Loop 1: a CI job after a push, a scheduled run, an editor hook, or a webhook.

When you add a trigger, point it at `/flash-mode` or a named playbook. Keep Verification Loop in the path if the output can merge or ship. Do not invent a second agent loop inside the trigger.

## Where a person stays in the loop

| Loop | Keep a person when |
|------|--------------------|
| 1. Agent | The next action deletes, spends, sends, or writes to production. See `/guardrails` |
| 2. Verification | The rubric cannot see taste, framing, or audience fit. A person grades that row |
| 3. Event-driven | The trigger would merge or reach users without review |
| 4. Skill improvement | A skill or rule edit changes how the whole team works. Review the diff first |

Flash-mode refuses success without evidence on the real artifact, and Shipping does not merge without an explicit OK. Do not bypass either from an outer loop.
