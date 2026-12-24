#!/bin/bash

# fstack validation script
# Checks that all skills have valid frontmatter and cross-references match

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

ERRORS=0
WARNINGS=0

# Always run from the repository root, wherever the script is called from.
cd "$(dirname "$0")" || exit 1

# Use whichever Python works: on Windows, "python3" is often a Microsoft Store stub.
PY=python3
"$PY" -c "" 2>/dev/null || PY=python

VERSION=$("$PY" -c "import json; print(json.load(open('package.json'))['version'])")

echo "============================================"
echo "fstack Validation Script v${VERSION}"
echo "============================================"
echo ""

# Function to check if a playbook contains the changelog step
check_changelog_step() {
    local file=$1
    
    if grep -q "changelog-notetaker" "$file"; then
        return 0
    else
        echo -e "${YELLOW}WARNING${NC}: $file missing changelog-notetaker step"
        ((WARNINGS++))
        return 1
    fi
}

# Structural checks: frontmatter, manifest vs disk, names, versions,
# README counts, unsafe HTML. See scripts/check_skills.py.
echo "Checking skills, manifest, versions and README counts..."
echo "--------------------------------"

if structural=$("$PY" -I scripts/check_skills.py); then
    echo -e "${GREEN}✓${NC} Frontmatter, skill.json, names, versions, README counts and HTML safety"
else
    while IFS= read -r line; do
        echo -e "${RED}ERROR${NC}: $line"
        ((ERRORS++))
    done <<< "$structural"
fi

skill_count=$(find skills -name "SKILL.md" | wc -l | tr -d ' ')

if [[ $skill_count -eq 0 ]]; then
    echo -e "${RED}ERROR${NC}: No SKILL.md files found in skills/"
    exit 1
fi

echo ""
echo "Found $skill_count SKILL.md files"
echo ""

# Build the skill lists from skill.json (the single source of truth).
design_playbooks=(); frontend_playbooks=(); shipping_playbooks=(); session_playbooks=(); advanced_playbooks=()
helpers=(); principles=()
while IFS=$'\t' read -r group file; do
    case "$group" in
        playbooks:design) design_playbooks+=("$file") ;;
        playbooks:frontend) frontend_playbooks+=("$file") ;;
        playbooks:shipping) shipping_playbooks+=("$file") ;;
        playbooks:session) session_playbooks+=("$file") ;;
        playbooks:advanced) advanced_playbooks+=("$file") ;;
        playbooks:*) advanced_playbooks+=("$file") ;;
        helpers) helpers+=("$file") ;;
        principles) principles+=("$file") ;;
    esac
done < <("$PY" -I scripts/check_skills.py --lists)

# Check router skill
echo "Checking router skill..."
echo "--------------------------------"

if [[ -f "skills/flash-mode/SKILL.md" ]]; then
    echo -e "${GREEN}✓${NC} skills/flash-mode/SKILL.md"
    
    # Check for pstack-style frontmatter
    if grep -q "^mode: true" skills/flash-mode/SKILL.md; then
        echo -e "${GREEN}✓${NC} Router has mode: true"
    else
        echo -e "${YELLOW}WARNING${NC}: Router missing mode: true"
        ((WARNINGS++))
    fi
    
    if grep -q "^disable-model-invocation: true" skills/flash-mode/SKILL.md; then
        echo -e "${GREEN}✓${NC} Router has disable-model-invocation: true"
    else
        echo -e "${YELLOW}WARNING${NC}: Router missing disable-model-invocation: true"
        ((WARNINGS++))
    fi
    
    if grep -q "^reminder:" skills/flash-mode/SKILL.md; then
        echo -e "${GREEN}✓${NC} Router has reminder line"
    else
        echo -e "${YELLOW}WARNING${NC}: Router missing reminder line"
        ((WARNINGS++))
    fi
else
    echo -e "${RED}✗${NC} skills/flash-mode/SKILL.md (MISSING)"
    ((ERRORS++))
fi

if [[ -f "skills/flash-mode/principles-index.md" ]]; then
    echo -e "${GREEN}✓${NC} skills/flash-mode/principles-index.md"
else
    echo -e "${RED}✗${NC} skills/flash-mode/principles-index.md (MISSING)"
    ((ERRORS++))
fi

echo ""

# Check that all playbooks contain the changelog step
echo "Checking changelog step in playbooks..."
echo "--------------------------------"

all_playbooks=("${design_playbooks[@]}" "${frontend_playbooks[@]}" "${shipping_playbooks[@]}" "${session_playbooks[@]}" "${advanced_playbooks[@]}")

changelog_pass=0
changelog_fail=0

