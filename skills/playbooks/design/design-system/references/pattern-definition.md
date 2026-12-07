# Pattern Definition (Functional Patterns)

Functional patterns are the modules people act through: cards, menus, promos, forms, lists. This file covers what each one is **for**, how to tell when two modules are really one, and how to name custom modules. For building a component in Figma and code, see `components.md`.

---

## 1. Start from behaviors, not screens

Visual style, layout, and interactions change over the years. The behavior a pattern supports changes much less. A pattern without a written purpose tends to get rebuilt as a near-duplicate.

1. From research (journey maps, jobs-to-be-done), list **3–6 key behaviors** the product should enable or encourage. Phrase each so it's valuable to the user *and* the business. "Discover" is better than "Promote". The wording shapes the design.
2. Split the main journey into **3–4 stages**, for example: find → evaluate → act → return.
3. Break each behavior into concrete **actions**: scan, refine list, compare, save, book.
4. Build a **pattern map**: place the main modules (not icons or primitives) under the stage they serve. Design one area at a time, as a family of patterns linked by purpose, rather than page by page.
5. Give every module a **one-line purpose**: "Helps people ___ by ___." It goes at the top of the module's doc page.

**Before adding any module, ask:**
- What behavior does this stage need?
- Does a pattern for that behavior already exist elsewhere?
- How does the new one fit with its neighbors?

---

## 2. Purpose-grouping workshop

The standard audit (`intake-and-audit.md` §3) groups elements by type and counts duplicates. This exercise groups them by **purpose**, so things that look different but do the same job end up together, and things that look alike but do different jobs get separated.

**When:** after the basic UX direction is settled, not just before a redesign.

**Setup**
- 4–8 people: designers and front-end developers are required; add back-end, content, and product if you can. For larger groups, run it with representatives and debrief the rest.
- Pick the **10–12 screens or flows** the product can't exist without.
- Print or copy them twice. One set goes on the wall in journey order, for context. The other set gets cut up.

**Steps**
1. Next to each screen, write the behaviors and actions from §1. Flag screens where several behaviors compete for the main action.
2. Take one action at a time. Cut out **every** element that supports it, from every screen, and group them under a label such as "Refine list" or "View item".
3. Keep each group at one level of granularity. Don't put a whole list module next to a single button.
4. Where the same action is done with different controls (tabs here, a dropdown there), you've found an inconsistency to resolve.
5. Repeat later for smaller families: actions (buttons/links), headings, lists, tabs and menus, selection controls, feedback messages, navigation, images and icons. Define related elements **against each other**: link vs button, tabs vs menu, checkbox vs toggle.

---

## 3. Merge, split, or make a variant?

Run these three tests on any group of look-alikes.

### a. Specificity scale

Place each candidate on a line from **specific** (made for one context) to **generic** (usable anywhere).

| More specific | More generic |
|---------------|--------------|
| Fits its context well | Reusable |
| Hard to keep consistent | One change affects every use |
| Many of these → fragmentation | Too many of these → bland, samey UI |

### b. Content-structure comparison

Designer, developer, and content person do this together, sketching structure only, no visuals.

1. List the content slots each candidate needs: heading, image, label, body, action.
2. Mark each slot as **required** or **optional**.
3. Set the hierarchy and grouping of the slots.
4. Compare the candidates:
   - **Same underlying structure:** merge into one pattern that covers every use case.
   - **The structures can't be unified without hurting the purpose:** keep them separate.

The markup should mirror the agreed structure.

### c. Change-propagation question

Ask: *"If I change this one, do I want the others to change the same way?"* If the answer is no, they are separate patterns, however similar they look.

### Variants

Same structure, different context or emphasis → a **variant**. For each variant, record which styles belong to the core pattern and which belong only to the variant, so you can predict the effect of a change.

Map each content slot to a named style. For example, "item title" uses `heading-sm` or `text-lg`. Standardize character limits and image ratios so one pattern can take more kinds of content.

---

## 4. Naming custom modules

Generic primitives use industry-standard names (see `components.md`). Product-specific modules, such as promos, content blocks, and page sections, usually have no standard name. Name them yourself, following these rules:

- **Name by purpose or action, never by look.** "Pink box" or "Big image header" ties the module to its current style, is hard to find, and gives no hint of when to use it.
- Describe the module with verbs from both sides, user and business. Then ask what else the same action could apply to. A name that captures the function encourages reuse.
- **Short and memorable beats long and precise.** "Spotlight" is better than "Large promotional content tile with image". A forgotten module gets rebuilt.
  - Metaphors from other fields work well (architecture, publishing, theater).
  - **Name families** help, for example "Whisper" and "Shout" for a quiet and a loud promo.
  - A name can carry its own usage rule. For example, a "Hero" module implies only one per page.
- **Start specific, then rename to generic** once the module is cleared for wider use. "Course tabs" becomes "Page tabs". The rename tells everyone the module is now available.
- **If no name fits, the purpose is unclear** or overlaps with another module. Go back to the purpose; merge or cut the module if needed. Don't force a name.

### Team naming process

1. Write the module's purpose in one sentence before proposing any names.
2. Post the mock-up, its purpose, what makes it different, and 2–3 draft names in a shared channel. Get input from content, engineering, and design or research. A side benefit: someone often spots an existing duplicate.
3. The designer and developer pair who own the module make the final call, so the debate doesn't run forever.
4. Use the name everywhere from then on: Figma, code, docs, tickets, PR titles, and conversation.

---

## 5. Loudness scale

Rank sibling patterns by **how loudly they speak**. Apply this to actions, promotional modules, and alerts and messages.

```
quiet ─────────────────────────────────────────── loud
text link · secondary button · primary button · hero CTA
inline note · info banner · warning banner · blocking dialog
```

- Imagine the screen being read aloud. Where does the voice rise? Express that through visual hierarchy. It also gives screen-reader users a sensible structure.
- Before you create a new pattern, check whether one already exists at that volume.
- Modules on the same page must not all shout. See the composition rules in `patterns-and-templates.md`.

### Actions: CTA vs standard link

Classify actions by role, not by element:

- A **call to action (CTA)** is a prominent, standalone action.
  - Use a **CTA button** when the action happens in the current context (save, submit, add).
  - Use a **CTA link** when the action takes the user somewhere else (view all, go to settings).
  - Give the two a subtle visual difference.
- A **standard link** is an optional path embedded in content.
- Agree on what **"primary"** means: the single most important action *per screen*. Allow only one per screen.
- Rare special-case actions, such as "Reserve" ↔ "Cancel reservation" with their own animation, are allowed. Keep them rare so the general rules still hold. They are good candidates for signature moments (see `brand-feel.md`).
- Write the team's shared definitions of *button* and *link* into the docs. Designers and developers often mean different things by them.

---

## 6. Treat content as a hypothesis

When designing a module, state what content it is meant for ("short, scannable, supporting snippets"). Then test it with real content. When real content keeps failing to fit, find out which of these is the cause:

| Cause | Fix |
|-------|-----|
| The purpose was wrong | Go back to the behavior in §1 |
| The design doesn't serve the purpose | Redesign the module |
| The content is being forced into the wrong pattern | Edit the content, or pick another pattern |

Never patch a single case with a one-off tweak, such as a custom heading size for one long title. Fix the structure instead, for example by placing critical elements where content length can't push them out of view.
