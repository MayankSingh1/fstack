# Peak–End Rule

> Source: Jon Yablonski, *Laws of UX* (O'Reilly, 2020), ch. 6 · https://lawsofux.com · Original research: Daniel Kahneman, Barbara Fredrickson, Charles Schreiber, Donald Redelmeier, "When More Pain Is Preferred to Less: Adding a Better End" (Psychological Science, 1993)

## The rule

People judge an experience mostly by how they felt at its most intense moment and at its end, not by the average of every moment.

## Why it works

Memory is not a recording. It keeps snapshots of the most emotional moments and the last ones. Kahneman's studies found that people preferred, and were more willing to repeat, a *longer* unpleasant experience if it ended less badly. This is a **cognitive bias** (a memory bias), related to the recency effect. Negative moments are recalled more vividly than positive ones, so one bad peak can define the whole memory.

## Use it when

- Designing completion moments: order placed, payment sent, file uploaded, campaign launched, onboarding finished
- A step is stressful or high-stakes, such as sending, publishing, paying, or deleting
- Users must wait (rides, deliveries, processing) or an error is likely
- Prioritizing which parts of a long journey to polish first

## How to apply

- [ ] Find the emotional peaks with **journey mapping**:
  - **Lens:** the persona, the scenario, and what they expect
  - **Experience:** phases, actions, thoughts, and an emotion line across the timeline
  - **Insights:** opportunities, metrics, and owners
- [ ] At high-stakes moments, add reassurance, such as a clear summary before the final "Send" and an undo window.
- [ ] Make endings feel good: a clear success state, a confirmation of what happened, and the next useful step. Add a moment of delight only where it fits the brand.
- [ ] Soften negative peaks:
  - **Waiting:** show progress and an estimate (operational transparency), give people something to look at, and show steps moving toward the goal.
  - **Errors:** write a humane message, offer a way forward, and add brand personality where appropriate (404 pages, empty states).
- [ ] Spend design effort on peaks and endings first. A forgettable middle step matters less than the final screen.

## Watch out

- This is not permission to neglect the middle. Small frictions can still make people abandon before they reach the end.
- Don't fake a good ending. A cheerful message that hides a failure destroys trust.
- Delight is a garnish. If the core task fails, confetti makes it worse.
- Manipulating memory to cover up harm is unethical. See [the ethics guide](../guides/ethics.md).

## Review questions

- What are the most intense moments in this flow, and are they designed deliberately?
- Does the flow end with a clear, positive confirmation and a next step?
- Are waits and errors handled with transparency and a way forward?
- Is there a stressful action without reassurance or undo?

## Example

**Before:** After a 6-step tax filing, the last screen says "Submitted" in plain gray text and shows nothing else.
**After:** The final screen shows a check mark, "Your return is filed," the expected refund date, a downloadable receipt, and "We'll email you when it's accepted."

## Related laws

- [Doherty Threshold](10-doherty-threshold.md): long waits create negative peaks
- [Aesthetic–Usability Effect](07-aesthetic-usability-effect.md): polished key moments shape how the whole product is perceived
- [Von Restorff Effect](08-von-restorff-effect.md): distinctive moments are the ones people remember
