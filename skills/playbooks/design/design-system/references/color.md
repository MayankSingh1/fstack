# Color

Set up color first, because it affects everything else. Even a project without a full design system needs defined color styles. Use grayscale while wireframing, and add color once the structure is settled.

---

## Terms (HSL)

- **Hue** is the color itself, given as an angle from 0 to 360.
- **Saturation** runs from gray (0%) to full color (100%).
- **Lightness** runs from black (0%) to white (100%).
- A **tint** is a lighter step. A **shade** is a darker step. The **base** is the brand's own color, which sits around step 500.

Work in HSL, or in OKLCH if your tools support it. Both make it easy to build even steps.

---

## 1. Choose the roles

| Role | Purpose | How many |
|------|---------|----------|
| **Primary** | The brand color. Used on interactive elements: buttons, links, focus | 1 |
| **Accent** | Optional. Draws attention to highlights and promos | 0–2 |
| **Neutral** | Text, surfaces, borders, dividers. Most of the UI | 1 |
| **Danger** | Errors and destructive actions | 1 |
| **Warning** | Risky or pending states, and confirmations | 1 |
| **Success** | Completed and positive states | 1 |
| **Info** | Optional. Can reuse primary | 0–1 |

### Rules

- Start from the brand's colors. If the product has no brand yet, pick a hue that matches the mood you want:
  - Blue: trust, calm. A common choice, which makes it harder to stand out.
  - Green: growth, health.
  - Red: urgency. Use it sparingly.
  - Purple: premium.
  - Orange: energy.
- **Match saturation and lightness** across the base colors. Make them all vivid or all muted; don't mix the two.
- If the brand color is green or red, choose a different green or red for success or danger, so status colors aren't mistaken for branding.
- **Tint the neutrals with the primary hue.** Use the primary's hue at low saturation (about 10–25%) so the grays feel related to the brand.

---

## 2. Build each scale (50–900)

Use 10 steps: `50, 100, 200, 300, 400, 500, 600, 700, 800, 900`. Here 50 is the lightest step and 900 the darkest.

### Recipe

1. Put the base color at **500**.
2. **For tints and shades,** keep the hue and change lightness by about **8–10 points per step**. Leave smaller gaps at the light end (50, 100, 200), where small changes are easier to see.
3. **Boost saturation toward the extremes.** Very light and very dark steps look washed out at the base saturation, so raise it by 5–15 points there.
   - Skip this if the base is already highly saturated.
4. **Shift the hue slightly toward the extremes** to keep colors rich.
   - For warm colors (yellow, orange), move the dark steps toward red or orange and the light steps toward yellow.
   - Shifting the other way makes the color look muddy.
5. **For neutrals,** use the primary's hue at saturation 8–25, lightness about 98 at step 50 down to about 10 at step 900. Keep saturation lowest in the middle steps and slightly higher at both ends.
6. Shortcuts:
   - Start from a well-tested open palette, such as Tailwind's, and adjust the hue and the base step.
   - Use a tint generator, then fix the steps by hand.

### How many steps you need

| Scale | Steps |
|-------|-------|
| Primary, Neutral | 9–10 (dark mode needs the full range) |
| Danger, Warning, Success, Accent | 5–6 is often enough, e.g. `50, 100, 500, 600, 700` (+ `300` for dark mode) |
| Small project | ~6 steps per scale |

Too many steps leads to indecision. Every step should have a job.

---

## 3. Give the steps jobs (semantic tokens)

### Light theme

| Semantic token | Step |
|----------------|------|
| `color-bg-default` | white |
| `color-bg-subtle` | neutral-50 |
| `color-bg-muted` | neutral-100 |
| `color-border-default` (dividers) | neutral-200 |
| `color-border-strong` (input outlines) | neutral-500 |
| `color-text-default` (body, headings) | neutral-900 |
| `color-text-subtle` (secondary text) | neutral-600 |
| `color-text-disabled` | neutral-400 |
| `color-text-accent` / links | primary-600 |
| `color-action-primary` (button bg) | primary-600 |
| `color-action-primary-hover` | primary-700 |
| `color-action-primary-pressed` | primary-800 |
| `color-text-on-action` | white |
| `color-focus-ring` | primary-500 |
| Alert / status | text step 700–800 on a step-50 background |

### Dark theme: same names, flipped steps

| Semantic token | Step |
|----------------|------|
| `color-bg-default` | neutral-900 |
| `color-bg-subtle` | neutral-800 |
| `color-border-default` | neutral-700 |
| `color-border-strong` | neutral-500 |
| `color-text-default` | neutral-50 |
| `color-text-subtle` | neutral-400 |
| `color-text-accent` | primary-300 |
| `color-action-primary` | primary-300 |
| `color-action-primary-hover` | primary-200 |
| `color-action-primary-pressed` | primary-100 |
| `color-text-on-action` | neutral-900 |
| Status text | step 300 on the dark background |

### Dark mode tips

- Use dark gray (neutral-900), not pure black, so shadows and elevation stay visible.
- Show elevation by making surfaces lighter as they rise, rather than adding stronger shadows.
- Use less saturated colors on dark backgrounds, because saturated colors glow and vibrate there.

---

## 4. Accessibility (WCAG 2.x)

| Content | AA (minimum) | AAA |
|---------|--------------|-----|
| Body text | **4.5 : 1** | 7 : 1 |
| Large text (≥ 24px, or ≥ 18.66px bold) | **3 : 1** | 4.5 : 1 |
| UI parts (input borders, icons, focus rings, chart lines) | **3 : 1** | — |
| Disabled controls, decorative elements | exempt | — |

### Rules

- **Never use color alone to carry meaning.** An error needs an icon plus a message, not only a red border. Red can look dark gray or black to color-blind users.
- Check contrast **in every theme**, for every text/background pair your tokens define.
- Thin font weights reduce real-world readability, even when the contrast ratio passes. Avoid weights below 400 for UI text.
- The math is a guide, not the whole truth. Some pairs fail the ratio but read well (white on mid-blue), and some pass but read poorly. Test with real people and real screens, and go with AA plus your judgment.
- **Tools:**
  - A Figma contrast plugin
  - Browser DevTools' contrast picker
  - axe or Lighthouse in CI

---

## 5. Set it up

### Figma

1. Make a swatch row per scale, and name the swatches `primary/50` … `primary/900`.
2. Create them as variables in the `Primitives` collection.
3. Create `Semantic` variables with `Light` and `Dark` modes that point at the primitives, using the tables above.
4. Bind components to the semantic variables only.
5. Put a mode switcher on a test frame, and check every screen in both modes.

### Code

Use `../templates/tokens.json` and `../templates/tokens.css` as a starting point. They contain a full starter palette, checked against AA in light and dark.
