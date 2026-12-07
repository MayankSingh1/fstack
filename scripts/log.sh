#!/bin/bash
# Decision log helper for /show-me-your-work
# Usage: ./scripts/log.sh "<phase>" "<decision>" "<why>" "<evidence>" "<result>"

LOG_FILE="${LOG_FILE:-decisions.tsv}"

# Create header if file doesn't exist
if [ ! -f "$LOG_FILE" ]; then
    printf 'ts\tphase\tdecision\twhy\tevidence\tresult\n' > "$LOG_FILE"
fi

# Get arguments
PHASE="$1"
DECISION="$2"
WHY="$3"
EVIDENCE="$4"
RESULT="$5"

# Escape tabs and newlines in each field
escape_field() {
    local field="$1"
    # Replace tabs, carriage returns and newlines with spaces
    field="${field//$'\t'/ }"
    field="${field//$'\r'/ }"
    field="${field//$'\n'/ }"
    # Spreadsheet safety: prefix cells that could start a formula
    # (=, +, -, @, even after leading spaces) with a single quote
    if [[ "$field" =~ ^[[:space:]]*[=+@-] ]]; then
        field="'$field"
    fi
    printf '%s' "$field"
}

# Generate timestamp
TS=$(date -u +%Y-%m-%dT%H:%M:%SZ)

# Escape all fields
PHASE=$(escape_field "$PHASE")
DECISION=$(escape_field "$DECISION")
WHY=$(escape_field "$WHY")
EVIDENCE=$(escape_field "$EVIDENCE")
RESULT=$(escape_field "$RESULT")

# Append row
# printf with %s writes each field literally (no backslash interpretation)
printf '%s\t%s\t%s\t%s\t%s\t%s\n' "$TS" "$PHASE" "$DECISION" "$WHY" "$EVIDENCE" "$RESULT" >> "$LOG_FILE"

echo "Logged to $LOG_FILE"
