# Hick's Law

> Source: Jon Yablonski, *Laws of UX* (O'Reilly, 2020), ch. 3 · https://lawsofux.com · Original research: William Edmund Hick (1952) and Ray Hyman (1953), on choice reaction time

## The rule

The more options there are, and the harder they are to tell apart, the longer people take to decide.

## Why it works

Decision time grows logarithmically with the number of equally likely choices:

```
RT = a + b · log₂(n)     n = number of choices; a, b = constants for the task
```

The underlying reason is **cognitive load**. Working memory has a limited number of slots. Every option, label, and visual distraction uses some of that capacity. When the load exceeds what someone can hold, they slow down, miss details, feel overwhelmed, or give up.

## Use it when

- Designing navigation, menus, settings pages, pricing tables, or a list of plan options
- Writing onboarding for a feature-rich product
- A screen has several competing calls to action
- Speed matters: checkout, emergency or alert screens, frequent tasks

## How to apply

- [ ] Remove options that don't help the user's current goal. Hide rare ones behind "More" or an advanced section.
- [ ] Split long or complex tasks into steps (a wizard or multi-step form), so each step asks for one decision.
- [ ] Highlight a recommended option, such as the most popular plan or the default choice, to give people a starting point.
- [ ] Use **progressive disclosure**: show filters and secondary tools only after the user has started the main task, for example after their first search.
- [ ] Use **progressive onboarding**: teach the one core action first, then introduce more features as the user is ready.
- [ ] Use **card sorting** to match navigation to how users group things:
  1. Write each topic on its own card. Avoid repeating the same word across cards, because it biases how people group them.
  2. Ask participants to group the cards, thinking aloud as they go.
  3. Ask them to name each group. These names reveal their vocabulary.
  4. Debrief: ask why they grouped things that way and what was hard.
- [ ] Have one clear primary call to action per screen or section.

## Watch out

- **Don't simplify until things become ambiguous.** If removing labels or options makes it unclear what's possible, you've added load instead of removing it.
- Icons alone are rarely universal. The same icon can mean different things in different products (a heart can mean favorite, like, or save). Pair icons with text labels, especially in navigation.
- Hick's law describes *simple choices among equal options*. When people search for a known item, a long but well-organized list can still be fast.
- Don't hide things users need often just to make the screen look minimal.

## Review questions

- Is there one obvious primary action on this screen?
- Could any options be removed, grouped, or deferred to a later step?
- Is a recommended or default option highlighted where that helps?
- Do new users see only what they need first?
- Does every icon in navigation have a text label, or is it truly universal?

## Example

**Before:** A sign-up page shows 5 plans × 3 billing periods, a feature-comparison grid with 40 rows, and 4 buttons with equal weight.
**After:** It shows 3 plans with "Most popular" on the middle one, a monthly/yearly toggle, the top 5 differences, a "Compare all features" link, and one primary button per plan.

## Related laws

- [Miller's Law](04-millers-law.md): chunking makes many options manageable
- [Tesler's Law](09-teslers-law.md): you can only simplify so far before the complexity moves to the user
- [Jakob's Law](01-jakobs-law.md): familiar patterns lower the cost of each choice
