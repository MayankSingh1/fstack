# Spacing, Grids & Layout (+ Radius, Elevation, Motion)

---

## 1. Spacing

### Terms

- **Inset (padding):** the space inside a component.
- **Gap / stack:** the space between items inside a group.
- **Layout spacing:** the space between sections and regions of a page.
- **Base unit:** the smallest step. Every other value is a multiple of it.
- **Hard grid:** every element snaps to the base grid.
- **Soft grid:** only the *space between* elements follows the scale. This is easier to work with, and **recommended**.

### Base unit

- Use **4px**. It's fine enough for small UI and divides evenly.
- 8px also works for marketing sites, but it's often too coarse inside components.
- Avoid odd bases such as 3 or 5. Centering produces half-pixels.

### The scale

All values are multiples of 4. The scale is tight at the small end and grows faster at the large end (non-linear). Don't let neighbors like 124 and 128 both exist. Pick one.

| Token | px | rem | Typical use |
|-------|----|-----|-------------|
| `space-0` | 0 | 0 | — |
| `space-1` | 4 | 0.25 | Icon–label gap, badge padding |
| `space-2` | 8 | 0.5 | Gaps between related items, tight card stacks |
| `space-3` | 12 | 0.75 | Compact padding |
| `space-4` | 16 | 1 | Default component padding, mobile page margin |
| `space-5` | 20 | 1.25 | — |
| `space-6` | 24 | 1.5 | Card padding, gap between groups |
| `space-8` | 32 | 2 | Section padding |
| `space-10` | 40 | 2.5 | — |
| `space-12` | 48 | 3 | Gap between sections |
| `space-16` | 64 | 4 | Large section gap |
| `space-20` | 80 | 5 | Hero and section spacing on marketing pages |
| `space-24` | 96 | 6 | — |
| `space-32` | 128 | 8 | Page-level spacing |

### Naming

- **Numeric** names, where the number is the multiple of 4 (`space-4` = 16px), make it easy to add a new step later. **Recommended.**
- T-shirt names (`space-xs`, `space-sm`, `space-md`) are easier to remember but harder to extend.
- Optionally, add semantic aliases on top: `space-inset-card` → `space-6`, `space-stack-section` → `space-12`.
- Use the same naming style as typography.

### Usage ranges

| Range | Values | For |
|-------|--------|-----|
| Small | 0–8 | Inside compact components: icon gaps, badges, table cells, button groups |
| Medium | 12–24 | Padding of buttons, inputs, and cards; avatar-to-text gaps |
| Large | 32–128 | Between page sections and regions; hero spacing |

Related things sit closer together than unrelated things (the proximity principle). The space between groups should be larger than the space inside a group.

### Element-first vs content-first

- **Element-first:** the element has a fixed height, and padding fills the rest. Use this for buttons, inputs, selects, and chips. Control heights are tokens: `size-control-sm 32`, `md 40`, `lg 48`.
- **Content-first:** the padding is fixed, and the height follows the content. Use this for cards, alerts, and list items.

### Density presets

Tie heading contrast and padding together so a section's importance is easy to read:

| Preset | Heading vs body | Padding | Use for |
|--------|-----------------|---------|---------|
| Spacious | Large ratio (e.g. `heading-xl` over `text-md`) | `space-12`+ | Promo and high-impact sections |
| Regular | Medium ratio | `space-6`–`space-8` | Most sections (default) |
| Compact | Heading barely larger than body | `space-3`–`space-4` | Supporting modules, dense data |

### Figma tips

- Set the *Big nudge* (Shift + arrow) to **8px** in Preferences → Nudge amount.
- Store the spacing scale as number variables, and bind padding and gap to them in auto layout. Values typed in by hand won't update when the token changes.

---

## 2. Breakpoints

You can't design for every device, so pick a few ranges that cover your users.

| Name | Min width | Design frame |
|------|-----------|--------------|
| `sm` (mobile) | 0 | 360 or 375 |
| `md` (tablet) | 768 | 768 or 834 |
| `lg` (laptop) | 1024 | 1280 |
| `xl` (desktop) | 1280 | 1440 |
| `2xl` (wide) | 1536 | 1920 (check the large-screen behavior) |

Design the **smaller** desktop size first (1280), then check how it scales up. Only start from 1440+ if your analytics show most users are on large screens.

---

## 3. Grids

### Parts

