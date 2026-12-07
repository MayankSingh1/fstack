# Flow

> Source: Phil Turner, *A Psychology of User Experience: Involvement, Affect and Aesthetics* (Springer, 2017), ch. 6, §6.1 · Original research: Mihaly Csikszentmihalyi, *Flow* (1990) and "Toward a psychology of optimal experience" (2014); Judith LeFevre / Donner & Csikszentmihalyi, flow at work (1992); Marc Hassenzahl, "User experience (UX): towards an experiential perspective" (2008)

**Evidence:** strong. Flow is a well studied state with consistent conditions across many activities; the book notes it is rarely used in UX outside games, e-learning and commerce.

## The rule

People lose themselves in a task when the goal is clear, feedback is immediate, the challenge matches their skill and they feel able to finish. Remove anything that breaks one of those conditions.

## Why it works

Csikszentmihalyi describes flow as deep concentration in which self-awareness fades, action and awareness merge, and the activity becomes rewarding in itself. It appears when challenge and skill are in balance: too easy leads to boredom, too hard leads to anxiety. Three conditions recur: clear goals with immediate feedback, a balance between challenge and skill, and confidence that the task can be completed. Flow is common at work, not only in play, which makes it relevant to tools as well as games.

## Use it when

- Designing tools for long, focused work: writing, coding, design, analysis, editing
- A flow has frequent interruptions: modals, confirmations, slow saves, context switches
- Onboarding and difficulty curves in learning products and games
- Users report a product feels tedious (too easy) or stressful (too hard)

## How to apply

- [ ] Keep the current goal visible while the person works, for example the task title or the current step.
- [ ] Respond to every action immediately. Keep feedback under about 400 ms, show progress for longer work, and never block input while saving.
- [ ] Remove interruptions from the core task: no modal prompts, upsells, tips or notifications while the person is mid-task. Defer them to a natural pause.
- [ ] Offer levels of control: simple defaults for new users, shortcuts and advanced options for experts, so challenge can grow with skill.
- [ ] Make undo cheap and visible. Confidence to act depends on knowing mistakes are recoverable.
- [ ] Let people stay in one place: inline editing over separate pages, panels over new windows.

## Watch out

- Flow in a feed or game can be turned into compulsive use. Flow should serve the person's own goal. See `guides/ethics.md`.
- Do not hide important warnings to protect flow. Show them inline instead of in a modal.
- Flow cannot be forced on a task the person does not care about; it needs a goal they hold.

## Review questions

- Is the person's current goal or step visible while they work?
- Does every action get feedback within about 400 ms, without blocking further input?
- Is the core task free of modals, upsells and tips that appear mid-task?
- Is there a path for experts (shortcuts, bulk actions, advanced settings) as well as a simple default?
- Can every common action be undone?

## Example

**Before:** A slide editor saves on every change with a full-screen spinner and shows a "Did you know?" tip each time a new slide is added.
**After:** Saves happen in the background with a small "Saved" label, tips move to a help panel the user opens, and every action has a keyboard shortcut shown in its tooltip.

## Related concepts

- [Emotions in use](10-emotions-in-use.md): goals, rules and feedback also drive enjoyment
- [Being-with](06-being-with.md): in flow the tool disappears from attention
- [Fast and slow thinking](16-fast-and-slow-thinking.md): flow is sustained slow thinking that feels effortless
