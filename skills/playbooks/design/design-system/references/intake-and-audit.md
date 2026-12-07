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

### Purpose and ethos (required)

Before any principle or pattern, write two things. Every later decision should trace back to them.

- **Purpose:** one sentence. *"Help [who] [do what] [within which constraint]."*
- **Ethos:** 2–4 words for the values and spirit behind the product.

Reject anything that reads like marketing copy; the team has to actually believe it. Judge the finished system on two questions:
- Does the UI help people reach the purpose?
- Can the team build new areas without re-creating existing patterns?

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
6. **Find the duplication engine.** Ask *why* the duplicates were made: modules too hard to find, purposes unclear, no review before adding new ones? Write the answer as a process finding, phrased as "It is currently easier to create than to reuse because…". If you skip this, the cleanup undoes itself within months.

### Other kinds of audit

- **By purpose:** group elements by the job they do, not their type. This is the workshop in `pattern-definition.md` §2.
- **Focused:** after the first full inventory, audit one pattern group (promos, headers) or one style (color, motion, voice) at a time.
- **Recurring:** run a light inventory, about 2 hours, every quarter, to fold new one-offs back into the system.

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
| Hybrid | A small curating team, plus open contributions it actively invites | Most growing teams |

The model usually changes as the company grows. Whatever you pick, make it official: name the owner, the roles, and the time each person gives.

**Systems team role:**
- **Curator:** product teams build patterns to agreed standards, and the systems team reviews them and sends fixes back to the authors. Fits looser, distributed setups.
- **Producer:** the systems team builds most patterns, has the final say, and runs open feedback sessions. Fits strict, centralized setups.

Either way, act as an early partner, not a gatekeeper.

**Watch for these problems:**
- **Distributed:** if 1–2 people make most of the contributions, name an owner or a core team.
- **Centralized:** if a proposed module takes weeks to be accepted, the core team is a bottleneck.

A system mirrors how the organization communicates, so pick a model that fits the culture. Moving very autonomous teams to central curation is a cultural change, not just a process change.

### System profile

Record where the system sits on each scale, and why. These are spectrums, not binary choices, and a system can move along them over time.

| Scale | One end | Other end | Risk → mitigation |
|-------|---------|-----------|-------------------|
| **Rules** | **Strict:** exact specs, design and code in sync, formal review of new modules | **Loose:** sketches with notes, a light style collection, context over uniformity | *Strict* gets rigid → allow sanctioned experiments, and explain *why* each rule exists. *Loose* fragments → only choose it if everyone can state the purpose and principles without looking them up. |
| **Parts** | **Modular:** reusable modules (products that scale, many repeating parts, several teams) | **Integrated:** one-off, art-directed (campaigns, events, portfolios); shares brand styles only | *Modular* pays back slowly → set expectations. It can look generic → put distinctiveness in content and brand feel. Good modules can still add up to a messy page → set composition rules. |
| **Organization** | **Centralized** | **Distributed** | See team models above |

- Modularity can differ between design and code; decide for each separately.
- Don't copy a famous system's profile. Pick the mix whose downsides your team can manage.

---

## 5. Principles

Principles are short, product-specific rules that settle design debates, such as "Clarity over density." Don't copy another company's set.

### How to write them

1. Name one owner for this work.
2. Ask three things:
   - What is our main goal? Consistency, speed, accessibility, or craft?
   - What do our users need? Mobile-first, low bandwidth, many languages, assistive technology?
   - What does the team value most?
3. Collect input: each person writes **5 principles, each with a real screen from the product that embodies it**. Compare the lists. Big differences between disciplines, or between new and long-serving team members, show how aligned the team really is. Combine the shared themes.
4. Check each candidate against real user needs. For example, "minimal" must not remove context that users need.
5. Narrow to about **5 principles**. Write each as a short title plus one sentence explaining it.
6. Publish them, refer to them when explaining decisions, and revisit them yearly.

### Make them work

These add to the quality tests in `/ux-laws principles` (not a truism, opinionated, memorable), which you should also run.

- **Phrase each one as a question you can ask of a design.** "Is there a part we don't need?" is easier to apply than "Be simple."
- **Rank them,** or write them as "X over Y", so conflicts between principles always resolve the same way.
- **Link each one to a real example** in the product.
- **Use one set** for marketing, product, and support. Vary how strongly each one applies per touchpoint rather than writing separate sets.
- **Give each one 1–3 consequences at pattern level:**
  - a behavior rule, such as "optimistic UI for quick actions";
  - a content rule, such as "fit long titles; never truncate the message";
  - a performance gate.
  Record them in the component doc's "why it's designed this way".
- **Test them in every critique** ("does this pass our five?"). A principle nobody cites in reviews needs rewriting.

### Format

```markdown
**Clear before clever** — If a user has to think about the UI, we simplify it.
```

---

## 6. Buy-in and plan

### Make the business case with the cost of waste

Screenshots of inconsistent buttons rarely convince decision makers. Put numbers on the waste instead:

| Measure | How to show it |
|---------|----------------|
| Duplicate work | Number of teams × the cost of each team building the same element |
| Cost of a global change | Files or lines touched by one simple change, such as restyling every button. Show the diff. |
| Reuse economics | A reusable component costs about 2× a one-off to build once, then is nearly free each time it's reused |
| Time to market | Days to build a page from existing patterns vs weeks for new design |

- Add brand, trust, and shared-language arguments only if the audience values them.
- Use the audience's words. "Modular interface" may land better than "design system".
- Offer a small proof first: 1–2 people for one sprint on a contained area, measuring the time saved.

### Plan the work

- Set **two goals**, each with measurable objectives:
  1. **Systemize the UI:** principles, standardized patterns, the library, master design files, a front-end refactor.
  2. **Shared process:** a shared vocabulary, knowledge-sharing habits, governance, and onboarding new people to the system.
- Put the system's stories **on the main product roadmap**, not a separate one. That keeps the work visible and weighed against features.
- Promise steady progress, not a big launch. The value builds gradually.
- Before committing to modules across the whole product, try modular thinking on one small area first.
