---
name: ux-psychology
description: "Apply the psychology of user experience (Phil Turner's involvement, affect and aesthetics framework) to explain, audit and fix design work. Use for 'UX psychology', 'how will this feel', 'first impression', 'halo effect', 'emotional design', 'error or empty state feels bad', 'mood', 'delight', 'attachment', 'personalization', 'retention without dark patterns', 'flow state', 'interruptions', 'chatbot persona', 'assistant personality', 'too human', 'uncanny valley', 'should the bot have a name', 'idle scrolling', 'feed design', 'familiar or intuitive', or a concept by name."
disable-model-invocation: true
---

# /ux-psychology

A working framework for how people experience technology: how they get involved with it, what they feel, and how it looks and feels to the senses. Use it to explain a design choice, audit a screen or flow with evidence, apply fixes, or route to the focused playbook for the situation.

> **Credit:** The framework and findings come from **Phil Turner, _A Psychology of User Experience: Involvement, Affect and Aesthetics_** (Springer, Human–Computer Interaction Series, 2017). The files in this skill are short working summaries in our own words, written for AI-assisted design work. The book mostly describes and argues; the rules here are design implications we drew from its findings, and each carries the book's own view of how strong the evidence is. Read the book for the full arguments and research. Each concept file also credits the original researchers.

## How to invoke

```
/ux-psychology explain <concept>              # explain one concept and how to apply it
/ux-psychology review <screen | flow | URL | code>   # full audit across all three parts, then fixes
/ux-psychology which <situation>              # which concepts apply right now?
/ux-psychology route <situation>              # send to the focused playbook
/ux-psychology ethics <feature>               # manipulation review for engagement, attachment, personas
```

---

## The framework

User experience is a **relationship** with technology, made of three parts:

| Part | Question it asks | Concepts |
|------|------------------|----------|
| **Involvement** | How does this fit into people's lives, devices, habits and identity? | 01–08 |
| **Affect** | What do people feel about it, and while using it? | 09–12 |
| **Aesthetics** | How does it look, sound and feel to the senses and the body? | 13–14 |

All three run on **two modes of thinking**: fast, automatic judgments (first impressions, feelings, familiar actions) and slow, deliberate thought (comparisons, settings, recovery). People use products in **three ways**: to get things done, to enjoy themselves, and to kill time. Concepts 15–17 cover these.

