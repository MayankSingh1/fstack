# Postel's Law

> Source: Jon Yablonski, *Laws of UX* (O'Reilly, 2020), ch. 5 · https://lawsofux.com · Original research: Jon Postel, robustness principle in RFC 793, Transmission Control Protocol (1981)

## The rule

Be strict and reliable in what your product gives people, and flexible and forgiving in what it accepts from them.

## Why it works

Postel's robustness principle came from network engineering: send data that follows the spec, and tolerate input that doesn't, as long as its meaning is clear. People aren't machines. They are inconsistent, distracted, and error-prone. They also use every kind of device, input method, language, and connection speed. A product that accepts that variety and turns it into clean, structured data moves the burden from the person to the system.

## Use it when

- Designing forms and any free-text input: dates, phone numbers, addresses, names, search
- Supporting different devices, screen sizes, input methods (mouse, keyboard only, touch, voice, assistive technology), and connection speeds
- Planning for other languages, text directions, and user font-size settings
- Designing contribution processes for a design system: accept input liberally, publish output strictly

## How to apply

- [ ] **Ask for less.** Remove every field you don't strictly need, and never ask for data you already have.
- [ ] **Accept many formats and normalize them.** For example:
  - accept `+1 (555) 010-9999`, `555.010.9999` and `5550109999`
  - accept dates typed or picked
  - ignore extra spaces and the letter case of emails
  - tolerate pasted values that include formatting
- [ ] Set clear limits on input (allowed characters, length) and give immediate, specific feedback that says how to fix a problem, not just that something is wrong.
- [ ] Support every input method: full keyboard operation, touch, voice where useful, and screen readers.
- [ ] **Responsive design:** use fluid grids, flexible images, and media/container queries, so one product works from a watch to a TV.
- [ ] **Progressive enhancement:**
  1. Ship core content and functionality that works everywhere.
  2. Layer richer features on top only where they are supported.
  3. Example: a search box works for everyone, and a voice-input button appears only where speech recognition is available.
- [ ] **Plan for text expansion and direction:**
  - translations can be about 30–300% longer than English for short strings
  - support right-to-left (RTL) layouts
  - test at 200% browser font size and with large OS text settings
- [ ] Use low-effort input where it's safe: biometrics, passkeys, autofill (`autocomplete` attributes), and paste.

## Watch out

- Accepting more input means more ways for things to go wrong. Validate and normalize on the server too, not only in the UI.
- Being "liberal" does not mean silently accepting wrong data. When something is ambiguous, confirm it ("Did you mean 03 April or 4 March?").
- Don't let flexible input make the output inconsistent. Always store and display one canonical format.

## Review questions

- Is every field necessary, and is anything requested that the product already knows?
- Does each input accept common variations (spaces, dashes, case, pasted formatting)?
- Do error messages say exactly how to fix the problem?
- Does it work with keyboard only, a screen reader, and at 200% zoom?
- Does the layout survive text that is three times longer, and RTL text?
- Does the core task still work on a slow connection or an older browser?

## Example

**Before:** The phone field rejects anything other than exactly 10 digits and says "Invalid input."
**After:** It accepts any common format, strips formatting, shows the number as `(555) 010-9999`, and only flags a real problem: "Phone number needs 10 digits. You entered 9."

## Related laws

- [Tesler's Law](09-teslers-law.md): normalizing input is the system taking on complexity
- [Fitts's Law](02-fitts-law.md): forgiving targets suit imprecise input
- [Jakob's Law](01-jakobs-law.md): accept the formats people already use elsewhere
