# From Principles to Laws to Rules

> Source: Jon Yablonski, *Laws of UX* (O'Reilly, 2020), ch. 12 · https://lawsofux.com

Knowing the laws helps only if a team uses them in everyday decisions. This guide turns the laws into shared design principles and concrete rules. Use it with `/ux-laws principles`, or from Phase 3 of the design-system playbook.

---

## 1. Build awareness

- **Make the laws visible.** Put up posters, a wiki page, slide footers, or a pinned channel post, so the vocabulary becomes shared.
- **Hold regular show-and-tells.** Give the team a recurring slot to share a law, a test finding, or a technique. It spreads knowledge cheaply, builds speaking confidence, and creates a learning culture.
- **Cite laws in critiques.** For example: "This pricing page breaks Hick's law: 4 equal CTAs." Use `/ux-laws review`.

---

## 2. Define design principles (workshop)

Design principles are a team's agreed priorities. They let many people make consistent decisions without waiting for a gatekeeper.

| Step | What happens |
|------|--------------|
| 1. **Identify the team** | Invite everyone whose work the principles will affect, plus design leadership and key stakeholders. Wider participation means easier adoption. |
| 2. **Align and define** | Agree what a principle is for, and the criteria a good one must meet (see §3). |
| 3. **Diverge** | Each person writes as many candidate principles as they can, one per sticky note, in a timebox of 10–15 minutes. |
| 4. **Converge** | Share the notes and cluster them into themes. Then **dot-vote**: each person gets 5–10 dots and can stack them on the themes that matter most. |
| 5. **Refine and apply** | Merge overlapping themes, word them clearly, and decide where each one applies. |
| 6. **Circulate and advocate** | Publish them as posters, docs, or wallpapers. The workshop participants champion them inside and outside the team. |

---

## 3. What makes a good principle

| Quality | Test | Bad | Good |
|---------|------|-----|------|
| **Not a truism** | Could anyone disagree with it? | "Design should be intuitive" | "Clarity over abundance of choice" |
| **Answers real questions** | Does it settle an actual debate the team has? Not too specific to one scenario. | "Use blue buttons" | "Familiarity over novelty" |
| **Opinionated** | Does it name what you give up? | "Fast and powerful" | "Speed over configurability" |
| **Memorable** | Can people recall it without looking it up? | A paragraph | A short phrase |

---

## 4. Connect each principle to a law, then to rules

For each principle:
1. Find the law that explains *why* it works.
2. Write 2–3 rules that make it actionable for your product.

### Card format

```markdown
### <Principle>
**Why (law):** <Law name> — <one-line rule, our words>
**To achieve this, we:**
- <rule 1>
- <rule 2>
```

### Example cards (write your own for your product)

```markdown
### Clarity over abundance of choice
**Why (law):** Hick's Law: more options, and options that are harder to tell apart, slow decisions down.
**To achieve this, we:**
- Show at most 3 plans or primary options at once; the rest go behind "See more"
- Mark one option as recommended
- Keep helper text under 80 characters
```

```markdown
### Familiarity over novelty
**Why (law):** Jakob's Law: people expect our product to work like the others they already use.
**To achieve this, we:**
- Use standard patterns from our design system before inventing new ones
- Prototype and test any new interaction pattern before it ships
- Avoid decorative motion that competes with the task
```

Repeat for every principle. The result is a framework that ties each **goal** (the principle) to an **observation** (the law) and to **guidelines** (the rules).

---

## Related

- Design-system principles phase: `skills/playbooks/design/design-system/SKILL.md` (Phase 3) and `references/intake-and-audit.md` §5
- Law index: `../SKILL.md`
