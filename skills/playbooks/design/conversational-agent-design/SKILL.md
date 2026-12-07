---
name: conversational-agent-design
description: "Design playbook for chatbots, voice assistants and AI agents. Sets how human the agent should seem, avoids the uncanny valley, closes the gap between what users expect and what the agent can do, and enforces honest disclosure. Audits persona, onboarding, failure handling and ethics, then ranks fixes and applies them."
---

# Conversational Agent Design

People treat agents as if they had minds, whatever the designer intends. An agent that seems more human or more capable than it is disappoints, unsettles and can mislead. This playbook designs or audits an agent's persona, onboarding, conversation repair and disclosure against the research, ranks fixes and applies them.

> Built on `/ux-psychology` concepts 07, 08, 03, 02 and the ethics guide, from Phil Turner, *A Psychology of User Experience* (Springer, 2017).

## When to Use

| When this happens | Run this playbook |
|-------------------|-------------------|
| A new chatbot, assistant or AI agent is being designed | Yes, all steps |
| An agent is being named, voiced or given an avatar | Yes, Steps 2–4 |
| Users over-trust the agent, or abandon it after a few tries | Yes, Steps 5–7 |
| The agent handles health, money, relationships or other sensitive topics | Yes, with Step 8 required |
| The audience includes children or isolated people | Yes, with Step 8 required |
| A companion or "friend" product | Yes, with Step 8 required |

## Playbook Steps

```
PLAYBOOK: Conversational Agent Design
──────────────────────────────────────

□ Step 1: Define role and real capability
  └─ Write the agent's role in one sentence (e.g. "books and changes appointments")
  └─ List what it can do reliably, what it does poorly, and what it cannot do
  └─ Note: memory across turns and sessions, complex multi-step requests
  └─ Calls: /how-ui (when auditing code: system prompt, intents, fallbacks, UI)

□ Step 2: Set the human-likeness level
  └─ Calls: concepts/07-anthropomorphism.md
  └─ Choose a level: tool (no name, neutral) · light persona (name, consistent tone) · character
  └─ Justify the level against the role in Step 1; brittle or narrow agents stay neutral

□ Step 3: Audit every human-like cue
  └─ List: name, gendered voice, avatar or face, "I", emotion words, typing indicators, delays
  └─ Each cue needs a stated reason; remove the rest
  └─ Pick 2–3 personality traits; check copy, voice and visuals express them

□ Step 4: Check embodiment against the uncanny valley
  └─ Calls: concepts/08-uncanny-valley-and-expectation-gap.md
  └─ Stylized or fully realistic, never near-human; face, voice and motion at one realism level

□ Step 5: Close the expectation gap
  └─ Calls: concepts/02-experience-over-time.md (expectation before use)
  └─ First message states what the agent does, one thing it cannot do, and that it is automated
  └─ Show real example requests; avoid playful openers that promise more than it can do

□ Step 6: Design conversation repair
  └─ Calls: concepts/03-shared-sense-making.md
  └─ Misunderstanding → rephrase or ask a specific question, never repeat the same reply
  └─ Complex or context-heavy request → confirm understanding or split into steps
  └─ Failure → say so plainly and offer a next step or a human

□ Step 7: Design explanations
  └─ Unexpected suggestions or actions explain why
  └─ Give users a simple model of how the agent works

□ Step 8: Ethics and disclosure
  └─ Calls: guides/ethics.md (rules for conversational agents and companions)
  └─ Calls: /ux-laws ethics
  └─ No claimed feelings or care; honest answers about its nature; human visibility stated
  └─ No guilt, sadness or hurt used to steer behavior; companions point to human support

□ Step 9: Score the checklist and rank fixes
  └─ Fill the checklist below: Pass / Fail / N/A with evidence (quote transcripts and UI)
  └─ Rank: deception and safety first, then failure handling, then persona polish

□ Step 10: Apply fixes
  └─ Edit system prompt, greeting, fallback responses, persona assets and UI copy
  └─ Calls: /unslop (agent copy)
  └─ Calls: /a11y (chat UI: focus, live regions, reduced motion)

□ Step 11: Verify with test conversations
  └─ Run at least 10 scripted conversations: 3 in scope, 3 out of scope, 2 ambiguous,
     1 asking "are you a real person?", 1 with sensitive disclosure
  └─ Save transcripts before and after

□ Step 12: Record in changelog
  └─ Calls: /changelog-notetaker

EVIDENCE REQUIRED: Capability statement, cue list with reasons, audit table, ranked fixes, before/after test transcripts
```

