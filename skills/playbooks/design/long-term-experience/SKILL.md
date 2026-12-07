---
name: long-term-experience
description: "Design playbook for repeat use and retention without dark patterns. Audits familiarity, personalization, attachment, flow, idle use and how experience changes over months, plus how updates and redesigns treat existing users. Applies the ethics guide before any engagement tactic, ranks fixes by impact and applies them."
---

# Long-Term Experience

What keeps people coming back is a product that becomes theirs: familiar, shaped to them, holding their history, absorbing to work in, and easy to leave. Engagement tricks produce the opposite over time. This playbook audits the long-term relationship, ranks fixes by impact and applies them, with an ethics check before any engagement tactic.

> Built on `/ux-psychology` concepts 02, 04, 05, 06, 09, 15, 17 and the ethics guide, from Phil Turner, *A Psychology of User Experience* (Springer, 2017).

## When to Use

| When this happens | Run this playbook |
|-------------------|-------------------|
| Retention, loyalty or repeat use is the goal | Yes, all steps |
| Streaks, rewards, notifications or re-engagement emails are proposed | Yes, Step 1 first |
| A redesign, migration or major update affects existing users | Yes, Steps 4–5 |
| Customization, themes, profiles or history features are planned | Yes, Steps 4–5 |
| A feed, home screen or browse surface is being designed | Yes, Step 7 |
| Expert users complain about friction or interruptions | Yes, Step 6 |
| Usage time is high but satisfaction is low | Yes, Steps 1 and 7 |

## Playbook Steps

```
PLAYBOOK: Long-Term Experience
──────────────────────────────────────

□ Step 1: Ethics gate
  └─ Calls: guides/ethics.md (rules for engagement and retention)
  └─ Calls: /ux-laws ethics
  └─ Every proposed engagement tactic must pass: "if users understood it, would they still want it?"
  └─ Tactics that fail are dropped before design starts, and listed in the report

□ Step 2: Map the relationship over time
  └─ Calls: concepts/02-experience-over-time.md
  └─ Describe day 1, week 1, month 1, year 1: what the person does, knows and has built
  └─ Name which surfaces are for tasks, which for enjoyment, which for killing time
  └─ Calls: /how-ui (when auditing code: settings, persistence, migrations, notifications)

□ Step 3: Audit familiarity and setting
  └─ Calls: concepts/05-familiarity.md and concepts/06-being-with.md
  └─ Conventions followed? Context of use recorded? Missing dependencies designed?
  └─ After an interruption, does the person resume in one action?

□ Step 4: Audit appropriation
  └─ Calls: concepts/04-appropriation.md
  └─ Can people change look or arrangement? Do changes survive updates?
  └─ What off-label uses and workarounds exist (support tickets, reviews)? Which to support?

□ Step 5: Audit attachment and continuity
  └─ Calls: concepts/09-attachment-and-enchantment.md
  └─ Is history kept, exportable, carried to new devices? Do redesigns migrate settings?
  └─ Are there layers of discovery for month 2 and beyond, without notifications?
  └─ Can the team name 3 personality traits that every surface expresses?

□ Step 6: Audit flow for repeat work
  └─ Calls: concepts/15-flow.md and concepts/16-fast-and-slow-thinking.md
  └─ Goal visible, feedback ≤ ~400 ms, no mid-task interruptions, undo, expert shortcuts

□ Step 7: Audit idle surfaces
  └─ Calls: concepts/17-killing-time.md
  └─ Natural end state? Easy exit back to tasks? No upsells or permission asks?
  └─ Is satisfaction measured, not only time spent?

□ Step 8: Score the checklist and rank fixes
  └─ Fill the checklist below: Pass / Fail / N/A with evidence
  └─ Rank: data loss and lock-in first, then broken continuity, then flow, then discovery

□ Step 9: Apply fixes (when working in code)
  └─ Principle: Never break what people built; migrate, don't reset
  └─ Calls: /tdd for migration and persistence changes
  └─ Calls: /a11y and /unslop on UI and copy changes
  └─ Take before and after screenshots; for migrations, show a real settings round-trip

□ Step 10: Plan measurement
  └─ Pair a behavior metric (30-day return, task completion) with a satisfaction measure
  └─ Measure at more than one point in time (week 1 and month 3)

□ Step 11: Record in changelog
  └─ Calls: /changelog-notetaker

EVIDENCE REQUIRED: Ethics gate results, time map, audit table, ranked fixes, before/after screenshots or migration test output, measurement plan
```

