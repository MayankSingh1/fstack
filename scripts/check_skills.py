#!/usr/bin/env python3
"""Structural checks for fstack skills, run by validate.sh.

Checks:
  1. Every SKILL.md has a complete frontmatter block (opening and closing ---)
     with `name` and `description`, and `name` matches its folder.
  2. Skill names are unique.
  3. skill.json lists exactly the SKILL.md files on disk (no missing, no extra).
  4. Versions agree in package.json and skill.json.
  5. README states the real skill counts.
  6. No unsafe raw HTML (script, iframe, event handlers, javascript: links)
     outside code blocks in any Markdown file under skills/.

Prints one line per problem and exits 1 if any were found.
With --lists, prints the manifest's playbook/helper/principle paths instead
(used by validate.sh to build its arrays).
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
errors = []


def err(msg):
    errors.append(msg)


def manifest():
    return json.loads((ROOT / "skill.json").read_text(encoding="utf-8"))


def manifest_paths(m):
    s = m["skills"]
    groups = {"router": list(s.get("router", []))}
    for group, files in s.get("playbooks", {}).items():
        groups[f"playbooks:{group}"] = list(files)
    groups["helpers"] = list(s.get("helpers", []))
    groups["principles"] = list(s.get("principles", []))
    return groups


def frontmatter(text):
    lines = text.splitlines()
    if not lines or lines[0].strip() != "---":
        return None
    for i in range(1, len(lines)):
        if lines[i].strip() == "---":
            block = lines[1:i]
            data = {}
            for line in block:
                m = re.match(r"^([A-Za-z_-]+):\s*(.*)$", line)
                if m:
                    data[m.group(1)] = m.group(2).strip().strip('"')
            return data
    return {}  # opening --- without closing ---


UNSAFE = re.compile(
    r"<\s*(script|iframe|object|embed)\b|\son[a-z]+\s*=|javascript\s*:|<\s*style\b",
    re.IGNORECASE,
)


def strip_code(text):
    text = re.sub(r"(?ms)^(\s*)(`{3,}|~{3,}).*?^\1\2[ \t]*$", "", text)
    text = re.sub(r"(`+)[^`]*?\1", "", text)
    return text


def main():
    m = manifest()
    groups = manifest_paths(m)

    if "--lists" in sys.argv:
        for key, files in groups.items():
            for f in files:
                print(f"{key}\t{f}")
        return 0

    on_disk = sorted(p.relative_to(ROOT).as_posix() for p in (ROOT / "skills").rglob("SKILL.md"))
    listed = [f for files in groups.values() for f in files]

    for f in sorted(set(on_disk) - set(listed)):
        err(f"{f} exists but is not listed in skill.json (it won't install correctly or appear on the website)")
    for f in sorted(set(listed) - set(on_disk)):
        err(f"skill.json lists {f}, but the file does not exist")
    for f in sorted({f for f in listed if listed.count(f) > 1}):
        err(f"skill.json lists {f} more than once")

    names = {}
    for f in on_disk:
        path = ROOT / f
        fm = frontmatter(path.read_text(encoding="utf-8"))
        if fm is None:
            err(f"{f}: missing frontmatter (first line must be ---)")
            continue
        if not fm:
            err(f"{f}: frontmatter has no closing --- line")
            continue
        for key in ("name", "description"):
            if not fm.get(key):
                err(f"{f}: frontmatter is missing '{key}'")
        name = fm.get("name")
        folder = path.parent.name
        if name and name != folder:
            err(f"{f}: name '{name}' must match its folder name '{folder}'")
        if name:
            names.setdefault(name, []).append(f)
    for name, files in names.items():
        if len(files) > 1:
            err(f"skill name '{name}' is used by more than one skill: {', '.join(files)}")

    pkg_version = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))["version"]
    if m.get("version") != pkg_version:
        err(f"version mismatch: package.json is {pkg_version}, skill.json is {m.get('version')}")

    total = len(on_disk)
    playbooks = sum(len(v) for k, v in groups.items() if k.startswith("playbooks:"))
    counts = {"skills": total, "Playbooks": playbooks, "Helpers": len(groups["helpers"]), "Principles": len(groups["principles"])}
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    for n in re.findall(r"\*\*(\d+) (?:AI agent )?skills\*\*", readme):
        if int(n) != total:
            err(f"README says {n} skills, but there are {total}")
    for label in ("Playbooks", "Helpers", "Principles"):
        for n in re.findall(rf"\*\*(\d+) {label}\*\*", readme):
            if int(n) != counts[label]:
                err(f"README says {n} {label.lower()}, but there are {counts[label]}")

    for md in sorted((ROOT / "skills").rglob("*.md")):
        text = strip_code(md.read_text(encoding="utf-8"))
        for lineno, line in enumerate(text.splitlines(), 1):
            if UNSAFE.search(line):
                err(f"{md.relative_to(ROOT).as_posix()}: unsafe raw HTML outside a code block: {line.strip()[:80]}")
                break

    for e in errors:
        print(e)
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
