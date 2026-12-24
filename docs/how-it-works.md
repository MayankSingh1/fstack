# How fstack works

Three diagrams: what happens when you send one request, how the skills improve over time, and how the repo gets from GitHub into your AI coding tool.

For the full skill tables, see the [README](../README.md#skills-reference).

## 1. One request, start to finish

`/flash-mode` is a sticky router. You describe the task and it runs the same sequence every time.

```mermaid
flowchart TD
    A["You: /flash-mode make this button match the Figma design"] --> B["Router reads the principles index"]
    B --> C{"Match the request to a playbook"}
    C -->|"match the design, pixel-perfect"| D["Visual Parity playbook"]
    C -->|"no playbook fits"| E["/figure-it-out writes a custom playbook"]
    D --> F["Task list: steps copied word for word, skipped steps stay listed with a reason"]
    E --> F
    F --> G["Work through the steps"]
    G --> H["Call helpers when their step arrives: /a11y, /critique, /how-ui"]
    G --> I["Delegate by model role, if a role file exists"]
    H --> J{"Evidence on the real artifact?"}
    I --> J
    J -->|"yes"| K["/changelog-notetaker records task, playbook, files and evidence"]
    J -->|"no"| L["Report what was done and what still needs verifying. No success claim."]
    K --> M{"Next message"}
    M -->|"follow-up"| G
    M -->|"new task"| C
    M -->|"exit or stop"| N["Leave flash-mode"]
```

What makes this different from a plain prompt:

- **Principles first.** The router reads the principles before it picks a workflow, and names the principle when it changes a decision.
- **Steps are copied, not paraphrased.** A step can be skipped only with a written reason.
- **Evidence gate.** Design work needs a screenshot or Figma link. Frontend work needs the change running on a real screen. A PR needs its link and CI status. Accessibility work needs checker output or a keyboard test. Shipping needs an independent verdict with the commit SHA.
- **Mandatory changelog.** Every playbook ends by writing to `FSTACK_CHANGELOG.md` or `.fstack/changelog.md`.

## 2. How the skills improve

Skills are Markdown, so what you learn on one task can be written back into them. Nothing is applied without your approval, because a skill edit affects every future agent.

```mermaid
flowchart LR
    A["Task ends"] --> B["/reflect mines the conversation"]
    B --> C{"Score each learning: durable, general, actionable, missing?"}
    C -->|"accept"| D["Present for approval"]
    C -->|"reject"| R["Dropped, with the reason"]
    C -->|"backlog"| S["Deferred, with the reason"]
    D --> E{"You approve?"}
    E -->|"trivial edit"| F["Edit the skill directly"]
    E -->|"substantive edit"| G["Open a pull request"]
    F --> H["validate.sh and CI"]
    G --> H
    H --> I["Release: tag, GitHub release, npm"]
    I --> J["Everyone's next install gets the better skill"]
```

Three more helpers feed the same loop:

| Helper | What it does |
|--------|--------------|
| `/correct` | Adds a guardrail so a repeated mistake stops |
| `/automate-me` | Builds a personal mode from your own patterns |
| `/figure-it-out` | Writes a custom playbook when none fits |

## 3. From the repo to your AI tool

```mermaid
flowchart TD
    subgraph Install
        U(("You")) -->|"npx fstack-skills init"| CLI["CLI installer: bin/fstack.js"]
        CLI -->|"copies"| SK["skills/"]
        CLI -->|"installs to"| P["Cursor, Claude Code, Codex, Antigravity, Open Code, Windsurf, GitHub Copilot"]
    end

    subgraph Use
        U -->|"/flash-mode"| RT["Router: skills/flash-mode/SKILL.md"]
        RT -->|"reads"| PR["Principles"]
        RT -->|"selects"| PB["Playbooks: design, frontend, shipping, session, advanced"]
        RT -->|"calls"| HP["Helpers"]
        U -->|"calls directly"| HP
        PB -->|"ends with"| CH["Changelog"]
        U -->|"/setup-fstack"| MR["Model roles: fstack-models.mdc"]
    end

    subgraph Publish
        API["Package API: index.js"] -->|"reads"| MF["skill.json"]
        API -->|"walks"| SK
        SITE["Website catalogue: site/src/lib/skills.ts"] -->|"reads"| MF
        SITE -->|"loads"| SK
        CI["CI: validate.sh, site build, package check"] --> REL["Release workflow"]
        REL --> NPM["npm: fstack-skills"]
        REL --> WEB["fstack-skills.vercel.app"]
    end
```

| Part | File | Job |
|------|------|-----|
| CLI installer | `bin/fstack.js` | `init`, `uninstall`, `list`, `status`, `info` |
| Skills | `skills/` | The router, playbooks, helpers and principles |
| Manifest | `skill.json` | Lists every skill for the package and the website |
| Package API | `index.js` | Reads the manifest and walks the skills folder |
| Website | `site/` | Astro catalogue built from the same skills and manifest |
| Checks | `validate.sh`, `scripts/check_skills.py` | Frontmatter, manifest, names, versions, README counts |
| Model roles | `rules/fstack-models.mdc` | Example file mapping work types to models |

An interactive view of the same architecture is on [GitDiagram](https://gitdiagram.com/MayankSingh1/fstack).
