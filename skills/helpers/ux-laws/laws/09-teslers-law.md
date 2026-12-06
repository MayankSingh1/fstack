# Tesler's Law

> Source: Jon Yablonski, *Laws of UX* (O'Reilly, 2020), ch. 9 · https://lawsofux.com · Original research: Larry Tesler, Xerox PARC (mid-1980s), the "law of conservation of complexity"

## The rule

Every task has some complexity that can't be removed. The only choice is whether the system carries it or the user does.

## Why it works

While working on interaction design at Xerox PARC, Larry Tesler saw that simplifying an application has a floor. Past that point, complexity doesn't disappear; it moves. It goes either into the work of designers and engineers (smarter systems) or onto the user (more fields, decisions, and steps). Because one product team serves many users, absorbing the complexity once in the system saves effort for every one of them.

## Use it when

- A form or flow asks people for information the system could know or infer
- Deciding between "let the user configure it" and "do it for them"
- Reviewing checkout, sign-up, compose or create flows, and settings
- Someone argues that a simpler UI is always better

## How to apply

- [ ] List every input the task truly needs (its irreducible complexity). Then, for each one, ask whether the system can supply it.
- [ ] Use **smart defaults** and **prefill**: the sender's address, the user's country or currency, the last-used options.
- [ ] Use **suggestion and autocomplete**: recipients, addresses (address lookup), search queries, and text completion.
- [ ] Reuse what you already have: "Shipping address same as billing," saved payment methods, and wallets (Apple Pay, Google Pay, Shop Pay).
- [ ] Automate detection: card type from the number, city from the postal code, time zone from the device.
- [ ] Budget the engineering effort this takes. Moving complexity to the system is real work and should be planned.

## Watch out

- **Don't simplify until things become abstract.** If removing information leaves people unsure what an option does or what happens next, the complexity has moved back to them as confusion.
- Unlabeled icons are a common example. Icons save space but are rarely universal. Add labels.
- Automation that guesses wrong is worse than asking. Make defaults visible and easy to change.
- Hiding complexity is different from removing it. Advanced users still need a way to reach the controls.

## Review questions

- Does the user have to type anything the system already knows or could infer?
- Are sensible defaults set, visible, and easy to change?
- Are there autocomplete or lookup options for long or error-prone fields?
- Has simplification left any action or option ambiguous?

## Example

**Before:** Checkout asks for the billing address, then the shipping address with every field blank, then the card type from a dropdown, then the card number.
**After:** A "Same as billing" checkbox is ticked by default, the card type is detected from the number, address lookup fills the fields from the postal code, and Apple Pay / Google Pay buttons skip the form entirely.

## Related laws

- [Hick's Law](03-hicks-law.md): there's a limit to reducing choices before clarity suffers
- [Postel's Law](05-postels-law.md): normalizing messy input is the system carrying complexity
- [Jakob's Law](01-jakobs-law.md): conventions remove the need for users to learn anything new
