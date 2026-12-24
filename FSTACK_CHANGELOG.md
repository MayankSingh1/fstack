# fstack Changelog

## 2026-12-24 · Update the model plan for four Claude tiers, and explain the setup skill on the site

### Summary
The `setup-fstack` skill now plans for four Claude tiers (Fable, Opus, Sonnet, Haiku) instead of three.

- **Which model fits which task:** a new table in the skill says what each tier is for, and a second
  table gives each role a default plus when to step up or down.
- **Presets:** highest quality, balanced, cost-conscious and speed presets are rewritten, and a new
  preset covers long autonomous runs. Stale model names from other providers are removed.
- **Parallel work:** the role file now carries the `swarm workers` and `arena runners` lines that
  `/swarm` and `/arena` already looked for.
- **Site:** the landing page has a new section explaining what the setup skill does, with the balanced
  plan as a table and a link to the skill page.

### Files changed
- `skills/helpers/setup-fstack/SKILL.md`
- `skills/flash-mode/SKILL.md`
- `rules/fstack-models.mdc`
- `README.md`
- `site/src/components/SetupSkill.astro` (new)
- `site/src/pages/index.astro`

### Evidence
- `npm test` passes.
- Site: `npm run build` in `site/` passes. The new section was viewed in Chromium at 1280px (light and
  dark) and 390px with no horizontal overflow, and its link to `/skills/setup-fstack` returns 200.

## 2026-12-24 · Make the diagram page interactive, with a simple view

**Pull request:** #17

### Summary
The `/diagram` page is now an interactive flow diagram with two views and a "Simple view" toggle switch.

- **Detailed view:** connectors between the boxes are drawn as lines and curves. Hovering, focusing or
  selecting a box lights up what it connects to with moving connectors and dims the rest. A selected box
  opens an info panel with what it does, its connections as buttons you can follow, and a link to its
  source on GitHub.
- **Simple view:** the same story in five plain-word steps a class 10 student can follow, each with an
  everyday comparison (fstack as a cookbook, a playbook as a recipe). One step is open at a time, with a
  progress rail, Back and Next buttons, and four words to know: skill, playbook, helper and principle.
- **Play the flow:** walks through the boxes or the steps in order, in whichever view is showing.

The view choice is remembered, and `/diagram?view=simple` opens the simple view directly. Without
JavaScript the page shows the detailed diagram with every box linking to its source. Motion is switched
off for people who ask their system to reduce it. No new dependency.

### Files changed
- `site/src/pages/diagram.astro`
- `site/src/components/DiagramNode.astro` (new)

### Evidence
- Site: `npm run build` in `site/` passes. In Chromium at 1280px (light and dark) and 390px with touch:
  selecting boxes by click, tap and keyboard, following connection buttons, Escape to close, Play, the
  view switch and the step buttons all work, with no console errors and no horizontal overflow.

## 2026-12-24 · Port the unreleased October skills

**Playbooks:** authoring-a-skill

### Summary
The `branch_2` branch from October held six helpers, two playbooks, two rules files and a stray note that never
reached `main`. Each was compared with what `main` has now. Four became new skills, five were folded into an
existing skill with the same job, and two were dropped. The content was rewritten on current `main`; `branch_2`
was not merged.

- **New:** **Verification Loop** playbook, `/context`, `/guardrails`, `/loop-engineering`.
- **Folded in:** memory into `/context`, agentic into `/guardrails`, harness-improve into `/reflect`,
  planner into `/swarm` (phased swarm), and the product rule into `/setup-fstack` as an opt-in step.
- **Dropped:** the always-on guardrails rule (a Cursor-only copy of the helper) and `Untitled`.

Behavior that differs from the October drafts: `product.md` is opt-in and no longer written before every task;
merging is an Ask permission, so Autopilot Full and Autopilot Stack still work; the installer is unchanged and
installs no new rule files. 77 skills in total (37 playbooks, 32 helpers, 7 principles and the router).

### Files changed
- `skills/playbooks/verification-loop/SKILL.md`
- `skills/helpers/context/SKILL.md`, `skills/helpers/guardrails/SKILL.md`, `skills/helpers/loop-engineering/SKILL.md`
- `skills/helpers/reflect/SKILL.md`, `skills/helpers/swarm/SKILL.md`, `skills/helpers/setup-fstack/SKILL.md`, `skills/helpers/recall/SKILL.md`
- `skill.json`, `README.md`, `skills/flash-mode/SKILL.md`, `skills/helpers/flash-help/SKILL.md`

