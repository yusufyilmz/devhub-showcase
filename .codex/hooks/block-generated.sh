#!/bin/sh
# PreToolUse(Edit|Write|MultiEdit): deny hand-edits to generated files.
file=$(jq -r '.tool_input.file_path // empty')
case "$file" in
  */CATALOG.md)
    reason="CATALOG.md files are generated. Edit the package's catalog.template.md or its package.json/source exports, then run pnpm generate:catalogs." ;;
  */.next/*)
    reason="Generated Next.js files must not be hand-edited." ;;
  *) exit 0 ;;
esac
jq -n --arg r "$reason" '{hookSpecificOutput:{hookEventName:"PreToolUse",permissionDecision:"deny",permissionDecisionReason:$r}}'
