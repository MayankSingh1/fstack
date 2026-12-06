# Doherty Threshold

> Source: Jon Yablonski, *Laws of UX* (O'Reilly, 2020), ch. 10 · https://lawsofux.com · Original research: Walter J. Doherty & Ahrvind J. Thadani, "The Economic Value of Rapid Response Time" (IBM technical report, 1982)

## The rule

People stay engaged and productive when the system responds in under about 400 milliseconds, so that neither the person nor the computer is left waiting.

## Why it works

Early computing standards allowed 2 seconds per response. IBM researchers found that productivity rose disproportionately once responses came in **under 400 ms**: people stayed in flow instead of waiting. Rough perception bands:

| Response time | How it feels |
|---------------|--------------|
| ~0–100 ms | Instant; feels like direct manipulation |
| 100–300 ms | Slight delay becomes noticeable |
| < 400 ms | Still fluid; flow is kept |
| ~1 s | Attention starts to drift; the user feels the wait |
| ~10 s | Attention is lost; people switch to other tasks |

## Use it when

- Any interaction gives feedback: taps, clicks, toggles, form submits, search
- Pages or screens load data or images
- An operation takes longer than ~400 ms (uploads, processing, AI generation)
- Setting performance budgets with engineering

## How to apply

- [ ] Acknowledge every action within **100 ms**: a pressed state, spinner, or optimistic change. Show the result within **400 ms** where possible.
- [ ] Treat performance as a design feature. Set page-weight and Core Web Vitals budgets: LCP < 2.5 s, INP < 200 ms, CLS < 0.1.
- [ ] **Perceived performance** techniques:
  - **Skeleton screens** shaped like the real layout. They make loading feel faster and prevent layout jumps.
  - **Blur-up / LQIP images:** show a tiny blurred placeholder, then fade in the full image. Reserve the image's dimensions.
  - **Optimistic UI:** show the result immediately (a posted comment, a liked item), sync in the background, and roll back with a clear message if it fails.
- [ ] Use **progress bars** for longer waits. A progress bar reassures people that work is happening, gives them something to watch, and makes the wait feel shorter, even when it isn't perfectly accurate.
- [ ] For waits over **~10 s**, show time remaining and what step is running, and let people leave and come back (with a notification when it's done).
- [ ] Animate loading in a way that fits the brand. Keep it subtle and respect `prefers-reduced-motion`.

## Watch out

- **Too fast can be a problem too.** Instant changes can go unnoticed, can be hard to understand, or can feel untrustworthy for work users expect to be "heavy" (security scans, price searches). A short deliberate delay, with a description of what's being checked, can increase perceived value and trust. Never use fake delays to manipulate people.
- A spinner on a 50 ms action flickers and feels slower. Delay showing loaders by about 300 ms.
- Optimistic UI needs reliable rollback, or users lose trust when an action quietly fails.

## Review questions

- Does every interaction show feedback within 100 ms?
- Are loading states skeletons or progress indicators that match the layout, with no layout shift?
- Do long operations show progress, time remaining, and the current step?
- Is optimistic UI used where it's safe, with clear error recovery?
- Are spinners delayed so fast actions don't flash?

## Example

**Before:** Tapping "Like" waits for the server for about 900 ms before the heart fills in, and a feed shows a blank white page for 2 s while loading.
**After:** The heart fills instantly (optimistic) and reverts with a toast if the server call fails. The feed shows skeleton cards immediately, and images blur up as they load.

## Related laws

- [Peak–End Rule](06-peak-end-rule.md): waiting creates negative peaks; transparency softens them
- [Fitts's Law](02-fitts-law.md): physical speed and system speed together determine total interaction time
- [Aesthetic–Usability Effect](07-aesthetic-usability-effect.md): responsiveness is part of perceived quality
