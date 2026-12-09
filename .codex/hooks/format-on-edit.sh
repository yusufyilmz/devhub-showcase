#!/bin/sh
# PostToolUse(Edit|Write): format the edited file with the repo's Biome. Silent, never blocks.
root="${CLAUDE_PROJECT_DIR:-$(pwd)}"
file=$(jq -r '.tool_input.file_path // empty')
[ -n "$file" ] && [ -f "$file" ] || exit 0
case "$file" in
  *.ts|*.tsx|*.js|*.jsx|*.mjs|*.cjs|*.json|*.jsonc|*.css) ;;
  *) exit 0 ;;
esac
case "$file" in
  */node_modules/*|*/.next/*|*/storybook-static/*|*/coverage/*) exit 0 ;;
esac
[ -x "$root/node_modules/.bin/biome" ] || exit 0
(cd "$root" && "$root/node_modules/.bin/biome" format --write --no-errors-on-unmatched "$file") >/dev/null 2>&1
exit 0
