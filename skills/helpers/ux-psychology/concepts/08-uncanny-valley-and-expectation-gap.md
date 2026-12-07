# Uncanny valley and the expectation gap

> Source: Phil Turner, *A Psychology of User Experience: Involvement, Affect and Aesthetics* (Springer, 2017), ch. 3, §3.3–3.6 · Original research: Masahiro Mori, "The uncanny valley" (1970; translated 2012); Karl MacDorman et al., uncanny valley studies (2015, 2016); Maya Mathur & David Reichling, robot faces and trust (2016); Ewa Luger & Abigail Sellen, conversational agents (2016); Julia Kiseleva et al., assistant satisfaction (2016); Amanda Purington et al., Alexa reviews (2017); Gale Lucas et al., disclosure to a virtual human (2014); Sherry Turkle (2006, 2007); John Searle (2014); Joseph Weizenbaum (1976)

**Evidence:** strong for the uncanny valley effect, which the book calls robust despite varied methods. Mixed to speculative for assistant research (small interview studies, review analyses) and for the authenticity arguments, which are philosophical.

## The rule

An agent that looks or sounds almost human, or promises more than it can do, disappoints and unsettles. Stay clearly stylized, state limits up front, and never claim feelings it does not have.

## Why it works

Mori proposed that liking rises as a synthetic being looks more human, until near-human realism, where it drops sharply into eeriness, and rises again only at full realism. Mismatched realism (a lifelike face with robotic movement) and uncertainty about whether something is human make it worse; emotions that fit the situation and a framing story may soften it. The same pattern appears in conversation: Luger and Sellen found users were drawn in by playful assistants, then expected too much, especially memory of context, and fell back to simple commands. Satisfaction drops as tasks become complex and depend on context. Some products were made neutral on purpose so users would not over-expect. Lucas found people disclosed more to a virtual therapist when told no human was watching. Turkle, Searle and Weizenbaum argue that a machine's apparent care is not real, which makes relational claims misleading.

## Use it when

- Designing an avatar, face, voice or animation for an agent
- Writing an assistant's onboarding, greeting or capability statement
- An assistant handles multi-step requests or requests that depend on earlier turns
- Users will disclose sensitive information (health, money, relationships)
- The agent uses relational language ("I missed you", "I care about you")

## How to apply

- [ ] Keep any embodiment clearly stylized (abstract, cartoon or machine-like) unless full realism is achievable.
- [ ] Match realism across face, voice and motion. A realistic voice with robotic timing, or the reverse, is a red flag.
- [ ] Keep the persona no richer than the capability. For a narrow or brittle agent, choose a neutral, efficient tone.
- [ ] In onboarding, show real examples of what the agent can do and at least one concrete thing it cannot do, including limits on remembering earlier turns.
- [ ] For complex or context-heavy requests, confirm understanding or split the request into steps before acting.
- [ ] When the agent fails, say so plainly ("I couldn't book that") and offer a next step or a human. Do not rely on users noticing.
- [ ] State that the agent is automated and whether a human can read the conversation, especially where people disclose sensitive information.
- [ ] Remove claims of feelings or care. When asked whether it is real or has feelings, the agent says it is software.
- [ ] For companion uses, point users toward human connection and support rather than replacing it.

## Watch out

- Charm hides limits. Playful onboarding that delays honest scope statements sets up disappointment.
- Faking human identity, or letting users believe a human is present when none is, is deceptive. See `guides/ethics.md`.
- Choosing a voice gender because "users prefer female voices" rests on thin evidence. Record the reason and test it.

## Review questions

- Is the embodiment clearly stylized or fully realistic, avoiding near-human realism?
- Are face, voice and motion at the same level of realism?
- Does onboarding state at least one thing the agent cannot do?
- Does the agent say clearly when it fails, and offer a next step?
- Are users told the agent is automated and whether a human can read the conversation?
- Does the agent avoid claiming feelings or care, and answer honestly about its nature?

## Example

**Before:** A health app's assistant has a photorealistic nurse avatar with a synthetic voice, greets users with "I've been worried about you!", and silently returns generic advice when it does not understand a symptom.
**After:** The assistant uses a simple illustrated icon and a calm tone, opens with "I'm an automated assistant. I can explain your medication schedule and log symptoms. I can't diagnose. Your answers are seen only by you unless you share them", and says "I didn't understand that symptom. Would you like to message your care team?" when it fails.

## Related concepts

- [Anthropomorphism](07-anthropomorphism.md): why people treat agents as social beings
- [Experience over time](02-experience-over-time.md): expectations formed before use
- [Shared sense-making](03-shared-sense-making.md): repairing a failed exchange
