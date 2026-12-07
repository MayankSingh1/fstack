# Documentation

Without documentation, you only have a component library. Documentation is what makes it a design system people can find, understand, and use the same way.

The library reflects the system; it can't fix it. A library full of loosely related patterns points to teams that aren't talking to each other, not to a tooling problem. Don't measure progress by how many components are documented.

---

## 1. Pick a documentation type for your stage

| Type | Tools | Good | Bad | When |
|------|-------|------|-----|------|
| **Static** | Figma pages, Notion, Confluence, Google Docs | Fast; one designer can do it | Goes stale; hard to keep updated | Starting out |
| **Generated** | Storybook, Zeroheight, Supernova, GitBook, Docusaurus | Pulls live data from code or Figma; less manual work | Limited by the platform; needs some developer help | Growing teams |
| **Custom site** | Your own docs app | Anything you want | Costs money and people | Large organizations |

**Default:** start with Figma pages plus Storybook. Move to a generated docs site once more than one team uses the system.

**Content before tooling.** Write the pattern content first, in any shared doc tool; a folder of docs is a working first library. Choose and build the site later. Make the docs useful to every discipline. Developer-only docs push designers to redraw components, and docs written without content designers produce patterns that break with real copy.

### Keep design, code, and docs aligned

- Use the same names, folder structure, and stated purpose in the design kit, the code, and the docs. Agreeing on concepts matters more than perfect pixel sync.
- Decide how much drift you can tolerate. Strict systems need tight sync; loose ones can live with some drift (see the system profile in `intake-and-audit.md` §4).
- **The coded library is the source of truth.** Keep the master design file to stable core parts.
- Let every discipline edit descriptions, so upkeep doesn't fall on front-end developers alone.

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
Principles          (+ personality traits and signature patterns, see brand-feel.md)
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

### Organize the components section

Split the top level into **Foundations** (styles) and **Components** (modules). Then organize components in one of these ways:

| Option | Good | Watch out |
|--------|------|-----------|
| Alphabetical | No arguments about categories | Hard to scan once the list is large |
| Hierarchy (core → compound) | Encourages reuse | Keep it to 2 levels; don't debate which level a module belongs to |
| By purpose (promote, progress, communicate, social…) | Suggests where to use each module | Needs purposes defined first (`pattern-definition.md`) |
| From card sorts with users of the system | Matches how people think | Needs ongoing research |

- Strict systems tend to document larger units (flows, templates). Loose systems document small parts and leave combining them to designers.
- **Findability test:** ask people to find 5 modules they'd need for a task. Re-test whenever duplicates appear or people say they "couldn't find it".

### Document foundations by usage

- Document what each style is **for**, not just its values: color by role, type pairings shown in context, and don'ts for likely misuse.
- **Cross-reference both ways.** A component page lists the styles it uses; a foundation page lists where each style is used.
- **Interactive-states grid:** one page showing hover, focus, active, and disabled states for every interactive element side by side, so state rules stay consistent across the system.

### Glossary

- Keep a glossary of module and UI terms. Give each term its name, its purpose, when to use it, and the aliases *not* to use. The pattern library can serve as this glossary.
- Writing the glossary forces the team to agree on what each term means. A shared word is not enough; people must also share *how* the thing is used.
- **Drift check, every 6–12 months:** ask people from several disciplines to define 5 key terms. If their answers differ, the language is drifting. Also check usability findings: do users understand each element the way it was intended?

---

## 3. Component page template

````markdown
# Button

**Purpose:** what is it, what is it for, and how does it achieve that? (1–2 sentences, not a generic description)
**Owner:** designer + developer · **Related:** <similar or alternative patterns, to prevent duplicates>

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
Content limits, agreed with content design: max characters per slot, image ratios, min/max items.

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

## Why it's designed this way
Which principle shapes it, and what that means for its behavior or content.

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
- Use live components, not images. Images go stale. If a behavior can't be shown live, use a GIF.
- Example content should be realistic and express the purpose. No lorem ipsum.
- Show variants side by side as a set, with what makes each one different and when to choose it.

### Adding patterns to the library

- **Pick an inclusion rule** and write it down:
  - (a) add everything new, with a strict duplicate check;
  - (b) add on the 2nd or 3rd use, keeping a log of undocumented one-offs;
  - (c) generic purpose → add it; specific purpose (seasonal, one event) → one-off. Whoever builds a one-off shares it and says why. Promote it if another team needs it.
- **Submission:** name, purpose, author, date, and a screenshot in context.
- **Triage cadence:** for example, every two weeks, approve or archive each item in the backlog.
- **Definition of done:** "added to the library" is part of the story that creates the component.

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
