# Feelings and mood

> Source: Phil Turner, *A Psychology of User Experience: Involvement, Affect and Aesthetics* (Springer, 2017), ch. 4, §4.5–4.6 · Original research: William James, "What is an Emotion?" (1884); Fritz Strack et al., facial feedback study (1988); Antonio Damasio, somatic marker hypothesis, *Descartes' Error* (1994); Giovanna Colombetti, *The Feeling Body* (2014); Richard Coyne, *Mood and Mobility* (2016)

**Evidence:** mixed. Facial feedback and bodily feelings have experimental support, the somatic marker hypothesis has support the book calls narrowly based, and the account of mood in digital products is argument rather than measurement.

## The rule

Emotions are brief reactions to an event; moods are the lasting backdrop that colors how every event is read. Design for both.

## Why it works

Feelings are partly bodily: James argued that the felt body is the emotion, and Strack showed that holding a smile made cartoons seem funnier. Damasio proposed that past outcomes leave gut feelings that steer later choices away from what hurt before, so a product that once caused a bad moment is avoided without a reason being given. Mood is different from emotion: it lasts, it is often shared, and it decides what we notice. Coyne argues that digital products can create, carry and change moods, for example a calm, capable tone or a restless, anxious one.

## Use it when

- Designing errors, failures, waits, data loss and recovery
- Writing system messages, notifications and confirmation copy
- Choosing tone, color temperature, motion and sound for the whole product
- A product people "avoid without knowing why", or a single bad incident that users still mention

## How to apply

- [ ] List the emotional moments in the flow (first success, first error, waiting, loss, completion) and design each one on purpose.
- [ ] Make the most painful moment the best-handled one: after an error or loss, say what happened, what was kept, and the next step, in calm, specific words.
- [ ] Never let a bad moment end the session. Every error state offers a way forward on the same screen.
- [ ] Set one product-wide mood (for example calm and capable) and check that color, motion, sound, copy and notification frequency all serve it.
- [ ] Remove stimuli that create alarm without need: red for non-errors, shaking animations, urgent badges on low-priority items.
- [ ] Track repeat avoidance: features people stop using after one failure are signs of a learned bad feeling. Fix the failure, then re-introduce the feature.

## Watch out

- Do not engineer mood to push decisions against the user's interest, such as manufactured urgency or anxiety at checkout. See `guides/ethics.md`.
- Cheerful copy on a serious failure feels dismissive. Match the tone to the stakes.
- Mood is shared and contagious on social products; one hostile thread can set the mood of a whole space.

## Review questions

- Is every error, wait and loss state designed, with a next step on the same screen?
- Does the copy in failure states state what happened and what to do, without jokes or exclamation marks?
- Can you name the product's intended mood, and do color, motion and notifications support it?
- Is red or urgent motion used only for real problems?

## Example

**Before:** A photo upload fails with a red toast, "Something went wrong!", which disappears after two seconds. The user does not know which photos were saved.
**After:** The failed items stay in place with a muted warning icon and the line "3 of 20 photos did not upload. Your other photos are saved." A "Retry 3" button sits beside them.

## Related concepts

- [Emotions in use](10-emotions-in-use.md): emotion that comes from the activity itself
- [First impressions](11-first-impressions.md): mood changes how strong the halo effect is
- [Being-with](06-being-with.md): breakdowns are where emotions surface
