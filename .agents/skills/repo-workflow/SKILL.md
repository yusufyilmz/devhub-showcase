---
name: repo-workflow
description: Use when choosing MyDevStudio checks, investigating a failing
  build, or preparing a change for review.
disable-model-invocation: true
---

# MyDevStudio verification

1. Use the checkout's Node and pnpm versions. Pick the smallest relevant checks using the [verification gates](../../../AGENTS.md#verification-gates) and [development workflow](../mydevstudio-development/references/workflow.md).
2. After changing exports or catalog inputs, run `pnpm generate:catalogs` and `pnpm check:catalogs`. For a PR, run the prescribed full checks and affected builds.
3. If a summarized check fails, inspect relevant lines of its full log. Report the commands and actual outcomes, including any blocked checks.
