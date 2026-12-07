# Components

Build components from small to large, connect them to tokens, and test them before release.

---

## 1. Before you build anything

### Hierarchy

Build simple parts first, then combine them. The labels matter less than the order:

```
Tokens → Core components → Compound components → Patterns → Templates → Pages
         (Button, Icon,     (Search bar, Avatar    (Loading,   (Layout     (Template
          Avatar, Input)     group, Card, Nav)      Empty)      skeleton)   + real content)
```

- A **core** component can't be split into smaller parts that would still mean something. Examples: button, icon, avatar, badge, input, checkbox, tooltip.
- A **compound** component combines core ones. Examples:
  - An avatar group is several avatars plus a "+5" counter and a tooltip.
  - A search bar is an input, an icon, and a button.
- A complete set of core components makes compound ones quick to build.

### Naming

- Use the **industry-standard name**. That means `Input`, not "Form field box", and `Dialog`, not "Popup thing".
- To find the standard name, check component galleries and the Open UI project.
- Use the **same name in Figma, code, and docs**. Component props should match the Figma properties too.
- Write names in PascalCase in code (`IconButton`) and Title Case in Figma (`Icon Button`).
- Product-specific modules with no standard name, and decisions about merging, splitting, or making a variant: see `pattern-definition.md`.

### Scalability

- Every component follows the same structural logic: the same property names (`size`, `variant`, `state`), the same size scale (`sm`, `md`, `lg`), and the same spacing and color tokens.
- Design for likely future needs. If a selectable card might later need a price label or a secondary action, add an optional slot now.

### Connect tokens

Bind every fill, stroke, radius, padding, gap, and text style to a token or style. A common mistake is to create tokens and then never apply them.

### Four categories

Use these to organize the library:

| Category | Purpose | Examples |
|----------|---------|----------|
| **Inputs** | Let users enter data or act | Button, Input, Select, Checkbox, Radio, Switch, Slider, Date picker |
| **Feedback** | Tell users something | Alert, Toast, Tooltip, Progress, Spinner, Skeleton, Badge, Dialog |
| **Navigation** | Move users around | Tabs, Breadcrumb, Pagination, Nav bar, Sidebar, Link, Menu |
| **Containers** | Hold content | Card, List, Accordion, Sheet, Divider, Table |

---

## 2. Start with the Button

The Button uses almost every foundation: color, type, spacing, sizing, radius, icons, states, focus, and motion. Build it first. Each decision you make becomes a token or a rule you reuse for every other component.

### Define the axes for every component

| Axis | Button example |
|------|----------------|
| **purpose** (first) | Trigger the single most important action in its context |
| **size** | `sm` 32px, `md` 40px, `lg` 48px |
| **variant** (type) | `primary`, `secondary`, `ghost`, `danger` |
| **state** | `default`, `hover`, `focus`, `pressed`, `disabled`, `loading` |
| **content** | label only, icon left, icon right, icon only |
| **theme** | handled by variable modes, *not* by variants |

### Button size table (starter)

| Size | Height | Padding (x) | Label | Icon | Gap |
|------|--------|-------------|-------|------|-----|
| sm | 32 | 12 | text-sm / 14 | 16 | 4 |
| md | 40 | 16 | text-md / 16 | 20 | 8 |
| lg | 48 | 20 | text-md / 16 | 20 | 8 |

The **icon-only** button is square: width = height. It must have an `aria-label`.

### Accessibility basics for every interactive component

- Use the real element: `<button>` for actions and `<a>` for navigation.
- Show a visible focus ring with `:focus-visible`, at least 2px, and at 3:1 contrast against its surroundings.
- The hit area is at least 44×44px on touch screens. Extend it with padding or a pseudo-element if the visual is smaller.
- **Loading state:** keep the button's width, set `aria-busy="true"`, and block repeat clicks.
- **Disabled state:** use `disabled` when it's truly inactive. Use `aria-disabled` when you still need it focusable, for example to show a tooltip explaining why.

---

