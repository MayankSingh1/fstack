# Design criteria, weights and thresholds

These are the four criteria from Anthropic's harness design article. Both the Generator and the Evaluator see them. The same criteria are encoded as a rubric in [rubrics/design-quality.md](rubrics/design-quality.md).

| Criterion | Question | Default weight | Default threshold |
|-----------|----------|----------------|-------------------|
| **Design quality** | Does it feel like one coherent thing with its own mood and identity, rather than a collection of parts? | 2 | 7 |
| **Originality** | Is there evidence of deliberate, custom decisions, rather than template layouts, library defaults and AI patterns? | 2 | 7 |
| **Craft** | Is the execution right: type hierarchy, spacing rhythm, color harmony, contrast and alignment? | 1 | 7 |
| **Functionality** | Can a user find the main action and complete the main task, regardless of looks? | 1 | 7 |

Design quality and Originality are weighted higher because models already do Craft and Functionality reasonably well by default. The headroom is in the first two. Change the weights in `config.md` when the project needs it. For example, set Functionality to 2 for a dense internal tool.

**Weighted total** = Σ(score × weight) / Σ(weight). A round passes only when **every** criterion meets its threshold **and** no rubric is `critical_fail` (any p1 finding). A high total doesn't make up for a failing criterion, and passing scores don't make up for a p1.

## Score scale

| Score | Meaning |
|-------|---------|
| 1–2 | Broken or absent |
| 3–4 | Works, but generic or with clear problems a user would notice |
| 5–6 | Competent; a reviewer would ask for another pass |
| 7–8 | Good; a senior designer would ship it |
| 9–10 | Distinctive; someone would remember it or copy it |

## What each criterion looks at

**Design quality:** Color, type, layout, imagery and detail all serve one mood. Sections share a system, so the page doesn't look like it was assembled from different kits. The mood fits the users in the spec.

**Originality:** Measure it against the spec's "Must avoid" line. Credit a structural idea (layout, navigation, interaction) more than surface decoration. Credit restraint when it is deliberate.

**Craft:** Type scale and hierarchy, a consistent spacing rhythm, alignment, color harmony, WCAG AA contrast, crisp assets, and no layout breaks at 390px.

**Functionality:** The main action is findable in 5 seconds, the main task completes, every interactive-looking control does something, and empty, loading and error states exist where the spec lists them.

## AI-slop checklist (Originality)

Each item present with no reason in the spec costs Originality points. List every one you find in `eval.md`.

- Purple or blue-to-purple gradient over white cards
- Centered hero with headline, subline and two buttons, then a row of three icon cards
- Default component-library look (unchanged shadcn, Bootstrap or Material) with no customization
- Emoji or generic line icons used as the main illustration
- Glassmorphism or glowing blobs added as decoration
- Inter or the system font everywhere, with one weight doing all the work
- Rounded-2xl on everything, with the same shadow on every surface
- Copy such as "Unlock the power of…", "Seamless", "Revolutionize"
- Fake logos bar, or fake testimonials with stock avatars
- Every section the same height and rhythm

## Wording matters

How the criteria are worded shapes the output. Words like "museum quality" or "premium" in a prompt pull every run toward the same look. If outputs converge on a style nobody asked for, change the wording here or in `config.md`, and record it as a lesson.