**Evidence labels.** Every concept carries one: **strong** (well replicated), **mixed** (supported but contested or small studies) or **speculative** (argument or the author's proposal). Act on strong findings, weigh mixed ones, and test speculative ones with your own users.

---

## When this happens → apply this

The trigger layer. Find the situation, open the file, run its **How to apply** list.

| When this happens | Apply | File |
|-------------------|-------|------|
| A landing page, onboarding, first launch or store screen is being built | First impressions, then aesthetics and usability | `concepts/11-first-impressions.md`, `concepts/13-aesthetics-and-usability.md` |
| A marketing page or ad promises features | Check the promise against the first session | `concepts/02-experience-over-time.md` |
| A layout feels busy or the main action is hard to find | Gestalt grouping, contrast and isolation | `concepts/14-embodied-aesthetics-and-gestalt.md` |
| An error, failure, wait or data loss state is being designed | Feelings and mood | `concepts/12-feelings-and-mood.md` |
| System messages, confirmations or notifications are being written | Shared sense-making | `concepts/03-shared-sense-making.md` |
| A user repeats a failed action or gets stuck | Repair the exchange | `concepts/03-shared-sense-making.md` |
| Points, badges, streaks or progress are being added | Emotions in use, then the ethics guide | `concepts/10-emotions-in-use.md`, `guides/ethics.md` |
| A focused-work tool has interruptions, slow saves or modals | Flow | `concepts/15-flow.md` |
| A destructive, costly or irreversible action is being designed | Fast and slow thinking | `concepts/16-fast-and-slow-thinking.md` |
| A new interaction pattern is proposed, or someone calls a design "intuitive" | Familiarity | `concepts/05-familiarity.md` |
| A product depends on other devices, accounts or connectivity | Being-with | `concepts/06-being-with.md` |
| Users customize, repurpose or work around the product | Appropriation | `concepts/04-appropriation.md` |
| A redesign, migration or update touches user settings or history | Appropriation and attachment | `concepts/04-appropriation.md`, `concepts/09-attachment-and-enchantment.md` |
| Retention, loyalty or "make people love it" is the goal | Attachment and enchantment, then the ethics guide | `concepts/09-attachment-and-enchantment.md`, `guides/ethics.md` |
| A chatbot or assistant is being named, voiced or given an avatar | Anthropomorphism | `concepts/07-anthropomorphism.md` |
| An agent looks or sounds nearly human, or users over-expect it | Uncanny valley and the expectation gap | `concepts/08-uncanny-valley-and-expectation-gap.md` |
| A feed, home screen or browse surface is being designed | Killing time, then the ethics guide | `concepts/17-killing-time.md`, `guides/ethics.md` |
| Writing goals or success metrics for a feature | UX as a relationship | `concepts/01-ux-as-relationship.md` |
| Planning UX research or comparing variants with ratings | Experience over time | `concepts/02-experience-over-time.md` |

---

## Concept index

Read this table first. Open a concept file only when it applies.

| # | Concept | The rule (short) | Reach for it when… | Evidence | File |
|---|---------|------------------|--------------------|----------|------|
| 1 | UX as a relationship | Set involvement, affect and aesthetic goals, not only task metrics | Writing goals, broad reviews | speculative | `concepts/01-ux-as-relationship.md` |
| 2 | Experience over time | Design and measure expectation, moment, session and memory | Marketing promises, bounded flows, research plans | speculative | `concepts/02-experience-over-time.md` |
| 3 | Shared sense-making | People treat any system as a social partner; be polite and repair | System messages, errors, persona voice | mixed | `concepts/03-shared-sense-making.md` |
| 4 | Appropriation | People make products their own; make room and protect it | Customization, updates, workarounds | mixed | `concepts/04-appropriation.md` |
| 5 | Familiarity | Intuitive means familiar; name the reference | New patterns, low-tech audiences | strong | `concepts/05-familiarity.md` |
| 6 | Being-with | Design for the real setting and for breakdowns | Context of use, dependencies, offline | mixed | `concepts/06-being-with.md` |
| 7 | Anthropomorphism | People give agents minds anyway; choose each human cue on purpose | Bot name, voice, avatar, personality | strong | `concepts/07-anthropomorphism.md` |
| 8 | Uncanny valley and expectation gap | Near-human or overselling agents disappoint; be stylized and honest | Avatars, assistant onboarding, disclosure | strong | `concepts/08-uncanny-valley-and-expectation-gap.md` |
| 9 | Attachment and enchantment | Attachment comes from self and discovery, not compulsion | Retention, personalization, product personality | mixed | `concepts/09-attachment-and-enchantment.md` |
| 10 | Emotions in use | Feelings during use come from goals, rules, feedback and choice | Core loops, progress, gamification | mixed | `concepts/10-emotions-in-use.md` |
| 11 | First impressions | Appeal is judged in a fraction of a second and colors everything after | Landing pages, onboarding, first launch | strong | `concepts/11-first-impressions.md` |
| 12 | Feelings and mood | Design the painful moments and the product's overall mood | Errors, waits, loss, tone | mixed | `concepts/12-feelings-and-mood.md` |
| 13 | Aesthetics and usability | Attractive designs feel easier; measure looks and function apart | Polish, value proposition, evaluation | mixed | `concepts/13-aesthetics-and-usability.md` |
| 14 | Embodied aesthetics and Gestalt | People see groups first and feel interactions through the body | Layout, contrast, motion, haptics | mixed | `concepts/14-embodied-aesthetics-and-gestalt.md` |
| 15 | Flow | Clear goal, instant feedback, matched challenge, no interruptions | Focused-work tools, difficulty curves | strong | `concepts/15-flow.md` |
| 16 | Fast and slow thinking | Make routine things glanceable and costly things deliberate | Destructive actions, decisions, defaults | strong | `concepts/16-fast-and-slow-thinking.md` |
| 17 | Killing time | Give idle use an honest mode with a natural end | Feeds, browse, home screens | speculative | `concepts/17-killing-time.md` |

**Checklist and guides:**

| File | Use for |
|------|---------|
| `checklists/full-audit.md` | The full pass/fail audit across all three parts, with evidence labels |
| `guides/ethics.md` | Manipulation review for attachment, emotion, personas, flow and idle use |

---

## Focused playbooks

For a whole situation rather than a single concept, route to a playbook. Each runs an audit, ranks fixes by impact, applies them in code, and records the change.

| Situation | Playbook |
|-----------|----------|
| Landing page, onboarding, first launch, store page, empty first state | `/first-impression-audit` |
| Errors, waits, success, data loss, empty states, notifications | `/emotional-moments` |
| Chatbot, voice assistant, AI agent persona or conversation flow | `/conversational-agent-design` |
| Retention, repeat use, personalization, redesigns that touch existing users | `/long-term-experience` |

---

## Process

### `explain <concept>`
1. Open the concept file.
2. Give the rule, why it works, and 3–5 **How to apply** points that fit the user's context.
3. State the evidence label in plain words.
4. End with one example from *their* product, if known.

### `review <target>`
1. Understand the target: a screenshot, Figma frame, URL or code. For code, read the components and run the app if possible (`/how-ui`).
2. Use the trigger table and the **Reach for it when…** column to pick the concepts that apply. Usually 4–8; never force all seventeen.
3. For each chosen concept, open its file and answer its **Review questions** against the target, with evidence (file and line, screenshot, or quoted UI text).
4. Run the matching rows of `checklists/full-audit.md` and record pass, fail or N/A for each.
5. Always run `guides/ethics.md` if the target involves engagement, retention, personas, feeds, or emotional copy.
6. Report using the output format below, with fixes ranked by impact.
7. If the target is code and the user wants fixes applied: apply them in order of impact, take before and after screenshots, run `/a11y` on any changed UI, then run `/changelog-notetaker`.

### `which <situation>`
1. Restate the situation in one line.
2. List the 1–3 most relevant concepts with what each one suggests and its evidence label.
3. Flag any tension (see below) and recommend a direction.

### `route <situation>`
1. Match the situation to the **Focused playbooks** table.
2. Hand off to that playbook. If none fits, run `review`.

### `ethics <feature>`
Run every item in `guides/ethics.md` and report with the same output format. Also run `/ux-laws ethics` for general dark patterns.

---

## Output format for reviews

```markdown
## UX psychology review: <target>

**Framework coverage:** Involvement 9/12 · Affect 6/9 · Aesthetics 5/8 · Thinking and use 7/9

### Act on
- **[First impressions · strong] Hero shows a feature list, not what the product is** — `Hero.astro:12` — the first viewport has 6 bullet points and no single headline benefit.
  Fix: one headline stating the main benefit, one supporting line, one primary button. Impact: high.

### Consider
- **[Feelings and mood · mixed] Upload error disappears after 2 s** — `UploadToast.tsx:40` — the user cannot see which files failed.
  Fix: keep failed items in place with a retry action. Impact: medium.

### Noted (meets the concept)
- [Flow · strong] Saves run in the background with a "Saved" label; no blocking spinner.

### Fixes ranked by impact
| # | Fix | Concept | Evidence | Impact | Effort | Status |
|---|-----|---------|----------|--------|--------|--------|
| 1 | Replace feature list with one benefit headline | First impressions | strong | high | low | applied |
| 2 | Persistent upload errors with retry | Feelings and mood | mixed | medium | medium | proposed |

Concepts applied: 11, 12, 13, 15 · Source: Phil Turner, *A Psychology of User Experience* (2017)
```

Severity uses the `/critique` vocabulary:
- **Act on:** blocks the task, breaks trust, or fails a strong-evidence or ethics check
- **Consider:** adds friction or fails a mixed or speculative check
- **Noted:** done well

**Impact** ranks fixes: *high* (affects first impression, trust, data or every session), *medium* (affects a common flow), *low* (polish or rare paths). Sort by impact, then by evidence strength, then by lowest effort.

---

## Concepts in tension

| Tension | Resolution |
|---------|------------|
| **Familiarity vs. a distinct first impression** | Keep structure and controls familiar; put distinctiveness in visuals, voice and one expressive element. |
| **Flow vs. deliberate pauses** | Protect flow for routine work. Add friction only where the action is costly or irreversible. |
| **Attachment vs. freedom to leave** | Build attachment through value people keep (history, identity), never through lock-in or loss threats. |
| **Personality vs. honest scope** | Keep the persona no richer than the capability. When in doubt, make it more neutral. |
| **Aesthetics vs. usability measurement** | Beauty raises perceived ease, not real ease. Measure both separately. |
| **Emotion in use vs. gamification** | Add the missing goal, feedback or choice, not points. Rewards with no user goal are noise or manipulation. |
| **Killing time vs. time-spent metrics** | Optimize idle surfaces for satisfaction and a clean exit, not for minutes. |
| **Any concept vs. ethics** | Using these ideas against the user's interest is manipulation. See `guides/ethics.md`. |

---

## Related skills

- `/ux-laws` for interface laws (Fitts, Hick, Jakob, Peak–End, Doherty). Several overlap: Aesthetic–Usability ↔ 13, Doherty ↔ 15, Jakob ↔ 05, Peak–End ↔ 02 and 12.
- `/critique` for a general design review; it can call this skill for the psychology perspective.
- `/a11y` after any visual or motion fix.
- `/unslop` for copy changes.

---

## Adding a new concept

1. Copy `concepts/_TEMPLATE.md` to `concepts/NN-concept-name.md` with the next free number.
2. Fill **every** section in your own words. Credit Phil Turner and the original researchers in the `> Source:` line, and set the **Evidence:** label from the book's own assessment.
3. Add a row to the **Concept index** table above, and a row to the trigger table if it has a clear trigger.
4. Add its checks to `checklists/full-audit.md`.
5. Run `./validate.sh`. It checks that each concept file has all sections, the credit line and an evidence label, and is listed in the index.

---

## Credits

- **A Psychology of User Experience: Involvement, Affect and Aesthetics** © Phil Turner, Springer International Publishing, 2017 (Human–Computer Interaction Series). Please read the book; this skill only summarizes and applies its ideas, in our own words, with no quotations.
- Original research is credited in each concept file, including: John Dewey, Martin Heidegger, Clifford Nass and Byron Reeves, Paul Dourish, Jan Blom and Andrew Monk, Alethea Blackler, Bonnie Nardi and Vicki O'Day, Nicholas Epley, Masahiro Mori, Sherry Turkle, Ewa Luger and Abigail Sellen, John Bowlby, Jane McGonigal, Gitte Lindgaard, Robert Zajonc, William James, Antonio Damasio, Masaaki Kurosu and Kaori Kashimura, Noam Tractinsky, Donald Norman, Marc Hassenzahl, Kurt Koffka, V.S. Ramachandran, Mihaly Csikszentmihalyi, Daniel Kahneman and Marcus Raichle.
