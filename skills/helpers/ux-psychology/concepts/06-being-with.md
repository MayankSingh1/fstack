# Being-with: technology in its setting

> Source: Phil Turner, *A Psychology of User Experience: Involvement, Affect and Aesthetics* (Springer, 2017), ch. 1, §1.1 and ch. 2, §2.1, §2.5–2.6 · Original research: Martin Heidegger, *Being and Time* (1927) and "Building Dwelling Thinking" (1971); Terry Winograd & Fernando Flores, *Understanding Computers and Cognition* (1986); Bonnie Nardi & Vicki O'Day, *Information Ecologies* (1999); Lucy Suchman, *Plans and Situated Actions* (1987); Paul Dourish, *Where the Action Is* (2004)

**Evidence:** mixed to speculative. Information ecologies rest on qualitative case studies; ready-to-hand and technological niches are philosophical proposals. The advice to design for real context of use is well supported in HCI generally.

## The rule

A product is used inside a person's setting, among other devices, people and limits. When it works well it disappears from attention. Design for that setting and for the moment it breaks.

## Why it works

Heidegger described tools in skilled use as ready-to-hand: they vanish from awareness, and the person attends to the work. When a tool breaks, it suddenly becomes an object to inspect. Turner uses "involvement" for this: we are surrounded by technology and cope with it. Every use is situated, shaped by signal strength, shared devices, parental limits and the other devices a person owns. Nardi and O'Day describe information ecologies: local systems of people, practices, values and tools, in which a new tool changes the whole system and a few skilled people act as keystones. Turner adds that people build small, safe technological niches to feel comfortable with demanding technology.

## Use it when

- Writing personas, test plans or specs that ignore context
- A product depends on other devices, accounts or services
- Rolling a tool out to a team, clinic or other shared practice
- Expert users have to stop and think about the interface

## How to apply

- [ ] Record the context of use in personas and specs: connectivity, shared or personal device, who controls it, other devices and services involved.
- [ ] Test at least once under a real constraint: slow network, shared device, interruptions, small screen outdoors.
- [ ] List every dependency (other device, login, service) and design the state where it is missing.
- [ ] Keep the primary action available without setup, configuration or learning first.
- [ ] When an error interrupts a skilled task, return the person to exactly where they were with one action.
- [ ] Map the neighboring tools and say whether the product competes with or complements each one, including import and export.
- [ ] Let local teams shape shared structures (tags, categories, workflows), and give expert users tools to set up and support others.

## Watch out

- "Invisible" design that hides state can leave people lost when something breaks. Keep state discoverable.
- Rollout plans that budget only for training on the tool miss the change to the work around it.

## Review questions

- Does the spec state the context of use beyond the screen?
- Was the design tested under at least one realistic constraint?
- Is there a designed state for each missing dependency?
- Can an expert complete the routine task without stopping to think about the interface?
- After an interruption or error, can the person resume in one action?

## Example

**Before:** A field inspection app needs a live connection to save each form. Inspectors in basements lose their work and fall back to paper.
**After:** Forms save locally and sync when connected, a small indicator shows "3 forms waiting to sync", and a lead inspector can share a form template with the team from an admin view.

## Related concepts

- [Flow](15-flow.md): ready-to-hand tools let people stay absorbed
- [Appropriation](04-appropriation.md): people adapt tools to their setting
- [Feelings and mood](12-feelings-and-mood.md): breakdowns are where negative feelings surface
