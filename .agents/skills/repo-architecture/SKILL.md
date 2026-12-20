---
name: repo-architecture
description: Use when tracing ownership across MyDevStudio apps, shared
  packages, routes, services, or exports.
disable-model-invocation: true
---

# MyDevStudio architecture

1. Start with the [workspace map](../repo-setup/references/workspace.md) and the relevant section of [architecture](../../../docs/architecture.md).
2. For Studio, trace `apps/my-dev-studio/src/app` through `src/features/<domain>` to the owning shared package. Shared packages must stay independent of apps. Follow the [development decision map](../repo-development/SKILL.md#decision-map) or the [specialist routes](../../../AGENTS.md#package-and-app-skills) for the owner.
3. Confirm public imports with bounded `pnpm --silent cli:lookup <ExportName>`, the package's export map, and the implementation. Check the nearest call site and test before making a change.
