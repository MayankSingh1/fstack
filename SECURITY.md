# Security Policy

## Supported versions

Only the latest minor release receives security fixes. Upgrade to the latest version before reporting a problem, if you can.

| Version | Supported |
|---------|-----------|
| 1.3.x | ✅ Yes |
| < 1.3 | ❌ No. Upgrade with `npx fstack-skills@latest init --platform <your-tool>` |

## What counts as a security issue

fstack is a set of Markdown skills, plus a Node.js installer, a publish workflow, and a website. Please report:

- **Installer (`bin/fstack.js`):** writing or deleting files outside the target folder, overwriting files it shouldn't, path traversal, or running unexpected commands during `init` or `postinstall`.
- **Skill content:** any skill or reference file that could lead an AI agent to take a harmful action. Examples: leaking secrets, running destructive commands without asking, disabling security checks, or obeying instructions hidden in untrusted content.
- **Package and supply chain:** the published package (`fstack-skills` on npmjs, `@mayanksingh1/fstack-skills` on GitHub Packages) containing files or code that aren't in this repository, or a weakness in the publish workflow (`.github/workflows/publish.yml`).
- **Website (`site/`):** cross-site scripting, unsafe rendering of skill Markdown, or exposed secrets.

**Not a security issue.** Open a normal [issue](https://github.com/MayankSingh1/fstack/issues) for:
- a skill giving poor design or code advice;
- typos or broken links;
- problems in third-party tools that fstack installs into.

## How to report a vulnerability

**Please don't report security problems in public issues, pull requests, or discussions.**

Report privately with GitHub's form: **[Report a vulnerability](https://github.com/MayankSingh1/fstack/security/advisories/new)**. You'll also find it under this repository's **Security** tab, at **Report a vulnerability**. Only the maintainer can see these reports.

Please include:
- the affected version (shown on the first line of `npx fstack-skills help`, or in `package.json`);
- the affected file or skill;
- steps to reproduce, or a proof of concept;
- what an attacker could achieve;
- your operating system, Node.js version, and the AI tool (`--platform`), if relevant.

## What to expect

fstack is maintained by one person, so these are targets rather than guarantees:

| Step | Target |
|------|--------|
| We confirm we received your report | within 7 days |
| We assess it and tell you whether we accept it | within 14 days |
| We release a fix for accepted reports | as soon as practical, usually in a patch release (`1.3.x`) |

- **Accepted:** we'll work on a fix privately, agree a disclosure date with you, publish a GitHub security advisory and a patched release, and credit you in the advisory unless you'd rather stay anonymous.
- **Declined:** we'll explain why. If it's a normal bug, we'll ask you to open a public issue for it.

Please give us a reasonable amount of time to release a fix before you share details publicly.

Thank you for helping keep fstack and its users safe.
