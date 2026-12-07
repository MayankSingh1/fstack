# Brand Feel (Perceptual Patterns)

Perceptual patterns are how the product **feels**: voice, type, color, imagery, icons, shapes, density, motion, and sound, along with how these combine. Every product has them, designed or not. Treat them as part of the system, not as a skin on top. The scales and tokens live in `color.md`, `typography.md`, and `spacing-and-layout.md`. This file is about character, relationships, and usage.

---

## 1. Personality: "X, but not Y"

1. Describe the personality in a form people can picture. Two options:
   - a **persona**, an imagined person;
   - the **ambience of a place**, such as "a quiet reading room" vs "a busy market".
2. Write **5–7 traits**, each paired with what to avoid:
   - *Confident, but not arrogant*
   - *Playful, but not childish*
   - *Calm, but not dull*
3. Turn each trait into concrete choices for **voice**, **visuals**, and **interaction**. This list is the product's visual lexicon.
4. Use the "but not" half as a review check. It catches drift early.

**Check:** can the team name the product's feel in 3–5 words? If not, do this before you lock color and type.

---

## 2. Explore in rising fidelity

For a new brand, or a brand being refreshed:

1. **Mood board:** gather references from any source, either broadly or for one area such as color.
2. **Style tiles:** fonts, colors, and a few UI elements for **2–3 directions**. Compare them side by side with stakeholders.
3. **Element collage:** real interface pieces in the chosen direction. These lead straight into full screens.
4. **Refine in context:** apply the direction to real modules. Expect several rounds. A concept is broad on purpose; real screens make it specific.

---

## 3. Signature patterns and moments

### Signature patterns

1. Ask everyone, not only designers, to list what makes the product feel like itself. Go beyond the palette and the font. Prompts:
   - Which styles come to mind first?
   - How do users describe the look?
   - Which moments does feedback keep mentioning?
2. Also list what feels **off-brand**. For example: "slow, soft motion, not quick bounces".
3. Agree on about **10 signature patterns**. Write down each one's **role** and a typical example. For example: "1px light strokes = calm structure" or "circle with a tick = progress reassurance".
4. **Protect them.** Swapping a signature shape or color, even in one module, changes the feel of the whole product. During any cleanup, check outliers against this list. For example: "our shape is the circle, so why are these square?"

### Signature moments

Pick **1–3 small interactions** that carry the brand, such as a like animation, a completion celebration, or a loading animation. They work best when they carry meaning. Keep them **the same on every platform**, even where everything else follows each platform's native conventions; these shared details are what tie the brand together.

---

## 4. Relationships and proportions

People recognize a brand by its ratios and pairings, not just by its individual colors and fonts. Write these down as rules:

- How much accent color appears: "Accent covers ≤ 10% of a screen and never fills large areas."
- How type relates to whitespace: "Headings are large; whitespace is generous."
- How imagery relates to text: "Photos are full-bleed; text never sits on top of busy images."

**The 10× check:** for any one-off styling addition (a "New" badge, a promo ribbon, a sale banner), ask *what happens when this appears ten times as often?* Small additions spread as content grows, and a rare accent becomes noise. Log each accepted exception with an owner and a date to review it.

---

## 5. Define each style by purpose

Do one style at a time, using the same loop each time:

1. **Purpose:** what jobs does this style do?
2. **Collect and group:** gather every existing instance and group them by job, not by value.
3. **Usage, then values:** decide how each job is expressed, then set the values and tokens.
4. **Style principles:** 2–3 rules specific to the brand.

Styles feed into each other. Colors define interactive states, states define motion, and text size affects the spacing around it. Build on these overlaps.

### Color by role

- Use specific roles, not vague ones like "decorative". Examples:
  - text hierarchy
  - main CTA / supporting CTA / link
  - success / warning / error
  - backgrounds and separators
  - data categories
- Use the roles as headings in the inventory. For each instance, record the element, a screenshot, the value, and any **feeling** it carries, such as "celebration".
- **Define meaning before values.** If a color means "interactive", any non-interactive element in that color must change.
- **One meaning per color matters more than how many shades you have.** Many shades are fine. One color with mixed meanings is not.
- Protect colors that carry an emotion. A celebration gradient used on promos stops feeling like a celebration.
- Changing which color does a job changes the product's overall proportions, and with them its feel. Check the whole product before switching.
- Write color principles specific to the brand. For example: "content provides the color; we don't color-code sections."

### Motion by purpose and feel

| Purpose | Typical effects | Feel (from the personality traits) |
|---------|-----------------|------------------------------------|
| Smooth a state change | fade, cross-fade, morph | calm, soft |
| Emphasize or nudge | scale, pulse, shake | energetic, playful |
| Reveal or hide | slide, expand, collapse | spatial, clear |

- Translate the personality into motion qualities. Quick and bouncy reads as lively. A steady ease-in-out reads as certain.
- **Audit:** record the existing animations and group them by purpose. Pick the best example in each group, and apply its properties to the rest of the group.
- **Duration scale:** set a base duration with steps either side, like a type scale.
  - Small elements moving a short distance: below the base.
  - Menus and panels: above the base.
  - Full-screen transitions: one to two steps higher.
  - Aim for timing that *feels* consistent for an element's size and distance, not identical numbers.
- Principles to consider: "animate only important moments", "motion never blocks the task", and one shared spatial model for where things come from and go to.

### Voice and tone

Copy is part of the feel. For screen-reader users, the copy *is* the brand.

- **Audit:** collect all UI copy. Also collect the language used in pitches, sales, and support; that's where the brand's natural voice shows.
- **Tone by situation:** map the user's state to a tone. For example: success → light and warm; error or outage → serious, plain, practical.
- **Message types to copy patterns:** for example, an error message gives the problem and a suggested fix, in a calm tone.
- Each voice principle should say *how* to apply it, not just name a quality.
- Use `/ux-copy` for writing the actual strings.

---

## 6. Consistency vs expression

Perfect consistency can make a product feel generic. Consistency is not the same as uniformity.

- **Sanctioned off-system areas:** campaign pages, launches, and high-impact sales pages can push art direction further. Name these areas explicitly.
- **Experiment loop** for a new style:
  1. Try it in one contained area.
  2. Write down what departs from the system, and why.
  3. If it works, use it in a few more places. A single instance feels disconnected until it is repeated.
  4. Record where it's allowed and what role it plays. For example: "triangles appear only in discovery and marketing, never in the core task flow."
  5. Fold it into the system, or retire it.
