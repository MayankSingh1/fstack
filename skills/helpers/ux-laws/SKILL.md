---
name: ux-laws
description: "Apply the Laws of UX (by Jon Yablonski) to explain, review, or decide design work. Use for 'UX laws', 'psychology behind this design', 'why does this feel hard', 'too many options', 'touch target size', 'familiar patterns', 'chunking', 'forgiving input', 'first/last impression', 'looks good but hard to use', 'complexity', 'loading feels slow', 'dark patterns', 'ethics', 'design principles', or a law by name: Jakob, Fitts, Hick, Miller, Postel, Peak–End, Aesthetic–Usability, Von Restorff, Tesler, Doherty."
disable-model-invocation: true
---

# /ux-laws

Psychology-backed rules for designing interfaces that fit how people actually think and behave. Use them to explain a design choice, review a screen with evidence, or pick the right principle for a decision.

> **Credit:** The laws and their framing come from **Jon Yablonski's _Laws of UX: Using Psychology to Design Better Products & Services_** (O'Reilly Media, 2020) and **https://lawsofux.com**. The files in this skill are short working summaries, written in our own words for AI-assisted design work. They are not a substitute for the book; read it for the full explanations, research, and examples. Each law also credits the researchers who first described it.

## How to invoke

```
/ux-laws explain hick                       # explain one law, with how to apply it
/ux-laws review <screen | flow | Figma link | component>
/ux-laws which <decision>                   # which laws apply to this choice?
/ux-laws ethics <feature>                   # manipulation / dark-pattern review
/ux-laws principles                         # turn team values into law-backed rules
```

## Law index

Read this table first. Open a law file only when that law is relevant.

| # | Law | The rule (short) | Reach for it when… | File |
|---|-----|------------------|--------------------|------|
| 1 | Jakob's Law | People expect your product to work like the ones they already use | Placing standard elements, redesigning familiar screens | `laws/01-jakobs-law.md` |
| 2 | Fitts's Law | Far and small targets are slow and error-prone | Sizing and spacing tap targets, thumb reach | `laws/02-fitts-law.md` |
| 3 | Hick's Law | More and harder choices mean slower decisions | Menus, pricing, onboarding, competing CTAs | `laws/03-hicks-law.md` |
| 4 | Miller's Law | Working memory is small, so chunk content | Long numbers, walls of text, big forms and settings | `laws/04-millers-law.md` |
| 5 | Postel's Law | Strict in output, forgiving in input | Forms, input formats, devices, i18n, accessibility | `laws/05-postels-law.md` |
| 6 | Peak–End Rule | Experiences are judged by their peak and their end | Success screens, stressful steps, waits, errors | `laws/06-peak-end-rule.md` |
| 7 | Aesthetic–Usability Effect | Attractive design feels easier to use and hides problems | Visual polish, first impressions, reading test results | `laws/07-aesthetic-usability-effect.md` |
| 8 | Von Restorff Effect | The item that differs is the one noticed and remembered | Primary CTA, highlights, warnings, emphasis | `laws/08-von-restorff-effect.md` |
| 9 | Tesler's Law | Some complexity can't be removed; the system or the user carries it | Prefill, defaults, autocomplete, "keep it simple" debates | `laws/09-teslers-law.md` |
| 10 | Doherty Threshold | Respond in under ~400 ms to keep people in flow | Feedback, loading states, performance budgets | `laws/10-doherty-threshold.md` |

**Guides:**

| Guide | Use for | File |
|-------|---------|------|
| Ethics | Reviewing manipulation, dark patterns, and behavior-shaping features | `guides/ethics.md` |
| Principles → Laws → Rules | Running a design-principles workshop, writing law-backed rules | `guides/principles-to-rules.md` |

---

## Process

### `explain <law>`
1. Open the law file.
2. Give the rule, why it works, and 3–5 "how to apply" points that fit the user's context.
3. End with one example taken from *their* product, if known.

### `review <target>`
1. Understand the target: a screenshot, Figma frame, URL, or code. Use `/how-ui` for code.
2. Scan the **Reach for it when…** column above and pick the laws that apply. Usually 3–6; never force all ten.
3. For each chosen law, open its file and answer its **Review questions** against the target.
4. Always run the [ethics checklist](guides/ethics.md) if the target involves engagement, defaults, pricing, sign-up, or cancellation.
5. Report using the output format below.

### `which <decision>`
1. Restate the decision in one line.
2. List the 1–3 most relevant laws, saying what each one suggests.
3. Flag any tension between them (see below) and recommend a direction.

### `ethics <feature>`
Run every item in `guides/ethics.md` and report with the same output format.

### `principles`
Follow `guides/principles-to-rules.md`. The output is a set of principle cards (principle → law → rules).

---

## Output format for reviews

```markdown
## UX laws review: <target>

### Act on
- **[Fitts's Law] Accept/Decline buttons too close** — `Invitation card` — 28px targets, 4px apart; easy to mis-tap.
  Fix: 48px buttons, 12px gap, Decline as secondary.

### Consider
- **[Hick's Law] Four equal CTAs on pricing** — `Pricing` — no recommended plan.
  Fix: highlight one plan (also Von Restorff), reduce to one primary CTA per card.

### Noted (meets the law)
- [Doherty Threshold] Skeleton loaders on feed; no layout shift.

Laws applied: Fitts, Hick, Von Restorff, Doherty · Source: Laws of UX (Jon Yablonski)
```

Severity uses the `/critique` vocabulary:
- **Act on:** blocks the task or causes errors
- **Consider:** adds friction
- **Noted:** done well

---

## Laws in tension

| Tension | Resolution |
|---------|------------|
| **Jakob vs. innovation** | Default to convention. Depart only with a stated user benefit and test evidence. |
| **Hick / Tesler vs. oversimplifying** | Cut choices, but never into ambiguity. Keep labels on icons, and keep needed controls reachable. |
| **Miller ≠ "max 7 items"** | Chunking is about organization. Visible, well-grouped long menus are fine. |
| **Aesthetic–Usability vs. testing** | Polish raises tolerance *and* hides problems. Measure behavior, not opinions. |
| **Doherty: faster isn't always better** | Instant results can go unnoticed or feel untrustworthy. Add a short, honest delay with an explanation when it builds trust. |
| **Von Restorff vs. everything highlighted** | One standout per view. If everything is emphasized, nothing is. |
| **Peak–End / Von Restorff / defaults vs. ethics** | Using these to benefit the business against the user's interest is manipulation. See `guides/ethics.md`. |

---

## Adding a new law

1. Copy `laws/_TEMPLATE.md` to `laws/NN-law-name.md`, numbered by book chapter or the next free number.
2. Fill **every** section in your own words. Credit Jon Yablonski and the original researcher in the `> Source:` line.
3. Add a row to the **Law index** table above.
4. Run `./validate.sh`. It checks that each law file has all sections, has the credit line, and is listed in the index.

---

## Credits

- **Laws of UX** © Jon Yablonski: *Laws of UX: Using Psychology to Design Better Products & Services* (O'Reilly Media, 2020) and https://lawsofux.com. Please buy the book and visit the site; this skill only summarizes and applies the ideas.
- Original research is credited in each law file: Jakob Nielsen, Paul Fitts, William Hick & Ray Hyman, George Miller, Jon Postel, Daniel Kahneman et al., Masaaki Kurosu & Kaori Kashimura, Hedwig von Restorff, Larry Tesler, Walter Doherty & Ahrvind Thadani.
