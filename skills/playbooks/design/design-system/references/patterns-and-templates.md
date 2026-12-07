# Patterns, Templates & Pages

---

## 1. Patterns

A **pattern** is the agreed way to handle a recurring problem. It answers the question "How do we do X here?" It is usually a rule plus some components, not a single component.

| Problem | Pattern |
|---------|---------|
| Content is loading | Loading |
| There is nothing to show | Empty state |
| Something failed | Error handling |
| A field is wrong | Form validation |
| An action can't be undone | Destructive confirmation |
| Many items | Pagination / infinite scroll |
| Users need to find something | Search & filter |
| A new user arrives | Onboarding |

A pattern can live only in design and documentation. Components must also exist in code.

### Example: Loading

| Situation | Use |
|-----------|-----|
| A single element or a quick action (< ~1s) | **Spinner**, inside the button or element that triggered it |
| A whole region or several elements loading at once (lists, cards, tables) | **Skeleton** that matches the final layout |
| A long task with known progress | **Progress bar** with a percentage or steps |
| Very fast actions (< ~300ms) | Nothing. A flash of a spinner feels slower. |

Rules:
- Keep the layout stable. Skeletons should match the size of the real content, so nothing jumps.
- Announce loading to screen readers with `aria-busy` or a polite live region.

### Example: Empty state

- **Minimum:** an illustration or icon, plus one line saying what belongs here.
- **Better:** a heading, a short explanation, and a primary action ("Create your first project") with an optional secondary action ("Import").
- **Alternatives to an empty screen:**
  - Starter content, such as templates or sample data.
  - Tips that teach the feature.
  - Suggestions based on what the user has done before.
- Write different copy for "nothing yet", "no search results" (offer to clear filters), and "error loading" (offer a retry).

### How to create a pattern

1. **Name the problem.** For example: "How do we show errors?"
2. **Research how others solve it.** Look through pattern libraries and well-known products, and note which components they use and how those are structured.
3. **Audit your own product.** List every place the problem shows up and how each one handles it today.
4. **Design one solution** that fits your context. Never copy a pattern unchanged.
5. **Document it** with:
   - When to use it and when not to.
   - The components involved.
   - Behavior rules.
   - Edge cases.
   - Do and don't examples.

### No dark patterns

Never design anything that tricks users into an action they didn't mean to take. Examples:
- A pre-ticked upsell checkbox.
- A dialog with no way to decline.
- A hidden cancel flow.
- "Confirmshaming" copy, such as "No thanks, I hate saving money".

For a full review of manipulation and behavior shaping, run `/ux-laws ethics <feature>`.

Rules:
- Every choice has a clear, equally visible way to decline or dismiss.
- Prices and commitments are shown before the user commits.
- Cancelling is as easy as signing up.

---

## 2. Templates

A **template** is a page structure without real content: components arranged in a layout, showing how they work together. It is the highest level of the system and handles dynamic content.

Templates help because they make screens fast to assemble, keep layouts consistent, and let more people build pages safely.

### How to create templates

1. **Audit** which page types appear most often. Typical ones: list, detail, form, settings, dashboard, auth, multi-step flow.
2. **Create high-level templates** for those common cases first, not for every edge case. Wireframe-level skeletons are fine at this stage. Example: header + left nav + main content + right rail.
3. **Add detailed templates** for typical content blocks, such as a table page, form page, settings page, or step-by-step flow.
4. Give each template a **mobile and a desktop version**.
5. Build templates in design first and test them on real use cases. Code them gradually afterward.

---

### Composition rules

Well-made modules can still add up to an incoherent page. Set rules for how modules combine:
- How many **loud** modules a page may have; for example, one hero and at most one promo per screen. See the loudness scale in `pattern-definition.md` §5.
- Each module's **role in the journey** and its place in the page hierarchy.
- Use the density presets (`spacing-and-layout.md`) to signal importance: spacious for high-impact sections, compact for supporting ones.
- Allow custom sections on high-impact pages rather than forcing reuse that weakens them.

### Test modules with users

Print the modules on cards. Have participants arrange them, annotate them, and talk through them, instead of completing linear tasks. Look for modules people ignore or misread, such as a step wizard taken for optional tabs.

---

## 3. Pages

A **page** is a template filled with real, representative content. Use pages to:
- Prove the system works with real data: long names, empty lists, errors.
- Test the system in **both light and dark themes**.
- Serve as reference screens for reviews and screenshots in the documentation.