for playbook in "${all_playbooks[@]}"; do
    if [[ -f "$playbook" ]]; then
        if check_changelog_step "$playbook"; then
            echo -e "${GREEN}✓${NC} $playbook has changelog step"
            ((changelog_pass++))
        else
            echo -e "${YELLOW}⚠${NC} $playbook missing changelog step"
            ((changelog_fail++))
        fi
    fi
done

echo ""
echo "Changelog step: $changelog_pass passed, $changelog_fail missing"
echo ""

# Check UX laws content (consistency for every law file)
echo "Checking UX laws..."
echo "--------------------------------"

UX_DIR="skills/helpers/ux-laws"
ux_required_sections=("## The rule" "## Why it works" "## Use it when" "## How to apply" "## Watch out" "## Review questions" "## Example" "## Related laws")
ux_count=0

if [[ -d "$UX_DIR/laws" ]]; then
    for law in "$UX_DIR"/laws/[0-9]*.md; do
        [[ -f "$law" ]] || continue
        ((ux_count++))
        law_ok=1
        law_name=$(basename "$law")
        if ! grep -q "^> Source:.*Jon Yablonski" "$law"; then
            echo -e "${RED}ERROR${NC}: $law missing '> Source:' credit line naming Jon Yablonski"
            ((ERRORS++)); law_ok=0
        fi
        for section in "${ux_required_sections[@]}"; do
            if ! grep -qx "$section" "$law"; then
                echo -e "${RED}ERROR${NC}: $law missing section '$section'"
                ((ERRORS++)); law_ok=0
            fi
        done
        if ! grep -q "laws/$law_name" "$UX_DIR/SKILL.md"; then
            echo -e "${RED}ERROR${NC}: $law_name not listed in the $UX_DIR/SKILL.md law index"
            ((ERRORS++)); law_ok=0
        fi
        [[ $law_ok -eq 1 ]] && echo -e "${GREEN}✓${NC} $law"
    done
    for guide in "$UX_DIR"/guides/*.md; do
        [[ -f "$guide" ]] || continue
        if grep -q "^> Source:.*Jon Yablonski" "$guide"; then
            echo -e "${GREEN}✓${NC} $guide"
        else
            echo -e "${RED}ERROR${NC}: $guide missing '> Source:' credit line naming Jon Yablonski"
            ((ERRORS++))
        fi
    done
    echo "UX laws: $ux_count law files checked"
else
    echo -e "${RED}✗${NC} $UX_DIR/laws (MISSING)"
    ((ERRORS++))
fi

echo ""

# Check UX psychology content (consistency for every concept file)
echo "Checking UX psychology..."
echo "--------------------------------"

UXP_DIR="skills/helpers/ux-psychology"
uxp_required_sections=("## The rule" "## Why it works" "## Use it when" "## How to apply" "## Watch out" "## Review questions" "## Example" "## Related concepts")
uxp_count=0

if [[ -d "$UXP_DIR/concepts" ]]; then
    for concept in "$UXP_DIR"/concepts/[0-9]*.md; do
        [[ -f "$concept" ]] || continue
        ((uxp_count++))
        concept_ok=1
        concept_name=$(basename "$concept")
        if ! grep -q "^> Source:.*Phil Turner" "$concept"; then
            echo -e "${RED}ERROR${NC}: $concept missing '> Source:' credit line naming Phil Turner"
            ((ERRORS++)); concept_ok=0
        fi
        if ! grep -qE "^\*\*Evidence:\*\* (strong|mixed|speculative)" "$concept"; then
            echo -e "${RED}ERROR${NC}: $concept missing '**Evidence:** strong|mixed|speculative' line"
            ((ERRORS++)); concept_ok=0
        fi
        for section in "${uxp_required_sections[@]}"; do
            if ! grep -qx "$section" "$concept"; then
                echo -e "${RED}ERROR${NC}: $concept missing section '$section'"
                ((ERRORS++)); concept_ok=0
            fi
        done
        if ! grep -q "concepts/$concept_name" "$UXP_DIR/SKILL.md"; then
            echo -e "${RED}ERROR${NC}: $concept_name not listed in the $UXP_DIR/SKILL.md concept index"
            ((ERRORS++)); concept_ok=0
        fi
        [[ $concept_ok -eq 1 ]] && echo -e "${GREEN}✓${NC} $concept"
    done
    for extra in "$UXP_DIR"/guides/*.md "$UXP_DIR"/checklists/*.md; do
        [[ -f "$extra" ]] || continue
        if grep -q "^> Source:.*Phil Turner" "$extra"; then
            echo -e "${GREEN}✓${NC} $extra"
        else
            echo -e "${RED}ERROR${NC}: $extra missing '> Source:' credit line naming Phil Turner"
            ((ERRORS++))
        fi
    done
    echo "UX psychology: $uxp_count concept files checked"
else
    echo -e "${RED}✗${NC} $UXP_DIR/concepts (MISSING)"
    ((ERRORS++))
fi

echo ""

# Check supporting files
echo "Checking supporting files..."
echo "--------------------------------"

if [[ -f "skill.json" ]]; then
    echo -e "${GREEN}✓${NC} skill.json exists"
    
    # Check if it's valid JSON
    if "$PY" -c "import json; json.load(open('skill.json'))" 2>/dev/null; then
        echo -e "${GREEN}✓${NC} skill.json is valid JSON"
        
        # Check version
        version=$("$PY" -c "import json; print(json.load(open('skill.json')).get('version', 'unknown'))")
        echo -e "${GREEN}✓${NC} skill.json version: $version"
    else
        echo -e "${RED}✗${NC} skill.json is not valid JSON"
        ((ERRORS++))
    fi
else
    echo -e "${RED}✗${NC} skill.json (MISSING)"
    ((ERRORS++))
fi

if [[ -f "scripts/log.sh" ]]; then
    echo -e "${GREEN}✓${NC} scripts/log.sh exists"
    if [[ -x "scripts/log.sh" ]]; then
        echo -e "${GREEN}✓${NC} scripts/log.sh is executable"
    else
        echo -e "${YELLOW}WARNING${NC}: scripts/log.sh is not executable"
        ((WARNINGS++))
    fi
else
    echo -e "${RED}✗${NC} scripts/log.sh (MISSING)"
    ((ERRORS++))
fi

if [[ -f "references/decision-log-template.tsv" ]]; then
    echo -e "${GREEN}✓${NC} references/decision-log-template.tsv exists"
else
    echo -e "${RED}✗${NC} references/decision-log-template.tsv (MISSING)"
    ((ERRORS++))
fi

echo ""

# Check README
echo "Checking README..."
echo "--------------------------------"

if [[ -f "README.md" ]]; then
    echo -e "${GREEN}✓${NC} README.md exists"
    
    # Check for required sections
    if grep -q "## Quick Start" README.md; then
        echo -e "${GREEN}✓${NC} README has Quick Start section"
    else
        echo -e "${YELLOW}WARNING${NC}: README missing Quick Start section"
        ((WARNINGS++))
    fi
    
    if grep -qE "## (Skill Catalogue|Skills Reference)" README.md; then
        echo -e "${GREEN}✓${NC} README has Skills Reference section"
    else
        echo -e "${YELLOW}WARNING${NC}: README missing Skills Reference section"
        ((WARNINGS++))
    fi
    
    if grep -q "Session Playbooks" README.md; then
        echo -e "${GREEN}✓${NC} README documents session playbooks"
    else
        echo -e "${YELLOW}WARNING${NC}: README missing session playbooks documentation"
        ((WARNINGS++))
    fi
    
    if grep -q "show-me-your-work" README.md; then
        echo -e "${GREEN}✓${NC} README documents /show-me-your-work"
    else
        echo -e "${YELLOW}WARNING${NC}: README missing /show-me-your-work documentation"
        ((WARNINGS++))
    fi
    
    if grep -q "changelog-notetaker" README.md; then
        echo -e "${GREEN}✓${NC} README documents /changelog-notetaker"
    else
        echo -e "${YELLOW}WARNING${NC}: README missing /changelog-notetaker documentation"
        ((WARNINGS++))
    fi
else
    echo -e "${RED}✗${NC} README.md (MISSING)"
    ((ERRORS++))
fi

echo ""

# Summary
echo "============================================"
echo "Validation Summary"
echo "============================================"

total_playbooks=$((${#design_playbooks[@]} + ${#frontend_playbooks[@]} + ${#shipping_playbooks[@]} + ${#session_playbooks[@]} + ${#advanced_playbooks[@]}))
echo "Playbooks: $total_playbooks"
echo "Helpers: ${#helpers[@]}"
echo "Principles: ${#principles[@]}"
echo "Total SKILL.md files: $skill_count"
echo ""

if [[ $ERRORS -eq 0 ]]; then
    echo -e "${GREEN}✓ All checks passed!${NC}"
    if [[ $WARNINGS -gt 0 ]]; then
        echo -e "${YELLOW}$WARNINGS warning(s)${NC}"
    fi
    exit 0
else
    echo -e "${RED}✗ $ERRORS error(s) found${NC}"
    if [[ $WARNINGS -gt 0 ]]; then
        echo -e "${YELLOW}$WARNINGS warning(s)${NC}"
    fi
    exit 1
fi