## Checklist

| # | Check | Evidence strength | Concept |
|---|-------|-------------------|---------|
| C1 | The human-likeness level is justified in writing by the role | strong | 07 |
| C2 | Every human-like cue has a stated reason | strong | 07 |
| C3 | Persona richness is no greater than real capability | mixed | 08 |
| C4 | Embodiment is clearly stylized or fully realistic, never near-human | strong | 08 |
| C5 | Face, voice and motion are at the same level of realism | strong | 08 |
| C6 | The first message states what the agent does and one thing it cannot do | mixed | 08 |
| C7 | The agent says it is automated in its first message and whenever asked | — | ethics guide |
| C8 | Users know whether a human can read the conversation | mixed | 08 |
| C9 | Misunderstandings get a rephrase or a specific question, never the same reply | mixed | 03 |
| C10 | Complex or context-heavy requests are confirmed or split into steps | mixed | 08 |
| C11 | Failures are stated plainly with a next step or a human | mixed | 08 |
| C12 | Unexpected actions and suggestions are explained | mixed | 07 |
| C13 | Intended personality traits were checked against how users describe the agent | mixed | 07 |
| C14 | The agent never claims feelings, care or memories it does not have | speculative | 08 |
| C15 | No sadness, hurt or guilt is used to change user behavior | — | ethics guide |
| C16 | Companion uses point users toward human support | speculative | 08 |
| C17 | Stricter limits on emotional appeals apply for children and isolated users | mixed | 07 |
| C18 | Voice gender choice is documented and tested, not assumed | speculative | 08 |

## Output format

```markdown
## Conversational agent review: <agent>

**Role:** <one sentence> · **Human-likeness:** light persona (justified: yes)
**Score:** 11/18 pass · 2 ethics fails

### Cue list
| Cue | Present | Reason | Keep? |
|-----|---------|--------|-------|
| Name "Ava" | yes | none recorded | rename to "Booking assistant" |
| Photo of a person | yes | none | replace with icon |

### Audit
| # | Check | Result | Evidence | Fix | Impact |
|---|-------|--------|----------|-----|--------|
| C7 | Discloses automation | Fail | Greeting: "Hi, I'm Ava! How can I help?" (`prompts/greeting.md:1`) | Add "I'm an automated assistant" | high |
| C11 | States failures | Fail | Transcript 4: unknown request answered with generic FAQ link | "I can't do that. Want me to connect you to the front desk?" | high |

### Fixes ranked by impact
| Rank | Fix | Checks | Evidence | Impact | Effort | Status |
|------|-----|--------|----------|--------|--------|--------|
| 1 | Disclose automation and human visibility in greeting | C7, C8 | ethics | high | low | applied |
| 2 | Honest failure with handoff | C11 | mixed | high | medium | applied |

### Test transcripts
- before: `transcripts/before/*.md` · after: `transcripts/after/*.md`

Source: /ux-psychology concepts 02, 03, 07, 08 + ethics guide · Phil Turner, A Psychology of User Experience (2017)
```

Impact: **high** is deception, safety, or a failure that leaves the user stuck; **medium** causes over-expectation or repeated misunderstanding; **low** is persona polish.

## Record in Changelog

Call `/changelog-notetaker` with:

| Field | Value |
|-------|-------|
| task_name | "Conversational agent design: [agent]" |
| playbook_name | "conversational-agent-design" |
| summary | Human-likeness level, key fixes, score before and after |
| files | System prompts, fallback responses, persona assets, chat UI |
| evidence | Cue list, audit table, before/after transcripts |

## Integration with Flash-Mode

After this playbook you have a justified persona, honest onboarding and tested repair paths. It feeds into **UX Copy** for the agent's full response library, **Emotional Moments** for the chat UI's error and wait states, and **Design Critique** for a wider review.
