# Documentation

Without documentation, you only have a component library. Documentation is what makes it a design system people can find, understand, and use the same way.

---

## 1. Pick a documentation type for your stage

| Type | Tools | Good | Bad | When |
|------|-------|------|-----|------|
| **Static** | Figma pages, Notion, Confluence, Google Docs | Fast; one designer can do it | Goes stale; hard to keep updated | Starting out |
| **Generated** | Storybook, Zeroheight, Supernova, GitBook, Docusaurus | Pulls live data from code or Figma; less manual work | Limited by the platform; needs some developer help | Growing teams |
| **Custom site** | Your own docs app | Anything you want | Costs money and people | Large organizations |

**Default:** start with Figma pages plus Storybook. Move to a generated docs site once more than one team uses the system.

---

## 2. Doc site structure

```
Get started
  ├─ About the system
  ├─ For designers (library setup, how to use)
  ├─ For developers (install, theming, tokens)
  └─ How to contribute
What's new
  ├─ Changelog
  └─ Roadmap
Principles
Foundations
  ├─ Color          (palette + semantic tokens + usage + contrast)
  ├─ Typography     (scale + styles + tokens)
  ├─ Spacing
  ├─ Layout & grid
  ├─ Radius, Elevation, Motion
  ├─ Iconography
  └─ Accessibility
Tokens              (what tokens are, tiers, naming, full list)
Components          (one page each)
Patterns            (optional)
Resources           (Figma links, code packages, brand assets)
```

**Tokens appear twice:**
- A dedicated Tokens page explains the concept and lists every token.
- Each foundation page shows the tokens relevant to it, next to its usage guidance.

---

## 3. Component page template

````markdown
# Button

One or two sentences: what it does and when a reader needs it.

## Preview
Live component (Storybook embed or Figma embed), never a static screenshot.
Show every variant, size and state.

## When to use
- Primary action in a form, dialog or card
- ...

## When not to use (use instead)
- Navigation to another page → **Link**
- On/off settings → **Switch**

## Anatomy
Numbered diagram: 1 Container · 2 Label · 3 Icon (optional)

## Variants
| Variant | Use for |
|---------|---------|
| primary | The single main action on a screen |
| secondary | Supporting actions |
| ghost | Low-emphasis actions, toolbars |
| danger | Destructive actions |

## Sizes & states
Table of sizes (height, padding, type) and states (default, hover, focus, pressed, disabled, loading).

## Do / Don't
- ✅ Keep labels short and start with a verb ("Save changes")
- ❌ Don't place two primary buttons side by side
- ❌ Don't make the button narrower than its label

## Accessibility
Keyboard behavior, ARIA, focus, contrast notes.

## Tokens
`button-primary-bg`, `button-primary-bg-hover`, `button-radius`, ...

## Code
```tsx
<Button variant="primary">Save</Button>
```
Props table: name · type · default · description.
````

**Writing rules:**
- Decide on the main audience first: designers, developers, or both. Write in their terms.
- Lead with "when to use". That is the first thing people look for.
- Use live components, not images. Images go stale.

---

## 4. Changelog

- Version every release with semantic versioning: `MAJOR.MINOR.PATCH`. A MAJOR bump means something breaking was renamed or removed.
- Group each release's changes under **Added**, **Changed**, **Fixed**, and **Deprecated / Removed**.
- Tag each entry with the layer it touches:

| Tag | Layer |
|-----|-------|
| `token` | Token values or names |
| `design` | The Figma library |
| `code` | The component code |
| `docs` | Guidelines or documentation |

- Always write a migration note for anything renamed or removed. For example: "`color-text-secondary` → `color-text-subtle`".

```markdown
## 1.4.0 — 2026-12-06
### Added
- [code][design] `IconButton` component
### Changed
- [token] `color-action-primary-hover` now primary-700 (was primary-500) for AA contrast
### Deprecated
- [token] `color-text-secondary` → use `color-text-subtle`; removal in 2.0
```
