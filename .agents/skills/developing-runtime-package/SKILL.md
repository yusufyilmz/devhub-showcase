---
name: developing-runtime-package
description: "Change @shared/runtime browser hooks, debounced requests,
  notifications, chat state, draft storage or user preferences."
---

# Browser hooks and stores

Use the [hook and store map](references/map.md) to find the owning domain. Keep URLs, actions and navigation caller-supplied. Reuse `useFetch`, type the expected payload and keep client entry points free of server imports. Log sanitized diagnostics through `@shared/utils/client-logger`.

Hydrate client state from the confirmed server snapshot. `useUserStorageSync` caches display fields only. Preserve drafts and surface rejected revisions, 401s and 403s. Retrying must preserve identity, origin checks and revision guards.

Export a hook from its domain barrel and from the root only when needed there. Regenerate and check catalogs for changed exports. Run `pnpm --filter @shared/runtime typecheck` and the affected hook/store tests for timing, errors and updates. Exercise editor saves and failures in Studio, and check narrow widths for viewport changes.
