# Calibration anchors

Read these before scoring. They exist to stop score drift: without anchors, an evaluator's 7 slowly turns into a 5, or the other way round.

**How to use them:**
1. Find the two anchors the artifact sits between (3 and 6, or 6 and 9).
2. Score inside that range by how far it has moved from the lower anchor toward the higher one. For example, clearly better than the 3 but well short of the 6 is a 4; nearly the 6 is a 5.
3. Score 1–2 only when it's worse than the 3 anchor. Score 10 only when it's beyond the 9.

The examples describe a landing page for a small specialty coffee roaster. Apply the same bar to other products.

## Design quality

| Score | Anchor |
|-------|--------|
| 3 | Hero uses a dark photo and a serif; the next section switches to a bright SaaS card grid in a sans; the footer is a library default. Three looks on one page. |
| 6 | One type pair and a warm palette throughout, but the sections don't relate: each could be from a different site in the same palette. The mood says "café", not "this roaster". |
| 9 | Kraft-paper texture, stamp-like labels and a tight two-family type system carry the shipping-crate mood from the hero to the checkout. Every section looks like it came from the same hands. |

## Originality

| Score | Anchor |
|-------|--------|
| 3 | Centered hero, "Discover your perfect brew", two buttons, then three icon cards (Fresh, Ethical, Fast). Could be any product. |
| 6 | Custom photography and a distinctive color, but the layout is still hero, cards and testimonial strip. Decoration is original; structure isn't. |
| 9 | Coffees are laid out as a roast-date timeline you scroll along, and each bag's flavor notes are a small chart. The structure comes from the product itself. |

## Craft

| Score | Anchor |
|-------|--------|
| 3 | Five font sizes with no scale; padding of 13, 20 and 27px; grey text on beige at 2.9:1; the nav wraps onto two lines at 390px. |
| 6 | Clear scale and 8px rhythm, but card titles and body text are too close in size, one button has a different radius, and the mobile hero crops the product. |
| 9 | Modular type scale, consistent rhythm, every text pair at AA or better, optical alignment of icons, and a deliberate mobile layout rather than a squashed desktop one. |

## Functionality

| Score | Anchor |
|-------|--------|
| 3 | "Shop" scrolls to a section with no prices; "Add to bag" looks clickable but does nothing; the cart icon has no state. |
| 6 | The main task works: you can add to the bag and see the count. But there's no empty-bag state, and the error on invalid quantity is a console log. |
| 9 | Add, change quantity and remove all work with clear feedback; empty, loading and error states are designed; it works from the keyboard; the main action is visible above the fold on mobile. |

## Keep these honest

- When a team overrides the criteria, add its own anchors here or in `docs/rubrics/`. Use real screenshots from past runs where you can.
- If scores and the user's own judgment keep disagreeing, the anchors are wrong. Fix them and record a lesson.
