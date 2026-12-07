# Contributing to fstack

Thanks for helping make fstack better. fstack is a set of agent skills for **product, UX, and UI designers and frontend developers**, so contributions from both designers and developers are equally welcome. You don't need to write code to contribute: most skills are plain Markdown.

This guide covers what you can contribute, how to do it, and the quality bar every change has to meet.

---

## Contents

- [Ways to contribute](#ways-to-contribute)
- [Ground rules](#ground-rules)
- [How the repo is organized](#how-the-repo-is-organized)
- [Set up and test locally](#set-up-and-test-locally)
- [Add a new skill](#add-a-new-skill)
- [Improve an existing skill](#improve-an-existing-skill)
- [Add a UX law](#add-a-ux-law)
- [Writing style](#writing-style)
- [Contribute to the website](#contribute-to-the-website)
- [Commits and pull requests](#commits-and-pull-requests)
- [Versions and releases (maintainers)](#versions-and-releases-maintainers)
- [Report a bug or suggest an idea](#report-a-bug-or-suggest-an-idea)
- [License](#license)

---

## Ways to contribute

| You are… | Good first contributions |
|----------|--------------------------|
| **A designer** | Improve a design playbook (`skills/playbooks/design/`), add a checklist, fix advice that's unclear or out of date, propose a new UX law, suggest better examples, review the website's UX and accessibility |
| **A frontend developer** | Improve frontend playbooks, the installer (`bin/fstack.js`), `validate.sh`, the token templates, or the website (`site/`) |
| **Anyone** | Fix typos and broken links, report a skill that gave bad advice, suggest a new skill, test fstack in a tool we don't cover well yet |

Not sure where to start? Open an issue describing what you'd like to change. We'll help you scope it.

---

## Ground rules

1. **One idea, one home.** Don't repeat guidance that already exists. Before writing, search the repo:

   ```bash
   grep -rni "your topic" skills/
   ```

   If the idea is already covered, improve that place or link to it instead of writing it again.
2. **Write in your own words.** Never paste text, figures, or screenshots from books, courses, paid articles, or other people's products. Learn from a source, then explain the idea your own way, with your own examples.
3. **Be honest about sources.** If a skill is built on a specific published work, say so in your pull request. The maintainer decides how it is credited, and follows that work's license. Cite the original research for laws and named principles.
4. **Practice what the skills preach.** Anything you add must meet the bar the skills set:
   - accessible by default (WCAG 2.2 AA)
   - design tokens instead of hard-coded values
   - every state designed (empty, loading, error, success)
   - the smallest change that works
5. **Keep it tool-agnostic.** fstack runs in Claude Code, Cursor, Codex, Windsurf, Copilot, and more. Don't depend on one tool's features unless the skill says it's optional.
6. **Be kind.** Review ideas, not people. Assume good intent.

---

## How the repo is organized

```
fstack/
├── skills/
│   ├── flash-mode/          # The router: matches a request to the right skill
│   │   ├── SKILL.md
│   │   └── principles-index.md
│   ├── playbooks/           # Multi-step workflows (design, frontend, shipping, session, advanced)
│   ├── helpers/             # Single-purpose tools you call directly, e.g. /a11y, /ux-laws
│   └── principles/          # Guardrails the router applies automatically
├── skill.json               # Manifest: lists every skill, by type and group
├── validate.sh              # Checks frontmatter, registration, and UX-law files (npm test)
├── bin/fstack.js            # The installer: copies skills into each AI tool
├── site/                    # The website (Astro); builds its catalog from skill.json
├── references/, rules/, scripts/   # Shared templates and support files
├── README.md                # Docs, skill tables, and counts
└── FSTACK_CHANGELOG.md      # Changelog for the website
```

Each skill is a folder with a `SKILL.md`. It can also contain:
- `references/`: detailed guidance the agent opens only when it needs it;
- `templates/`: starter files.

The installer copies whole skill folders, so anything you put in these folders ships with the skill.

---

## Set up and test locally

**Requirements:**
- Node.js 16 or newer, and Bash.
- Node.js 20 or newer for the website.

```bash
git clone https://github.com/MayankSingh1/fstack.git
cd fstack
npm test            # runs validate.sh, which must pass before every PR
```

**Try your change in a real tool.** Install it into a scratch project:

```bash
mkdir /tmp/fstack-try && cd /tmp/fstack-try
node /path/to/fstack/bin/fstack.js init --platform claude-code
```

Use `cursor`, `codex`, `windsurf`, `copilot`, `antigravity`, or `opencode` for the other tools.

Open the tool, run the skill, for example `/flash-mode design a settings page` or `/ux-laws review this screen`, and check that it behaves the way you intended.

---

## Add a new skill

Follow the full procedure in [`skills/playbooks/authoring-a-skill/SKILL.md`](skills/playbooks/authoring-a-skill/SKILL.md). Short version:

### 1. Pick the type

| Type | Folder | Use when |
|------|--------|----------|
| Playbook | `skills/playbooks/<group>/<name>/` | A multi-step workflow with evidence and a changelog entry |
| Helper | `skills/helpers/<name>/` | A focused tool someone calls directly |
| Principle | `skills/principles/<name>/` | A rule applied across many tasks |

Names use `kebab-case`: `visual-parity`, not `VisualParity`.

### 2. Write `SKILL.md`

```yaml
---
name: your-skill-name
description: "What it does, and when to use it. Include the phrases people will actually type, e.g. 'audit contrast', 'review this flow'."
disable-model-invocation: true
---
```

- Start with one paragraph: what the skill does and when to use it.
- **Playbooks** need a checkbox phase block, and must end by calling `/changelog-notetaker`. `validate.sh` warns if that step is missing.
- Keep `SKILL.md` short. Move long tables, checklists, and examples into `references/`, and link to them from the phase that needs them.

### 3. Register it everywhere

A skill that isn't registered won't install, route, or appear on the website. Tick every box:

- [ ] `skill.json`: add the path under the right type (and the right group, for playbooks)
- [ ] `validate.sh`: nothing to add for paths; it reads the skill lists from `skill.json`. Add a content check only if the skill has its own file format (like `ux-laws` and `ux-psychology`)
- [ ] `skills/flash-mode/SKILL.md`: add a routing row so the router can find it
- [ ] `skills/flash-mode/principles-index.md`: principles only
- [ ] `skills/helpers/flash-help/SKILL.md`: add a "which skill do I use?" row
- [ ] `README.md`: add a row to the right skill table, update the file tree, and update **every** count (total skills, and the playbook/helper/principle numbers). Search the README for the old number.
- [ ] Link it from related skills where it genuinely helps; don't add links everywhere.

### 4. Validate

```bash
npm test
```

All checks must pass, and the summary counts must match the README.

---

## Improve an existing skill

- **Fixes and clarifications:** edit the relevant `SKILL.md` or reference file directly.
- **New guidance:** add it where it belongs, under the phase or section it supports. If it's long, put it in the skill's `references/` folder and link it from one place in `SKILL.md`.
- **Don't change behavior silently.** If a change alters what the skill tells the agent to do, describe the old and new behavior in your PR.
- **Numbers need a source.** Contrast ratios, target sizes, timing thresholds and similar values must match a published guideline (WCAG, Apple HIG, Material, and so on). Name it.
- **Example values** (colors, token names, sizes) must be your own, and must pass the checks the skill describes. For instance, every starter color pair has to meet WCAG AA.

---

## Add a UX law

The `/ux-laws` helper has a strict structure, and `validate.sh` enforces it.

1. Copy `skills/helpers/ux-laws/laws/_TEMPLATE.md` to `laws/NN-law-name.md`, using the next free number.
2. Fill **every** section: The rule · Why it works · Use it when · How to apply · Watch out · Review questions · Example · Related laws.
3. Keep the `> Source:` line, and credit the original research.
4. Add a row to the law index in `skills/helpers/ux-laws/SKILL.md`.
5. Run `npm test`. It fails if a section, the credit line, or the index row is missing.

---

## Writing style

Skills are read by AI agents *and* people, so write for both.

| Do | Don't |
|----|-------|
| Short, direct imperatives: "Check contrast in both themes." | Passive or hedging: "It might be good to consider checking…" |
| Tables for comparisons, checklists for steps | Long paragraphs of reasoning |
| Concrete numbers and real file paths | Vague references: "the usual values", "that file" |
| One example that makes the point | Several examples that repeat it |
| Plain words, defined the first time you use them | Unexplained jargon and acronyms |

- Cut filler words: "basically", "simply", "it is important to", "in order to".
- Run `/unslop` on your text if you have fstack installed.
- Use inclusive language and gender-neutral examples.
- Code blocks for code and commands; backticks for file names and token names.

---

## Contribute to the website

The site lives in `site/` and is built with Astro. It reads `skill.json` and each `SKILL.md`, so registering a skill is enough for it to appear on the site.

```bash
cd site
npm install
npm run dev        # http://localhost:4321
npm run build      # must succeed before you open a PR
```

- Keep the site **accessible**:
  - 0 axe violations;
  - text contrast of at least 4.5:1;
  - everything usable with the keyboard;
  - works at 320px wide.
- Record notable site changes in `FSTACK_CHANGELOG.md`.
- Every pull request gets a Vercel preview link. Check it on mobile and desktop, in both light and dark mode.

---

## Commits and pull requests

### Branches

Work on a branch named for the change: `skill/inline-validation`, `fix/readme-counts`, `site/skills-search`.

### Commit messages

- Write the subject in the imperative, 72 characters or fewer: `Add /inline-validation helper`.
- Add a body that explains **why**, not just what.
- Keep each commit to one logical change.

### Before you open a PR

- [ ] `npm test` passes
- [ ] I searched for existing guidance and didn't duplicate it
- [ ] New skills are registered everywhere (see the checklist above), and README counts are updated
- [ ] Text is in my own words, with sources named in the PR
- [ ] I tried the skill in at least one AI tool
- [ ] Website changes: `npm run build` passes, and the preview was checked for accessibility
- [ ] One topic per PR. Unrelated fixes go in a separate PR.

### In the PR description

- **What** changed and **why**.
- **How you tested it:** which tool, which prompt, what happened.
- Before and after screenshots for website or visual changes.
- Any sources the content draws on.

### How your PR gets reviewed

Nothing reaches `main` without the maintainer's approval.

1. **Automatic checks run on every PR:**
   - **validate:** skill structure, `skill.json`, names, versions, README counts, and unsafe HTML in skills
   - **site:** the website builds, and its dependencies have no known high or critical vulnerabilities
   - **package:** the npm package contents are correct, and the installer passes a smoke test
   - **CodeQL:** code scanning for security problems
2. **First-time contributors:** the maintainer approves the checks before they run on your PR. This is normal, so please wait.
3. **Code owner review:** the maintainer is added as a reviewer automatically (see `.github/CODEOWNERS`). They will **approve**, **request changes**, or **close** the PR with a reason. Expect questions; a change request doesn't mean the idea is rejected.
4. **Merge:** once the checks pass and the PR is approved, the maintainer merges it into `main` with a merge commit. The website updates automatically.

---

## Versions and releases (maintainers)

fstack uses [semantic versioning](https://semver.org/):

| Change | Version |
|--------|---------|
| Fixes, wording, small improvements | patch: `1.3.0` → `1.3.1` |
| New skills or meaningful new guidance | minor: `1.3.0` → `1.4.0` |
| Removing or renaming skills, or changing the install command | major: `1.x` → `2.0.0` |

To release:
1. Bump the version with one command. It updates `package.json`, `skill.json` and the bug report template together:
   ```bash
   npm run bump -- minor   # or patch, major, or an exact X.Y.Z
   ```
2. Merge to `main`. That's it.

The **Release** workflow runs on every push to `main`. When the version in `package.json` has no `vX.Y.Z` tag yet, it:
- validates the skills;
- creates the tag and a GitHub release with generated notes;
- runs **Publish package**, which publishes to GitHub Packages, and to npmjs if publishing is set up (below). It skips any version already on npm.

Pushes that don't change the version do nothing. You can still publish by creating a GitHub release by hand; the tag must match the version.

**npmjs setup (once).** Use one of:
- **Trusted publishing (recommended, no token):** on npmjs.com, open the `fstack-skills` package → Settings → Trusted publishing → add GitHub Actions with repository `MayankSingh1/fstack` and workflow `release.yml` (add `publish.yml` too if you also release by hand). Then set the repository variable `NPM_TRUSTED_PUBLISHING` to `true` (GitHub → Settings → Secrets and variables → Actions → Variables).
- **Token:** create an npm automation token and save it as the repository secret `NPM_TOKEN`.

If neither is set, the workflow publishes to GitHub Packages only and shows a warning.

---

## Report a bug or suggest an idea

Open an issue at https://github.com/MayankSingh1/fstack/issues and include:

- **A skill gave bad advice:** the skill name, your prompt, what it said, and what it should have said.
- **The installer failed:** your OS, Node version, the tool (`--platform`), and the full error.
- **An idea for a new skill:** who it's for, the problem it solves, and why existing skills don't cover it.

Report **security problems** privately, as described in [`SECURITY.md`](SECURITY.md), not in a public issue.

---

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE) that covers this project.
