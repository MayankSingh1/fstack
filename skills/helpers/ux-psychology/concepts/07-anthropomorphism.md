# Anthropomorphism

> Source: Phil Turner, *A Psychology of User Experience: Involvement, Affect and Aesthetics* (Springer, 2017), ch. 3, §3.1–3.4 · Original research: Nicholas Epley et al., SEEK theory of anthropomorphism (2007, 2008); Stewart Guthrie, *Faces in the Clouds* (1993); Carl DiSalvo & Francine Gemperle, anthropomorphic product form (2003); Youjeong Kim & S. Shyam Sundar, mindless anthropomorphism (2012); Pieter Govers & Ruth Mugge, product personality (2004); Sherry Turkle, relational artifacts (2006, 2007); Cynthia Breazeal, *Designing Sociable Robots* (2002); Joseph Weizenbaum, ELIZA (1966, 1976)

**Evidence:** strong for the tendency itself, which the book calls pervasive and unavoidable. Mixed to speculative for the explanations and for whether a matching or contrasting personality works better.

## The rule

People will treat your agent or product as having intentions, moods and a character whatever you do. Choose each human-like cue on purpose, and match how human it seems to what it can actually do.

## Why it works

Even very simple systems draw social responses: students confided in ELIZA, which only matched keywords, and Roomba owners name and gender their vacuums. People reliably attribute personality traits to products. Epley's SEEK theory gives three drivers: people use their knowledge of humans to explain an unfamiliar thing, they want to predict its behavior, and lonely people seek social connection. Unpredictable agents increase it. Kim and Sundar found it is mostly automatic, not a conscious belief. Human-like turn-taking triggers it, and gendered voices and faces strengthen it. How human an agent seems affects how much people trust it and hold it responsible. Children attach quickly and strongly; adults hold back and ask what the machine can do.

## Use it when

- Naming an agent, choosing its voice, avatar or use of "I"
- Writing a chatbot or assistant's personality and tone
- An agent behaves in ways users cannot predict
- The audience includes children or lonely, isolated people

## How to apply

- [ ] Write down the agent's role and task first, then justify its degree of human-likeness against that role. Do not default to the most human-like option.
- [ ] List every human-like cue (name, gendered voice, face, first person, emotion words) with a reason for including it. Remove cues with no reason.
- [ ] Choose two or three target personality traits (for example precise, warm, modest) and test that users perceive those traits.
- [ ] When the agent does something unexpected, have it explain why ("I suggested this because you booked here before").
- [ ] Give new users a simple model of how the agent works, so they rely less on human analogies.
- [ ] For adult and professional audiences, lead onboarding with capability, not personality.
- [ ] For children or isolated users, apply stricter limits on emotional appeals and review emotional features with extra care.

## Watch out

- Displays of sadness or hurt to change user behavior (for example after rudeness) steer people through guilt. Use only with a documented reason. See `guides/ethics.md`.
- More persona does not cause more satisfaction. Users who personify an assistant report higher satisfaction, but the link is correlational.
- Test personality choices with your actual users, task and culture; no single rule fits all.

## Review questions

- Is the agent's level of human-likeness justified in writing by its role?
- Is every human-like cue listed with a reason?
- Were intended personality traits tested against how users describe the agent?
- Does the agent explain unexpected actions?
- Are emotional appeals limited for children and vulnerable users?

## Example

**Before:** A bank's support bot is called "Sophie", has a photo of a smiling woman, says "I'm so happy to help!" and cannot handle anything beyond balance checks.
**After:** The bot is called "Account assistant", uses a simple icon, opens with "I can check balances, recent payments and card status. For anything else I'll connect you to a person", and explains its suggestions.

## Related concepts

- [Uncanny valley and the expectation gap](08-uncanny-valley-and-expectation-gap.md): what goes wrong when human-likeness outruns ability
- [Shared sense-making](03-shared-sense-making.md): the social response to all interactive systems
- [Attachment and enchantment](09-attachment-and-enchantment.md): personality feeds attachment
