---
name: first-impression-audit
description: "Design playbook for auditing and fixing the first seconds of an experience: landing pages, onboarding, first launch, store pages and first empty states. Uses the psychology of first impressions, the halo effect, aesthetics and Gestalt grouping, then ranks fixes by impact and applies them."
---

# First Impression Audit

People decide whether they like a product in a fraction of a second, and that judgment colors how they rate everything after it, including how easy it is to use. This playbook audits the first seconds of an experience against the research, ranks fixes by impact, and applies them.

> Built on `/ux-psychology` concepts 11, 13, 14, 02 and 05, from Phil Turner, *A Psychology of User Experience* (Springer, 2017).

## When to Use

| When this happens | Run this playbook |
|-------------------|-------------------|
| A landing page or marketing site is built or redesigned | Yes |
| Onboarding or first launch is built or changed | Yes |
| A store listing, demo or ad sets up the first session | Yes, with Step 6 focus |
| Bounce rate is high or "what is this?" appears in feedback | Yes |
| The first empty state after sign-up looks unfinished | Yes |
| A single error or wait state needs work | No, use `/emotional-moments` |

## Playbook Steps

```
PLAYBOOK: First Impression Audit
──────────────────────────────────────

□ Step 1: Define the first moment
  └─ Which screen does a new person see first? From which source (ad, search, store, link)?
  └─ What should they understand in 5 seconds: what it is, who it's for, the next step
  └─ Calls: /how-ui (when auditing code, to find the components that render it)

□ Step 2: Capture the first view
  └─ Screenshot the first viewport at desktop (1440×900) and mobile (390×844)
  └─ Record load behavior: layout shift, late fonts, image pop-in
  └─ Principle: Judge what a stranger sees, not what the team knows

□ Step 3: Run the 5-second test
  └─ Show the screenshot for 5 seconds, then ask: what is it, who is it for, what would you do next?
  └─ Without testers, answer the same questions from the screenshot alone and say so in the report
  └─ Calls: /ux-psychology explain first-impressions

□ Step 4: Audit appeal and halo
  └─ Calls: concepts/11-first-impressions.md (Review questions)
  └─ Calls: concepts/13-aesthetics-and-usability.md (Review questions)
  └─ One focal point? Visible craft? Defects (misalignment, clipped text, blurry images, shift)?
  └─ Classical base (grid, consistency) plus at most one expressive element?

□ Step 5: Audit grouping and contrast
  └─ Calls: concepts/14-embodied-aesthetics-and-gestalt.md (Review questions)
  └─ Calls: /ux-laws review (Von Restorff, Jakob, Aesthetic–Usability)
  └─ Spacing groups related items; primary action is the most contrasting, isolated element

□ Step 6: Check the promise against the first session
  └─ Calls: concepts/02-experience-over-time.md
  └─ Does the first session deliver what the ad, listing or hero promises?
  └─ Does the screen after sign-up keep the same visual quality?

□ Step 7: Check familiarity
  └─ Calls: concepts/05-familiarity.md
  └─ Is the page recognizable as its product type? Do controls follow conventions?

□ Step 8: Score the checklist and rank fixes
  └─ Fill the checklist below: Pass / Fail / N/A with evidence for every item
  └─ Rank fixes by impact, then evidence strength, then lowest effort

□ Step 9: Apply fixes (when working in code)
  └─ Principle: Smallest change that works; one fix per commit where practical
  └─ Calls: /unslop (any copy changed)
  └─ Calls: /a11y (any visual change: contrast, focus, motion)
  └─ Take after screenshots at the same sizes as Step 2

□ Step 10: Verify
  └─ Re-run Step 3 and Steps 4–5 on the after screenshots
  └─ Confirm no regression in load behavior

□ Step 11: Record in changelog
  └─ Calls: /changelog-notetaker

EVIDENCE REQUIRED: Audit table with evidence per item, ranked fixes, before/after screenshots
```

## Checklist

| # | Check | Evidence strength | Concept |
|---|-------|-------------------|---------|
| F1 | A stranger can say what it is and who it is for after 5 seconds | strong | 11 |
| F2 | The first view has exactly one focal point | strong | 11, 14 |
| F3 | The first view has no visual defects (misalignment, clipping, blurry images, layout shift) | strong | 11 |
| F4 | One primary action is the most contrasting, most isolated element | mixed | 14 |
| F5 | Spacing groups related items, with no equal gaps between unrelated ones | mixed | 14 |
| F6 | Type, grid and color are consistent (classical base) | mixed | 13 |
| F7 | At most one expressive element, used on purpose | speculative | 13 |
| F8 | The headline states a task benefit; supporting copy adds an experience or identity benefit | speculative | 13 |
| F9 | The page is recognizable as its product type; controls follow conventions | strong | 05 |
| F10 | Every promise on the page is delivered in the first session | speculative | 02 |
| F11 | The first screen after sign-up keeps the same visual quality | strong | 11 |
| F12 | No unprompted sound, autoplaying motion or pop-ups in the first view | mixed | 13 |
| F13 | The look matches what the referring ad, listing or link led people to expect | speculative | 13 |
| F14 | Testing measured task success separately from liking | mixed | 13 |

## Output format

```markdown
## First impression audit: <target>

**5-second test:** what it is ✓ · who it's for ✗ · next step ✓ (tested with: 5 people | screenshot only)
**Score:** 9/14 pass · 3 fail (2 strong) · 2 N/A

### Audit
| # | Check | Result | Evidence | Fix | Impact |
|---|-------|--------|----------|-----|--------|
| F1 | 5-second clarity | Fail | Hero headline "Build better, faster" names no product type (`index.astro:24`) | State the product and audience in the headline | high |
| F2 | One focal point | Pass | Single hero illustration, button below | — | — |

### Fixes ranked by impact
| Rank | Fix | Checks | Evidence | Impact | Effort | Status |
|------|-----|--------|----------|--------|--------|--------|
| 1 | Rewrite headline to name product and audience | F1 | strong | high | low | applied |
| 2 | Remove second button from hero | F2, F4 | strong | high | low | applied |

### Before / after
- before: `screenshots/hero-before-desktop.png`, `screenshots/hero-before-mobile.png`
- after: `screenshots/hero-after-desktop.png`, `screenshots/hero-after-mobile.png`

Source: /ux-psychology concepts 02, 05, 11, 13, 14 · Phil Turner, A Psychology of User Experience (2017)
```

Impact: **high** affects whether people stay or trust the product; **medium** affects clarity of a secondary element; **low** is polish.

## Record in Changelog

Call `/changelog-notetaker` with:

| Field | Value |
|-------|-------|
| task_name | "First impression audit: [page or flow]" |
| playbook_name | "first-impression-audit" |
| summary | Score before and after, top fixes applied |
| files | Components and copy changed |
| evidence | Audit table, before/after screenshots, 5-second test notes |

## Integration with Flash-Mode

After this playbook you have a scored audit, applied fixes and screenshots. It feeds into **Design Critique** for a broader review, **UX Copy** if the headline needs deeper work, and **Emotional Moments** for the empty and error states the first session reaches.