### Evidence
- `npm test`: all checks passed (77 skills: 37 playbooks, 32 helpers, 7 principles and the router), no warnings.
- `node bin/fstack.js init --platform claude-code` in a scratch folder: "Copied 77 skills", including the four new ones.
- Site: `npm ci`, `npm audit --audit-level=high` (0 vulnerabilities) and `npm run build` pass; 81 pages, up from 77.
- Not yet tried: running the new skills inside an AI tool on a real task.
## 2026-12-24 · Add an architecture diagram page to the site

**Pull request:** #15

### Summary
The site has a new page, `/diagram`, with fstack's own flow diagram of how the repository fits together:
the installer copying skills into a coding agent, the flash-mode router selecting playbooks, helpers and
principles, the changelog record, and the manifest, package API and site catalogue that read the same
files. Every box links to its source on GitHub, and the skill counts come from the skills folder at build
time. The top navigation bar and the mobile menu have a "Diagram" link to it.

### Files changed
- `site/src/pages/diagram.astro` (new)
- `site/src/layouts/Base.astro`

### Evidence
- Site: `npm run build` in `site/` passes with the new page, checked in Chromium at 1280px and 390px, light and dark.

## 2026-12-24 · Fix `npm test` on Windows

**Pull request:** #12

### Summary
`npm test` failed on Windows even with Git Bash and Python installed. Two causes were in the scripts:
`python3` is a Microsoft Store stub there, and `pathlib` returns backslash paths that never matched the
forward-slash paths in `skill.json`, so every skill was reported as unlisted (146 false errors).
`validate.sh` now uses `python3` when it works and falls back to `python`, and `scripts/check_skills.py`
compares paths with `as_posix()`. Nothing changes on macOS, Linux or CI. The same pull request overrides
`css-select` and `css-what` under `svgo` in the site, which clears the `npm audit` failure
(`domutils` high, `css-what` moderate).

One cause has to be fixed on each Windows machine: npm runs `bash` through `cmd`, which can resolve to
WSL's `bash.exe`. Run once: `npm config set script-shell "C:\Program Files\Git\bin\bash.exe"`.

### Files changed
- `validate.sh`, `scripts/check_skills.py`
- `site/package.json`, `site/package-lock.json`

### Evidence
- Windows 11, Git Bash, Python 3.14: `npm test` from PowerShell passes with 73 skills (146 errors before), as reported in #12.
- Linux: `npm test` passes on `main` after the merge (73 skills: 36 playbooks, 29 helpers, 7 principles and the router).
- Site: `npm audit` reports 0 vulnerabilities after the override, as reported in the commit.

## 2026-12-09 · v1.5.0: Design Harness

**Playbooks:** authoring-a-skill, design-harness (dogfood run)

### Summary
Added the **Design Harness** playbook and the `/design-eval` helper. In the playbook, a Planner writes the spec, a Generator builds the UI, and a separate, skeptical Evaluator opens it in a real browser. The Evaluator scores Design quality, Originality, Craft and Functionality from 1 to 10 with evidence, applies YAML rubrics, and sends a critique back. The loop runs until every threshold passes, the scores plateau, or the round limit is reached. Roles hand off through files in `.fstack/harness/<run>/`, so each role can start from a fresh context. Based on Anthropic's *Harness design for long-running application development*. The rubric schema and lessons layer are adapted from Bill Guo's harness-designing-plugin (MIT). The 8 rubrics are written for fstack. 73 skills in total.

### Files changed
- `skills/playbooks/design-harness/` (SKILL.md, roles/, criteria, calibration, run-layout, rubrics/)
- `skills/helpers/design-eval/SKILL.md`
- `skill.json`, `package.json`, `README.md`, `skills/flash-mode/SKILL.md`, `skills/helpers/flash-help/SKILL.md`

### Evidence
- `bash validate.sh`: all checks passed (73 skills). All 8 rubrics parse as YAML and match the schema.
- `node bin/fstack.js init --path <tmp>`: all 13 new reference files installed. Site build: 77 pages, including both new skills.
- **Dogfood run** (bakery one-pager, 8 rounds; a fresh Evaluator subagent each round, using Playwright, axe and screenshots at 320–1440):
  - Weighted scores by round: 4.83 → 6.17 → 7.00 → 7.17 → 7.17 → 7.00 → 7.00 → 7.00.
  - No round passed outright. From round 3, Design quality, Originality and Functionality held at 7–8. Each round had one p1 rubric finding.
  - Rounds 4 and 6 failed on regressions. So in round 7 the Generator ran a cumulative `checks.md` suite. It caught exactly round 6's two findings before the fix, and passed 30/30 after.
  - Round 7 then failed on a flaw that had been in the code since round 4 but had never been measured: the desktop bag splits customer names. So the spec now states content bounds, and the Evaluator probes typical and maximum-length content from round 1.
  - Round 8 fixed that at 1440, but the Evaluator's wide 15-character name ("Mohammed Wahbah") still split at 320 and 900. The Generator had probed with narrow names. So both roles now probe with wide text at every CSS breakpoint, and a new check must fail on the previous build before it counts.
