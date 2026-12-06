# Typography

Every ad-hoc text style makes later changes harder. Define a small set of styles and use only those.

---

## 1. Choose a typeface

- Choose for **legibility first**, personality second. Look for:
  - a large x-height
  - clearly different shapes for `Il1` and `O0`
  - many weights
  - good rendering at small sizes
- Use **one family**, two at most (for example, one for headings and one for body). Weight and size give you enough hierarchy.
- The family needs **at least 4–5 weights**: regular 400, medium 500, semibold 600, bold 700. Avoid weights below 400 for UI text.
- Safe default: **Inter**. Free alternatives: DM Sans, Work Sans, Open Sans, IBM Plex Sans, Geist.
- **System font stack** (zero load time):
  ```css
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  ```
- **Monospace** (for code or tabular figures): `ui-monospace, "SF Mono", Menlo, Consolas, monospace`.

---

## 2. Units

| Unit | Relative to | Use |
|------|-------------|-----|
| `px` | nothing (a reference pixel) | Designing in Figma |
| `rem` | the root font size (16px by default) | **Code: font sizes, spacing, line heights** |
| `em` | the parent element's font size | Things that should grow with their own text, such as icon size inside a button |
| `pt` / `dp` | — | iOS / Android equivalents of px |

- **Design in px and ship in rem.** Divide px by 16 to get rem: `24px = 1.5rem`.
- `rem` respects the user's browser font-size setting, which matters for accessibility.
- `em` compounds when elements are nested, so use it sparingly.
- **In the docs,** list every value in both px and rem: `16px / 1rem`.

---

## 3. Build the type scale

Keep the scale small: about **8–12 sizes** in total.

1. **Choose the body size.** Use **16px** (16–18px is the usable range). Body text covers paragraphs, inputs, labels, menus, and lists.
2. **Small sizes:** step down in 2px increments, `14, 12`. Don't go below 12px for readable text; 10–11px is the absolute floor and is only for tiny labels.
3. **Text and heading sizes:** step up by 2px, then by 4px: `18, 20, 24, 28, 32`.
4. **Display sizes:** step up by 8px or more: `40, 48, 56, 64, 72`. Only add these if you have marketing or hero sections.
5. The gaps should **widen as sizes grow**. 1px steps are too close to tell apart; the big gaps belong only at the top of the scale.

**Starter scale:** `12, 14, 16, 18, 20, 24, 28, 32, 40, 48, 56` px.

A modular ratio, such as 1.25 or 1.333, also works. Fixed increments are simpler, and the steps land on round numbers.

---

## 4. Line height

| Text | Line height |
|------|-------------|
| Body text (12–18px) | **font size × 1.5** (16 → 24). The usable range is 1.4–1.7. |
| Headings (20–32px) | × 1.2–1.4 |
| Display (40px+) | × 1.0–1.2 |

- **Snap line heights to the 4px grid**, and keep them even. This makes component heights come out even too (a 40px button, not a 37px one).
- The bigger the text, the smaller the line-height multiplier.
- Leave letter spacing at the default unless:
  - the text is all caps (add +0.5% to +5%), or
  - it's large display text (add −1% to −2%).

---

## 5. Name the styles

| Approach | Example | Good for |
|----------|---------|----------|
| Size-based | `text-sm`, `text-md`, `heading-lg` | Most products, and multi-platform. **Recommended.** |
| HTML-based | `h1`, `h2`, `body`, `caption` | Content sites |
| Purpose-based | `button-label`, `modal-title` | Only as component tokens on top of one of the above |

- Size names can't fit a new in-between size later. Plan the full scale up front, or use numeric names (`text-100 … text-900`).
- **Agree the names with engineering** before handoff. They must match in Figma and in code.

---

## 6. Starter style set

**Text** (body and UI). Give each style 2–3 weights (regular, medium, semibold):

| Style | Size / line height |
|-------|--------------------|
| `text-xs` | 12 / 16 |
| `text-sm` | 14 / 20 |
| `text-md` (base) | 16 / 24 |
| `text-lg` | 18 / 28 |

**Headings** (one weight each, semibold or bold):

| Style | Desktop | Mobile |
|-------|---------|--------|
| `heading-xs` (h6) | 20 / 28 | 18 / 28 |
| `heading-sm` (h5) | 24 / 32 | 20 / 28 |
| `heading-md` (h4) | 28 / 36 | 24 / 32 |
| `heading-lg` (h3) | 32 / 40 | 28 / 36 |
| `heading-xl` (h2) | 40 / 48 | 32 / 40 |
| `heading-2xl` (h1) | 48 / 56 | 36 / 44 |

**Display** (marketing only; bold): `display-sm 56/64`, `display-md 64/72`, `display-lg 72/80`.

### Responsive rules

- Headings go **one step down on mobile**. Display styles go 2–3 steps down. Body sizes stay the same.
- In code, use media queries or `clamp()` per semantic heading token, rather than separate mobile style names.

---

## 7. Set it up

### Figma

1. First, type out each style as plain text layers and review them together on one artboard.
2. Then create text styles named with slashes, like `Text/MD/Regular` and `Heading/LG`. The slashes group them into folders.
3. Store the size and line-height numbers as variables (`font/size/md = 16`), and bind them in the text styles. Use a `Mobile` / `Desktop` mode on a `Typography` collection to switch heading sizes.
4. Bind components to text styles only, never to free-set sizes.

### Code

```css
:root {
  --font-family-sans: Inter, system-ui, sans-serif;
  --font-size-md: 1rem;      /* 16px */
  --line-height-md: 1.5rem;  /* 24px */
  --font-size-heading-lg: 1.75rem; /* 28px mobile */
}
@media (min-width: 1024px) {
  :root { --font-size-heading-lg: 2rem; } /* 32px desktop */
}
```

---

## 8. Document it

Give each group (text, heading desktop, heading mobile, display) its own table, with these columns:

- token / style name
- weight
- size (px · rem)
- line height (px · rem)
- a live sample

Only note letter spacing when it differs from 0. Put a version number and date on the page.
