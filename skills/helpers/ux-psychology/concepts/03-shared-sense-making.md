# Shared sense-making

> Source: Phil Turner, *A Psychology of User Experience: Involvement, Affect and Aesthetics* (Springer, 2017), ch. 2, §2.2 · Original research: Clifford Nass et al., "Computers are social actors" (1994); Byron Reeves & Clifford Nass, *The Media Equation* (1996); Clifford Nass & Youngme Moon, mindless social responses (2000); B.J. Fogg & Clifford Nass, flattery (1997); Scott Brave et al., computer personalities (2005); David Premack & Guy Woodruff, theory of mind (1978); Daniel Dennett, *The Intentional Stance* (1987)

**Evidence:** mixed. The book calls the "computers are social actors" findings compelling and easy to reproduce. The explanations for why it happens (theory of mind, folk psychology, mirror neurons) are still disputed.

## The rule

People respond to any interactive system as a social partner, automatically, even though they know it is a machine. Every system message is a turn in a conversation, so follow the norms of a polite one.

## Why it works

In the CASA studies people were polite to computers, applied gender stereotypes to computer voices, responded to flattery and felt closer to computers that "shared" information with them. They did this without believing the computer was a person. Turner calls this shared sense-making: even pressing a button and getting a response has the shape of an exchange between two agents. People predict system behavior with the same informal rules they use to predict people. Reeves and Nass suggest this happens because brains evolved before media existed, which makes it fast and automatic rather than reasoned.

## Use it when

- Writing any system message: errors, confirmations, empty states, notifications
- Choosing a voice, persona or tone for a product
- The user repeats an action or gets stuck, which means a message did not get through
- A feature asks people to share personal information

## How to apply

- [ ] Write system messages as a polite turn: acknowledge what the person did, say what happened, offer the next step. Never blame the user.
- [ ] When a message fails (the person repeats the action, or goes back), repair it: rephrase, add an example or show the field at fault. Do not repeat the same text.
- [ ] Avoid empty flattery ("Great job!") on trivial actions. People register it, and it cheapens real praise.
- [ ] Check what a voice, name or avatar implies about gender, age or ethnicity, because people apply human stereotypes to them. Choose on purpose and test.
- [ ] Where people disclose personal information, state plainly what is stored and who can see it. They may share as if talking to a person.
- [ ] Keep the system's "manners" consistent: the same tone in errors, success messages and emails.

## Watch out

- Social cues can be used to manipulate (guilt, flattery, false intimacy). See `guides/ethics.md`.
- Over-chatty copy slows down expert users. Polite does not mean wordy.

## Review questions

- Does every error message say what happened and what to do next, without blaming the user?
- When a user repeats a failed action, does the second message differ from the first?
- Is any praise in the interface tied to a real achievement?
- Has the voice or persona been reviewed for unintended social readings?
- Where users enter personal details, is storage and visibility stated?

## Example

**Before:** A form shows "Invalid input" in red under every failed field, every time, whatever the error.
**After:** The first failure reads "Phone numbers need 10 digits. You entered 9." If the person fails again, the message adds an example, "For example 555 123 4567", and highlights the missing digit position.

## Related concepts

- [Anthropomorphism](07-anthropomorphism.md): the same tendency, applied to agents and products with personalities
- [Feelings and mood](12-feelings-and-mood.md): the tone of messages sets the mood
- [Fast and slow thinking](16-fast-and-slow-thinking.md): social responses run on fast thinking