- **`/design-eval` consistency:** run independently on round 3, it scored within 1 point of the loop's Evaluator on every criterion, and both named the same blocking bug.
- **Instruction fixes:** the Evaluators reported ~35 unclear points, and the instructions were fixed for each. Main fixes:
  - stop and resume rules, with a budget;
  - one change per contract row, with measurable verify steps that cover affected states;
  - severity is owned by the rubric;
  - the plateau rule applies only while a criterion is below threshold;
  - the rubric set is fixed in Phase 2;
  - a measurable definition of broken wrapping.

## 2026-12-07 · v1.4.0: UX psychology skills and automatic releases

**Playbooks:** authoring-a-skill, shipping

### Summary
Added `/ux-psychology` and four design playbooks (First Impression Audit, Emotional Moments,
Conversational Agent Design, Long-Term Experience), built from Phil Turner, *A Psychology of User
Experience* (Springer, 2017). 71 skills in total. Releases are now automatic: `npm run bump -- minor`
then merge to `main`; the Release workflow tags, creates the GitHub release and publishes to npm.

### Files changed
- `skills/helpers/ux-psychology/`, `skills/playbooks/design/{first-impression-audit,emotional-moments,conversational-agent-design,long-term-experience}/`
- `skill.json`, `package.json`, `README.md`, `CONTRIBUTING.md`, `validate.sh`, `scripts/bump-version.js`
- `.github/workflows/release.yml` (new), `.github/workflows/publish.yml`

### Evidence
- `bash validate.sh`: all checks passed (71 skills, 17 concept files)
- Site build: 75 pages; live site shows 71 skills and the five new pages
- 8-word overlap check against the book: only the book title and a cited paper title match

## 2026-11-25 · Site health fixes (accessibility audit)

**Playbook:** accessibility-audit · **Method:** diagnose → fix → re-verify until healthy

