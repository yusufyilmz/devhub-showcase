#!/bin/sh
# PreToolUse(Read|Bash): point agents to the lookup CLI.
# Read: block whole-file reads of large catalogs, DESIGN.md and the Figma family register. Reads with offset or limit pass.
# Bash: let searches across all apps or packages run, with a reminder at most every 30 minutes.
input=$(cat)
command=$(printf '%s' "$input" | jq -r '.tool_input.command // empty')

if [ -n "$command" ]; then
  printf '%s' "$command" | grep -q 'lookup' && exit 0
  printf '%s' "$command" | grep -qE '(git grep|grep +-[A-Za-z]*[rR]|(^|[;&| ])(rg|find) )' || exit 0
  printf '%s' "$command" | grep -qE "[[:space:]]['\"]?(apps|packages|\.)/?(['\"[:space:]]|$)" || exit 0
  session=$(printf '%s' "$input" | jq -r '.session_id // "none"' | tr -cd 'A-Za-z0-9-')
  marker="${TMPDIR:-/tmp}/prefer-lookup-$session"
  [ -n "$(find "$marker" -mmin -30 2>/dev/null)" ] && exit 0
  touch "$marker"
  jq -n '{hookSpecificOutput: {
    hookEventName: "PreToolUse",
    additionalContext: "Wide search. To find a component, export, owner, guide or rule, use pnpm --silent lookup \"<2-3 keywords>\" --limit 2 --max-tokens 1000. For text that lookup does not index, search one package and cap the output with -l or head. Then read only the matching lines."
  }}'
  exit 0
fi

file=$(printf '%s' "$input" | jq -r '.tool_input.file_path // empty')
partial=$(printf '%s' "$input" | jq -r '.tool_input | has("offset") or has("limit")')

case "$(basename "$file")" in
  CATALOG.md|UI-CATALOG.md|DESIGN.md|ui-migration-register.csv) ;;
  *) exit 0 ;;
esac

[ "$partial" = "true" ] && exit 0
[ -f "$file" ] || exit 0
[ "$(wc -c < "$file")" -gt 8000 ] || exit 0

jq -n '{hookSpecificOutput: {
  hookEventName: "PreToolUse",
  permissionDecision: "deny",
  permissionDecisionReason: "This file is large. Search it with pnpm --silent lookup \"<2-3 keywords>\" --limit 2 --max-tokens 1000. If lookup fails or is not enough, Read it with offset and limit."
}}'
