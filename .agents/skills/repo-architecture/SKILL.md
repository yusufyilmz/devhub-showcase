---
name: repo-architecture
description: Use when tracing ownership across MyDevStudio apps, shared
  packages, routes, services, or exports.
disable-model-invocation: true
---

# MyDevStudio architecture

1. Start with the [workspace map](../mydevstudio-development/references/workspace.md) and the relevant section of [architecture](../../../docs/architecture.md).
2. For Studio, trace `apps/my-dev-studio/app` through app-owned `services/` and `views/` to the owning shared package. Shared packages must stay independent of apps. Use the affected app or package skill from [AGENTS.md](../../../AGENTS.md).
3. Confirm public imports with bounded `lookup symbol`, the package's export map, and the implementation. Check the nearest call site and test before making a change.
