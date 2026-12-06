# Intake, Audit, Team & Principles

Use this before touching any token or component. It answers: *do we need a system, what is broken today, who owns it, and what do we believe?*

---

## 1. Do you need a design system?

A design system is shared styles, components, and rules, built in both design and code, so a product looks and behaves the same everywhere. It exists to serve a product. Never build one for its own sake.

### Signs you need one

Tick each one you find. Three or more means yes.

- [ ] Many near-identical grays, or no defined palette
- [ ] More than ~3 font families, or font sizes that differ by 1px across screens
- [ ] Spacing picked by eye (13px here, 15px there)
- [ ] Several versions of the same button, input, or card
- [ ] Nobody knows which version of an element is the current one
- [ ] Developers rebuild simple elements for each feature
- [ ] Design reviews keep arguing about which element to use
- [ ] More time spent styling UI than solving product problems

### Size the effort to the situation

| Situation | What to build |
|-----------|---------------|
| Early startup, one designer | Style guide (color, type, spacing) + the 5–10 components you use most |
| Growing product, a few teams | Tokens + component library + basic docs |
| Many products, platforms, or brands | Full system: tiered tokens, themes, coded library, doc site, governance |

**Always required at any size:** a style guide and consistent use of the components you have.

### Costs to tell the user about

- It never ends: it needs maintenance like any product.
- People need training and regular updates, or they won't adopt it.

---

## 2. Framing questions

Answer these in writing before designing anything. If the user can't answer, propose answers and confirm them.

1. What problems will the system solve? Name them concretely.
2. What result do we expect? For example: faster delivery, fewer UI bugs, or easier rebrands.
3. Why now, and what happens if we don't build it?
4. Who uses it? Designers, developers, PMs, external teams?
5. Which platforms does it cover? Web, iOS, Android, email, marketing?
6. **How much time and budget can we give it?** This is the most important question.

For a small project, a short list of goals is enough. For a larger one, also write a one-line purpose and a list of values.

### Choose the approach: adopt, adapt, or create

| Approach | What it means | Cost | Brand control | Pick when |
|----------|---------------|------|---------------|-----------|
| **Adopt** | Use an existing system as-is (Tailwind UI, MUI, shadcn/ui, Radix, etc.) | Low | Low | Tight deadline, small team, MVP |
| **Adapt** | Start from an existing system and change its brand layer and selected components | Medium | Medium | Most products: fast, with your own look |
| **Create** | Build your own from scratch | High | Full | Large or long-lived products and strong brands that need to stand out |

**Default for startups:** adopt first, then adapt step by step as real needs appear.

#### Adopt or adapt checklist

1. Compare 2–3 candidates for fit with your stack, style, and accessibility.
2. Learn its components, tokens, and conventions before changing anything.
3. Audit your current UI for the gaps between it and the chosen system.
4. **Adapt only:** customize the brand layer first. That means palette, type, radius, then components. Keep usability and maintainability intact.
5. Plan the work: list the components to migrate, set an order, and assign owners.
6. Roll out in stages, test with real screens, and keep adjusting.

---

## 3. Audit (existing products only)

The goal is a full inventory of what exists, so problems are visible and measurable. Also run a small audit **before changing any existing component**, to see what else the change touches.

### Steps

1. **Set the scope.** Decide what you're auditing: the whole product, one platform, or one component type.
2. **Collect everything**, working from large to small:
   flows → pages → sections → component types → individual components → styles (color, type, spacing, icons).
   - Use full-page screenshots for static screens and screen recordings for flows and animation.
   - Include every surface: web app, mobile apps, marketing site, emails, ads, and social templates.
   - In code, grep for raw hex values, px values, and font declarations.
3. **Organize what you collected.** Pick one method:
   - **One Figma file per product:** a page per screen, plus a "Styles" page and a "Components" page.
   - **Grouped by type:** global (header, footer), images, icons, buttons, forms, cards, navigation, feedback.
   - **A board:** one column per page and one card per section. Tag each card with the components it contains, then filter by tag to see the duplicates.
4. **Count the duplicates.** For example: "14 grays, 9 button styles, 23 font-size values, 31 spacing values."
5. **Write the findings** in three buckets:
   - **UI:** visual inconsistencies.
   - **Process:** design and dev handoff, communication, ownership.
   - **Technical:** hard-coded values, duplicated components, no theming.

### Audit checklist

- [ ] Palette is limited and intentional (each scale has 10 or fewer steps)
- [ ] One type scale is used everywhere
- [ ] Spacing values come from one scale
- [ ] Icons share one style, stroke, and size grid
- [ ] Interactive elements have consistent sizes, with touch targets of at least 44×44px on mobile
- [ ] Text and background contrast meets WCAG AA
- [ ] Repeated patterns look and behave the same (search, empty states, errors, loading)
- [ ] Every component has default, hover, focus, active, disabled, and loading/error states where relevant

### Code-side audit commands

```bash
# Unique hex colors
grep -rhoE '#[0-9a-fA-F]{3,8}\b' src | sort | uniq -c | sort -rn | head -40
# Unique px values
grep -rhoE '\b[0-9]+px\b' src | sort | uniq -c | sort -rn | head -40
# Font sizes
grep -rhoE 'font-size:\s*[^;]+' src | sort | uniq -c | sort -rn
```

---

## 4. Team

The team's size depends on budget, time, and how big the product is. The core is usually designers plus front-end developers.

| Role | Owns |
|------|------|
| Designer | Tokens, color, type, the Figma library, components, patterns |
| Front-end engineer | The coded library, token pipeline, and technical docs |
| Content designer / UX writer | Component names, UI messages, and doc writing |
| Accessibility specialist | Contrast, keyboard use, screen-reader behavior |
| Lead / PM | Roadmap, priorities, and contact with stakeholders |

In a small company, one person covers several roles.

### Team models

| Model | How it works | Fits |
|-------|--------------|------|
| Solo | One person owns the system part-time | Startups |
| Centralized | A dedicated full-time team serves the product teams | Large companies |
| Federated | People from several product teams build it together | Mid-size companies; spreads ownership |

The model usually changes as the company grows. Whatever you pick, make it official: name the owner, the roles, and the time each person gives.

---

## 5. Principles

Principles are short, product-specific rules that settle design debates, such as "Clarity over density." Don't copy another company's set.

### How to write them

1. Name one owner for this work.
2. Ask three things:
   - What is our main goal? Consistency, speed, accessibility, or craft?
   - What do our users need? Mobile-first, low bandwidth, many languages, assistive technology?
   - What does the team value most?
3. Collect input from designers, developers, and PMs. A short survey works. Involving people early helps adoption later.
4. Check each candidate against real user needs. For example, "minimal" must not remove context that users need.
5. Narrow to about **5 principles**. Write each as a short title plus one sentence explaining it.
6. Publish them, refer to them when explaining decisions, and revisit them yearly.

### Format

```markdown
**Clear before clever** — If a user has to think about the UI, we simplify it.
```
