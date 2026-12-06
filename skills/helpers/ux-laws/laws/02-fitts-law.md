# Fitts's Law

> Source: Jon Yablonski, *Laws of UX* (O'Reilly, 2020), ch. 2 · https://lawsofux.com · Original research: Paul M. Fitts, "The Information Capacity of the Human Motor System in Controlling the Amplitude of Movement" (Journal of Experimental Psychology, 1954)

## The rule

The farther away and smaller a target is, the longer it takes to hit and the more often people miss it.

## Why it works

Pointing at something is a trade-off between speed and accuracy. Fitts measured how hard a target is to hit with the **index of difficulty**:

```
ID = log₂(2D / W)      D = distance to the target's center, W = target width
```

Doubling the distance or halving the size adds one "bit" of difficulty. The same holds for a mouse, a finger, or a stylus, and fingers are much less precise than a cursor.

## Use it when

- Sizing buttons, links, icons, checkboxes and other tap targets
- Spacing adjacent actions, especially confirm vs. cancel and like vs. delete
- Positioning primary actions on mobile (thumb reach) and on desktop (near where the user's attention already is)
- Designing for in-car, kiosk, TV, or glance-and-tap contexts

## How to apply

- [ ] Meet or exceed the minimum target sizes, and aim above them:

  | Guideline | Minimum target |
  |-----------|----------------|
  | Apple Human Interface Guidelines | 44 × 44 pt |
  | Material Design | 48 × 48 dp |
  | WCAG 2.5.5 (AAA) | 44 × 44 CSS px |
  | WCAG 2.5.8 (AA, 2.2) | 24 × 24 CSS px, or enough spacing around it |
  | Nielsen Norman Group | about 1 × 1 cm physical |

- [ ] Leave at least **8dp/px** between separate targets. Separate opposite actions (accept vs. decline) more than that, or move them apart.
- [ ] Make the whole row, card or label clickable, not just the small icon or word inside it. Link each `<label>` to its input.
- [ ] Put the primary action close to the last thing the user touched. For example, place Submit directly under the last form field.
- [ ] On phones, put frequent actions in the comfortable center and lower area of the screen. The top corners are hardest to reach one-handed. Bottom navigation, sheets, and floating action buttons help.
- [ ] Extend hit areas with padding or a pseudo-element when a small visual is required, such as a compact icon button.
- [ ] On desktop, screen edges and corners are "infinitely deep" for a mouse, so menus pinned there are fast to reach.

## Watch out

- A small hit area produces errors *and* the feeling that the product is clumsy, even when users eventually hit the target.
- Making everything huge removes hierarchy. Size should reflect importance and frequency of use.
- Don't place destructive actions where a fast, sloppy tap lands, such as directly beside a frequent action.
- When the user can't look at the screen (driving, walking), targets need to be even larger and more widely spaced, and should have haptic feedback.

## Review questions

- Is every interactive target at least 44×44 (or 48dp on Android)?
- Are adjacent targets at least 8px apart, and are opposite actions clearly separated?
- Is each label and row clickable along with its control?
- Is the primary action close to where the user's finger or cursor already is?
- Are frequent mobile actions reachable with a thumb?

## Example

**Before:** A friend-request card shows ✕ and ✓ as 28px icons touching each other in the top-right corner.
**After:** Two full-width 48px buttons sit at the bottom of the card, "Decline" (secondary) on the left and "Accept" (primary) on the right, with a 12px gap between them.

## Related laws

- [Doherty Threshold](10-doherty-threshold.md): fast physical interaction is wasted if the system responds slowly
- [Postel's Law](05-postels-law.md): accept imprecise input such as touch, voice, and keyboard
- [Von Restorff Effect](08-von-restorff-effect.md): make the primary target stand out so users find it before they move to it
