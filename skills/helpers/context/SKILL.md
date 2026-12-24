---
name: context
description: "Choose what this task may read, and what is allowed to outlive it. Builds a context pack and files lasting facts in a store that already exists. Use for /context, 'context pack', 'the window is noisy', 'what should I remember', or 'can I forget this'."
disable-model-invocation: true
---

# Context

Put the right information in the window, leave the rest unread, and decide what survives when the task ends.

Two jobs, one skill:

1. **Read:** build a context pack before principles, playbook steps, or file reads.
2. **Remember:** when a fact should outlive the turn, file it in the store that already owns that lifetime.

Do not create a `context.md`, a `memory.md`, or any other new store.

## When to use

- The start of a `/flash-mode` task that touches more than a file or two
- `/context`, "context pack", "what should I read"
- The window is noisy or about to fill up
- "What should I remember", "can I forget this", "where does this go"
- You are about to copy a transcript, note, or screenshot into a durable file

## Part 1: The context pack

Write the pack in the task, not in a file.

```text
CONTEXT PACK
In:
- Product: [the product.md lines that constrain this task, or "no product.md"]
- Task: [the user's words]
- Playbook: [one name]
- Files: [paths this change will touch]
- Reuse: [tokens or components to copy, not the whole system]
- Proof: [the screen or command that shows it worked]
Out:
- [what was considered and left unread, and why]
```

### In, in this order

1. The relevant lines of `product.md`, if the project has one. `/setup-fstack` can create it. Skip sections that do not constrain this task.
2. The task, restated from the user.
3. The one matched playbook. Read its `SKILL.md` when its steps start. Open other skills only when a step names them.
4. Files, tokens, and components the change will touch.
5. The proof: a route, a screenshot, or a command.

Open a file only if the pack or the current playbook step names it. Do not read a second copy of a file already in the pack.

### Out

Leave these unread:

- Other playbooks and helpers until a step names them
- `node_modules`, build output, lockfiles, generated CSS
- Screens, routes, and Figma frames outside the task
- Full transcripts. Use `/recall` or **Session Pickup** only when the user is resuming
- The previous pack after the user says `new task`

Name each exclusion in the Out list so the next step can see what was dropped. To read something that is Out, say which path and why, and add it to the pack first.

### When the window is tight

Keep the pack plus the current playbook step. Drop everything else.

If work is mid-edit and still will not fit, stop and use **Pause Safely**. Do not summarize over unsaved edits.

On `new task`, throw away the old pack and build a new one.

## Part 2: What survives

A fact goes in the shortest-lived store that can hold it. If two stores could hold it, use the shorter one.

| Tier | Store | Lasts until | May be forgotten |
|------|-------|-------------|------------------|
| Window | The context pack | `new task`, or the window is tight | Yes |
| Task | `decisions.tsv` while work is open. The resume note after **Pause Safely** | The task is finished, or **Session Pickup** has continued from the note | The resume note, after pickup. Never delete decision rows. A revert is a new row |
| Product | `product.md` | The user changes the product | No. The user edits it, not the agent |
| Record | The changelog (`FSTACK_CHANGELOG.md` or `.fstack/changelog.md`) and git | Kept | No. Append only |
| Skills | Skills and rules, through `/reflect` | A later reviewed edit replaces them | Not until a person confirms the replacement |

### Examples

| Fact | Tier |
|------|------|
| The playbook steps for this turn | Window |
| A button color chosen to match the design system | Task |
| "This product is a billing app for clinic admins" | Product |
| A merged PR | Record |
| "Agents keep skipping empty states" | Skills, after confirmation |

### Allowed to forget

- The context pack, scratch notes, and temporary screenshots once the changelog points at the durable proof
- Transcripts outside the recall window, unless the user asks for them
- A resume note after Session Pickup
- A fact that was only true for a reverted attempt and is already recorded as reverted

### Not allowed to forget

- Product facts, changelog entries, and decision rows
- A correction the user repeated. Route it to `/reflect`, not into the next chat
- Unsaved edits. Use **Pause Safely** first

A transcript is not product memory and not skill memory. Do not copy transcript text into `product.md` or a skill.

## Not the same as

| Skill | Job |
|-------|-----|
| `/context` | Choose what this task may read, and where a lasting fact goes |
| `/recall` | Rebuild what happened recently |
| Session Pickup | Resume one in-flight task |
| Pause Safely | Save state when stopping or compacting |
| `/show-me-your-work` | Keep the decision log |
