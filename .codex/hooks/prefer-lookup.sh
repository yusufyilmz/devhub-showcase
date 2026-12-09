#!/bin/sh
# PreToolUse(Read): stop whole-file reads of large catalogs and DESIGN.md; suggest the lookup CLI.
# Reads with offset or limit pass, so editing and targeted reading still work.
input=$(cat)
file=$(printf '%s' "$input" | jq -r '.tool_input.file_path // empty')
partial=$(printf '%s' "$input" | jq -r '.tool_input | has("offset") or has("limit")')

case "$(basename "$file")" in
  CATALOG.md) kind=catalog ;;
  DESIGN.md) kind=design ;;
  *) exit 0 ;;
esac

[ "$partial" = "true" ] && exit 0
[ -f "$file" ] || exit 0
[ "$(wc -c < "$file")" -gt 8000 ] || exit 0

jq -n --arg kind "$kind" '{hookSpecificOutput: {
  hookEventName: "PreToolUse",
  permissionDecision: "deny",
  permissionDecisionReason: "This file is large. Search it with: node tools/cli/lookup/cli.ts \($kind) \"<2-3 keywords>\" --limit 2 --max-tokens 1000. If lookup fails or is not enough, Read it with offset and limit."
}}'
