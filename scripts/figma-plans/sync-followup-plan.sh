#!/usr/bin/env bash
set -euo pipefail

# Fetch the tenth plan already committed to the repository, without changing branches
# or overwriting anything in an agent's current working tree.
REPO_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || true)"
if [[ -z "$REPO_ROOT" ]]; then
  echo "Run this inside the devhub-showcase Git repository." >&2
  exit 1
fi
cd "$REPO_ROOT"
plan='.agents/plans/2026-12-05-figma-effects-foundations-followups.md'
if [[ -f "$plan" ]]; then
  echo "Already present, preserving local progress: $plan"
  exit 0
fi
mkdir -p .agents/plans
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
if git show "HEAD:$plan" > "$tmp" 2>/dev/null && [[ -s "$tmp" ]]; then
  :
else
  echo 'Fetching latest main to retrieve the committed effects plan (no merge/pull)...'
  if ! git fetch origin main --quiet; then
    echo "Cannot fetch origin/main. Download from: https://github.com/yusufyilmz/devhub-showcase/blob/main/$plan" >&2
    exit 1
  fi
  git show "origin/main:$plan" > "$tmp"
fi
mv "$tmp" "$plan"
trap - EXIT
echo "Installed $plan"
