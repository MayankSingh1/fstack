# Ethics: where these ideas turn manipulative

> Source: Phil Turner, *A Psychology of User Experience: Involvement, Affect and Aesthetics* (Springer, 2017), ch. 3, §3.5–3.6 and ch. 4 · Builds on Sherry Turkle, *Alone Together* (2011) and relational artifacts (2006, 2007); Joseph Weizenbaum, *Computer Power and Human Reason* (1976); Cynthia Breazeal (2003); Gale Lucas et al. (2014)

The concepts in this skill describe how people bond with, feel about and are drawn in by technology. Each one can be used to serve people or to exploit them. Run this guide whenever a design touches attachment, emotion, agents with personalities, idle use or engagement. For general dark patterns (defaults, variable rewards, friction, reciprocity), also run `/ux-laws ethics`.

---

## The test

For each feature, ask: **if the user fully understood what this does and why, would they still want it?** If the answer is no, it is manipulation, however well it performs.

---

## Risks by concept

| Concept | Serves people when… | Exploits people when… | Red flag |
|---------|---------------------|-----------------------|----------|
| [Attachment](../concepts/09-attachment-and-enchantment.md) | Users keep their history, identity and investment safe | Leaving feels like losing something | Streaks, "you'll lose everything" warnings, hard data export |
| [Emotions in use](../concepts/10-emotions-in-use.md) | Goals and feedback support the user's own aims | Points and rewards push activity the user did not want | Rewards with no link to a user goal; forced challenges |
| [Feelings and mood](../concepts/12-feelings-and-mood.md) | Tone calms and helps in hard moments | Anxiety or urgency is created to drive a decision | Countdown timers, alarm colors on sales, guilt copy |
| [Flow](../concepts/15-flow.md) | Absorption serves a task the user chose | Absorption keeps people in a feed past their intent | No stopping cues, autoplay by default |
| [Killing time](../concepts/17-killing-time.md) | Idle content is light and easy to leave | Idle surfaces are tuned only for time spent | Infinite scroll with no end, interruptions for upsells |
| [Fast and slow thinking](../concepts/16-fast-and-slow-thinking.md) | Routine actions are quick, costly ones get a pause | Fast thinking is used to slip past consent | Pre-ticked boxes, double negatives, confirm-shaming |
| [Shared sense-making](../concepts/03-shared-sense-making.md) | Messages are polite and clear | Flattery, guilt or fake intimacy steer behavior | "Are you sure you want to leave us?" |
| [Anthropomorphism](../concepts/07-anthropomorphism.md) | Personality makes an agent easy to understand | Sadness or hurt displays steer users through guilt | Agents that sulk, beg or act hurt |
| [Uncanny valley and expectation gap](../concepts/08-uncanny-valley-and-expectation-gap.md) | The agent is honest about what it is and can do | Users believe a human is present or that the agent cares | Fake human names and photos, "I missed you", hidden human review |

---

## Rules for conversational agents and companions

- [ ] The agent says it is automated, in its first message and whenever asked.
- [ ] Users know whether any human can read the conversation.
- [ ] The agent never claims feelings, care or memories it does not have.
- [ ] The agent never uses sadness, hurt or guilt to change user behavior without a documented and reviewed reason.
- [ ] Companion products point people toward human relationships and professional help, and never position themselves as a replacement.
- [ ] Sensitive disclosure (health, money, relationships) comes with a plain statement of storage and use.
- [ ] Stricter limits apply where the audience includes children or isolated people.

## Rules for engagement and retention

- [ ] Every engagement feature passes the test above.
- [ ] Leaving is as easy as joining, and data export is complete.
- [ ] No feature works by threatening loss (streaks, expiring progress) unless the user opted in.
- [ ] Idle surfaces have a natural end and no high-stakes interruptions.
- [ ] Success is measured by user satisfaction and goal completion, not only time spent.

---

## Output

Report ethics findings in the review output under **Act on** with the tag `[Ethics]`, for example:

```markdown
- **[Ethics · Anthropomorphism] Bot uses guilt to retain users** — `Cancel flow` — "I'll be so sad if you go 😢".
  Fix: neutral copy, "Your subscription ends on 12 March. You can export your data any time."
```