- **Columns:** the vertical content tracks.
- **Gutters:** the space between columns (`gap` in CSS).
- **Margins:** the space between the content and the screen edge.
- **Container:** the maximum content width.

### Grid behavior

| Type | Columns | Margins | Figma setting | Use for |
|------|---------|---------|---------------|---------|
| **Fluid** | Stretch | Fixed | Stretch | Web apps and dashboards that use the full width |
| **Fixed** | Fixed width | Grow | Center | Content and marketing pages that need a max width |
| **Hybrid** | Mixed | — | Several grids | Full-bleed header, footer, and images with a fixed content column |

Mobile grids are always fluid.

### Layout behavior

| Type | What it does |
|------|--------------|
| **Responsive** | Content reflows to fit the screen. This is the default. |
| **Adaptive** | A separate layout at each breakpoint. Expensive to build, so use it only when the experience must differ between devices. |
| **Strict** | Doesn't change; scrolls instead. Use it for data tables and charts below a minimum width. |

### Starter grids

| Breakpoint | Columns | Margin | Gutter |
|------------|---------|--------|--------|
| Mobile 360–375 | 4 | 16 | 16 |
| Tablet 768–834 | 8 | 32 | 24 |
| Laptop 1280 (app) | 12 | 32 | 24 |
| Laptop 1280 (marketing, fixed) | 12 | auto | 24, container 1200 |
| Desktop 1440–1920 (marketing) | 12 | 80–160 | 24–32 |

### Typical margins

- **Mobile:** 16 (the most room for content) or 20–24 (more air).
- **Tablet:** 32–40.
- **Dashboard:** 24–32.
- **Marketing desktop:** 80–160.

### Gutters

Use **16–24px**. Wider gutters feel airier, but make them too wide and the columns stop reading as one group.

### Fixed column-width formula

```
column = (container − gutter × (columns − 1)) ÷ columns
example: (1200 − 24 × 11) ÷ 12 = 78
```

### Complex layouts

- **Split the 12 columns** into regions: `3 / 9` (sidebar + main), `8 / 4` (main + rail), `3 / 6 / 3`, `2 / 8 / 2`.
- **Fixed sidebar:** the sidebar keeps the same width at every breakpoint, and the main area is fluid. This is the most common app shell.
- **Dense dashboards:** mix fixed panels (navigation, filters) with fluid content. When columns stop helping, rely on the spacing scale alone.

### Figma setup

1. Create a frame.
2. Add a Layout grid, set it to Columns, and choose Stretch or Center.
3. Set the count, margin, and gutter.
4. Save it as a grid style: `Grid/Mobile`, `Grid/Tablet`, `Grid/Desktop`.

### Grid tokens

```
breakpoint-md = 768
grid-columns-lg = 12
grid-margin-lg = {space-8}
grid-gutter-lg = {space-6}
container-max = 1200
```

Reference the spacing tokens wherever you can.

---

## 4. Radius, elevation, motion

### Radius

| Token | px | Use |
|-------|----|-----|
| `radius-none` | 0 | Tables, full-bleed areas |
| `radius-sm` | 4 | Checkboxes, tags |
| `radius-md` | 8 | Buttons, inputs |
| `radius-lg` | 12 | Cards, popovers |
| `radius-xl` | 16 | Modals, sheets |
| `radius-full` | 9999 | Pills, avatars |

**Nested corners:** the inner radius equals the outer radius minus the padding, so curves stay parallel.

### Elevation

Use 3–5 levels at most.

| Token | Use |
|-------|-----|
| `shadow-0` | Flat |
| `shadow-1` | Cards, raised buttons |
| `shadow-2` | Dropdowns, popovers |
| `shadow-3` | Modals, dialogs |
| `shadow-4` | Toasts, drag previews |

Higher levels have a larger blur and offset and a lower opacity. In dark mode, show elevation with lighter surface colors instead.

### Motion

| Token | Value | Use |
|-------|-------|-----|
| `motion-duration-fast` | 100ms | Hover and press feedback |
| `motion-duration-base` | 200ms | Toggles, small transitions |
| `motion-duration-slow` | 300ms | Modals, drawers, page elements entering |
| `motion-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Most transitions |
| `motion-ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Elements leaving |

Always respect `prefers-reduced-motion`: cut the movement and keep only the fades.

For which motion to use where, and how it should feel, see `brand-feel.md` §5.
