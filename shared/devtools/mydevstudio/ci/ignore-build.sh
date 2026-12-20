#!/bin/sh
# Vercel invokes this from the selected app directory. Zero skips the build;
# nonzero builds it, including missing/shallow comparison history.
set -eu
[ "${1:-}" = "--previous-sha" ] || exit 1
previous=${2:-}
case "$previous" in
  ""|*[!0-9a-fA-F]*) exit 1 ;;
esac
# A force-push removes the previous deployment commit from the clone.
# Exit 1 builds; any other git failure would fail the deployment.
git cat-file -e "${previous}^{commit}" 2>/dev/null || exit 1
exec git diff --quiet "$previous" HEAD -- \
  . ../../packages ../../shared ../../.github/workflows ../../.github/actions \
  ../../package.json ../../pnpm-lock.yaml ../../pnpm-workspace.yaml \
  ../../turbo.json ../../biome.json ../../.npmrc ../../.node-version \
  ../../.nvmrc ../../.vercelignore ../../.env.development "../../tsconfig*.json"