## 3. Build it in Figma

Use a **hidden base component plus a public component**. It keeps the number of variants small and lets you change everything from one place.

1. **Create the base component.** Name it `_Button Base`, or `.Button Base`. The leading `_` or `.` keeps it out of the published library, so nobody uses it directly.
   - Use auto layout, with **Hug** for both width and height.
   - Bind padding and gap to spacing variables.
   - Set height through padding plus line height. A fixed height breaks size switching.
   - Add component properties:
     - **Boolean:** `Show icon left` and `Show icon right`.
     - **Instance swap:** `Icon`.
     - **Text:** `Label`.
     - **Variant:** `Size` (sm, md, lg).
2. **Create the public `Button` component set.** Nest the base inside it.
   - Add variant properties for `Variant` (primary, secondary, ghost, danger) and `State` (default, hover, focus, pressed, disabled).
   - Bind fills, strokes, and text colors to **semantic color variables**. Light and dark come from variable modes, not variants.
   - Under Properties, use **"Expose properties from nested instances"** on the base. Size and icon controls then show on `Button` without multiplying variants.
3. **Name every layer consistently:** `Container`, `Label`, `Icon Left`, `Icon Right`. Overrides follow layer names, so a mismatched name loses them.
4. **Repeat the pattern** for Input, Select, Checkbox, Avatar, Badge, and Card.

### Icons

- Use one icon set, one style, and one grid: 24px with a 2px safe area and a consistent stroke.
- Inside each icon component, merge the vector parts into **one layer with the same name** (for example `Vector`) across all icons. Otherwise swapping icons loses the color override.
  - For two-tone icons, keep two consistently named layers: `Stroke` and `Fill`.
- Name icon components `name / style`, for example `arrow-right / outline` and `arrow-right / filled`.
- Prefer an icon library that is already set up for Figma and has a matching code package.

### Code side (mirror the Figma API)

```tsx
<Button variant="primary" size="md" iconLeft={<Plus />} loading={false}>
  Add item
</Button>
```

- Props match the Figma properties one-to-one.
- Styles read only from semantic or component tokens, never raw values.
- Write a story or example for every variant × state combination.

---

## 4. Test before release

### Build quality

- [ ] Layers and properties follow the naming rules.
- [ ] Every combination of properties renders correctly. Try them all.
- [ ] All colors, spacing, radius, and text are bound to tokens or styles, with no detached values.
- [ ] Long text wraps or truncates as intended. Test a 3× longer label and a translated label.
- [ ] Resizing the component behaves correctly: Hug, Fill, and Fixed.
- [ ] Swapping the icon keeps its color and size.
- [ ] Light and dark modes both look right, and contrast passes.

### Usability for the people who use the component

- [ ] **Composition:** the properties are easy to understand and set.
- [ ] **Content:** text and images are easy to replace.
- [ ] **Discoverability:** the component is easy to find in the assets panel, named and categorized clearly.
- [ ] **Overrides:** it's easy to customize what should be customizable, and hard to break what shouldn't change.

### Code quality

- [ ] Keyboard: Tab, Enter, Space, Esc, and arrow keys where relevant.
- [ ] The screen reader announces the right name, role, and state.
- [ ] Automated accessibility checks pass, run with `/a11y`.
- [ ] Visual snapshot or story coverage for every variant.

### How to test

Play with the component. Change overrides, swap icons, switch size, state, and mode, drop it into a real screen, and look for anything that breaks.

---

## 5. Suggested build order

1. Button, Icon Button, Link
2. Input, Textarea, Select, Checkbox, Radio, Switch
3. Badge, Avatar, Tag/Chip, Tooltip
4. Alert, Toast, Spinner, Skeleton, Progress
5. Card, List item, Divider, Accordion
6. Tabs, Breadcrumb, Pagination, Menu
7. Dialog, Sheet/Drawer, Popover
8. Table, Data grid
9. Compound pieces: Search bar, Form field (label + input + help text + error), Avatar group, Nav bar, Sidebar
