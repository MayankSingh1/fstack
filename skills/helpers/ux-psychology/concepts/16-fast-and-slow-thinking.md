# Fast and slow thinking

> Source: Phil Turner, *A Psychology of User Experience: Involvement, Affect and Aesthetics* (Springer, 2017), ch. 6, §6.2 · Original research: Daniel Kahneman, *Thinking, Fast and Slow* (2011); Francisco Varela, Evan Thompson & Eleanor Rosch, *The Embodied Mind* (1991)

**Evidence:** strong. The two modes of thinking are a well established account in cognitive psychology; Turner's claim that UX depends on both is an argument built on it.

## The rule

Most of a product is judged by fast, automatic thinking, and only the hard parts get slow, effortful thought. Design the everyday parts for a glance and support the hard parts with focus.

## Why it works

Kahneman describes fast thinking as automatic and effortless, and slow thinking as deliberate attention given to hard problems. Turner argues that involvement, affect and aesthetics are all forms of cognition in the broad, embodied sense, and that user experience uses both modes: first impressions, feelings and familiar actions run on fast thinking, while comparisons, configuration and recovery from errors need slow thinking. Problems appear when a screen asks for slow thinking at a moment the person is moving fast.

## Use it when

- Deciding what must be understood at a glance versus what deserves explanation
- Designing destructive or costly actions: payments, deletion, publishing, sharing
- Designing comparisons and settings that need careful thought
- A flow where people make quick mistakes they later regret

## How to apply

- [ ] Make routine actions recognizable without reading: consistent placement, familiar icons with labels, the same pattern every time.
- [ ] At high-stakes moments, slow people down on purpose: summarize the consequence in plain words and require a specific confirmation, such as typing a name or choosing the item.
- [ ] Never place a destructive action where a fast, habitual tap lands (for example where "Next" usually sits).
- [ ] For decisions that need thought, give people space and structure: side by side comparison, a short summary, and no timer.
- [ ] Remove fake urgency (countdowns, "only 2 left") from decisions people should think through.

## Watch out

- Adding friction everywhere makes people click through warnings without reading. Reserve deliberate friction for real stakes.
- Exploiting fast thinking (pre-ticked boxes, confusing double negatives) is a dark pattern. See `guides/ethics.md`.

## Review questions

- Can a returning user complete the routine task without reading any instructions?
- Does each destructive or costly action state its consequence and require a deliberate confirmation?
- Is any destructive action placed where a habitual tap would land?
- Are decisions that need thought free of countdowns and scarcity messages?

## Example

**Before:** "Delete project" sits in the same spot as "Save" in a second menu, and both close instantly. Users delete work by accident.
**After:** Delete moves to a separate danger section. Its dialog names the project, lists what will be lost and asks the user to type the project name.

## Related concepts

- [First impressions](11-first-impressions.md): fast thinking decides the first reaction
- [Familiarity](05-familiarity.md): familiar actions move from slow to fast thinking
- [Flow](15-flow.md): absorbed work feels effortless even when demanding
