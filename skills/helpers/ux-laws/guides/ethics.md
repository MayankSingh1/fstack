# Ethics: With Power Comes Responsibility

> Source: Jon Yablonski, *Laws of UX* (O'Reilly, 2020), ch. 11 · https://lawsofux.com · Builds on B. F. Skinner's operant-conditioning research (1938, 1957) and Mathur et al., "Dark Patterns at Scale" (2019)

The laws in this skill explain how people think. The same knowledge that makes products easier to use can be used to steer people against their own interests. Use this guide to review a feature for manipulation before it ships, with `/ux-laws ethics <feature>`.

---

## How products shape behavior

Skinner showed that behavior is reinforced by its consequences. The strongest reinforcement comes from rewards delivered on an **unpredictable schedule**. Digital products use the same mechanics, sometimes on purpose and sometimes by accident.

| Technique | How it works | Red flag |
|-----------|--------------|----------|
| **Variable rewards** | Pull-to-refresh, notifications, and feeds sometimes deliver something new, like a slot machine | Unpredictable reward loops on content with no natural end |
| **Infinite loops** | Autoplay and infinite scroll remove the moment where a person would decide to continue | No stopping cue, no "you're all caught up," and autoplay on by default |
| **Social affirmation** | Likes, comments, and follower counts feed the need for approval | Public counts that invite comparison; streaks that punish missed days |
| **Defaults** | Most people never change settings, so the defaults decide for them | Privacy, sharing, or marketing defaults that favor the business |
| **Removing friction** | The easier an action is, the more often people do it | One-tap buying or sharing for actions people may regret |
| **Reciprocity** | People feel obliged to return a favor | "X endorsed you — endorse them back" prompts designed to drive engagement |
| **Dark patterns** | Interfaces designed to trick people | Fake scarcity ("Only 2 left!"), fake urgency, hidden costs, confirmshaming, cancellation that's hard to find, pre-ticked boxes |

---

## Review checklist

Answer each question for the feature under review. Any "yes" needs a clear justification, or a change.

- [ ] Does it use unpredictable rewards to bring people back without giving them new value?
- [ ] Does it remove natural stopping points (autoplay, endless feed) without letting the user control them?
- [ ] Do any defaults share data, opt people into marketing, or spend money unless the user acts?
- [ ] Is an action the business wants easier than its opposite? Compare subscribing with cancelling, and accepting with declining.
- [ ] Does any message rely on false scarcity or urgency, guilt, or social pressure?
- [ ] Is any cost, condition, or consequence revealed only after the user commits?
- [ ] Would we be comfortable if users saw exactly how and why this was designed?
- [ ] Is success measured by whether users reach *their* goal, or only by time on site, DAU, or conversion?

---

## Practices for responsible design

1. **Design beyond the happy path.** Define the minimum viable product (MVP) around edge cases and vulnerable users first, not only the ideal flow. Ask: who could this hurt, and how would it be misused?
2. **Diversify the team and the thinking.** Teams with varied genders, backgrounds, ages, and abilities catch more blind spots. Include personas beyond the core MVP segment.
3. **Look beyond the numbers.** Analytics show *what* people do, not *why*, or how the product affects their lives. Pair metrics with qualitative research: talk to users.
4. **Take ownership.** Unintended harm is still harm. Treat a design's ethical impact as part of its quality, the same as accessibility and performance.

---

## Related

- No-dark-patterns rule in the design system: `skills/playbooks/design/design-system/references/patterns-and-templates.md`
- [Peak–End Rule](../laws/06-peak-end-rule.md), [Von Restorff Effect](../laws/08-von-restorff-effect.md), [Tesler's Law](../laws/09-teslers-law.md): each can be misused to manipulate. Check against this guide.
