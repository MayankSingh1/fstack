---
name: setup-fstack
description: "Helper skill to configure fstack. Creates the ~/.cursor/rules/fstack-models.mdc file with model assignments for different task types, and can write an optional product.md that tells every later task what the product is."
---

# /setup-fstack

Configures fstack model roles by creating the `~/.cursor/rules/fstack-models.mdc` rule file. This file tells flash-mode which models to use for different types of work.

## When to Use

- First time setting up fstack
- After getting access to new models
- When adjusting model preferences
- When optimizing for cost or quality

## How to Invoke

```
/setup-fstack
/setup-fstack configure models
/setup-fstack product
```

## What It Does

1. Detects available models in your Cursor account
2. Suggests role assignments based on model capabilities
3. Creates `~/.cursor/rules/fstack-models.mdc`
4. Explains how flash-mode uses the configuration
5. On request, writes `product.md` at the repo root (see [Product file](#product-file-optional))

## Model Roles

| Role | Purpose | Typical Work |
|------|---------|--------------|
| `investigation` | Understanding code/designs | `/how-ui`, `/why-this-design`, research |
| `implementation` | Writing code | Figma-to-code, bug fixes, feature work |
| `judgment` | Making decisions | Design decisions, architecture choices |
| `review` | Critiquing work | `/critique`, code review, accessibility audit |
| `prose` | Writing text | UX copy, PR descriptions, documentation |

## Which Model Fits Which Task

Claude now comes in four tiers. Each one is a good fit for a different kind of work, so assign roles by what the work needs, not by "the biggest model everywhere".

| Model | What it is | Give it |
|-------|------------|---------|
| **Claude Fable** | The most capable and the most expensive. Best at the hardest reasoning and at long tasks it has to run on its own. | Architecture decisions, multi-phase plans, autonomous and autopilot runs, final review of risky changes |
| **Claude Opus** | The strong all-rounder. Careful judgment at about half Fable's price. | Design decisions, `/critique`, code review, accessibility audits, large features and refactors, UX copy |
| **Claude Sonnet** | Balanced speed, quality and cost. The everyday worker. | Figma-to-code, bug fixes, routine features, `/how-ui`, `/why-this-design`, research |
| **Claude Haiku** | The fastest and by far the cheapest. | `/swarm` workers, codebase searches, quick lookups, bulk mechanical edits, changelog entries |

Current versions as of December 2026: Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5. The role file uses family names so it keeps working when versions change. If your tool needs an exact name, use the one it lists.

### Role to model, at a glance

| Role | Default | Step up when | Step down when |
|------|---------|--------------|----------------|
| `investigation` | Sonnet | The bug crosses many systems: Opus | A simple lookup or search: Haiku |
| `implementation` | Sonnet | A large feature or refactor: Opus | Bulk mechanical edits: Haiku |
| `judgment` | Opus | A hard or costly-to-reverse call, or a long autonomous run: Fable | Never below Sonnet |
| `review` | Opus + Sonnet | A risky change: add Fable | A small change: Sonnet alone |
| `prose` | Opus | Rarely needed | Short labels and changelog entries: Sonnet |
| `swarm workers` | Haiku | Workers need judgment: Sonnet | Already the cheapest |
| `arena runners` | Opus + Sonnet | The task is hard: add Fable | Generation-bound work: one model run several times |

A stronger model on a lower effort setting often beats a weaker model on a high one. If your tool lets you set effort, try that before changing the model.

## Configuration Format

```markdown
---
description: "fstack model role configuration"
alwaysApply: true
---

# fstack Model Roles

When flash-mode delegates work, use these models:

## Investigation
Model: claude-sonnet
Use for: Understanding existing code, tracing behavior, research

## Implementation
Model: claude-sonnet
Use for: Writing and modifying code. Step up to claude-opus for large features and refactors

## Judgment
Model: claude-opus
Use for: Design decisions, architecture choices, complex tradeoffs. Step up to claude-fable for the hardest calls and long autonomous runs

## Review
Models: claude-opus, claude-sonnet
Use for: Multi-perspective critique (uses multiple models)

## Prose
Model: claude-opus
Use for: UX copy, documentation, PR descriptions

## Parallel work
swarm workers: claude-haiku
arena runners: claude-opus, claude-sonnet

## Notes
- `auto` or `inherit-parent` uses the chat's current model
- Review role accepts multiple models for diverse perspectives
- Use the exact model names your tool lists; the names here are family names
- Adjust based on your model access and budget
```

## Default Recommendations

### Highest Quality (Most Expensive)

```
investigation: claude-opus
implementation: claude-opus
judgment: claude-fable
review: [claude-fable, claude-opus]
prose: claude-opus
swarm workers: claude-sonnet
arena runners: [claude-fable, claude-opus]
```

### Balanced (Recommended)

```
investigation: claude-sonnet
implementation: claude-sonnet
judgment: claude-opus
review: [claude-opus, claude-sonnet]
prose: claude-opus
swarm workers: claude-haiku
arena runners: [claude-opus, claude-sonnet]
```

### Cost-Conscious

```
investigation: claude-haiku
implementation: claude-sonnet
judgment: claude-sonnet
review: [claude-sonnet]
prose: claude-sonnet
swarm workers: claude-haiku
arena runners: [claude-sonnet, claude-haiku]
```

### Speed-Optimized

```
investigation: claude-haiku
implementation: claude-sonnet
judgment: claude-sonnet
review: [claude-sonnet]
prose: claude-haiku
swarm workers: claude-haiku
arena runners: [claude-sonnet, claude-haiku]
```

### Long Autonomous Runs

For Autonomous Run, Multi Phase Plan, Orchestrate and the Autopilot playbooks, where the agent works for a long time without you:

```
judgment: claude-fable
implementation: claude-opus
review: [claude-fable, claude-opus]
swarm workers: claude-haiku
```

### Other Providers

A review panel catches more when its models differ. If you have a model from another provider, add it to `review` and `arena runners` alongside a Claude model. Use the name your tool lists for it.

## Setup Process

### Step 1: Check Available Models

Flash-mode works best with access to:
- At least one capable model (Sonnet-class or better)
- Ideally a fast model (Haiku), an everyday model (Sonnet) and a strong model (Opus or Fable)
- Multiple models for review panels

### Step 2: Choose Your Strategy

Consider:
- **Quality needs**: How critical is this work?
- **Budget**: Token costs vary significantly
- **Speed**: Faster models for interactive work
- **Diversity**: Review benefits from different perspectives

### Step 3: Create Configuration

The setup skill creates the file with your choices:

```bash
# File location
~/.cursor/rules/fstack-models.mdc
```

### Step 4: Restart Chat

After setup, start a new chat so the rule is loaded.

## Special Values

| Value | Meaning |
|-------|---------|
| `auto` | Use chat's current model |
| `inherit-parent` | Use parent chat's model |
| Model name | Use that specific model |
| `[model1, model2]` | Use multiple models (`review` and `arena runners` only) |

## Product file (optional)

`product.md` is one page at the repo root that says what the product is. `/context` reads the relevant lines at the start of a task, so the agent stops guessing who the users are and how to prove a change.

It is opt-in. Write it when the user runs `/setup-fstack product` or says yes when asked. Never create it silently.

- If `product.md` already exists, read it and do not overwrite it.
- Do not create it inside `node_modules` or inside the fstack package itself.
- Draft from the repo: README, `package.json`, the app entry, and routes. Ask the user only for facts you cannot see.
- Leave a field blank when the repo does not say and the user has not answered. Do not invent users, metrics, or constraints.
- After it exists, the user owns it. Agents quote it and suggest edits. They do not rewrite it.

```markdown
# Product

## Name
[Product name]

## Description
[One sentence: what this product is]

## Who it is for
[Primary users]

## Primary user tasks
- [Task the user is trying to finish]

## Non-goals
- [What this product is not]

## Surfaces
- [web, mobile, desktop, email, …]

## Design system
[Where tokens and components live, or "none yet"]

## Run and prove
- Run: [command]
- Prove on the real screen: [url or route, and what to capture]

## Constraints
- Accessibility: [bar, default WCAG 2.2 AA]
- Browsers / devices: [what must work]
- Design system: [match existing patterns, or name the system]
```

## Customizing for Project Types

### Design-Heavy Projects

Emphasize judgment and prose:
```
judgment: claude-fable
prose: claude-opus
implementation: claude-sonnet
```

### Frontend-Heavy Projects

Emphasize implementation and review:
```
implementation: claude-opus
review: [claude-opus, claude-sonnet]
swarm workers: claude-haiku
```

### Maintenance/Bug Fix Projects

Emphasize investigation:
```
investigation: claude-opus
implementation: claude-sonnet
```

## Troubleshooting

### "Model not available"
- Check your Cursor subscription
- Verify model name spelling
- Fall back to `auto`

### "Too expensive"
- Switch to Sonnet for routine work and Haiku for searches and swarm workers
- Reserve Opus for judgment and review, and Fable for the few calls that need it
- Reduce review panel size

### "Too slow"
- Use faster models for investigation
- Reserve slower models for final review
- Use `auto` for interactive work

### "Not using the configuration"
- Verify file is at `~/.cursor/rules/fstack-models.mdc`
- Check frontmatter is valid YAML
- Start a new chat after changes

## File Template

```markdown
---
description: "fstack model role configuration"
alwaysApply: true
---

# fstack Model Roles

## Investigation
Model: [your-choice]

## Implementation
Model: [your-choice]

## Judgment
Model: [your-choice]

## Review
Models: [your-choice, optional-additional]

## Prose
Model: [your-choice]

## Parallel work
swarm workers: [your-choice]
arena runners: [your-choice, optional-additional]
```

## Integration with Flash-Mode

When flash-mode delegates work:

1. Identifies the type of work (investigation, implementation, etc.)
2. Reads `fstack-models.mdc` for role assignment
3. Delegates to specified model(s)
4. Falls back to current chat model if no config found

`/swarm` reads the `swarm workers` line and `/arena` reads the `arena runners` line from the same file.

The configuration is optional — flash-mode works without it, using the current chat model for all work.
