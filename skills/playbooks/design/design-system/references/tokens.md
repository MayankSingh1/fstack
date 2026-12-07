# Design Tokens

A **token** is a named design decision: a name pointing at a value. `color-text-default → #131620`.
Tokens are the single source of truth shared by Figma and code. Change the value once, and every place that uses the token updates.

---

## What to tokenize

| Category | Examples |
|----------|----------|
| Color | Palette steps, text, backgrounds, borders, states |
| Typography | Family, size, line height, weight, letter spacing |
| Spacing | Padding, gaps, layout spacing |
| Sizing | Control heights, icon sizes |
| Radius | Corner rounding scale |
| Border width | 1px, 2px |
| Elevation / shadow | Shadow levels |
| Motion | Durations, easing curves |
| Layout | Breakpoints, grid margins, gutters |

### When tokens pay off

- Several platforms or products share one look
- A redesign, a new brand, or dark mode is likely
- Several people touch the UI

### When to skip them

- **A one-off value.** A color used in a single promo banner doesn't need a token.
- **Rule of thumb:** create a token once a value is used in **3 or more places**, or when it must change with a theme.

---

## The three tiers

```
Tier 3  Component   color-button-primary-bg        ← where it's used
           │ references
Tier 2  Semantic    color-action-primary           ← what it does
           │ references
Tier 1  Primitive   blue-600 = #1F35C1             ← what it is
```

| Tier | Name describes | Example | Who uses it |
|------|----------------|---------|-------------|
| **Primitive** (global) | The raw value | `primary-600`, `space-4`, `radius-2` | Only other tokens. Rarely used directly. |
| **Semantic** (alias) | The purpose | `color-text-subtle`, `color-bg-surface`, `space-inset-md` | Designs and most code |
| **Component** | The exact spot it's used | `button-primary-bg-hover` | That one component |

### Rules

- Designs and code use **semantic or component** tokens, never raw hex or px values.
- A primitive may be used directly only where adding an alias would add nothing. For example, a decorative avatar ring.
- **Never share one component's tokens with another.** Don't use `checkbox-bg` for a button. If you change it later, the button changes too.
- Don't point every component at one shared alias like `bg-everything`. Use separate aliases per purpose.
- Small projects can stop at two tiers (primitive + semantic). Add component tokens when components need to differ per theme or brand.

---

## Naming formula

```
category - property - item - variant - state
```

| Part | Options | Required? |
|------|---------|-----------|
| category | `color`, `font`, `space`, `radius`, `shadow`, `motion` | yes |
| property | `text`, `bg`, `border`, `icon`, `size`, `weight` | yes |
| item | `button`, `input`, `card`, `tab`, `link` | component tier only |
| variant | `primary`, `secondary`, `danger`, `sm`, `md`, `lg` | optional |
| state | `hover`, `pressed`, `focus`, `disabled`, `selected` | optional |

**Examples**

| Full | Short |
|------|-------|
| `color-background-button-primary-hover` | `color-bg-btn-primary-hover` |
| `color-text-default` | — |
| `space-inset-card` | — |

Pick either the full or the short form, then use it everywhere. Names must be predictable: someone should be able to guess a token's name without looking it up.

**Primitive naming:** hue plus step, `blue-50 … blue-900`, or a role plus step, `primary-50 … primary-900`. Use hue names if you'll have several brands; role names are fine for a single-brand product.

---

## Theming (light/dark, multi-brand)

The mechanism: **token names stay the same across themes; only the values they point to change.**

```
                    Light            Dark
color-bg-default  → white          → neutral-900
color-text-default→ neutral-900    → neutral-50
color-action-primary → primary-600 → primary-300
```

Components only use semantic and component tokens, so switching themes requires no change to any component.

### Steps

1. List what changes between themes: colors (almost always), sometimes radius, type, and shadows.
2. Create primitives once. They are shared by every theme.
3. Create the semantic set for the first theme.
4. Duplicate the set for each additional theme and repoint the references. For dark mode, flip the neutral scale: light themes use low steps for backgrounds and high steps for text, and dark themes do the reverse.
5. Check contrast in **every** theme. See `color.md`.

---

## Where tokens live

### Figma (Variables)

| Collection | Modes | Contains |
|------------|-------|----------|
| `Primitives` | one mode | Palette, space scale, radius scale |
| `Semantic` | `Light`, `Dark` (+ brands) | Aliases that point at Primitives |
| `Component` (optional) | inherits | Per-component aliases |

- In each collection, hide the primitives from publishing, or scope them to "no properties", so designers pick semantic variables instead.
- Name variables with slashes so they group into folders: `color/text/default`.
- Text styles and effect styles are still styles. Bind their values to variables where Figma supports it.
- Write a short description on each variable: what it is for.

### Code

The source of truth is a JSON file in [W3C Design Tokens](https://design-tokens.github.io/community-group/format/) format. Generate platform outputs from it with a tool such as Style Dictionary.

```
tokens.json  →  build step  →  tokens.css (web)
                            →  tokens.swift / colors.xml (native)
                            →  tailwind theme extension
```

- Starter files: `../templates/tokens.json` and `../templates/tokens.css`
- On the web, expose semantic tokens as CSS custom properties, and swap them with `[data-theme="dark"]` or `prefers-color-scheme`.
- **Tailwind:** map the theme to the CSS variables (`colors: { bg: 'var(--color-bg-default)' }`), so utilities follow the theme.

### Pipeline

1. A designer updates variables in Figma.
2. Variables are exported to `tokens.json`, through a plugin or the Figma Variables REST API, and committed.
3. CI builds the platform files, and apps pick them up on the next release.
4. The changelog records which tokens changed. See `documentation.md`.