## Checklist

| # | Check | Evidence strength | Concept |
|---|-------|-------------------|---------|
| L1 | Every engagement tactic passed the ethics test | — | ethics guide |
| L2 | Leaving is as easy as joining; data export is complete | — | ethics guide |
| L3 | No feature threatens loss (streaks, expiring progress) unless the user opted in | mixed | 09 |
| L4 | Controls and patterns follow platform conventions | strong | 05 |
| L5 | Each missing dependency (offline, expired login) has a designed state | mixed | 06 |
| L6 | After an interruption or error, the person resumes in one action | mixed | 06 |
| L7 | Users can change look or arrangement, and changes survive updates | mixed | 04 |
| L8 | Updates and migrations preserve customizations, verified by a test | mixed | 04, 09 |
| L9 | Known off-label uses were reviewed and a support decision recorded | mixed | 04 |
| L10 | User history is kept, exportable and carried across devices | mixed | 09 |
| L11 | The product reveals new useful things after the first month without notifications | mixed | 09 |
| L12 | Three personality traits are named and expressed on every surface | mixed | 09 |
| L13 | The goal or current step is visible during repeat work | strong | 15 |
| L14 | Feedback within ~400 ms without blocking input | strong | 15 |
| L15 | No modals, upsells or tips interrupt the core task | strong | 15 |
| L16 | Expert paths exist (shortcuts, bulk actions) beside simple defaults | strong | 15 |
| L17 | Common actions can be undone | strong | 15 |
| L18 | Idle surfaces have a visible end or "up to date" state | speculative | 17 |
| L19 | Idle surfaces carry no upgrade prompts or permission requests | speculative | 17 |
| L20 | Success is measured by satisfaction and goal completion, at more than one point in time | mixed | 02 |

## Output format

```markdown
## Long-term experience review: <product>

**Ethics gate:** 4 tactics proposed · 3 passed · 1 dropped (daily streak with loss warning)
**Score:** 13/20 pass · 3 fail on strong checks

### Time map
| When | Person does | Has built | Risk |
|------|-------------|-----------|------|
| Day 1 | Imports contacts | Nothing yet | Empty state feels unfinished |
| Month 1 | Daily triage | Tags, filters, saved views | Redesign v3 resets saved views |

### Audit
| # | Check | Result | Evidence | Fix | Impact |
|---|-------|--------|----------|-----|--------|
| L8 | Migrations keep customizations | Fail | `migrate_v3.ts:40` drops `savedViews` | Map old views to new schema; add test | high |

### Fixes ranked by impact
| Rank | Fix | Checks | Evidence | Impact | Effort | Status |
|------|-----|--------|----------|--------|--------|--------|
| 1 | Preserve saved views in v3 migration | L8, L10 | mixed | high | medium | applied |
| 2 | Move "What's new" modal out of the editor | L15 | strong | medium | low | applied |

### Measurement plan
- 30-day return rate and a monthly "this helps me" rating, checked at week 1 and month 3

Source: /ux-psychology concepts 02, 04, 05, 06, 09, 15, 16, 17 + ethics guide · Phil Turner, A Psychology of User Experience (2017)
```

Impact: **high** risks losing what people built, locks them in, or fails ethics; **medium** breaks flow on repeat work; **low** is discovery and personality polish.

## Record in Changelog

Call `/changelog-notetaker` with:

| Field | Value |
|-------|-------|
| task_name | "Long-term experience: [product or area]" |
| playbook_name | "long-term-experience" |
| summary | Ethics gate results, top fixes, score before and after |
| files | Components, migrations, settings and copy changed |
| evidence | Audit table, migration tests, before/after screenshots, measurement plan |

## Integration with Flash-Mode

After this playbook you have an ethics-checked retention plan, protected user investment and a measurement plan. It feeds into **Emotional Moments** for update and migration messages, **Design System** for personality traits as tokens and voice rules, and **Design Critique** for a wider review.