### Found
1. Secondary text (`--ink-3` #7a838a) at 3.56:1 on the page background (WCAG AA needs 4.5:1). Serious, on every page.
2. Wide code blocks not reachable by keyboard (`scrollable-region-focusable`). Serious.
3. Markdown task lists rendered unlabeled checkboxes on principle pages (`label`). Critical.
4. White hero text on the light sky measured as low as ~1.7:1 at cloud highlights; "Popular playbooks" label 4.0:1.

### Fixed
1. `--ink-3` → #646d74 (4.53–5.27:1 on all light surfaces); hero card greys too.
2. `<pre tabindex="0">` with a visible focus ring.
3. Task-list items render as labelled status marks ("To do" / "Done").
4. Deeper sky with clouds moved away from text, darker lower band, full-white small text, frosted pills behind the label.

### Files changed
- `site/src/styles/global.css`, `site/src/lib/skills.ts`, `site/src/pages/index.astro`

### Evidence
- axe-core 4.10 on /, /skills, /docs and 4 skill pages, light and dark: 0 violations (was 3 rules).
- Hero text, 95th-percentile background: h1 7.2, sub 5.9, link 6.2, label 9.8, CTA 6.2 (light); all ≥5 in dark.
- 212 internal links and anchors resolve; no console errors; no horizontal scroll at 320, 390, 768, 1440.

## 2026-11-25 · Redesign after alyn.dev: fstack website

**Playbook:** wireframe-to-hifi · **Reference:** https://alyn.dev/ (inspected: content, computed styles, full-page captures)

### Summary
Restyled the site on alyn.dev's patterns with fstack's own content and visuals: cool grey palette
(#F5F6F7 / #02070A), Inter at weight 500 with tight tracking, floating glass-pill nav, rounded sky
hero panel (original CSS gradient, no copied imagery) with giant wordmark, floating helper chips and
popular-playbook cards, two-tone headings, role cards, bento feature cards, a five-column skill index,
two-column FAQ and a sky CTA. No invented stars or install counts; every number comes from skill.json.

### Files changed
- `site/src/pages/index.astro`, `site/src/pages/skills/index.astro` (adds `?role=`)
- `site/src/layouts/Base.astro`, `site/src/styles/global.css`, `site/src/lib/skills.ts` (roles, step counts)

### Evidence
- 1440 light/dark and 390/768: no horizontal scroll, nav fits, no console errors.
- Agent tabs update command and path; `/skills?role=frontend` → 8, clear → 65, unknown role → 65.

## 2026-11-25 · Minimal redesign: fstack website home page

**Playbook:** wireframe-to-hifi (direction set without live Awwwards references: awwwards.com reset the connection from this environment)

### Summary
Replaced the dark "darkroom" home page with a light, minimal "spec sheet" layout built for scanning:
label-left / content-right sections, one sans typeface, one accent colour, system light/dark.

### Structure
Hero (headline + install card with agent picker) → stats → How it works (3 steps + router demo)
→ Why it helps (without/with table) → All 65 skills (role presets, kind filter, search, first 12 then "Show all")
→ Questions → CTA.

### Removed
Flash wall, agent marquee, scroll-lit manifesto, before/after stepper, giant wordmark, grain overlay,
Unbounded and Instrument Serif fonts, `VerifiedStepper.astro`, `InstallTabs.astro`.

### Files changed
- `site/src/pages/index.astro`
- `site/src/styles/global.css`, `site/src/layouts/Base.astro`, `site/src/components/RouterDemo.astro`
- deleted `site/src/components/VerifiedStepper.astro`, `site/src/components/InstallTabs.astro`

### Evidence
- Page height 11,341px → 4,294px (desktop), 12,583px → 6,259px (390px).
- Light and dark at 1440 and 390: no horizontal scroll, no console errors.
- Agent picker updates command, copy target and path; role Frontend → 8, + Helpers → 1, "figma" → 2,
  no-match → empty state, reset → 65; "Show all" reveals 65.

## 2026-11-25 · User flows & IA: fstack website home page

**Playbook:** user-flows-ia · **Version:** 1.2.0

### Summary
Restructured the landing page around the four things a visitor comes to do:
understand fstack, check it fits their role, install it, and find a skill.
Reordered existing sections instead of rewriting them (smallest change that works).

### Key user tasks
1. Understand what fstack is → Hero (00), Problem (02)
2. Check it fits my role → Who it's for (01), moved up from 06, each role now links into the catalog
3. Install → Hero command, Install (06), nav "Install"
4. Find a skill → Inside the stack (05): stats strip, playbooks, helpers (new), principles; nav "Skills" moved first

### Sitemap
```
/                         Home
├── #for                  (01) Who it's for  → /skills?group=design | /skills/ux-copy | /skills/design-system | /skills?group=frontend
├── (02) The problem
├── #router               (03) The router
├── #verified             (04) Before / after
├── #playbooks            (05) Inside the stack
│   ├── #playbook-index   (05.1) Playbooks   → /skills?group=<group>, /skills/<slug>
│   ├── #helpers          (05.2) Helpers     → /skills/<slug>   (new on home)
│   └── #principles       (05.3) Principles  → /skills/<slug>
├── #install              (06) Install
├── #faq                  (07) Questions
└── (08) Open source      → GitHub, issues
/skills                   Catalog (?group=router|design|frontend|shipping|session|advanced|helper|principle, ?q=)
└── /skills/<slug>        65 skill pages
/docs                     README rendered with contents sidebar
```

### User flows
```
(Visitor) → Home hero
    ├─ Copy install command ─────────────▶ (Installed)
    ├─ Pick a role (01) ─▶ /skills?group=… ─▶ /skills/<slug> ─▶ Copy install ─▶ (Installed)
    ├─ Scroll: problem → router → proof → inside ─▶ Install (06) ─▶ (Installed)
    └─ Nav "Skills" ─▶ /skills ─▶ search / filter
                         ├─ results ─▶ /skills/<slug>
                         └─ no results ─▶ empty state ─▶ "clearing the filters" ─▶ all 65
```

### States
- Catalog: unknown `?group=` falls back to All; empty search shows a reset action; filter choice is written to the URL so it can be shared.
- Theme: every page now defaults to dark to match the home page; Docs and Skills keep the light/dark toggle.

### Files changed
- `site/src/pages/index.astro`
- `site/src/pages/skills/index.astro`
- `site/src/layouts/Base.astro`

### Evidence
- Browser check (Playwright, 1440px and 390px): no horizontal scroll, no console errors, no broken in-page anchors.
- `/skills?group=design` → 6 results with Design pressed; `?group=bogus` → all 65; `?q=zzzz` → empty state visible.
- Keyboard tab order: skip link → nav → install → roles → router demo → stepper → stats → playbooks, in reading order.
